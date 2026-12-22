---
description: Genera 6 vídeos de Motion elegidos con los datos de YouTube/TikTok y programa toda la semana (2 al día, martes, jueves y sábado) en las mejores horas, con portada, en YouTube y TikTok
---

Ejecuta el flujo `genera` completo SIN preguntar nada (el usuario ya autorizó publicar). Explicación de cada paso: `guide/daily-workflow.md`; clics de TikTok Studio: `guide/publishing.md`.
El lote es de TODA la semana: 6 vídeos, 2 al día en martes, jueves y sábado (los 3 próximos días de publicación desde mañana; `--date` cambia el punto de partida, por ejemplo la fecha de hoy si hoy es día de publicación). Si pide analizar antes, lee los últimos 10 vídeos de YouTube (`scripts/report_retention.py` y `videos().list(part="statistics")`)
y de TikTok (`tiktokstudio/content`) y resume qué funciona.

0. Si la API de YouTube falla con `invalid_grant`, el token caducó o se revocó: pide permiso y renuévalo (`guide/publishing.md#youtube-oauth`).
0. Precios: si el archivo más reciente de `data/prices/` tiene más de 2 días, recoge precios nuevos antes del plan (`guide/prices.md`); `genera_batch` reserva un hueco para un vídeo "Every X at today's price" cuando los precios tienen ≤3 días.
1. Plan: `PYTHONPATH=. .venv/bin/python scripts/genera_batch.py --plan [--date AAAA-MM-DD] [--avoid formatos-de-ayer]`. Enséñalo en una tabla (día, hora UTC y Madrid, formato, motivo). Sale de YouTube Analytics + `data/batches/log.json`.
2. Guiones: **los escribes tú siempre** (decisión del usuario, 2026-12-22; nada de Gemini ni del banco). Un `MotionProject` JSON por vídeo en `data/scripts/weekN_<tema>.json`, con los formatos del plan (los dos o tres más fuertes pueden cambiarse por otro que encaje mejor con un tema buscado).
   Reglas: `RETENTION_RULES` y `FORMAT_RULES` en `services/motion_generator.py`; lo esencial es escena 1 = afirmación, escena 2 = primer dato (nunca el índice), promesa en las escenas 3-5, opinión en primera persona en la segunda mitad, sin resumen final, cierre "Silicon verdict: ..." con voto A/B y el `text` del outro con el veredicto en 2-6 palabras.
   Cada guion lleva su miniatura en `cover` (`guide/pipeline.md`, apartado 7): dos líneas cortas, un objeto distinto en cada vídeo de la semana y un dato que el vídeo respalde.
   Verifica en la web las cifras de las que no estés seguro: sin Gemini tampoco hay revisor automático de datos. No repitas temas del canal. Un hueco "Every X" del plan sigue saliendo de `scripts/build_every_script.py`.
   Escribe `data/batches/<semana>_topics.json` (`[{format, script, why, date, slot}]`, fechas y horas del plan) y comprueba los 6 a la vez, sin gastar voz: `PYTHONPATH=. .venv/bin/python scripts/genera_batch.py --plan --topics <archivo>`. Corrige hasta que no liste nada.
3. Produce y programa YouTube: `PYTHONPATH=. .venv/bin/python scripts/genera_batch.py --topics <archivo>` en segundo plano (no sondees). Renderiza los 6, sube cada uno a YouTube (SiliconVerdictHQ, privado + `publishAt`) con su portada como miniatura y escribe `data/batches/latest.json` (título, `caption`, `hashtags`, `tiktok_copy`, `cover`, hora).
   Si un hueco falla (`FAILED (nothing uploaded for this slot)`), relánzalo con `--topics` y `"slot"` fijo, `--out data/batches/retry.json`, con el guion corregido (`"script"`).
4. Verifica en YouTube (API): `privacyStatus` private y `publishAt` correcto en los 6.
5. TikTok (@siliconverdict, Claude in Chrome): por cada entrada, sigue los pasos de `guide/publishing.md#tiktok-studio-step-by-step` con el ayudante `scripts/tiktok_studio.js` (objeto `tt`, sin coordenadas de pantalla): subir `tiktok_copy`; descripción = `caption` tecleada con `computer` (nunca por JavaScript: el editor se rompe) + CADA hashtag tecleado y elegido con `tt.pickHashtag` (`tt.state().hashtags` debe listarlos todos); subir `cover` en "Editar portada" y Guardar; `tt.schedule({date, time})` con el día y la hora de Madrid del plan (cada entrada trae su `date`) (el selector muestra GMT+1); `tt.press('Programar')` ("¿Seguir con la publicación?" → `tt.confirmReview()`).
   Comprueba en `tiktokstudio/content` que los 6 salen con su día y hora.
6. Web: `.venv/bin/python scripts/update_week_schedule.py` (bloque "Release schedule" de `docs/index.html` con las 6 portadas y horas; tras un reintento, `--manifest data/batches/retry.json --merge`), y commit + push de `docs/` a `main`.
7. Informa al final: tabla con vídeo, formato, día, hora Madrid y enlace de YouTube, y avisa de lo que no se pudo comprobar (por ejemplo, que las miniaturas de YouTube no se vieron en Studio). Si ya hay un vídeo programado a la misma hora, mueve el nuevo. Si YouTube responde `uploadLimitExceeded` (máx. ~6 subidas por 24 h), reintenta los que falten con `scripts/retry_youtube_uploads.py` pasado un día.

Reglas fijas: hashtags de una sola palabra pegada; nunca el canal "Frame Floor" (`@siliconverdict` en YouTube); los vídeos duran más de 60 s; commit y push directos a `main` si cambias código.
