#!/usr/bin/env python3
"""TikTok sign-in (OAuth 2.0, Login Kit v2) for the official @siliconverdict account: saves data/tiktok_token.json (git-ignored).

  .venv/bin/python scripts/authenticate_tt.py                       # opens the TikTok consent page in the default browser
  .venv/bin/python scripts/authenticate_tt.py --scopes user.info.basic,video.upload

Flow (PKCE, Desktop app): TikTok redirects to http://localhost:8080/callback (a redirect URI registered in the developer app),
served here; the code is exchanged for an access
token (24 h) and a refresh token (365 days). The account is then checked: it must be @siliconverdict, never NotChego.
The keys come from .env (TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET). Uploads still go through TikTok Studio in the browser;
this token is the reserve for posting a video at once through the API."""
import argparse
import hashlib
import json
import secrets
import sys
import threading
import time
import urllib.parse
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

import requests
from dotenv import dotenv_values

BASE = Path(__file__).resolve().parent.parent
ENV = dotenv_values(BASE / ".env")
AUTH_URL = "https://www.tiktok.com/v2/auth/authorize/"
TOKEN_URL = "https://open.tiktokapis.com/v2/oauth/token/"
REDIRECT = "http://localhost:8080/callback"  # registered in the app (Desktop platform), with http://127.0.0.1:8080/callback
OFFICIAL = "siliconverdict"

result: dict = {}


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):  # noqa: N802
        url = urllib.parse.urlparse(self.path)
        if url.path != "/callback":
            self.send_response(404); self.end_headers(); return  # noqa: E702
        result.update({k: v[0] for k, v in urllib.parse.parse_qs(url.query).items()})
        ok = "code" in result
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        msg = "Signed in. You can close this tab and go back to the terminal." if ok else f"TikTok returned an error: {result.get('error', '?')} {result.get('error_description', '')}"
        self.wfile.write(f"<!doctype html><meta charset=utf-8><body style='font:16px system-ui;background:#05070C;color:#E8EEF8;padding:40px'><h2>Silicon Verdict · TikTok</h2><p>{msg}</p>".encode())

    def log_message(self, *a):
        pass


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--scopes", default="user.info.basic,video.publish,video.upload")
    ap.add_argument("--redirect", default=REDIRECT)
    ap.add_argument("--timeout", type=int, default=600, help="seconds to wait for the sign-in")
    args = ap.parse_args()
    key, secret = ENV.get("TIKTOK_CLIENT_KEY"), ENV.get("TIKTOK_CLIENT_SECRET")
    if not key or not secret:
        sys.exit("TIKTOK_CLIENT_KEY / TIKTOK_CLIENT_SECRET missing in .env")
    out = BASE / (ENV.get("TIKTOK_TOKEN_PATH") or "data/tiktok_token.json")

    state = secrets.token_urlsafe(16)
    # PKCE: TikTok requires it for Desktop apps (the localhost redirect URIs); its code_challenge is the HEX SHA-256 of the verifier
    verifier = "".join(secrets.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~") for _ in range(64))
    challenge = hashlib.sha256(verifier.encode()).hexdigest()
    url = AUTH_URL + "?" + urllib.parse.urlencode({"client_key": key, "scope": args.scopes, "response_type": "code", "redirect_uri": args.redirect, "state": state,
                                                   "code_challenge": challenge, "code_challenge_method": "S256"})
    server = HTTPServer(("127.0.0.1", 8080), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    print("Open this page and sign in with the @siliconverdict TikTok account (not NotChego):\n\n" + url + "\n", flush=True)
    webbrowser.open(url)

    t0 = time.time()
    while not result and time.time() - t0 < args.timeout:
        time.sleep(0.5)
    server.shutdown()
    if not result:
        sys.exit("No answer from TikTok in time: run it again.")
    if "code" not in result:
        sys.exit(f"TikTok refused: {result.get('error')} {result.get('error_description', '')}")
    if result.get("state") != state:
        sys.exit("State mismatch: the answer did not come from this sign-in. Run it again.")

    r = requests.post(TOKEN_URL, headers={"Content-Type": "application/x-www-form-urlencoded"}, timeout=30, data={
        "client_key": key, "client_secret": secret, "code": result["code"], "grant_type": "authorization_code", "redirect_uri": args.redirect, "code_verifier": verifier})
    tok = r.json()
    if "access_token" not in tok:
        sys.exit(f"Token exchange failed: {json.dumps(tok)[:400]}")
    tok["obtained_at"] = int(time.time())

    # who signed in: the creator info of Direct Post (needs video.publish), else the basic profile
    who, granted = {}, set(tok.get("scope", "").split(","))
    auth = {"Authorization": f"Bearer {tok['access_token']}"}
    if "video.publish" in granted:
        who = requests.post("https://open.tiktokapis.com/v2/post/publish/creator_info/query/", headers={**auth, "Content-Type": "application/json; charset=UTF-8"}, timeout=30).json().get("data", {})
    if not who.get("creator_username"):
        info = requests.get("https://open.tiktokapis.com/v2/user/info/", params={"fields": "open_id,display_name"}, headers=auth, timeout=30).json()
        who.update(info.get("data", {}).get("user", {}))
    user = who.get("creator_username", "")
    if user and user.lower() != OFFICIAL:
        sys.exit(f"Signed in as @{user}, not @{OFFICIAL}: token NOT saved. Sign out of TikTok in that browser and run it again.")

    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(tok, indent=2), encoding="utf-8")
    out.chmod(0o600)
    print(f"Saved {out.relative_to(BASE)}")
    print(f"  account: @{user or '?'} ({who.get('creator_nickname') or who.get('display_name') or '?'})")
    print(f"  scopes:  {tok.get('scope')}")
    print(f"  access token valid {tok.get('expires_in', 0) // 3600} h, refresh token {tok.get('refresh_expires_in', 0) // 86400} days")
    if who.get("privacy_level_options"):
        print(f"  privacy levels allowed: {', '.join(who['privacy_level_options'])}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
