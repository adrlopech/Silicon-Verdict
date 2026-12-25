(()=>{var Hp=Object.defineProperty;var Vp=(r,e)=>{for(var t in e)Hp(r,t,{get:e[t],enumerable:!0})};var yc=0,cl=1,Ec=2;var _r=1,Tc=2,kr=3,Li=0,wt=1,Ot=2,Ki=0,Mr=1,Wr=2,fl=3,ul=4,Ac=5;var Sr=100,bc=101,wc=102,Rc=103,Cc=104,Pc=200,Lc=201,Dc=202,Ic=203,Ds=204,Is=205,Nc=206,Uc=207,Fc=208,Oc=209,Bc=210,Gc=211,zc=212,Hc=213,Vc=214,mo=0,go=1,xo=2,vr=3,_o=4,Mo=5,So=6,vo=7,Ns=0,kc=1,Wc=2,Si=0,Us=1,Fs=2,Os=3,Bs=4,Gs=5,zs=6,hn=7;var hl=300,ai=301,vi=302,dn=303,pn=304,nr=1e3,mi=1001,yo=1002,Mt=1003,Hs=1004;var dl=1005;var Nt=1006,Xc=1007;var zi=1008;var Xt=1009,Vs=1010,ks=1011,or=1012,mn=1013,ei=1014,Lt=1015,Bt=1016,gn=1017,xn=1018,sr=1020,Ws=35902,Xs=35899,qs=1021,Ys=1022,yi=1023,Ei=1026,Di=1027,_n=1028,Mn=1029,Ti=1030,Sn=1031;var vn=1033,yn=33776,En=33777,Tn=33778,An=33779,Eo=35840,To=35841,Ao=35842,bo=35843,wo=36196,Ro=37492,Co=37496,Po=37488,Lo=37489,Xr=37490,Do=37491,Io=37808,No=37809,Uo=37810,Fo=37811,Oo=37812,Bo=37813,Go=37814,zo=37815,Ho=37816,Vo=37817,ko=37818,Wo=37819,Xo=37820,qo=37821,Yo=36492,Zo=36494,Jo=36495,Ko=36283,$o=36284,qr=36285,Qo=36286;var qc=3200;var jo=0,Yc=1,Ii="",Yt="srgb",Yr="srgb-linear",Zr="linear",ct="srgb";var Zs=7680;var Zc=519,Jc=512,Kc=513,$c=514,Js=515,Qc=516,jc=517,Ks=518,$s=519,Qs=35044;var pl="300 es",Zt=2e3,ar=2001;function tf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kp.Float16Array=Float16Array);function wn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function rf(){let r=wn("canvas");return r.style.display="block",r}var ef={},bn=null;function Rn(...r){let e="THREE."+r.shift();bn?bn("log",e,...r):console.log(e,...r)}function nf(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function De(...r){r=nf(r);let e="THREE."+r.shift();if(bn)bn("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function $e(...r){r=nf(r);let e="THREE."+r.shift();if(bn)bn("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function gi(...r){let e=r.join(" ");e in ef||(ef[e]=!0,De(...r))}function of(r,e,t){return new Promise(function(i,n){function o(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var sf={[mo]:mo,[xo]:So,[_o]:_o,[vr]:Mo,[go]:go,[So]:xo,[vo]:vo,[Mo]:vr};var xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let o=n.indexOf(t);o!==-1&&n.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let o=0,s=n.length;o<s;o++)n[o].call(this,e);e.target=null}}};var ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var js=Math.PI/180,es=180/Math.PI;function li(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[r&255]+ti[r>>8&255]+ti[r>>16&255]+ti[r>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function Ye(r,e,t){return Math.max(e,Math.min(t,r))}function af(r,e){return(r%e+e)%e}function ea(r,e,t){return(1-t)*r+t*e}function ts(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Cn(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ta(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Cn(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function ia(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Cn(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var ml=class ml{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*n+e.x,this.y=o*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ml.prototype.isVector2=!0;var J=ml;var ci=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,o,s,a){let l=i[n+0],c=i[n+1],f=i[n+2],p=i[n+3],h=o[s+0],u=o[s+1],g=o[s+2],M=o[s+3];if(p!==M||l!==h||c!==u||f!==g){let d=l*h+c*u+f*g+p*M;d<0&&(h=-h,u=-u,g=-g,M=-M,d=-d);let m=1-a;if(d<.9995){let v=Math.acos(d),A=Math.sin(v);m=Math.sin(m*v)/A,a=Math.sin(a*v)/A,l=l*m+h*a,c=c*m+u*a,f=f*m+g*a,p=p*m+M*a}else{l=l*m+h*a,c=c*m+u*a,f=f*m+g*a,p=p*m+M*a;let v=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=v,c*=v,f*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,n,o,s){let a=i[n],l=i[n+1],c=i[n+2],f=i[n+3],p=o[s],h=o[s+1],u=o[s+2],g=o[s+3];return e[t]=a*g+f*p+l*u-c*h,e[t+1]=l*g+f*h+c*p-a*u,e[t+2]=c*g+f*u+a*h-l*p,e[t+3]=f*g-a*p-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(n/2),p=a(o/2),h=l(i/2),u=l(n/2),g=l(o/2);switch(s){case"XYZ":this._x=h*f*p+c*u*g,this._y=c*u*p-h*f*g,this._z=c*f*g+h*u*p,this._w=c*f*p-h*u*g;break;case"YXZ":this._x=h*f*p+c*u*g,this._y=c*u*p-h*f*g,this._z=c*f*g-h*u*p,this._w=c*f*p+h*u*g;break;case"ZXY":this._x=h*f*p-c*u*g,this._y=c*u*p+h*f*g,this._z=c*f*g+h*u*p,this._w=c*f*p-h*u*g;break;case"ZYX":this._x=h*f*p-c*u*g,this._y=c*u*p+h*f*g,this._z=c*f*g-h*u*p,this._w=c*f*p+h*u*g;break;case"YZX":this._x=h*f*p+c*u*g,this._y=c*u*p+h*f*g,this._z=c*f*g-h*u*p,this._w=c*f*p-h*u*g;break;case"XZY":this._x=h*f*p-c*u*g,this._y=c*u*p-h*f*g,this._z=c*f*g+h*u*p,this._w=c*f*p+h*u*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],f=t[6],p=t[10],h=i+a+p;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(o-c)*u,this._z=(s-n)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(f-l)/u,this._x=.25*u,this._y=(n+s)/u,this._z=(o+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(o-c)/u,this._x=(n+s)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(s-n)/u,this._x=(o+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+s*a+n*c-o*l,this._y=n*f+s*l+o*a-i*c,this._z=o*f+s*c+i*l-n*a,this._w=s*f-i*a-n*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,o=-o,s=-s,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var xl=class xl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*n,this.y=o[1]*t+o[4]*i+o[7]*n,this.z=o[2]*t+o[5]*i+o[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*n+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*n+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*n+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*n+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*n-a*i),f=2*(a*t-o*n),p=2*(o*i-s*t);return this.x=t+l*c+s*p-a*f,this.y=i+l*f+a*c-o*p,this.z=n+l*p+o*f-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n,this.y=o[1]*t+o[5]*i+o[9]*n,this.z=o[2]*t+o[6]*i+o[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=n*l-o*a,this.y=o*s-i*l,this.z=i*a-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xl.prototype.isVector3=!0;var P=xl,gl=new P,lf=new ci;var Ml=class Ml{constructor(e,t,i,n,o,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,o,s,a,l,c)}set(e,t,i,n,o,s,a,l,c){let f=this.elements;return f[0]=e,f[1]=n,f[2]=a,f[3]=t,f[4]=o,f[5]=l,f[6]=i,f[7]=s,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],f=i[4],p=i[7],h=i[2],u=i[5],g=i[8],M=n[0],d=n[3],m=n[6],v=n[1],A=n[4],y=n[7],C=n[2],T=n[5],x=n[8];return o[0]=s*M+a*v+l*C,o[3]=s*d+a*A+l*T,o[6]=s*m+a*y+l*x,o[1]=c*M+f*v+p*C,o[4]=c*d+f*A+p*T,o[7]=c*m+f*y+p*x,o[2]=h*M+u*v+g*C,o[5]=h*d+u*A+g*T,o[8]=h*m+u*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*s*f-t*a*c-i*o*f+i*a*l+n*o*c-n*s*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8],p=f*s-a*c,h=a*l-f*o,u=c*o-s*l,g=t*p+i*h+n*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=p*M,e[1]=(n*c-f*i)*M,e[2]=(a*i-n*s)*M,e[3]=h*M,e[4]=(f*t-n*l)*M,e[5]=(n*o-a*t)*M,e[6]=u*M,e[7]=(i*l-c*t)*M,e[8]=(s*t-i*o)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-n*c,n*l,-n*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ml.prototype.isMatrix3=!0;var Oe=Ml,_l=new Oe;var cf=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let r={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(n,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===ct&&(n.r=Hi(n.r),n.g=Hi(n.g),n.b=Hi(n.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ct&&(n.r=Jr(n.r),n.g=Jr(n.g),n.b=Jr(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?Zr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,s){return n.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Yr]:{primaries:e,whitePoint:i,transfer:Zr,toXYZ:cf,fromXYZ:ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:cf,fromXYZ:ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),r}var Qe=Wp();function Hi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Jr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Pn,ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pn===void 0&&(Pn=wn("canvas")),Pn.width=e.width,Pn.height=e.height;let n=Pn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Pn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),o=n.data;for(let s=0;s<o.length;s++)o[s]=Hi(o[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hi(t[i]/255)*255):t[i]=Hi(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Xp=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let s=0,a=n.length;s<a;s++)n[s].isDataTexture?o.push(Sl(n[s].image)):o.push(Sl(n[s]))}else o=Sl(n);i.url=o}return t||(e.images[this.uuid]=i),i}};function Sl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ra.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var qp=0,vl=new P,Ut=class r extends xi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=mi,n=mi,o=Nt,s=zi,a=yi,l=Xt,c=r.DEFAULT_ANISOTROPY,f=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=li(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=hl;Ut.DEFAULT_ANISOTROPY=1;var yl=class yl{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,o,l=e.elements,c=l[0],f=l[4],p=l[8],h=l[1],u=l[5],g=l[9],M=l[2],d=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(p-M)<.01&&Math.abs(g-d)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+M)<.1&&Math.abs(g+d)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,y=(u+1)/2,C=(m+1)/2,T=(f+h)/4,x=(p+M)/4,E=(g+d)/4;return A>y&&A>C?A<.01?(i=0,n=.707106781,o=.707106781):(i=Math.sqrt(A),n=T/i,o=x/i):y>C?y<.01?(i=.707106781,n=0,o=.707106781):(n=Math.sqrt(y),i=T/n,o=E/n):C<.01?(i=.707106781,n=.707106781,o=0):(o=Math.sqrt(C),i=x/o,n=E/o),this.set(i,n,o,t),this}let v=Math.sqrt((d-g)*(d-g)+(p-M)*(p-M)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(p-M)/v,this.z=(h-f)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yl.prototype.isVector4=!0;var mt=yl;var na=class extends xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let n=i.count;for(let o=0;o<n;o++)this.textures[o]=new Ut({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++){let a=this.textures[o],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jt=class extends na{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var Ln=class extends Ut{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends Ut{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var aa=class aa{constructor(e,t,i,n,o,s,a,l,c,f,p,h,u,g,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,o,s,a,l,c,f,p,h,u,g,M,d)}set(e,t,i,n,o,s,a,l,c,f,p,h,u,g,M,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=o,m[5]=s,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=p,m[14]=h,m[3]=u,m[7]=g,m[11]=M,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new aa().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Dn.setFromMatrixColumn(e,0).length(),o=1/Dn.setFromMatrixColumn(e,1).length(),s=1/Dn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),f=Math.cos(o),p=Math.sin(o);if(e.order==="XYZ"){let h=s*f,u=s*p,g=a*f,M=a*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=u+g*c,t[5]=h-M*c,t[9]=-a*l,t[2]=M-h*c,t[6]=g+u*c,t[10]=s*l}else if(e.order==="YXZ"){let h=l*f,u=l*p,g=c*f,M=c*p;t[0]=h+M*a,t[4]=g*a-u,t[8]=s*c,t[1]=s*p,t[5]=s*f,t[9]=-a,t[2]=u*a-g,t[6]=M+h*a,t[10]=s*l}else if(e.order==="ZXY"){let h=l*f,u=l*p,g=c*f,M=c*p;t[0]=h-M*a,t[4]=-s*p,t[8]=g+u*a,t[1]=u+g*a,t[5]=s*f,t[9]=M-h*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let h=s*f,u=s*p,g=a*f,M=a*p;t[0]=l*f,t[4]=g*c-u,t[8]=h*c+M,t[1]=l*p,t[5]=M*c+h,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let h=s*l,u=s*c,g=a*l,M=a*c;t[0]=l*f,t[4]=M-h*p,t[8]=g*p+u,t[1]=p,t[5]=s*f,t[9]=-a*f,t[2]=-c*f,t[6]=u*p+g,t[10]=h-M*p}else if(e.order==="XZY"){let h=s*l,u=s*c,g=a*l,M=a*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=h*p+M,t[5]=s*f,t[9]=u*p-g,t[2]=g*p-u,t[6]=a*f,t[10]=M*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yp,e,Zp)}lookAt(e,t,i){let n=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Er.crossVectors(i,Ai),Er.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Er.crossVectors(i,Ai)),Er.normalize(),sa.crossVectors(Ai,Er),n[0]=Er.x,n[4]=sa.x,n[8]=Ai.x,n[1]=Er.y,n[5]=sa.y,n[9]=Ai.y,n[2]=Er.z,n[6]=sa.z,n[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],f=i[1],p=i[5],h=i[9],u=i[13],g=i[2],M=i[6],d=i[10],m=i[14],v=i[3],A=i[7],y=i[11],C=i[15],T=n[0],x=n[4],E=n[8],D=n[12],R=n[1],N=n[5],O=n[9],U=n[13],F=n[2],V=n[6],Q=n[10],H=n[14],ee=n[3],W=n[7],j=n[11],pe=n[15];return o[0]=s*T+a*R+l*F+c*ee,o[4]=s*x+a*N+l*V+c*W,o[8]=s*E+a*O+l*Q+c*j,o[12]=s*D+a*U+l*H+c*pe,o[1]=f*T+p*R+h*F+u*ee,o[5]=f*x+p*N+h*V+u*W,o[9]=f*E+p*O+h*Q+u*j,o[13]=f*D+p*U+h*H+u*pe,o[2]=g*T+M*R+d*F+m*ee,o[6]=g*x+M*N+d*V+m*W,o[10]=g*E+M*O+d*Q+m*j,o[14]=g*D+M*U+d*H+m*pe,o[3]=v*T+A*R+y*F+C*ee,o[7]=v*x+A*N+y*V+C*W,o[11]=v*E+A*O+y*Q+C*j,o[15]=v*D+A*U+y*H+C*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],f=e[2],p=e[6],h=e[10],u=e[14],g=e[3],M=e[7],d=e[11],m=e[15],v=l*u-c*h,A=a*u-c*p,y=a*h-l*p,C=s*u-c*f,T=s*h-l*f,x=s*p-a*f;return t*(M*v-d*A+m*y)-i*(g*v-d*C+m*T)+n*(g*A-M*C+m*x)-o*(g*y-M*T+d*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],o=e[1],s=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(s*f-a*c)-i*(o*f-a*l)+n*(o*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8],p=e[9],h=e[10],u=e[11],g=e[12],M=e[13],d=e[14],m=e[15],v=t*a-i*s,A=t*l-n*s,y=t*c-o*s,C=i*l-n*a,T=i*c-o*a,x=n*c-o*l,E=f*M-p*g,D=f*d-h*g,R=f*m-u*g,N=p*d-h*M,O=p*m-u*M,U=h*m-u*d,F=v*U-A*O+y*N+C*R-T*D+x*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(a*U-l*O+c*N)*V,e[1]=(n*O-i*U-o*N)*V,e[2]=(M*x-d*T+m*C)*V,e[3]=(h*T-p*x-u*C)*V,e[4]=(l*R-s*U-c*D)*V,e[5]=(t*U-n*R+o*D)*V,e[6]=(d*y-g*x-m*A)*V,e[7]=(f*x-h*y+u*A)*V,e[8]=(s*O-a*R+c*E)*V,e[9]=(i*R-t*O-o*E)*V,e[10]=(g*T-M*y+m*v)*V,e[11]=(p*y-f*T-u*v)*V,e[12]=(a*D-s*N-l*E)*V,e[13]=(t*N-i*D+n*E)*V,e[14]=(M*A-g*C-d*v)*V,e[15]=(f*C-p*A+h*v)*V,this}scale(e){let t=this.elements,i=e.x,n=e.y,o=e.z;return t[0]*=i,t[4]*=n,t[8]*=o,t[1]*=i,t[5]*=n,t[9]*=o,t[2]*=i,t[6]*=n,t[10]*=o,t[3]*=i,t[7]*=n,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,f=o*a;return this.set(c*s+i,c*a-n*l,c*l+n*a,0,c*a+n*l,f*a+i,f*l-n*s,0,c*l-n*a,f*l+n*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,o,s){return this.set(1,i,o,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,f=s+s,p=a+a,h=o*c,u=o*f,g=o*p,M=s*f,d=s*p,m=a*p,v=l*c,A=l*f,y=l*p,C=i.x,T=i.y,x=i.z;return n[0]=(1-(M+m))*C,n[1]=(u+y)*C,n[2]=(g-A)*C,n[3]=0,n[4]=(u-y)*T,n[5]=(1-(h+m))*T,n[6]=(d+v)*T,n[7]=0,n[8]=(g+A)*x,n[9]=(d-v)*x,n[10]=(1-(h+M))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let s=Dn.set(n[0],n[1],n[2]).length(),a=Dn.set(n[4],n[5],n[6]).length(),l=Dn.set(n[8],n[9],n[10]).length();o<0&&(s=-s),Vi.copy(this);let c=1/s,f=1/a,p=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=f,Vi.elements[5]*=f,Vi.elements[6]*=f,Vi.elements[8]*=p,Vi.elements[9]*=p,Vi.elements[10]*=p,t.setFromRotationMatrix(Vi),i.x=s,i.y=a,i.z=l,this}makePerspective(e,t,i,n,o,s,a=Zt,l=!1){let c=this.elements,f=2*o/(t-e),p=2*o/(i-n),h=(t+e)/(t-e),u=(i+n)/(i-n),g,M;if(l)g=o/(s-o),M=s*o/(s-o);else if(a===Zt)g=-(s+o)/(s-o),M=-2*s*o/(s-o);else if(a===ar)g=-s/(s-o),M=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,o,s,a=Zt,l=!1){let c=this.elements,f=2/(t-e),p=2/(i-n),h=-(t+e)/(t-e),u=-(i+n)/(i-n),g,M;if(l)g=1/(s-o),M=s/(s-o);else if(a===Zt)g=-2/(s-o),M=-(s+o)/(s-o);else if(a===ar)g=-1/(s-o),M=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};aa.prototype.isMatrix4=!0;var Ze=aa,Dn=new P,Vi=new Ze,Yp=new P(0,0,0),Zp=new P(1,1,1),Er=new P,sa=new P,Ai=new P;var uf=new Ze,hf=new ci,fi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,o=n[0],s=n[4],a=n[8],l=n[1],c=n[5],f=n[9],p=n[2],h=n[6],u=n[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ye(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,u),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hf.setFromEuler(this),this.setFromQuaternion(hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var Jp=0,df=new P,In=new ci,lr=new Ze,la=new P,is=new P,Kp=new P,$p=new ci,pf=new P(1,0,0),mf=new P(0,1,0),gf=new P(0,0,1),xf={type:"added"},Qp={type:"removed"},Nn={type:"childadded",child:null},El={type:"childremoved",child:null},Tl=!0,Al=!0,dt=class r extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new fi,i=new ci,n=new P(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Oe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Tl,this.matrixWorldAutoUpdate=Al,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return In.setFromAxisAngle(e,t),this.quaternion.multiply(In),this}rotateOnWorldAxis(e,t){return In.setFromAxisAngle(e,t),this.quaternion.premultiply(In),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?la.copy(e):la.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(is,la,this.up):lr.lookAt(la,is,this.up),this.quaternion.setFromRotationMatrix(lr),n&&(lr.extractRotation(n.matrixWorld),In.setFromRotationMatrix(lr),this.quaternion.premultiply(In.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qp),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,Kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,$p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*n,o[13]+=i-o[1]*t-o[5]*i-o[9]*n,o[14]+=n-o[2]*t-o[6]*i-o[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];o(e.shapes,p)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));n.material=a}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),f=s(e.images),p=s(e.shapes),h=s(e.skeletons),u=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=n,i;function s(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al=e}};dt.DEFAULT_UP=new P(0,1,0);var rs=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var _f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function bl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Qe.workingColorSpace){if(e=af(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=bl(s,o,e+1/3),this.g=bl(s,o,e),this.b=bl(s,o,e-1/3)}return Qe.colorSpaceToWorking(this,n),this}setStyle(e,t=Yt){function i(o){o!==void 0&&parseFloat(o)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=n[1],a=n[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let i=_f[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Qe.workingToColorSpace(ii.copy(this),e),Math.round(Ye(ii.r*255,0,255))*65536+Math.round(Ye(ii.g*255,0,255))*256+Math.round(Ye(ii.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(ii.copy(this),t);let i=ii.r,n=ii.g,o=ii.b,s=Math.max(i,n,o),a=Math.min(i,n,o),l,c,f=(a+s)/2;if(a===s)l=0,c=0;else{let p=s-a;switch(c=f<=.5?p/(s+a):p/(2-s-a),s){case i:l=(n-o)/p+(n<o?6:0);break;case n:l=(o-i)/p+2;break;case o:l=(i-n)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=Yt){Qe.workingToColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,n=ii.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Kr),ki.s===0&&(ki.h=Kr.h),Kr.s===0&&(Kr.h=ki.h);let i=ea(ki.h,Kr.h,t),n=ea(ki.s,Kr.s,t),o=ea(ki.l,Kr.l,t);return this.setHSL(i,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*n,this.g=o[1]*t+o[4]*i+o[7]*n,this.b=o[2]*t+o[5]*i+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Re;Re.NAMES=_f;var ns=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}};var Ar=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Wi=new P,cr=new P,wl=new P,fr=new P,Un=new P,Fn=new P,Mf=new P,Rl=new P,Cl=new P,Pl=new P,Ll=new mt,Dl=new mt,Il=new mt,$r=class r{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Wi.subVectors(e,t),n.cross(Wi);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,i,n,o){Wi.subVectors(n,t),cr.subVectors(i,t),wl.subVectors(e,t);let s=Wi.dot(Wi),a=Wi.dot(cr),l=Wi.dot(wl),c=cr.dot(cr),f=cr.dot(wl),p=s*c-a*a;if(p===0)return o.set(0,0,0),null;let h=1/p,u=(c*l-a*f)*h,g=(s*f-a*l)*h;return o.set(1-u-g,g,u)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,i,n,o,s,a,l){return this.getBarycoord(e,t,i,n,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,fr.x),l.addScaledVector(s,fr.y),l.addScaledVector(a,fr.z),l)}static getInterpolatedAttribute(e,t,i,n,o,s){return Ll.setScalar(0),Dl.setScalar(0),Il.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,i),Il.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Ll,o.x),s.addScaledVector(Dl,o.y),s.addScaledVector(Il,o.z),s}static isFrontFacing(e,t,i,n){return Wi.subVectors(i,t),cr.subVectors(e,t),Wi.cross(cr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Wi.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,o){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,o)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,o=this.c,s,a;Un.subVectors(n,i),Fn.subVectors(o,i),Rl.subVectors(e,i);let l=Un.dot(Rl),c=Fn.dot(Rl);if(l<=0&&c<=0)return t.copy(i);Cl.subVectors(e,n);let f=Un.dot(Cl),p=Fn.dot(Cl);if(f>=0&&p<=f)return t.copy(n);let h=l*p-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return s=l/(l-f),t.copy(i).addScaledVector(Un,s);Pl.subVectors(e,o);let u=Un.dot(Pl),g=Fn.dot(Pl);if(g>=0&&u<=g)return t.copy(o);let M=u*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Fn,a);let d=f*g-u*p;if(d<=0&&p-f>=0&&u-g>=0)return Mf.subVectors(o,n),a=(p-f)/(p-f+(u-g)),t.copy(n).addScaledVector(Mf,a);let m=1/(d+M+h);return s=M*m,a=h*m,t.copy(i).addScaledVector(Un,s).addScaledVector(Fn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var ui=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Xi):Xi.fromBufferAttribute(o,s),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let n=e.children;for(let o=0,s=n.length;o<s;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(os),fa.subVectors(this.max,os),On.subVectors(e.a,os),Bn.subVectors(e.b,os),Gn.subVectors(e.c,os),!Nl(jp,On,Bn,Gn,fa)))return!1;br.subVectors(Bn,On),wr.subVectors(Gn,Bn),Qr.subVectors(On,Gn);let t=[0,-br.z,br.y,0,-wr.z,wr.y,0,-Qr.z,Qr.y,br.z,0,-br.x,wr.z,0,-wr.x,Qr.z,0,-Qr.x,-br.y,br.x,0,-wr.y,wr.x,0,-Qr.y,Qr.x,0];return Nl(t,On,Bn,Gn,fa)?(ua.crossVectors(br,wr),t=[ua.x,ua.y,ua.z],Nl(t,On,Bn,Gn,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new P,new P,new P,new P,new P,new P,new P,new P],Xi=new P,ca=new ui,On=new P,Bn=new P,Gn=new P,br=new P,wr=new P,Qr=new P,os=new P,fa=new P,ua=new P,jr=new P,jp=[1,0,0,0,1,0,0,0,1];function Nl(r,e,t,i,n){for(let o=0,s=r.length-3;o<=s;o+=3){jr.fromArray(r,o);let a=n.x*Math.abs(jr.x)+n.y*Math.abs(jr.y)+n.z*Math.abs(jr.z),l=e.dot(jr),c=t.dot(jr),f=i.dot(jr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Gt=new P,ha=new J,em=0,Kt=class extends xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qs,this.updateRanges=[],this.gpuType=Lt,this.version=0,this._normalizationScale=e!==void 0?Cn(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ta(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ia(e,this.array)}};var en=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var tn=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var tm=new ui,ss=new P,Ul=new P,qi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tm.setFromPoints(e).getCenter(i);let n=0;for(let o=0,s=e.length;o<s;o++)n=Math.max(n,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ss,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(Ul)),this.expandByPoint(ss.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var im=0,Ni=new Ze,Fl=new dt,zn=new P,bi=new ui,as=new ui,$i=new P,da=new P,pa=new P,pt=class r extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?tn:en)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Oe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zn).negate(),this.translate(zn.x,zn.y,zn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,o=e.length;n<o;n++){let s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let o=t[i];bi.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,bi.min),pa.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];as.setFromBufferAttribute(a),this.morphTargetsRelative?(da.addVectors(bi.min,as.min),pa.addVectors(bi.max,as.max),bi.expandByPoint(da),bi.expandByPoint(pa)):(bi.expandByPoint(as.min),bi.expandByPoint(as.max))}bi.getCenter(i);let n=0;for(let o=0,s=e.count;o<s;o++)$i.fromBufferAttribute(e,o),n=Math.max(n,i.distanceToSquared($i));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)$i.fromBufferAttribute(a,c),l&&(zn.fromBufferAttribute(e,c),$i.add(zn)),n=Math.max(n,i.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,o=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new P,l[D]=new P;let f=new P,p=new P,h=new P,u=new J,g=new J,M=new J,d=new P,m=new P;function v(D,R,N){c[D]=c[R]=c[N]=1,f.fromBufferAttribute(i,D),p.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),u.fromBufferAttribute(o,D),g.fromBufferAttribute(o,R),M.fromBufferAttribute(o,N),p.sub(f),h.sub(f),g.sub(u),M.sub(u);let O=1/(g.x*M.y-M.x*g.y);isFinite(O)&&(d.copy(p).multiplyScalar(M.y).addScaledVector(h,-g.y).multiplyScalar(O),m.copy(h).multiplyScalar(g.x).addScaledVector(p,-M.x).multiplyScalar(O),a[D].add(d),a[R].add(d),a[N].add(d),l[D].add(m),l[R].add(m),l[N].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,R=A.length;D<R;++D){let N=A[D],O=N.start,U=N.count;for(let F=O,V=Math.min(e.count,O+U);F<V;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new P,C=new P,T=new P,x=new P;function E(D){T.fromBufferAttribute(n,D),x.copy(T);let R=a[D];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),C.crossVectors(x,R);let O=C.dot(l[D])<0?-1:1;s.setXYZW(D,y.x,y.y,y.z,O)}for(let D=0,R=i.count;D<R;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);let n=new P,o=new P,s=new P,a=new P,l=new P,c=new P,f=new P,p=new P;if(e)for(let h=0,u=e.count;h<u;h+=3){let g=e.getX(h+0),M=e.getX(h+1),d=e.getX(h+2);n.fromBufferAttribute(t,g),o.fromBufferAttribute(t,M),s.fromBufferAttribute(t,d),f.subVectors(s,o),p.subVectors(n,o),f.cross(p),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,d),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)n.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),f.subVectors(s,o),p.subVectors(n,o),f.cross(p),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$i.fromBufferAttribute(e,t),$i.normalize(),e.setXYZ(t,$i.x,$i.y,$i.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,p=a.normalized,h=new c.constructor(l.length*f),u=0,g=0;for(let M=0,d=l.length;M<d;M++){a.isInterleavedBufferAttribute?u=l[M]*a.data.stride+a.offset:u=l[M]*f;for(let m=0;m<f;m++)h[g++]=c[u++]}return new Kt(h,f,p)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let f=0,p=c.length;f<p;f++){let h=c[f],u=e(h,i);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,h=c.length;p<h;p++){let u=c[p];f.push(u.toJSON(e.data))}f.length>0&&(n[l]=f,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let f=n[c];this.setAttribute(c,f.clone(t))}let o=e.morphAttributes;for(let c in o){let f=[],p=o[c];for(let h=0,u=p.length;h<u;h++)f.push(p[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,f=s.length;c<f;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qs,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,o=this.stride;n<o;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Sf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=li()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var hi=new P,Hn=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?Cn(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Rn("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[n+o])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Rn("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[n+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ta(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ia(e,this.data.array)}};var Ol=new P,rm=new P,nm=new Oe,wi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Ol.subVectors(i,t).cross(rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Ol),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||nm.getNormalMatrix(e),n=this.coplanarPoint(Ol).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var om=0,_i=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=li(),this.name="",this.type="Material",this.blending=Mr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ds,this.blendDst=Is,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=n(e.textures),s=n(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new J().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let o=0;o!==n;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rn=class extends _i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Vn,cs=new P,kn=new P,Wn=new P,Xn=new J,fs=new J,Ef=new Ze,ma=new P,us=new P,ga=new P,vf=new J,Bl=new J,yf=new J,hs=class extends dt{constructor(e=new rn){if(super(),this.isSprite=!0,this.type="Sprite",Vn===void 0){Vn=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ls(t,5);Vn.setIndex([0,1,2,0,2,3]),Vn.setAttribute("position",new Hn(i,3,0,!1)),Vn.setAttribute("uv",new Hn(i,2,3,!1))}this.geometry=Vn,this.material=e,this.center=new J(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kn.setFromMatrixScale(this.matrixWorld),Ef.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kn.multiplyScalar(-Wn.z);let i=this.material.rotation,n,o;i!==0&&(o=Math.cos(i),n=Math.sin(i));let s=this.center;xa(ma.set(-.5,-.5,0),Wn,s,kn,n,o),xa(us.set(.5,-.5,0),Wn,s,kn,n,o),xa(ga.set(.5,.5,0),Wn,s,kn,n,o),vf.set(0,0),Bl.set(1,0),yf.set(1,1);let a=e.ray.intersectTriangle(ma,us,ga,!1,cs);if(a===null&&(xa(us.set(-.5,.5,0),Wn,s,kn,n,o),Bl.set(0,1),a=e.ray.intersectTriangle(ma,ga,us,!1,cs),a===null))return;let l=e.ray.origin.distanceTo(cs);l<e.near||l>e.far||t.push({distance:l,point:cs.clone(),uv:$r.getInterpolation(cs,ma,us,ga,vf,Bl,yf,new J),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function xa(r,e,t,i,n,o){Xn.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(fs.x=o*Xn.x-n*Xn.y,fs.y=n*Xn.x+o*Xn.y):fs.copy(Xn),r.copy(e),r.x+=fs.x,r.y+=fs.y,r.applyMatrix4(Ef)}var hr=new P,Gl=new P,_a=new P,Ma=new P,qn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Gl.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(Gl);let o=e.distanceTo(t)*.5,s=-this.direction.dot(_a),a=Ma.dot(this.direction),l=-Ma.dot(_a),c=Ma.lengthSq(),f=Math.abs(1-s*s),p,h,u,g;if(f>0)if(p=s*l-a,h=s*a-l,g=o*f,p>=0)if(h>=-g)if(h<=g){let M=1/f;p*=M,h*=M,u=p*(p+s*h+2*a)+h*(s*p+h+2*l)+c}else h=o,p=Math.max(0,-(s*h+a)),u=-p*p+h*(h+2*l)+c;else h=-o,p=Math.max(0,-(s*h+a)),u=-p*p+h*(h+2*l)+c;else h<=-g?(p=Math.max(0,-(-s*o+a)),h=p>0?-o:Math.min(Math.max(-o,-l),o),u=-p*p+h*(h+2*l)+c):h<=g?(p=0,h=Math.min(Math.max(-o,-l),o),u=h*(h+2*l)+c):(p=Math.max(0,-(s*o+a)),h=p>0?o:Math.min(Math.max(-o,-l),o),u=-p*p+h*(h+2*l)+c);else h=s>0?-o:o,p=Math.max(0,-(s*h+a)),u=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),n&&n.copy(Gl).addScaledVector(_a,h),u}intersectSphere(e,t){if(e.radius<0)return null;hr.subVectors(e.center,this.origin);let i=hr.dot(this.direction),n=hr.dot(hr)-i*i,o=e.radius*e.radius;if(n>o)return null;let s=Math.sqrt(o-n),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,o,s,a,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),f>=0?(o=(e.min.y-h.y)*f,s=(e.max.y-h.y)*f):(o=(e.max.y-h.y)*f,s=(e.min.y-h.y)*f),i>s||o>n||((o>i||isNaN(i))&&(i=o),(s<n||isNaN(n))&&(n=s),p>=0?(a=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,i,n,o){let s=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,p=e.x-s.x,h=e.y-s.y,u=e.z-s.z,g=t.x-s.x,M=t.y-s.y,d=t.z-s.z,m=i.x-s.x,v=i.y-s.y,A=i.z-s.z,y=Math.abs(l),C=Math.abs(c),T=Math.abs(f),x,E,D,R,N,O,U,F,V,Q,H,ee;if(y>=C&&y>=T?(D=l,O=p,V=g,ee=m,l>=0?(x=c,E=f,R=h,N=u,U=M,F=d,Q=v,H=A):(x=f,E=c,R=u,N=h,U=d,F=M,Q=A,H=v)):C>=T?(D=c,O=h,V=M,ee=v,c>=0?(x=f,E=l,R=u,N=p,U=d,F=g,Q=A,H=m):(x=l,E=f,R=p,N=u,U=g,F=d,Q=m,H=A)):(D=f,O=u,V=d,ee=A,f>=0?(x=l,E=c,R=p,N=h,U=g,F=M,Q=m,H=v):(x=c,E=l,R=h,N=p,U=M,F=g,Q=v,H=m)),D===0)return null;let W=x/D,j=E/D,pe=1/D,be=R-W*O,je=N-j*O,ne=U-W*V,Me=F-j*V,Ce=Q-W*ee,Be=H-j*ee,me=Ce*Me-Be*ne,Fe=be*Be-je*Ce,gt=ne*je-Me*be;if(n){if(me<0||Fe<0||gt<0)return null}else if((me<0||Fe<0||gt<0)&&(me>0||Fe>0||gt>0))return null;let Ke=me+Fe+gt;if(Ke===0)return null;let ut=pe*(me*O+Fe*V+gt*ee);return(Ke>0?ut<0:ut>0)?null:this.at(ut/Ke,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var dr=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tf=new Ze,nn=new qn,Sa=new qi,Af=new P,va=new P,ya=new P,Ea=new P,bf=new P,wf=new P,Rf=new P,Ta=new J,Aa=new J,ba=new J,zl=new mt,wa=new mt,Cf=new P,Ra=new P,bt=class extends dt{constructor(e=new pt,t=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=n.length;o<s;o++){let a=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,o=n.attributes[e],s=n.morphAttributes[e],a=n.morphTargetsRelative;i.fromBufferAttribute(o,t);let l=this.morphTargetInfluences;if(s&&l){wa.setScalar(0);for(let c=0,f=s.length;c<f;c++){let p=l[c];p!==0&&(zl.fromBufferAttribute(s[c],t),a?wa.addScaledVector(zl,p):wa.addScaledVector(zl.sub(i),p))}i.add(wa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(o),nn.copy(e.ray).recast(e.near),!(Sa.containsPoint(nn.origin)===!1&&(nn.intersectSphere(Sa,Af)===null||nn.origin.distanceToSquared(Af)>(e.far-e.near)**2))&&(Tf.copy(o).invert(),nn.copy(e.ray).applyMatrix4(Tf),!(i.boundingBox!==null&&nn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nn)))}_computeIntersections(e,t,i){let n,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,p=o.attributes.normal,h=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,M=h.length;g<M;g++){let d=h[g],m=s[d.materialIndex],v=Math.max(d.start,u.start),A=Math.min(a.count,Math.min(d.start+d.count,u.start+u.count));for(let y=v,C=A;y<C;y+=3){let T=a.getX(y),x=a.getX(y+1),E=a.getX(y+2);n=Ca(this,m,e,i,c,f,p,T,x,E),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=d.materialIndex,t.push(n))}}else{let g=Math.max(0,u.start),M=Math.min(a.count,u.start+u.count);for(let d=g,m=M;d<m;d+=3){let v=a.getX(d),A=a.getX(d+1),y=a.getX(d+2);n=Ca(this,s,e,i,c,f,p,v,A,y),n&&(n.faceIndex=Math.floor(d/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,M=h.length;g<M;g++){let d=h[g],m=s[d.materialIndex],v=Math.max(d.start,u.start),A=Math.min(l.count,Math.min(d.start+d.count,u.start+u.count));for(let y=v,C=A;y<C;y+=3){let T=y,x=y+1,E=y+2;n=Ca(this,m,e,i,c,f,p,T,x,E),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=d.materialIndex,t.push(n))}}else{let g=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let d=g,m=M;d<m;d+=3){let v=d,A=d+1,y=d+2;n=Ca(this,s,e,i,c,f,p,v,A,y),n&&(n.faceIndex=Math.floor(d/3),t.push(n))}}}};function sm(r,e,t,i,n,o,s,a){let l;if(e.side===wt?l=i.intersectTriangle(s,o,n,!0,a):l=i.intersectTriangle(n,o,s,e.side===Li,a),l===null)return null;Ra.copy(a),Ra.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ra);return c<t.near||c>t.far?null:{distance:c,point:Ra.clone(),object:r}}function Ca(r,e,t,i,n,o,s,a,l,c){r.getVertexAttribute("position",a,va),r.getVertexAttribute("position",l,ya),r.getVertexAttribute("position",c,Ea);let f=sm(r,e,t,i,va,ya,Ea,Cf);if(f){let p=new P;$r.getBarycoord(Cf,va,ya,Ea,p),n&&(r.getVertexAttribute("uv",a,Ta),r.getVertexAttribute("uv",l,Aa),r.getVertexAttribute("uv",c,ba),f.uv=new J().addScaledVector(Ta,p.x).addScaledVector(Aa,p.y).addScaledVector(ba,p.z)),o&&(r.getVertexAttribute("uv1",a,Ta),r.getVertexAttribute("uv1",l,Aa),r.getVertexAttribute("uv1",c,ba),f.uv1=new J().addScaledVector(Ta,p.x).addScaledVector(Aa,p.y).addScaledVector(ba,p.z)),s&&(r.getVertexAttribute("normal",a,bf),r.getVertexAttribute("normal",l,wf),r.getVertexAttribute("normal",c,Rf),f.normal=new P().addScaledVector(bf,p.x).addScaledVector(wf,p.y).addScaledVector(Rf,p.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new P,materialIndex:0};$r.getNormal(va,ya,Ea,h.normal),f.face=h,f.barycoord=p}return f}var Yn=class extends Ut{constructor(e=null,t=1,i=1,n,o,s,a,l,c=Mt,f=Mt,p,h){super(null,s,a,l,c,f,n,o,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends Kt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Jn=new Ze,Pf=new Ze,Pa=[],Lf=new ui,am=new Ze,ds=new bt,ps=new qi,Rr=class extends bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jn),Lf.copy(e.boundingBox).applyMatrix4(Jn),this.boundingBox.union(Lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jn),ps.copy(e.boundingSphere).applyMatrix4(Jn),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(i),e.ray.intersectsSphere(ps)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,Jn),Pf.multiplyMatrices(i,Jn),ds.matrixWorld=Pf,ds.raycast(e,Pa);for(let s=0,a=Pa.length;s<a;s++){let l=Pa[s];l.instanceId=o,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(n*this.count),n,this.count,_n,Lt));let o=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let a=this.geometry.morphTargetsRelative?1:1-s,l=n*e;return o[l]=a,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}};var on=new qi,lm=new J(.5,.5),La=new P,Yi=class{constructor(e=new wi,t=new wi,i=new wi,n=new wi,o=new wi,s=new wi){this.planes=[e,t,i,n,o,s]}set(e,t,i,n,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zt,i=!1){let n=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],f=o[4],p=o[5],h=o[6],u=o[7],g=o[8],M=o[9],d=o[10],m=o[11],v=o[12],A=o[13],y=o[14],C=o[15];if(n[0].setComponents(c-s,u-f,m-g,C-v).normalize(),n[1].setComponents(c+s,u+f,m+g,C+v).normalize(),n[2].setComponents(c+a,u+p,m+M,C+A).normalize(),n[3].setComponents(c-a,u-p,m-M,C-A).normalize(),i)n[4].setComponents(l,h,d,y).normalize(),n[5].setComponents(c-l,u-h,m-d,C-y).normalize();else if(n[4].setComponents(c-l,u-h,m-d,C-y).normalize(),t===Zt)n[5].setComponents(c+l,u+h,m+d,C+y).normalize();else if(t===ar)n[5].setComponents(l,h,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(on)}intersectsSprite(e){on.center.set(0,0,0);let t=lm.distanceTo(e.center);return on.radius=.7071067811865476+t,on.applyMatrix4(e.matrixWorld),this.intersectsSphere(on)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(La.x=n.normal.x>0?e.max.x:e.min.x,La.y=n.normal.y>0?e.max.y:e.min.y,La.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Df=new Ze,Da=class r{constructor(){this.coordinateSystem=Zt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let o=t[n];Df.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[n]===void 0&&(i[n]=new Yi),i[n].setFromProjectionMatrix(Df,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Yi),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Kn=class extends Ut{constructor(e=[],t=ai,i,n,o,s,a,l,c,f){super(e,t,i,n,o,s,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ms=class extends Ut{constructor(e,t,i,n,o,s,a,l,c){super(e,t,i,n,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Ut{constructor(e,t,i=ei,n,o,s,a=Mt,l=Mt,c,f=Ei,p=1){if(f!==Ei&&f!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,n,o,s,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var $n=class extends Zi{constructor(e,t=ei,i=ai,n,o,s=Mt,a=Mt,l,c=Ei){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,n,o,s,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var Qi=class r extends pt{constructor(e=1,t=1,i=1,n=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:o,depthSegments:s};let a=this;n=Math.floor(n),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],f=[],p=[],h=0,u=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,n,s,2),g("x","z","y",1,-1,e,i,-t,n,s,3),g("x","y","z",1,-1,e,t,i,n,o,4),g("x","y","z",-1,-1,e,t,-i,n,o,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2));function g(M,d,m,v,A,y,C,T,x,E,D){let R=y/x,N=C/E,O=y/2,U=C/2,F=T/2,V=x+1,Q=E+1,H=0,ee=0,W=new P;for(let j=0;j<Q;j++){let pe=j*N-U;for(let be=0;be<V;be++){let je=be*R-O;W[M]=je*v,W[d]=pe*A,W[m]=F,c.push(W.x,W.y,W.z),W[M]=0,W[d]=0,W[m]=T>0?1:-1,f.push(W.x,W.y,W.z),p.push(be/x),p.push(1-j/E),H+=1}}for(let j=0;j<E;j++)for(let pe=0;pe<x;pe++){let be=h+pe+V*j,je=h+pe+V*(j+1),ne=h+(pe+1)+V*(j+1),Me=h+(pe+1)+V*j;l.push(be,je,Me),l.push(je,ne,Me),ee+=6}a.addGroup(u,ee,D),u+=ee,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ia=class r extends pt{constructor(e=1,t=1,i=4,n=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),o=Math.max(1,Math.floor(o));let s=[],a=[],l=[],c=[],f=t/2,p=Math.PI/2*e,h=t,u=2*p+h,g=i*2+o,M=n+1,d=new P,m=new P;for(let v=0;v<=g;v++){let A=0,y=0,C=0,T=0;if(v<=i){let D=v/i,R=D*Math.PI/2;y=-f-e*Math.cos(R),C=e*Math.sin(R),T=-e*Math.cos(R),A=D*p}else if(v<=i+o){let D=(v-i)/o;y=-f+D*t,C=e,T=0,A=p+D*h}else{let D=(v-i-o)/i,R=D*Math.PI/2;y=f+e*Math.sin(R),C=e*Math.cos(R),T=e*Math.sin(R),A=p+h+D*p}let x=Math.max(0,Math.min(1,A/u)),E=0;v===0?E=-.5/n:v===g&&(E=.5/n);for(let D=0;D<=n;D++){let R=D/n,N=R*Math.PI*2,O=Math.sin(N),U=Math.cos(N);m.x=-C*U,m.y=y,m.z=C*O,a.push(m.x,m.y,m.z),d.set(-C*U,T,C*O),d.normalize(),l.push(d.x,d.y,d.z),c.push(R+E,x)}if(v>0){let D=(v-1)*M;for(let R=0;R<n;R++){let N=D+R,O=D+R+1,U=v*M+R,F=v*M+R+1;s.push(N,O,U),s.push(O,F,U)}}}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Qn=class r extends pt{constructor(e=1,t=1,i=1,n=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),o=Math.floor(o);let f=[],p=[],h=[],u=[],g=0,M=[],d=i/2,m=0;v(),s===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function v(){let y=new P,C=new P,T=0,x=(t-e)/i;for(let E=0;E<=o;E++){let D=[],R=E/o,N=R*(t-e)+e;for(let O=0;O<=n;O++){let U=O/n,F=U*l+a,V=Math.sin(F),Q=Math.cos(F);C.x=N*V,C.y=-R*i+d,C.z=N*Q,p.push(C.x,C.y,C.z),y.set(V,x,Q).normalize(),h.push(y.x,y.y,y.z),u.push(U,1-R),D.push(g++)}M.push(D)}for(let E=0;E<n;E++)for(let D=0;D<o;D++){let R=M[D][E],N=M[D+1][E],O=M[D+1][E+1],U=M[D][E+1];(e>0||D!==0)&&(f.push(R,N,U),T+=3),(t>0||D!==o-1)&&(f.push(N,O,U),T+=3)}c.addGroup(m,T,0),m+=T}function A(y){let C=g,T=new J,x=new P,E=0,D=y===!0?e:t,R=y===!0?1:-1;for(let O=1;O<=n;O++)p.push(0,d*R,0),h.push(0,R,0),u.push(.5,.5),g++;let N=g;for(let O=0;O<=n;O++){let F=O/n*l+a,V=Math.cos(F),Q=Math.sin(F);x.x=D*Q,x.y=d*R,x.z=D*V,p.push(x.x,x.y,x.z),h.push(0,R,0),T.x=V*.5+.5,T.y=Q*.5*R+.5,u.push(T.x,T.y),g++}for(let O=0;O<n;O++){let U=C+O,F=N+O;y===!0?f.push(F,F+1,U):f.push(F+1,F,U),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pr={};Vp(Pr,{ArcCurve:()=>Na,CatmullRomCurve3:()=>jn,CubicBezierCurve:()=>eo,CubicBezierCurve3:()=>Ua,EllipseCurve:()=>Cr,LineCurve:()=>to,LineCurve3:()=>Fa,QuadraticBezierCurve:()=>io,QuadraticBezierCurve3:()=>ro,SplineCurve:()=>no});var Dt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(n),t.push(o),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-s,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===s)return n/(o-1);let f=i[n],h=i[n+1]-f,u=(s-f)/h;return(n+u)/(o-1)}getTangent(e,t){let n=e-1e-4,o=e+1e-4;n<0&&(n=0),o>1&&(o=1);let s=this.getPoint(n),a=this.getPoint(o),l=t||(s.isVector2?new J:new P);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,n=[],o=[],s=[],a=new P,l=new Ze;for(let u=0;u<=e;u++){let g=u/e;n[u]=this.getTangentAt(g,new P)}o[0]=new P,s[0]=new P;let c=Number.MAX_VALUE,f=Math.abs(n[0].x),p=Math.abs(n[0].y),h=Math.abs(n[0].z);f<=c&&(c=f,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),o[0].crossVectors(n[0],a),s[0].crossVectors(n[0],o[0]);for(let u=1;u<=e;u++){if(o[u]=o[u-1].clone(),s[u]=s[u-1].clone(),a.crossVectors(n[u-1],n[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(n[u-1].dot(n[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(a,g))}s[u].crossVectors(n[u],o[u])}if(t===!0){let u=Math.acos(Ye(o[0].dot(o[e]),-1,1));u/=e,n[0].dot(a.crossVectors(o[0],o[e]))>0&&(u=-u);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(n[g],u*g)),s[g].crossVectors(n[g],o[g])}return{tangents:n,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};var Cr=class extends Dt{constructor(e=0,t=0,i=1,n=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new J){let i=t,n=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=n;for(;o>n;)o-=n;o<Number.EPSILON&&(s?o=0:o=n),this.aClockwise===!0&&!s&&(o===n?o=-n:o=o-n);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*p+this.aX,c=h*p+u*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var Na=class extends Cr{constructor(e,t,i,n,o,s){super(e,t,i,i,n,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let r=0,e=0,t=0,i=0;function n(o,s,a,l){r=o,e=a,t=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){n(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,f,p){let h=(s-o)/c-(a-o)/(c+f)+(a-s)/f,u=(a-s)/f-(l-s)/(f+p)+(l-a)/p;h*=f,u*=f,n(s,a,h,u)},calc:function(o){let s=o*o,a=s*o;return r+e*o+t*s+i*a}}}var If=new P,Nf=new P,Hl=new Wl,Vl=new Wl,kl=new Wl,jn=class extends Dt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new P){let i=t,n=this.points,o=n.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,f;this.closed||a>0?c=n[(a-1)%o]:(Nf.subVectors(n[0],n[1]).add(n[0]),c=Nf);let p=n[a%o],h=n[(a+1)%o];if(this.closed||a+2<o?f=n[(a+2)%o]:(If.subVectors(n[o-1],n[o-2]).add(n[o-1]),f=If),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),u),M=Math.pow(p.distanceToSquared(h),u),d=Math.pow(h.distanceToSquared(f),u);M<1e-4&&(M=1),g<1e-4&&(g=M),d<1e-4&&(d=M),Hl.initNonuniformCatmullRom(c.x,p.x,h.x,f.x,g,M,d),Vl.initNonuniformCatmullRom(c.y,p.y,h.y,f.y,g,M,d),kl.initNonuniformCatmullRom(c.z,p.z,h.z,f.z,g,M,d)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,p.x,h.x,f.x,this.tension),Vl.initCatmullRom(c.y,p.y,h.y,f.y,this.tension),kl.initCatmullRom(c.z,p.z,h.z,f.z,this.tension));return i.set(Hl.calc(l),Vl.calc(l),kl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xl(r,e,t,i,n){let o=(i-e)*.5,s=(n-t)*.5,a=r*r,l=r*a;return(2*t-2*i+o+s)*l+(-3*t+3*i-2*o-s)*a+o*r+t}function cm(r,e){let t=1-r;return t*t*e}function fm(r,e){return 2*(1-r)*r*e}function um(r,e){return r*r*e}function sn(r,e,t,i){return cm(r,e)+fm(r,t)+um(r,i)}function hm(r,e){let t=1-r;return t*t*t*e}function dm(r,e){let t=1-r;return 3*t*t*r*e}function pm(r,e){return 3*(1-r)*r*r*e}function mm(r,e){return r*r*r*e}function an(r,e,t,i,n){return hm(r,e)+dm(r,t)+pm(r,i)+mm(r,n)}var eo=class extends Dt{constructor(e=new J,t=new J,i=new J,n=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new J){let i=t,n=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(an(e,n.x,o.x,s.x,a.x),an(e,n.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Ua=class extends Dt{constructor(e=new P,t=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new P){let i=t,n=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(an(e,n.x,o.x,s.x,a.x),an(e,n.y,o.y,s.y,a.y),an(e,n.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var to=class extends Dt{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new J){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Fa=class extends Dt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var io=class extends Dt{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){let i=t,n=this.v0,o=this.v1,s=this.v2;return i.set(sn(e,n.x,o.x,s.x),sn(e,n.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var ro=class extends Dt{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,n=this.v0,o=this.v1,s=this.v2;return i.set(sn(e,n.x,o.x,s.x),sn(e,n.y,o.y,s.y),sn(e,n.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var no=class extends Dt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new J){let i=t,n=this.points,o=(n.length-1)*e,s=Math.floor(o),a=o-s,l=n[s===0?s:s-1],c=n[s],f=n[s>n.length-2?n.length-1:s+1],p=n[s>n.length-3?n.length-1:s+2];return i.set(Xl(a,l.x,c.x,f.x,p.x),Xl(a,l.y,c.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this}};var Oa=class extends Dt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pr[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),o=0;for(;o<n.length;){if(n[o]>=i){let s=n[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-s/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,o=this.curves;n<o.length;n++){let s=o[n],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Pr[n.type]().fromJSON(n))}return this.cacheLengths=null,this}};var Lr=class extends Oa{constructor(e){super(),this.type="Path",this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new to(this.currentPoint.clone(),new J(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let o=new io(this.currentPoint.clone(),new J(e,t),new J(i,n));return this.curves.push(o),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,o,s){let a=new eo(this.currentPoint.clone(),new J(e,t),new J(i,n),new J(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new no(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,o,s){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,n,o,s),this}absarc(e,t,i,n,o,s){return this.absellipse(e,t,i,i,n,o,s),this}ellipse(e,t,i,n,o,s,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,n,o,s,a,l),this}absellipse(e,t,i,n,o,s,a,l){let c=new Cr(e,t,i,n,o,s,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Dr=class extends Lr{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Lr().fromJSON(n))}return this}};function Zl(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,o=Ff(r,0,n,t,!0),s=[];if(!o||o.next===o.prev)return s;let a,l,c;if(i&&(o=Sm(r,e,o,t)),r.length>80*t){a=r[0],l=r[1];let f=a,p=l;for(let h=t;h<n;h+=t){let u=r[h],g=r[h+1];u<a&&(a=u),g<l&&(l=g),u>f&&(f=u),g>p&&(p=g)}c=Math.max(f-a,p-l),c=c!==0?32767/c:0}return xs(o,s,t,a,l,c,0),s}function Ff(r,e,t,i,n){let o;if(n===Lm(r,e,t,i)>0)for(let s=e;s<t;s+=i)o=Uf(s/i|0,r[s],r[s+1],o);else for(let s=t-i;s>=e;s-=i)o=Uf(s/i|0,r[s],r[s+1],o);return o&&oo(o,o.next)&&(Ms(o),o=o.next),o}function ln(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(oo(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Ms(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xs(r,e,t,i,n,o,s){if(!r)return;!s&&o&&Am(r,i,n,o);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(o?xm(r,i,n,o):gm(r)){e.push(l.i,r.i,c.i),Ms(r),r=c.next,a=c.next;continue}if(r=c,r===a){s?s===1?(r=_m(ln(r),e),xs(r,e,t,i,n,o,2)):s===2&&Mm(r,e,t,i,n,o):xs(ln(r),e,t,i,n,o,1);break}}}function gm(r){let e=r.prev,t=r,i=r.next;if(Rt(e,t,i)>=0)return!1;let n=e.x,o=t.x,s=i.x,a=e.y,l=t.y,c=i.y,f=Math.min(n,o,s),p=Math.min(a,l,c),h=Math.max(n,o,s),u=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=h&&g.y>=p&&g.y<=u&&gs(n,a,o,l,s,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xm(r,e,t,i){let n=r.prev,o=r,s=r.next;if(Rt(n,o,s)>=0)return!1;let a=n.x,l=o.x,c=s.x,f=n.y,p=o.y,h=s.y,u=Math.min(a,l,c),g=Math.min(f,p,h),M=Math.max(a,l,c),d=Math.max(f,p,h),m=ql(u,g,e,t,i),v=ql(M,d,e,t,i),A=r.prevZ,y=r.nextZ;for(;A&&A.z>=m&&y&&y.z<=v;){if(A.x>=u&&A.x<=M&&A.y>=g&&A.y<=d&&A!==n&&A!==s&&gs(a,f,l,p,c,h,A.x,A.y)&&Rt(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=u&&y.x<=M&&y.y>=g&&y.y<=d&&y!==n&&y!==s&&gs(a,f,l,p,c,h,y.x,y.y)&&Rt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=m;){if(A.x>=u&&A.x<=M&&A.y>=g&&A.y<=d&&A!==n&&A!==s&&gs(a,f,l,p,c,h,A.x,A.y)&&Rt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=M&&y.y>=g&&y.y<=d&&y!==n&&y!==s&&gs(a,f,l,p,c,h,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _m(r,e){let t=r;do{let i=t.prev,n=t.next.next;!oo(i,n)&&Bf(i,t,t.next,n)&&_s(i,n)&&_s(n,i)&&(e.push(i.i,t.i,n.i),Ms(t),Ms(t.next),t=r=n),t=t.next}while(t!==r);return ln(t)}function Mm(r,e,t,i,n,o){let s=r;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&Rm(s,a)){let l=Gf(s,a);s=ln(s,s.next),l=ln(l,l.next),xs(s,e,t,i,n,o,0),xs(l,e,t,i,n,o,0);return}a=a.next}s=s.next}while(s!==r)}function Sm(r,e,t,i){let n=[];for(let o=0,s=e.length;o<s;o++){let a=e[o]*i,l=o<s-1?e[o+1]*i:r.length,c=Ff(r,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(wm(c))}n.sort(vm);for(let o=0;o<n.length;o++)t=ym(n[o],t);return t}function vm(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function ym(r,e){let t=Em(r,e);if(!t)return e;let i=Gf(t,r);return ln(i,i.next),ln(t,t.next)}function Em(r,e){let t=e,i=r.x,n=r.y,o=-1/0,s;if(oo(r,t))return t;do{if(oo(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let p=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>o&&(o=p,s=t.x<t.next.x?t:t.next,p===i))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0;t=s;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Of(n<c?i:o,n,l,c,n<c?o:i,n,t.x,t.y)){let p=Math.abs(n-t.y)/(i-t.x);_s(t,r)&&(p<f||p===f&&(t.x>s.x||t.x===s.x&&Tm(s,t)))&&(s=t,f=p)}t=t.next}while(t!==a);return s}function Tm(r,e){return Rt(r.prev,r,e.prev)<0&&Rt(e.next,r,r.next)<0}function Am(r,e,t,i){let n=r;do n.z===0&&(n.z=ql(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,bm(n)}function bm(r){let e,t=1;do{let i=r,n;r=null;let o=null;for(e=0;i;){e++;let s=i,a=0;for(let c=0;c<t&&(a++,s=s.nextZ,!!s);c++);let l=t;for(;a>0||l>0&&s;)a!==0&&(l===0||!s||i.z<=s.z)?(n=i,i=i.nextZ,a--):(n=s,s=s.nextZ,l--),o?o.nextZ=n:r=n,n.prevZ=o,o=n;i=s}o.nextZ=null,t*=2}while(e>1);return r}function ql(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function wm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Of(r,e,t,i,n,o,s,a){return(n-s)*(e-a)>=(r-s)*(o-a)&&(r-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(o-a)>=(n-s)*(i-a)}function gs(r,e,t,i,n,o,s,a){return!(r===s&&e===a)&&Of(r,e,t,i,n,o,s,a)}function Rm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Cm(r,e)&&(_s(r,e)&&_s(e,r)&&Pm(r,e)&&(Rt(r.prev,r,e.prev)||Rt(r,e.prev,e))||oo(r,e)&&Rt(r.prev,r,r.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function oo(r,e){return r.x===e.x&&r.y===e.y}function Bf(r,e,t,i){let n=Ga(Rt(r,e,t)),o=Ga(Rt(r,e,i)),s=Ga(Rt(t,i,r)),a=Ga(Rt(t,i,e));return!!(n!==o&&s!==a||n===0&&Ba(r,t,e)||o===0&&Ba(r,i,e)||s===0&&Ba(t,r,i)||a===0&&Ba(t,e,i))}function Ba(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ga(r){return r>0?1:r<0?-1:0}function Cm(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Bf(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function _s(r,e){return Rt(r.prev,r,r.next)<0?Rt(r,e,r.next)>=0&&Rt(r,r.prev,e)>=0:Rt(r,e,r.prev)<0||Rt(r,r.next,e)<0}function Pm(r,e){let t=r,i=!1,n=(r.x+e.x)/2,o=(r.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&n<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Gf(r,e){let t=Yl(r.i,r.x,r.y),i=Yl(e.i,e.x,e.y),n=r.next,o=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function Uf(r,e,t,i){let n=Yl(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ms(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Yl(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lm(r,e,t,i){let n=0;for(let o=e,s=t-i;o<t;o+=i)n+=(r[s]-r[o])*(r[o+1]+r[s+1]),s=o;return n}var za=class{static triangulate(e,t,i=2){return Zl(e,t,i)}};var cn=class r{static area(e){let t=e.length,i=0;for(let n=t-1,o=0;o<t;n=o++)i+=e[n].x*e[o].y-e[o].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],o=[];zf(e),Hf(i,e);let s=e.length;t.forEach(zf);for(let l=0;l<t.length;l++)n.push(s),s+=t[l].length,Hf(i,t[l]);let a=za.triangulate(i,n);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function zf(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Hf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Ss=class r extends pt{constructor(e=new Dr([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];s(c)}this.setAttribute("position",new Je(n,3)),this.setAttribute("uv",new Je(o,2)),this.computeVertexNormals();function s(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Dm,A,y=!1,C,T,x,E;if(m){A=m.getSpacedPoints(f),y=!0,h=!1;let se=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(f,se),T=new P,x=new P,E=new P}h||(d=0,u=0,g=0,M=0);let D=a.extractPoints(c),R=D.shape,N=D.holes;!cn.isClockWise(R)&&(R=R.reverse());for(let se=0,ce=N.length;se<ce;se++){let ae=N[se];cn.isClockWise(ae)&&(N[se]=ae.reverse())}function U(se){let ae=10000000000000001e-36,ye=se[0];for(let ue=1;ue<=se.length;ue++){let ke=ue%se.length,Ie=se[ke],it=Ie.x-ye.x,rt=Ie.y-ye.y,st=it*it+rt*rt,w=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(ye.x),Math.abs(ye.y)),xt=ae*w*w;if(st<=xt){se.splice(ke,1),ue--;continue}ye=Ie}}U(R),N.forEach(U);let F=N.length,V=R;for(let se=0;se<F;se++){let ce=N[se];R=R.concat(ce)}function Q(se,ce,ae){return ce||$e("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ce,ae)}let H=R.length;function ee(se,ce,ae){let ye,ue,ke,Ie=se.x-ce.x,it=se.y-ce.y,rt=ae.x-se.x,st=ae.y-se.y,w=Ie*Ie+it*it,xt=Ie*st-it*rt;if(Math.abs(xt)>Number.EPSILON){let et=Math.sqrt(w),Xe=Math.sqrt(rt*rt+st*st),oe=ce.x-it/et,Ct=ce.y+Ie/et,ze=ae.x-st/Xe,qe=ae.y+rt/Xe,b=((ze-oe)*st-(qe-Ct)*rt)/(Ie*st-it*rt);ye=oe+Ie*b-se.x,ue=Ct+it*b-se.y;let _=ye*ye+ue*ue;if(_<=2)return new J(ye,ue);ke=Math.sqrt(_/2)}else{let et=!1;Ie>Number.EPSILON?rt>Number.EPSILON&&(et=!0):Ie<-Number.EPSILON?rt<-Number.EPSILON&&(et=!0):Math.sign(it)===Math.sign(st)&&(et=!0),et?(ye=-it,ue=Ie,ke=Math.sqrt(w)):(ye=Ie,ue=it,ke=Math.sqrt(w/2))}return new J(ye/ke,ue/ke)}let W=[];for(let se=0,ce=V.length,ae=ce-1,ye=se+1;se<ce;se++,ae++,ye++)ae===ce&&(ae=0),ye===ce&&(ye=0),W[se]=ee(V[se],V[ae],V[ye]);let j=[],pe,be=W.concat();for(let se=0,ce=F;se<ce;se++){let ae=N[se];pe=[];for(let ye=0,ue=ae.length,ke=ue-1,Ie=ye+1;ye<ue;ye++,ke++,Ie++)ke===ue&&(ke=0),Ie===ue&&(Ie=0),pe[ye]=ee(ae[ye],ae[ke],ae[Ie]);j.push(pe),be=be.concat(pe)}let je;if(d===0)je=cn.triangulateShape(V,N);else{let se=[],ce=[];for(let ae=0;ae<d;ae++){let ye=ae/d,ue=u*Math.cos(ye*Math.PI/2),ke=g*Math.sin(ye*Math.PI/2)+M;for(let Ie=0,it=V.length;Ie<it;Ie++){let rt=Q(V[Ie],W[Ie],ke);Fe(rt.x,rt.y,-ue),ye===0&&se.push(rt)}for(let Ie=0,it=F;Ie<it;Ie++){let rt=N[Ie];pe=j[Ie];let st=[];for(let w=0,xt=rt.length;w<xt;w++){let et=Q(rt[w],pe[w],ke);Fe(et.x,et.y,-ue),ye===0&&st.push(et)}ye===0&&ce.push(st)}}je=cn.triangulateShape(se,ce)}let ne=je.length,Me=g+M;for(let se=0;se<H;se++){let ce=h?Q(R[se],be[se],Me):R[se];y?(x.copy(C.normals[0]).multiplyScalar(ce.x),T.copy(C.binormals[0]).multiplyScalar(ce.y),E.copy(A[0]).add(x).add(T),Fe(E.x,E.y,E.z)):Fe(ce.x,ce.y,0)}for(let se=1;se<=f;se++)for(let ce=0;ce<H;ce++){let ae=h?Q(R[ce],be[ce],Me):R[ce];y?(x.copy(C.normals[se]).multiplyScalar(ae.x),T.copy(C.binormals[se]).multiplyScalar(ae.y),E.copy(A[se]).add(x).add(T),Fe(E.x,E.y,E.z)):Fe(ae.x,ae.y,p/f*se)}for(let se=d-1;se>=0;se--){let ce=se/d,ae=u*Math.cos(ce*Math.PI/2),ye=g*Math.sin(ce*Math.PI/2)+M;for(let ue=0,ke=V.length;ue<ke;ue++){let Ie=Q(V[ue],W[ue],ye);Fe(Ie.x,Ie.y,p+ae)}for(let ue=0,ke=N.length;ue<ke;ue++){let Ie=N[ue];pe=j[ue];for(let it=0,rt=Ie.length;it<rt;it++){let st=Q(Ie[it],pe[it],ye);y?Fe(st.x,st.y+A[f-1].y,A[f-1].x+ae):Fe(st.x,st.y,p+ae)}}}Ce(),Be();function Ce(){let se=n.length/3;if(h){let ce=0,ae=H*ce;for(let ye=0;ye<ne;ye++){let ue=je[ye];gt(ue[2]+ae,ue[1]+ae,ue[0]+ae)}ce=f+d*2,ae=H*ce;for(let ye=0;ye<ne;ye++){let ue=je[ye];gt(ue[0]+ae,ue[1]+ae,ue[2]+ae)}}else{for(let ce=0;ce<ne;ce++){let ae=je[ce];gt(ae[2],ae[1],ae[0])}for(let ce=0;ce<ne;ce++){let ae=je[ce];gt(ae[0]+H*f,ae[1]+H*f,ae[2]+H*f)}}i.addGroup(se,n.length/3-se,0)}function Be(){let se=n.length/3,ce=0;me(V,ce),ce+=V.length;for(let ae=0,ye=N.length;ae<ye;ae++){let ue=N[ae];me(ue,ce),ce+=ue.length}i.addGroup(se,n.length/3-se,1)}function me(se,ce){let ae=se.length;for(;--ae>=0;){let ye=ae,ue=ae-1;ue<0&&(ue=se.length-1);for(let ke=0,Ie=f+d*2;ke<Ie;ke++){let it=H*ke,rt=H*(ke+1),st=ce+ye+it,w=ce+ue+it,xt=ce+ue+rt,et=ce+ye+rt;Ke(st,w,xt,et)}}}function Fe(se,ce,ae){l.push(se),l.push(ce),l.push(ae)}function gt(se,ce,ae){ut(se),ut(ce),ut(ae);let ye=n.length/3,ue=v.generateTopUV(i,n,ye-3,ye-2,ye-1);St(ue[0]),St(ue[1]),St(ue[2])}function Ke(se,ce,ae,ye){ut(se),ut(ce),ut(ye),ut(ce),ut(ae),ut(ye);let ue=n.length/3,ke=v.generateSideWallUV(i,n,ue-6,ue-3,ue-2,ue-1);St(ke[0]),St(ke[1]),St(ke[3]),St(ke[1]),St(ke[2]),St(ke[3])}function ut(se){n.push(l[se*3+0]),n.push(l[se*3+1]),n.push(l[se*3+2])}function St(se){o.push(se.x),o.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Im(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,s=e.shapes.length;o<s;o++){let a=t[e.shapes[o]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Pr[n.type]().fromJSON(n)),new r(i,e.options)}},Dm={generateTopUV:function(r,e,t,i,n){let o=e[t*3],s=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[n*3],f=e[n*3+1];return[new J(o,s),new J(a,l),new J(c,f)]},generateSideWallUV:function(r,e,t,i,n,o){let s=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],p=e[i*3+2],h=e[n*3],u=e[n*3+1],g=e[n*3+2],M=e[o*3],d=e[o*3+1],m=e[o*3+2];return Math.abs(a-f)<Math.abs(s-c)?[new J(s,1-l),new J(c,1-p),new J(h,1-g),new J(M,1-m)]:[new J(a,1-l),new J(f,1-p),new J(u,1-g),new J(d,1-m)]}};function Im(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let o=r[i];t.shapes.push(o.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ha=class r extends pt{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ye(n,0,Math.PI*2);let o=[],s=[],a=[],l=[],c=[],f=1/t,p=new P,h=new J,u=new P,g=new P,M=new P,d=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-d,u.z=m*0,M.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-d,u.z=m*0,g.copy(u),u.x+=M.x,u.y+=M.y,u.z+=M.z,u.normalize(),l.push(u.x,u.y,u.z),M.copy(g)}for(let v=0;v<=t;v++){let A=i+v*f*n,y=Math.sin(A),C=Math.cos(A);for(let T=0;T<=e.length-1;T++){p.x=e[T].x*y,p.y=e[T].y,p.z=e[T].x*C,s.push(p.x,p.y,p.z),h.x=v/t,h.y=T/(e.length-1),a.push(h.x,h.y);let x=l[3*T+0]*y,E=l[3*T+1],D=l[3*T+0]*C;c.push(x,E,D)}}for(let v=0;v<t;v++)for(let A=0;A<e.length-1;A++){let y=A+v*e.length,C=y,T=y+e.length,x=y+e.length+1,E=y+1;o.push(C,T,E),o.push(x,E,T)}this.setIndex(o),this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var Ui=class r extends pt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,f=l+1,p=e/a,h=t/l,u=[],g=[],M=[],d=[];for(let m=0;m<f;m++){let v=m*h-s;for(let A=0;A<c;A++){let y=A*p-o;g.push(y,-v,0),M.push(0,0,1),d.push(A/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let A=v+c*m,y=v+c*(m+1),C=v+1+c*(m+1),T=v+1+c*m;u.push(A,y,T),u.push(y,C,T)}this.setIndex(u),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(M,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var so=class r extends pt{constructor(e=1,t=32,i=16,n=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+a,Math.PI),c=0,f=[],p=new P,h=new P,u=[],g=[],M=[],d=[];for(let m=0;m<=i;m++){let v=[],A=m/i,y=s+A*a,C=e*Math.cos(y),T=Math.sqrt(e*e-C*C),x=0;m===0&&s===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let D=E/t,R=n+D*o;p.x=-T*Math.cos(R),p.y=C,p.z=T*Math.sin(R),g.push(p.x,p.y,p.z),h.copy(p).normalize(),M.push(h.x,h.y,h.z),d.push(D+x,1-A),v.push(c++)}f.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let A=f[m][v+1],y=f[m][v],C=f[m+1][v],T=f[m+1][v+1];(m!==0||s>0)&&u.push(A,y,T),(m!==i-1||l<Math.PI)&&u.push(y,C,T)}this.setIndex(u),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(M,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var di=class r extends pt{constructor(e=1,t=.4,i=12,n=48,o=Math.PI*2,s=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:o,thetaStart:s,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],f=[],p=[],h=new P,u=new P,g=new P;for(let M=0;M<=i;M++){let d=s+M/i*a;for(let m=0;m<=n;m++){let v=m/n*o;u.x=(e+t*Math.cos(d))*Math.cos(v),u.y=(e+t*Math.cos(d))*Math.sin(v),u.z=t*Math.sin(d),c.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(u,h).normalize(),f.push(g.x,g.y,g.z),p.push(m/n),p.push(M/i)}}for(let M=1;M<=i;M++)for(let d=1;d<=n;d++){let m=(n+1)*M+d-1,v=(n+1)*(M-1)+d-1,A=(n+1)*(M-1)+d,y=(n+1)*M+d;l.push(m,v,y),l.push(v,A,y)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Va=class r extends pt{constructor(e=new ro(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,n=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:o};let s=e.computeFrenetFrames(t,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new P,l=new P,c=new J,f=new P,p=[],h=[],u=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function M(){for(let A=0;A<t;A++)d(A);d(o===!1?t:0),v(),m()}function d(A){f=e.getPointAt(A/t,f);let y=s.normals[A],C=s.binormals[A];for(let T=0;T<=n;T++){let x=T/n*Math.PI*2,E=Math.sin(x),D=-Math.cos(x);l.x=D*y.x+E*C.x,l.y=D*y.y+E*C.y,l.z=D*y.z+E*C.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,p.push(a.x,a.y,a.z)}}function m(){for(let A=1;A<=t;A++)for(let y=1;y<=n;y++){let C=(n+1)*(A-1)+(y-1),T=(n+1)*A+(y-1),x=(n+1)*A+y,E=(n+1)*(A-1)+y;g.push(C,T,E),g.push(T,x,E)}}function v(){for(let A=0;A<=t;A++)for(let y=0;y<=n;y++)c.x=A/t,c.y=y/n,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Pr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function pr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Vf(n))n.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Vf(n[0])){let o=[];for(let s=0,a=n.length;s<a;s++)o[s]=n[s].clone();e[t][i]=o}else e[t][i]=n.slice();else e[t][i]=n}}return e}function ri(r){let e={};for(let t=0;t<r.length;t++){let i=pr(r[t]);for(let n in i)e[n]=i[n]}return e}function Vf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function kf(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function ka(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Wf={clone:pr,merge:ri};var Xf=`
void main() {
gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var qf=`
void main() {
gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var $t=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(n.value);break;case"v2":this.uniforms[i].value=new J().fromArray(n.value);break;case"v3":this.uniforms[i].value=new P().fromArray(n.value);break;case"v4":this.uniforms[i].value=new mt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var Wa=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var It=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xa=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var qa=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var ji=class extends dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var vs=class extends ji{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};var Jl=new Ze,Yf=new P,Zf=new P,Ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=Xt,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yf),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,s=n?n.z/o.x:1,a=n?n.w/o.y:1,l=n?n.x/o.x:0,c=n?n.y/o.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ya=new P,Za=new ci,er=new P,ao=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Zt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ya,Za,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,er.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ya,Za,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,er.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}};var Nr=new P,Jf=new J,Kf=new J,ni=class extends ao{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,Jf,Kf),t.subVectors(Kf,Jf)}setViewOffset(e,t,i,n,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,o=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*n/l,t-=s.offsetY*i/c,n*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ja=class extends Ir{constructor(){super(new ni(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=es*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||n!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=n,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}};var ys=class extends ji{constructor(e,t,i=0,n=Math.PI/3,o=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=i,this.angle=n,this.penumbra=o,this.decay=s,this.map=null,this.shadow=new Ja}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Ka=class extends Ir{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}};var Es=class extends ji{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ka}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}};var mr=class extends ao{constructor(e=-1,t=1,i=1,n=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=i-e,s=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $a=class extends Ir{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var fn=class extends ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new $a}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var lo=-90,co=1,Ur=class extends dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ni(lo,co,e,t);n.layers=this.layers,this.add(n);let o=new ni(lo,co,e,t);o.layers=this.layers,this.add(o);let s=new ni(lo,co,e,t);s.layers=this.layers,this.add(s);let a=new ni(lo,co,e,t);a.layers=this.layers,this.add(a);let l=new ni(lo,co,e,t);l.layers=this.layers,this.add(l);let c=new ni(lo,co,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===Zt)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,f]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,n),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,h,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}};var $f=new Ze,Ts=class{constructor(e,t,i=0,n=1/0){this.ray=new qn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($f),this}intersectObject(e,t=!0,i=[]){return Kl(e,this,i,t),i.sort(Qf),i}intersectObjects(e,t=!0,i=[]){for(let n=0,o=e.length;n<o;n++)Kl(e[n],this,i,t);return i.sort(Qf),i}};function Qf(r,e){return r.distance-e.distance}function Kl(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let o=r.children;for(let s=0,a=o.length;s<a;s++)Kl(o[s],e,t,!0)}}function $l(r,e,t,i){let n=Nm(i);switch(t){case qs:return r*e;case _n:return r*e/n.components*n.byteLength;case Mn:return r*e/n.components*n.byteLength;case Ti:return r*e*2/n.components*n.byteLength;case Sn:return r*e*2/n.components*n.byteLength;case Ys:return r*e*3/n.components*n.byteLength;case yi:return r*e*4/n.components*n.byteLength;case vn:return r*e*4/n.components*n.byteLength;case yn:case En:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Tn:case An:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case To:case bo:return Math.max(r,16)*Math.max(e,8)/4;case Eo:case Ao:return Math.max(r,8)*Math.max(e,8)/2;case wo:case Ro:case Po:case Lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Co:case Xr:case Do:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Go:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ko:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Yo:case Zo:case Jo:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ko:case $o:return Math.ceil(r/4)*Math.ceil(e/4)*8;case qr:case Qo:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nm(r){switch(r){case Xt:case Vs:return{byteLength:1,components:1};case or:case ks:case Bt:return{byteLength:2,components:1};case gn:case xn:return{byteLength:2,components:4};case ei:case mn:case Lt:return{byteLength:4,components:1};case Ws:case Xs:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jf(){let r=null,e=!1,t=null,i=null;function n(o,s){i=r.requestAnimationFrame(n),t(o,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){r=o}}}function eu(r){let e=new WeakMap;function t(l,c){let f=l.array,p=l.usage,h=f.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,f,p),l.onUploadCallback();let g;if(f instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=r.HALF_FLOAT;else if(f instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=r.SHORT;else if(f instanceof Uint32Array)g=r.UNSIGNED_INT;else if(f instanceof Int32Array)g=r.INT;else if(f instanceof Int8Array)g=r.BYTE;else if(f instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let p=c.array,h=c.updateRanges;if(r.bindBuffer(f,l),h.length===0)r.bufferSubData(f,0,p);else{h.sort(n);let u=0;for(let g=1;g<h.length;g++){let M=h[u],d=h[g];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++u,h[u]=d)}h.length=u+1;for(let g=0,M=h.length;g<M;g++){let d=h[g];r.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:o,remove:s,update:a}}var tu=`
#ifdef USE_ALPHAHASH
if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif
`;var iu=`
#ifdef USE_ALPHAHASH
/**
* See: https:
*/
const float ALPHA_HASH_SCALE = 0.05; 
float hash2D( vec2 value ) {
return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
}
float hash3D( vec3 value ) {
return hash2D( vec2( hash2D( value.xy ), value.z ) );
}
float getAlphaHashThreshold( vec3 position ) {
float maxDeriv = max(
length( dFdx( position.xyz ) ),
length( dFdy( position.xyz ) )
);
float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
vec2 pixScales = vec2(
exp2( floor( log2( pixScale ) ) ),
exp2( ceil( log2( pixScale ) ) )
);
vec2 alpha = vec2(
hash3D( floor( pixScales.x * position.xyz ) ),
hash3D( floor( pixScales.y * position.xyz ) )
);
float lerpFactor = fract( log2( pixScale ) );
float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
float a = min( lerpFactor, 1.0 - lerpFactor );
vec3 cases = vec3(
x * x / ( 2.0 * a * ( 1.0 - a ) ),
( x - 0.5 * a ) / ( 1.0 - a ),
1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
);
float threshold = ( x < ( 1.0 - a ) )
? ( ( x < a ) ? cases.x : cases.y )
: cases.z;
return clamp( threshold , 1.0e-6, 1.0 );
}
#endif
`;var ru=`
#ifdef USE_ALPHAMAP
diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif
`;var nu=`
#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif
`;var ou=`
#ifdef USE_ALPHATEST
#ifdef ALPHA_TO_COVERAGE
diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
if ( diffuseColor.a == 0.0 ) discard;
#else
if ( diffuseColor.a < alphaTest ) discard;
#endif
#endif
`;var su=`
#ifdef USE_ALPHATEST
uniform float alphaTest;
#endif
`;var au=`
#ifdef USE_AOMAP
float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
#if defined( STANDARD )
reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
#else
reflectedLight.indirectDiffuse *= ambientOcclusion;
#endif
#if defined( USE_CLEARCOAT ) 
clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
#endif
#if defined( USE_SHEEN ) 
sheenSpecularIndirect *= ambientOcclusion;
#endif
#if defined( STANDARD )
float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
#endif
#endif
`;var lu=`
#ifdef USE_AOMAP
uniform sampler2D aoMap;
uniform float aoMapIntensity;
#endif
`;var cu=`
#ifdef USE_BATCHING
#if ! defined( GL_ANGLE_multi_draw )
#define gl_DrawID _gl_DrawID
uniform int _gl_DrawID;
#endif
uniform highp sampler2D batchingTexture;
uniform highp usampler2D batchingIdTexture;
mat4 getBatchingMatrix( const in float i ) {
int size = textureSize( batchingTexture, 0 ).x;
int j = int( i ) * 4;
int x = j % size;
int y = j / size;
vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
return mat4( v1, v2, v3, v4 );
}
float getIndirectIndex( const in int i ) {
int size = textureSize( batchingIdTexture, 0 ).x;
int x = i % size;
int y = i / size;
return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
}
#endif
#ifdef USE_BATCHING_COLOR
uniform sampler2D batchingColorTexture;
vec4 getBatchingColor( const in float i ) {
int size = textureSize( batchingColorTexture, 0 ).x;
int j = int( i );
int x = j % size;
int y = j / size;
return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
}
#endif
`;var fu=`
#ifdef USE_BATCHING
mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var uu=`
vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
vPosition = vec3( position );
#endif
`;var hu=`
vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
vec3 objectTangent = vec3( tangent.xyz );
#endif
`;var du=`
float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {
return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
vec3 halfDir = normalize( lightDir + viewDir );
float dotNH = saturate( dot( normal, halfDir ) );
float dotVH = saturate( dot( viewDir, halfDir ) );
vec3 F = F_Schlick( specularColor, 1.0, dotVH );
float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );
float D = D_BlinnPhong( shininess, dotNH );
return F * ( G * D );
} 
`;var pu=`
#ifdef USE_IRIDESCENCE
const mat3 XYZ_TO_REC709 = mat3(
3.2404542, -0.9692660,  0.0556434,
-1.5371385,  1.8760108, -0.2040259,
-0.4985314,  0.0415560,  1.0572252
);
vec3 Fresnel0ToIor( vec3 fresnel0 ) {
vec3 sqrtF0 = sqrt( fresnel0 );
return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
}
vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
}
float IorToFresnel0( float transmittedIor, float incidentIor ) {
return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
}
vec3 evalSensitivity( float OPD, vec3 shift ) {
float phase = 2.0 * PI * OPD * 1.0e-9;
vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
xyz /= 1.0685e-7;
vec3 rgb = XYZ_TO_REC709 * xyz;
return rgb;
}
vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
vec3 I;
float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
float cosTheta2Sq = 1.0 - sinTheta2Sq;
if ( cosTheta2Sq < 0.0 ) {
return vec3( 1.0 );
}
float cosTheta2 = sqrt( cosTheta2Sq );
float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
float R12 = F_Schlick( R0, 1.0, cosTheta1 );
float T121 = 1.0 - R12;
float phi12 = 0.0;
if ( iridescenceIOR < outsideIOR ) phi12 = PI;
float phi21 = PI - phi12;
vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); 
vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
vec3 phi23 = vec3( 0.0 );
if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
vec3 phi = vec3( phi21 ) + phi23;
vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
vec3 r123 = sqrt( R123 );
vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
vec3 C0 = R12 + Rs;
I = C0;
vec3 Cm = Rs - T121;
for ( int m = 1; m <= 2; ++ m ) {
Cm *= r123;
vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
I += Cm * Sm;
}
return max( I, vec3( 0.0 ) );
}
#endif
`;var mu=`
#ifdef USE_BUMPMAP
uniform sampler2D bumpMap;
uniform float bumpScale;
vec2 dHdxy_fwd() {
vec2 dSTdx = dFdx( vBumpMapUv );
vec2 dSTdy = dFdy( vBumpMapUv );
float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
return vec2( dBx, dBy );
}
vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
vec3 vN = surf_norm; 
vec3 R1 = cross( vSigmaY, vN );
vec3 R2 = cross( vN, vSigmaX );
float fDet = dot( vSigmaX, R1 ) * faceDirection;
vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
return normalize( abs( fDet ) * surf_norm - vGrad );
}
#endif
`;var gu=`
#if NUM_CLIPPING_PLANES > 0
vec4 plane;
#ifdef ALPHA_TO_COVERAGE
float distanceToPlane, distanceGradient;
float clipOpacity = 1.0;
#pragma unroll_loop_start
for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
plane = clippingPlanes[ i ];
distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
distanceGradient = fwidth( distanceToPlane ) / 2.0;
clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
if ( clipOpacity == 0.0 ) discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
float unionClipOpacity = 1.0;
#pragma unroll_loop_start
for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
plane = clippingPlanes[ i ];
distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
distanceGradient = fwidth( distanceToPlane ) / 2.0;
unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
}
#pragma unroll_loop_end
clipOpacity *= 1.0 - unionClipOpacity;
#endif
diffuseColor.a *= clipOpacity;
if ( diffuseColor.a == 0.0 ) discard;
#else
#pragma unroll_loop_start
for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
plane = clippingPlanes[ i ];
if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
bool clipped = true;
#pragma unroll_loop_start
for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
plane = clippingPlanes[ i ];
clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
}
#pragma unroll_loop_end
if ( clipped ) discard;
#endif
#endif
#endif
`;var xu=`
#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif
`;var _u=`
#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
#endif
`;var Mu=`
#if NUM_CLIPPING_PLANES > 0
vClipPosition = - mvPosition.xyz;
#endif
`;var Su=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
diffuseColor *= vColor;
#endif
`;var vu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
varying vec4 vColor;
#endif
`;var yu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
varying vec4 vColor;
#endif
`;var Eu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
vColor *= color;
#elif defined( USE_COLOR )
vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif
`;var Tu=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
const highp float a = 12.9898, b = 78.233, c = 43758.5453;
highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
float precisionSafeLength( vec3 v ) { return length( v ); }
#else
float precisionSafeLength( vec3 v ) {
float maxComponent = max3( abs( v ) );
return length( v / maxComponent ) * maxComponent;
}
#endif
struct IncidentLight {
vec3 color;
vec3 direction;
bool visible;
};
struct ReflectedLight {
vec3 directDiffuse;
vec3 directSpecular;
vec3 indirectDiffuse;
vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix 
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
return RECIPROCAL_PI * diffuseColor;
} 
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} 
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} 
`;var Au=`
vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
mat3 bm = mat3( batchingMatrix );
transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
transformedNormal = bm * transformedNormal;
#ifdef USE_TANGENT
transformedTangent = bm * transformedTangent;
#endif
#endif
#ifdef USE_INSTANCING
mat3 im = mat3( instanceMatrix );
transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
transformedNormal = im * transformedNormal;
#ifdef USE_TANGENT
transformedTangent = im * transformedTangent;
#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif
`;var bu=`
#ifdef USE_DISPLACEMENTMAP
uniform sampler2D displacementMap;
uniform float displacementScale;
uniform float displacementBias;
#endif
`;var wu=`
#ifdef USE_DISPLACEMENTMAP
transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif
`;var Ru=`
#ifdef USE_EMISSIVEMAP
vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
emissiveColor = sRGBTransferEOTF( emissiveColor );
#endif
totalEmissiveRadiance *= emissiveColor.rgb;
#endif
`;var Cu=`
#ifdef USE_EMISSIVEMAP
uniform sampler2D emissiveMap;
#endif
`;var Pu=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Lu=`
vec4 LinearTransferOETF( in vec4 value ) {
return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
`;var Du=`
#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vec3 cameraToFrag;
if ( isOrthographic ) {
cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
} else {
cameraToFrag = normalize( vWorldPosition - cameraPosition );
}
vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
#ifdef ENVMAP_MODE_REFLECTION
vec3 reflectVec = reflect( cameraToFrag, worldNormal );
#else
vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
#endif
#else
vec3 reflectVec = vReflect;
#endif
#ifdef ENVMAP_TYPE_CUBE
vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
#ifdef ENVMAP_BLENDING_MULTIPLY
outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
#elif defined( ENVMAP_BLENDING_MIX )
outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
#elif defined( ENVMAP_BLENDING_ADD )
outgoingLight += envColor.xyz * specularStrength * reflectivity;
#endif
#endif
#endif
`;var Iu=`
#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform mat3 envMapRotation;
uniform samplerCube envMap;
#ifdef ENVMAP_TYPE_PMREM
float roughnessToMip( const in float roughness ) {
float r = clamp( roughness, 0.0, 1.0 );
return ENVMAP_MAX_LOD * r * ( 2.0 - r );
}
#endif
#endif
`;var Nu=`
#ifdef USE_ENVMAP
uniform float reflectivity;
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
uniform float refractionRatio;
#else
varying vec3 vReflect;
#endif
#endif
`;var Uu=`
#ifdef USE_ENVMAP
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
#else
varying vec3 vReflect;
uniform float refractionRatio;
#endif
#endif
`;var Fu=`
#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vWorldPosition = worldPosition.xyz;
#else
vec3 cameraToVertex;
if ( isOrthographic ) {
cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
} else {
cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
}
vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
#ifdef ENVMAP_MODE_REFLECTION
vReflect = reflect( cameraToVertex, worldNormal );
#else
vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
#endif
#endif
#endif
`;var Ou=`
#ifdef USE_FOG
vFogDepth = - mvPosition.z;
#endif
`;var Bu=`
#ifdef USE_FOG
varying float vFogDepth;
#endif
`;var Gu=`
#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
#else
float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
#endif
gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif
`;var zu=`
#ifdef USE_FOG
uniform vec3 fogColor;
varying float vFogDepth;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;
uniform float fogFar;
#endif
#endif
`;var Hu=`
#ifdef USE_GRADIENTMAP
uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
float dotNL = dot( normal, lightDirection );
vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
#ifdef USE_GRADIENTMAP
return vec3( textureLod( gradientMap, coord, 0.0 ).r );
#else
vec2 fw = fwidth( coord ) * 0.5;
return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
#endif
}
`;var Vu=`
#ifdef USE_LIGHTMAP
uniform sampler2D lightMap;
uniform float lightMapIntensity;
#endif
`;var ku=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var Wu=`
varying vec3 vViewPosition;
struct LambertMaterial {
vec3 diffuseColor;
float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
vec3 irradiance = dotNL * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var Xu=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
vec3 irradiance = ambientLightColor;
return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
if ( cutoffDistance > 0.0 ) {
distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
}
return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
struct SunLight {
vec3 direction;
vec3 color;
};
uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
light.color = sunLight.color;
light.direction = sunLight.direction;
light.visible = true;
}
#endif
#if NUM_DIR_LIGHTS > 0
struct DirectionalLight {
vec3 direction;
vec3 color;
};
uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
light.color = directionalLight.color;
light.direction = directionalLight.direction;
light.visible = true;
}
#endif
#if NUM_POINT_LIGHTS > 0
struct PointLight {
vec3 position;
vec3 color;
float distance;
float decay;
};
uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
vec3 lVector = pointLight.position - geometryPosition;
light.direction = normalize( lVector );
float lightDistance = length( lVector );
light.color = pointLight.color;
light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
light.visible = ( light.color != vec3( 0.0 ) );
}
#endif
#if NUM_SPOT_LIGHTS > 0
struct SpotLight {
vec3 position;
vec3 direction;
vec3 color;
float distance;
float decay;
float coneCos;
float penumbraCos;
};
uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
vec3 lVector = spotLight.position - geometryPosition;
light.direction = normalize( lVector );
float angleCos = dot( light.direction, spotLight.direction );
float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
if ( spotAttenuation > 0.0 ) {
float lightDistance = length( lVector );
light.color = spotLight.color * spotAttenuation;
light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
light.visible = ( light.color != vec3( 0.0 ) );
} else {
light.color = vec3( 0.0 );
light.visible = false;
}
}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
struct RectAreaLight {
vec3 color;
vec3 position;
vec3 halfWidth;
vec3 halfHeight;
};
uniform sampler2D ltc_1; 
uniform sampler2D ltc_2; 
uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
struct HemisphereLight {
vec3 direction;
vec3 skyColor;
vec3 groundColor;
};
uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
float dotNL = dot( normal, hemiLight.direction );
float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
return irradiance;
}
vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
float alpha = pow2( roughness );
float t = 2.0 * alpha / ( 1.0 + alpha );
float dotRL = dot( radianceVec, hemiLight.direction );
float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
#if ( NUM_HEMI_LIGHTS > 0 )
vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
#pragma unroll_loop_start
for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
}
#pragma unroll_loop_end
#endif
return radiance;
}
#include <lightprobes_pars_fragment>
`;var qu=`
#ifdef USE_ANISOTROPY
vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
vec3 bentNormal = cross( bitangent, viewDir );
bentNormal = normalize( cross( bentNormal, bitangent ) );
return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
}
#endif
#ifdef USE_ENVMAP
vec3 getIBLIrradiance( const in vec3 normal ) {
#ifdef ENVMAP_TYPE_PMREM
vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
return PI * envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
#ifdef ENVMAP_TYPE_PMREM
vec3 reflectVec = reflect( - viewDir, normal );
reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
return envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
#ifdef ENVMAP_TYPE_PMREM
vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
return envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
#endif
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
#ifdef ENVMAP_TYPE_PMREM
return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
#else
return vec3( 0.0 );
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
#ifdef ENVMAP_TYPE_PMREM
return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
#else
return vec3( 0.0 );
#endif
}
#endif
#endif
#endif
`;var Yu=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Zu=`
varying vec3 vViewPosition;
struct ToonMaterial {
vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var Ju=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Ku=`
varying vec3 vViewPosition;
struct BlinnPhongMaterial {
vec3 diffuseColor;
vec3 specularColor;
float specularShininess;
float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
vec3 irradiance = dotNL * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var $u=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
float diffuseRoughnessFactor = diffuseRoughness;
#ifdef USE_DIFFUSE_ROUGHNESSMAP
diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
#endif
material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
material.ior = ior;
#ifdef USE_SPECULAR
float specularIntensityFactor = specularIntensity;
vec3 specularColorFactor = specularColor;
#ifdef USE_SPECULAR_COLORMAP
specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
#endif
material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
#else
float specularIntensityFactor = 1.0;
vec3 specularColorFactor = vec3( 1.0 );
material.specularF90 = 1.0;
#endif
material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
material.specularColor = vec3( 0.04 );
material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
material.clearcoat = clearcoat;
material.clearcoatRoughness = clearcoatRoughness;
material.clearcoatF0 = vec3( 0.04 );
material.clearcoatF90 = 1.0;
#ifdef USE_CLEARCOATMAP
material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
#endif
material.clearcoat = saturate( material.clearcoat ); 
material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
material.clearcoatRoughness += geometryRoughness;
material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
material.iridescence = iridescence;
material.iridescenceIOR = iridescenceIOR;
#ifdef USE_IRIDESCENCEMAP
material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
#else
material.iridescenceThickness = iridescenceThicknessMaximum;
#endif
#endif
#ifdef USE_SHEEN
material.sheenColor = sheenColor;
#ifdef USE_SHEEN_COLORMAP
material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
#endif
material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
#ifdef USE_SHEEN_ROUGHNESSMAP
material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
#endif
#endif
#ifdef USE_ANISOTROPY
#ifdef USE_ANISOTROPYMAP
mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
#else
vec2 anisotropyV = anisotropyVector;
#endif
material.anisotropy = length( anisotropyV );
if( material.anisotropy == 0.0 ) {
anisotropyV = vec2( 1.0, 0.0 );
} else {
anisotropyV /= material.anisotropy;
material.anisotropy = saturate( material.anisotropy );
}
material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif
`;var Qu=`
uniform sampler2D dfgLUT;
struct PhysicalMaterial {
vec3 diffuseColor;
vec3 diffuseContribution;
vec3 specularColor;
vec3 specularColorBlended;
float roughness;
float metalness;
float specularF90;
float dispersion;
vec2 dfg;
vec3 multiScatteringCompensation;
#ifdef USE_DIFFUSE_ROUGHNESS
float diffuseRoughness;
#endif
#ifdef USE_RETROREFLECTION
float retroreflectivity;
#endif
#ifdef USE_CLEARCOAT
float clearcoat;
float clearcoatRoughness;
vec3 clearcoatF0;
float clearcoatF90;
#endif
#ifdef USE_IRIDESCENCE
float iridescence;
float iridescenceIOR;
float iridescenceThickness;
vec3 iridescenceFresnel;
vec3 iridescenceF0Dielectric;
vec3 iridescenceF0Metallic;
#endif
#ifdef USE_SHEEN
vec3 sheenColor;
float sheenRoughness;
#endif
#ifdef IOR
float ior;
#endif
#ifdef USE_TRANSMISSION
float transmission;
float transmissionAlpha;
float thickness;
float attenuationDistance;
vec3 attenuationColor;
#endif
#ifdef USE_ANISOTROPY
float anisotropy;
float alphaT;
vec3 anisotropyT;
vec3 anisotropyB;
#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
float x2 = x * x;
float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
const float EON_EPSILON = 1e-7;
float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
float muComp = 1.0 - mu;
float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
return A * ( 1.0 + roughness * gOverPi );
}
vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
vec3 rho = saturate( diffuseColor );
if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
float dotNL = saturate( dot( normal, lightDir ) );
float dotNV = saturate( dot( normal, viewDir ) );
float s = dot( lightDir, viewDir ) - dotNL * dotNV;
float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
* max( EON_EPSILON, 1.0 - albedoV )
* max( EON_EPSILON, 1.0 - albedoL )
/ max( EON_EPSILON, 1.0 - averageAlbedo );
return singleScatter + multiScatter;
}
vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
vec3 rho = saturate( diffuseColor );
if ( roughness <= EON_EPSILON ) return rho;
float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
float a2 = pow2( alpha );
float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
float a2 = pow2( alpha );
float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; 
return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
float a2 = alphaT * alphaB;
highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
highp float v2 = dot( v, v );
float w2 = a2 / v2;
return RECIPROCAL_PI * a2 * pow2 ( w2 );
}
#endif
#ifdef USE_CLEARCOAT
vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
vec3 f0 = material.clearcoatF0;
float f90 = material.clearcoatF90;
float roughness = max( material.clearcoatRoughness, 0.045 ); 
float alpha = pow2( roughness ); 
vec3 halfDir = normalize( lightDir + viewDir );
float dotNL = saturate( dot( normal, lightDir ) );
float dotNV = saturate( dot( normal, viewDir ) );
float dotNH = saturate( dot( normal, halfDir ) );
float dotVH = saturate( dot( viewDir, halfDir ) );
vec3 F = F_Schlick( f0, f90, dotVH );
float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
float D = D_GGX( alpha, dotNH );
return F * ( V * D );
}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
vec3 f0 = material.specularColorBlended;
float f90 = material.specularF90;
float roughness = max( material.roughness, 0.045 ); 
float alpha = pow2( roughness ); 
vec3 halfDir = normalize( lightDir + viewDir );
float dotNL = saturate( dot( normal, lightDir ) );
float dotNV = saturate( dot( normal, viewDir ) );
float dotNH = saturate( dot( normal, halfDir ) );
float dotVH = saturate( dot( viewDir, halfDir ) );
vec3 F = F_Schlick( f0, f90, dotVH );
#ifdef USE_IRIDESCENCE
F = mix( F, material.iridescenceFresnel, material.iridescence );
#endif
#ifdef USE_ANISOTROPY
float dotTL = dot( material.anisotropyT, lightDir );
float dotTV = dot( material.anisotropyT, viewDir );
float dotTH = dot( material.anisotropyT, halfDir );
float dotBL = dot( material.anisotropyB, lightDir );
float dotBV = dot( material.anisotropyB, viewDir );
float dotBH = dot( material.anisotropyB, halfDir );
float alphaT = max( material.alphaT, alpha );
float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
#else
float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
float D = D_GGX( alpha, dotNH );
#endif
return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
const float LUT_SIZE = 64.0;
const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
const float LUT_BIAS = 0.5 / LUT_SIZE;
float dotNV = saturate( dot( N, V ) );
vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
uv = uv * LUT_SCALE + LUT_BIAS;
return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
float l = length( f );
return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
float x = dot( v1, v2 );
float y = abs( x );
float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
float b = 3.4175940 + ( 4.1616724 + y ) * y;
float v = a / b;
float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
vec3 lightNormal = cross( v1, v2 );
if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
vec3 T1, T2;
T1 = normalize( V - N * dot( V, N ) );
T2 = - cross( N, T1 ); 
mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
vec3 coords[ 4 ];
coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
coords[ 0 ] = normalize( coords[ 0 ] );
coords[ 1 ] = normalize( coords[ 1 ] );
coords[ 2 ] = normalize( coords[ 2 ] );
coords[ 3 ] = normalize( coords[ 3 ] );
vec3 vectorFormFactor = vec3( 0.0 );
vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
/*
float len = length( vectorFormFactor );
float z = vectorFormFactor.z / len;
const float LUT_SIZE = 64.0;
const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
const float LUT_BIAS = 0.5 / LUT_SIZE;
vec2 uv = vec2( z * 0.5 + 0.5, len );
uv = uv * LUT_SCALE + LUT_BIAS;
float scale = texture2D( ltc_2, uv ).w;
float result = len * scale;
*/
return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
float alpha = pow2( roughness );
float invAlpha = 1.0 / alpha;
float cos2h = dotNH * dotNH;
float sin2h = max( 1.0 - cos2h, 0.0078125 ); 
return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
vec3 halfDir = normalize( lightDir + viewDir );
float dotNL = saturate( dot( normal, lightDir ) );
float dotNV = saturate( dot( normal, viewDir ) );
float dotNH = saturate( dot( normal, halfDir ) );
float D = D_Charlie( sheenRoughness, dotNH );
float V = V_Neubelt( dotNV, dotNL );
return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
float dotNV = saturate( dot( normal, viewDir ) );
float r2 = roughness * roughness;
float rInv = 1.0 / ( roughness + 0.1 );
float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
float DG = exp( a * dotNV + b );
return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
float dotNV = saturate( dot( normal, viewDir ) );
vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
#ifdef USE_IRIDESCENCE
vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
#else
vec3 Fr = specularColor;
#endif
vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
float Ess = fab.x + fab.y;
float Ems = 1.0 - Ess;
vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; 
vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
singleScatter += FssEss;
multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
vec3 normal = geometryNormal;
vec3 viewDir = geometryViewDir;
vec3 position = geometryPosition;
vec3 lightPos = rectAreaLight.position;
vec3 halfWidth = rectAreaLight.halfWidth;
vec3 halfHeight = rectAreaLight.halfHeight;
vec3 lightColor = rectAreaLight.color;
float roughness = material.roughness;
vec3 rectCoords[ 4 ];
rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; 
rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
vec2 uv = LTC_Uv( normal, viewDir, roughness );
vec4 t1 = textureLod( ltc_1, uv, 0.0 );
vec4 t2 = textureLod( ltc_2, uv, 0.0 );
mat3 mInv = mat3(
vec3( t1.x, 0, t1.y ),
vec3(    0, 1,    0 ),
vec3( t1.z, 0, t1.w )
);
vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
#ifdef USE_CLEARCOAT
vec3 Ncc = geometryClearcoatNormal;
vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
mat3 mInvClearcoat = mat3(
vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
vec3(             0, 1,             0 ),
vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
);
vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
#endif
}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
vec3 irradiance = dotNL * directLight.color;
#ifdef USE_CLEARCOAT
float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
vec3 ccIrradiance = dotNLcc * directLight.color;
clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
#endif
#ifdef USE_SHEEN
sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
irradiance *= sheenEnergyComp;
#endif
vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
#ifdef USE_RETROREFLECTION
vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
#endif
reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
vec3 halfDir = normalize( directLight.direction + geometryViewDir );
float dotVH = saturate( dot( geometryViewDir, halfDir ) );
vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
#ifdef USE_RETROREFLECTION
vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
F = mix( F, retroF, saturate( material.retroreflectivity ) );
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
#else
vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
#endif
reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
vec3 singleScattering = vec3( 0.0 );
vec3 multiScattering = vec3( 0.0 );
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
#else
computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
#else
vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
#endif
#ifdef USE_SHEEN
float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
diffuse *= sheenEnergyComp;
#endif
reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
#endif
vec3 singleScatteringDielectric = vec3( 0.0 );
vec3 multiScatteringDielectric = vec3( 0.0 );
vec3 singleScatteringMetallic = vec3( 0.0 );
vec3 multiScatteringMetallic = vec3( 0.0 );
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
#else
computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
#endif
vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
#ifdef USE_SHEEN
float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
indirectSpecular *= sheenEnergyComp;
#endif
reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
vec3 a = 2.0404 * albedo - 0.3324;
vec3 b = - 4.7951 * albedo + 0.6417;
vec3 c = 2.7552 * albedo + 0.6903;
return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}
`;var ju=`
/**
* This is a template that can be used to light a material, it uses pluggable
* RenderEquations (RE)for specific lighting scenarios.
*
* Instructions for use:
* - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
* - Create a material parameter that is to be passed as the third parameter to your lighting functions.
*
* TODO:
* - Add area light support.
* - Add sphere light support.
* - Add diffuse light probe (irradiance cubemap) support.
*/
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
float dotNVi = saturate( dot( normal, geometryViewDir ) );
if ( material.iridescenceThickness == 0.0 ) {
material.iridescence = 0.0;
} else {
material.iridescence = saturate( material.iridescence );
}
if ( material.iridescence > 0.0 ) {
vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
}
#endif
#ifdef STANDARD
float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
float EssMs = material.dfg.x + material.dfg.y;
material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
PointLight pointLight;
#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
PointLightShadow pointLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
pointLight = pointLights[ i ];
getPointLightInfo( pointLight, geometryPosition, directLight );
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
pointLightShadow = pointLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
#endif
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
SpotLight spotLight;
vec4 spotColor;
vec3 spotLightCoord;
bool inSpotLightMap;
#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
SpotLightShadow spotLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
spotLight = spotLights[ i ];
getSpotLightInfo( spotLight, geometryPosition, directLight );
#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
#else
#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#endif
#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
#endif
#undef SPOT_LIGHT_MAP_INDEX
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
spotLightShadow = spotLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
#endif
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
SunLight sunLight;
#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
sunLight = sunLights[ i ];
getSunLightInfo( sunLight, directLight );
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
sunLightShadow = sunLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
#endif
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
DirectionalLight directionalLight;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
directionalLight = directionalLights[ i ];
getDirectionalLightInfo( directionalLight, directLight );
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
directionalLightShadow = directionalLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
#endif
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
RectAreaLight rectAreaLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
rectAreaLight = rectAreaLights[ i ];
RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
#if ( NUM_HEMI_LIGHTS > 0 )
#pragma unroll_loop_start
for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
}
#pragma unroll_loop_end
#endif
#if NUM_LIGHT_PROBE_GRIDS > 0
vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
int probeGrid = - 1;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
}
#pragma unroll_loop_end
#pragma unroll_loop_start
for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
}
#pragma unroll_loop_end
#endif
#endif
#if defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
#else
vec3 radianceNormal = geometryNormal;
#endif
vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
#ifdef USE_RETROREFLECTION
radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
#endif
vec3 clearcoatRadiance = vec3( 0.0 );
#ifdef USE_CLEARCOAT
clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
#endif
#endif
`;var eh=`
#if defined( RE_IndirectDiffuse )
#ifdef USE_LIGHTMAP
vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
irradiance += lightMapIrradiance;
#endif
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
irradiance += getIBLIrradiance( geometryNormal );
#endif
#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
#else
vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
#ifdef USE_RETROREFLECTION
#ifdef USE_ANISOTROPY
vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
#else
vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
#endif
radiance += iblRadiance;
#ifdef USE_CLEARCOAT
clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
#endif
#endif
`;var th=`
#if defined( RE_IndirectDiffuse )
RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
`;var ih=`
#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
vec3 spacing = ( probesMax - probesMin ) / probesResolution;
vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
vec3 margin = spacing * 0.01;
return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
vec3 res = probesResolution;
vec3 gridRange = probesMax - probesMin;
vec3 probeSpacing = gridRange / res;
vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
float nz          = res.z;
float paddedSlices = nz + 2.0;
float atlasDepth  = 7.0 * paddedSlices;
float uvZBase     = uvw.z * nz + 1.0;
vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
vec3 c0 = s0.xyz;
vec3 c1 = vec3( s0.w, s1.xy );
vec3 c2 = vec3( s1.zw, s2.x );
vec3 c3 = s2.yzw;
vec3 c4 = s3.xyz;
vec3 c5 = vec3( s3.w, s4.xy );
vec3 c6 = vec3( s4.zw, s5.x );
vec3 c7 = s5.yzw;
vec3 c8 = s6.xyz;
float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
vec3 result = c0 * 0.886227;
result += c1 * 2.0 * 0.511664 * y;
result += c2 * 2.0 * 0.511664 * z;
result += c3 * 2.0 * 0.511664 * x;
result += c4 * 2.0 * 0.429043 * x * y;
result += c5 * 2.0 * 0.429043 * y * z;
result += c6 * ( 0.743125 * z * z - 0.247708 );
result += c7 * 2.0 * 0.429043 * x * z;
result += c8 * 0.429043 * ( x * x - y * y );
return max( result, vec3( 0.0 ) );
}
#endif
`;var rh=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif
`;var nh=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
uniform float logDepthBufFC;
varying float vFragDepth;
varying float vIsPerspective;
#endif
`;var oh=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
varying float vFragDepth;
varying float vIsPerspective;
#endif
`;var sh=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
vFragDepth = 1.0 + gl_Position.w;
vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif
`;var ah=`
#ifdef USE_MAP
vec4 sampledDiffuseColor = texture2D( map, vMapUv );
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
#endif
diffuseColor *= sampledDiffuseColor;
#endif
`;var lh=`
#ifdef USE_MAP
uniform sampler2D map;
#endif
`;var ch=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
#if defined( USE_POINTS_UV )
vec2 uv = vUv;
#else
vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#endif
#ifdef USE_MAP
diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif
`;var fh=`
#if defined( USE_POINTS_UV )
varying vec2 vUv;
#else
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
uniform mat3 uvTransform;
#endif
#endif
#ifdef USE_MAP
uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif
`;var uh=`
float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
metalnessFactor *= texelMetalness.b;
#endif
`;var hh=`
#ifdef USE_METALNESSMAP
uniform sampler2D metalnessMap;
#endif
`;var dh=`
#ifdef USE_INSTANCING_MORPH
float morphTargetInfluences[ MORPHTARGETS_COUNT ];
float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
}
#endif
`;var ph=`
#if defined( USE_MORPHCOLORS )
#if defined( USE_COLOR_ALPHA )
vColor *= morphTargetBaseInfluence;
#elif defined( USE_COLOR )
vColor.rgb *= morphTargetBaseInfluence;
#endif
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
#if defined( USE_COLOR_ALPHA )
if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
#elif defined( USE_COLOR )
if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
#endif
}
#endif
`;var mh=`
#ifdef USE_MORPHNORMALS
objectNormal *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
}
#endif
`;var gh=`
#ifdef USE_MORPHTARGETS
#ifndef USE_INSTANCING_MORPH
uniform float morphTargetBaseInfluence;
uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
#endif
uniform sampler2DArray morphTargetsTexture;
uniform ivec2 morphTargetsTextureSize;
vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
int y = texelIndex / morphTargetsTextureSize.x;
int x = texelIndex - y * morphTargetsTextureSize.x;
ivec3 morphUV = ivec3( x, y, morphTargetIndex );
return texelFetch( morphTargetsTexture, morphUV, 0 );
}
#endif
`;var xh=`
#ifdef USE_MORPHTARGETS
transformed *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
}
#endif
`;var _h=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
vec3 fdx = dFdx( vViewPosition );
vec3 fdy = dFdy( vViewPosition );
vec3 normal = normalize( cross( fdx, fdy ) );
#else
vec3 normal = normalize( vNormal );
#ifdef DOUBLE_SIDED
normal *= faceDirection;
#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
#ifdef USE_TANGENT
mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
#else
mat3 tbn = getTangentFrame( - vViewPosition, normal,
#if defined( USE_NORMALMAP )
vNormalMapUv
#elif defined( USE_CLEARCOAT_NORMALMAP )
vClearcoatNormalMapUv
#else
vUv
#endif
);
#endif
#ifdef DOUBLE_SIDED
tbn[0] *= faceDirection;
tbn[1] *= faceDirection;
#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
#ifdef USE_TANGENT
mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
#else
mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
#endif
#ifdef DOUBLE_SIDED
tbn2[0] *= faceDirection;
tbn2[1] *= faceDirection;
#endif
#endif
vec3 nonPerturbedNormal = normal;
`;var Mh=`
#ifdef USE_NORMALMAP_OBJECTSPACE
normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; 
#ifdef FLIP_SIDED
normal = - normal;
#endif
#ifdef DOUBLE_SIDED
normal = normal * faceDirection;
#endif
normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
#if defined( USE_PACKED_NORMALMAP )
mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
#endif
mapN.xy *= normalScale;
normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif
`;var Sh=`
#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
`;var vh=`
#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
`;var yh=`
#ifndef FLAT_SHADED 
vNormal = normalize( transformedNormal );
#ifdef USE_TANGENT
vTangent = normalize( transformedTangent );
vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
#ifdef FLIP_SIDED
vBitangent = - vBitangent;
#endif
#endif
#endif
`;var Eh=`
#ifdef USE_NORMALMAP
uniform sampler2D normalMap;
uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
vec3 q0 = dFdx( eye_pos.xyz );
vec3 q1 = dFdy( eye_pos.xyz );
vec2 st0 = dFdx( uv.st );
vec2 st1 = dFdy( uv.st );
vec3 N = surf_norm; 
vec3 q1perp = cross( q1, N );
vec3 q0perp = cross( N, q0 );
vec3 T = q1perp * st0.x + q0perp * st1.x;
vec3 B = q1perp * st0.y + q0perp * st1.y;
float det = max( dot( T, T ), dot( B, B ) );
float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
return mat3( T * scale, B * scale, N );
}
#endif
`;var Th=`
#ifdef USE_CLEARCOAT
vec3 clearcoatNormal = nonPerturbedNormal;
#endif
`;var Ah=`
#ifdef USE_CLEARCOAT_NORMALMAP
vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
clearcoatMapN.xy *= clearcoatNormalScale;
clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif
`;var bh=`
#ifdef USE_CLEARCOATMAP
uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
uniform sampler2D clearcoatNormalMap;
uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
uniform sampler2D clearcoatRoughnessMap;
#endif
`;var wh=`
#ifdef USE_IRIDESCENCEMAP
uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
uniform sampler2D iridescenceThicknessMap;
#endif
`;var Rh=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Ch=`
vec3 packNormalToRGB( const in vec3 normal ) {
return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.; 
const float UnpackDownscale = 255. / 256.; 
const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
if( v <= 0.0 )
return vec4( 0., 0., 0., 0. );
if( v >= 1.0 )
return vec4( 1., 1., 1., 1. );
float vuf;
float af = modf( v * PackFactors.a, vuf );
float bf = modf( vuf * ShiftRight8, vuf );
float gf = modf( vuf * ShiftRight8, vuf );
return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
if( v <= 0.0 )
return vec3( 0., 0., 0. );
if( v >= 1.0 )
return vec3( 1., 1., 1. );
float vuf;
float bf = modf( v * PackFactors.b, vuf );
float gf = modf( vuf * ShiftRight8, vuf );
return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
if( v <= 0.0 )
return vec2( 0., 0. );
if( v >= 1.0 )
return vec2( 1., 1. );
float vuf;
float gf = modf( v * 256., vuf );
return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
#ifdef USE_REVERSED_DEPTH_BUFFER
return depth * ( far - near ) - far;
#else
return depth * ( near - far ) - near;
#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
#ifdef USE_REVERSED_DEPTH_BUFFER
return ( near * far ) / ( ( near - far ) * depth - near );
#else
return ( near * far ) / ( ( far - near ) * depth - far );
#endif
}
`;var Ph=`
#ifdef PREMULTIPLIED_ALPHA
gl_FragColor.rgb *= gl_FragColor.a;
#endif
`;var Lh=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;var Dh=`
#ifdef DITHERING
gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif
`;var Ih=`
#ifdef DITHERING
vec3 dithering( vec3 color ) {
float grid_position = rand( gl_FragCoord.xy );
vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
return color + dither_shift_RGB;
}
#endif
`;var Nh=`
float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
roughnessFactor *= texelRoughness.g;
#endif
`;var Uh=`
#ifdef USE_ROUGHNESSMAP
uniform sampler2D roughnessMap;
#endif
`;var Fh=`
#if NUM_SPOT_LIGHT_COORDS > 0
varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
#define SUN_LIGHT_CASCADES 2
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
#else
uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
#endif
uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
struct SunLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
#else
uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
#endif
varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
struct DirectionalLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
#else
uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
#endif
struct SpotLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
#elif defined( SHADOWMAP_TYPE_BASIC )
uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
#endif
varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
struct PointLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
float shadowCameraNear;
float shadowCameraFar;
};
uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float interleavedGradientNoise( vec2 position ) {
return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
}
vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
const float goldenAngle = 2.399963229728653;
float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
float theta = float( sampleIndex ) * goldenAngle + phi;
return vec2( cos( theta ), sin( theta ) ) * r;
}
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
vec2 radius = shadowRadius * texelSize;
float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
shadow = (
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
) * 0.2;
}
return mix( 1.0, shadow, shadowIntensity );
}
#elif defined( SHADOWMAP_TYPE_VSM )
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
float mean = distribution.x;
float variance = distribution.y * distribution.y;
#ifdef USE_REVERSED_DEPTH_BUFFER
float hard_shadow = step( mean, shadowCoord.z );
#else
float hard_shadow = step( shadowCoord.z, mean );
#endif
if ( hard_shadow == 1.0 ) {
shadow = 1.0;
} else {
variance = max( variance, 0.0000001 );
float d = shadowCoord.z - mean;
float p_max = variance / ( variance + d * d );
p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
shadow = max( hard_shadow, p_max );
}
}
return mix( 1.0, shadow, shadowIntensity );
}
#else 
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadow = step( depth, shadowCoord.z );
#else
shadow = step( shadowCoord.z, depth );
#endif
}
return mix( 1.0, shadow, shadowIntensity );
}
#endif
#if NUM_SUN_LIGHT_SHADOWS > 0
float getSunShadow(
#if defined( SHADOWMAP_TYPE_PCF )
sampler2DShadow shadowMap,
#else
sampler2D shadowMap,
#endif
SunLightShadow sunLightShadow,
int shadowIndex
) {
vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
float viewDepth = vSunShadowWorldPosition.w;
int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
float shadow = 1.0;
for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
float cascadeShadow = getShadow(
shadowMap,
sunLightShadow.shadowMapSize,
sunLightShadow.shadowIntensity,
sunLightShadow.shadowBias,
sunLightShadow.shadowRadius,
sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
);
shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
}
}
return shadow;
}
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
float shadow = 1.0;
vec3 lightToPosition = shadowCoord.xyz;
vec3 bd3D = normalize( lightToPosition );
vec3 absVec = abs( lightToPosition );
float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
float lightDistance = length( lightToPosition );
float depthRange = shadowCameraFar - shadowCameraNear;
#ifdef USE_REVERSED_DEPTH_BUFFER
float depthA = - shadowCameraNear / depthRange - shadowBias;
float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
#else
float depthA = shadowCameraFar / depthRange + shadowBias;
float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
#endif
float texelSize = shadowRadius / shadowMapSize.x;
vec3 absDir = abs( bd3D );
vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
tangent = normalize( cross( bd3D, tangent ) );
vec3 bitangent = cross( bd3D, tangent );
float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
shadow = 0.0;
for ( int i = 0; i < 5; i ++ ) {
vec2 offset = vogelDiskSample( i, 5, phi );
vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
vec3 absDirection = abs( direction );
float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
shadow += texture( shadowMap, vec4( direction, dp ) );
}
shadow *= 0.2;
}
return mix( 1.0, shadow, shadowIntensity );
}
#elif defined( SHADOWMAP_TYPE_BASIC )
float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
float shadow = 1.0;
vec3 lightToPosition = shadowCoord.xyz;
vec3 absVec = abs( lightToPosition );
float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
dp += shadowBias;
vec3 bd3D = normalize( lightToPosition );
float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
depth = 1.0 - depth;
#endif
shadow = step( dp, depth );
}
return mix( 1.0, shadow, shadowIntensity );
}
#endif
#endif
#endif
`;var Oh=`
#if NUM_SPOT_LIGHT_COORDS > 0
uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
struct DirectionalLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
struct SpotLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
struct PointLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
float shadowCameraNear;
float shadowCameraFar;
};
uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
#endif
/*
#if NUM_RECT_AREA_LIGHTS > 0
#endif
*/
#endif
`;var Bh=`
#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
#ifdef HAS_NORMAL
vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
#else
vec3 shadowWorldNormal = vec3( 0.0 ); 
#endif
vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
#if NUM_SUN_LIGHT_SHADOWS > 0
vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
vSunShadowWorldNormal = shadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
/*
#if NUM_RECT_AREA_LIGHTS > 0
#endif
*/
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
shadowWorldPosition = worldPosition;
#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
#endif
vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
`;var Gh=`
float getShadowMask() {
float shadow = 1.0;
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
sunLight = sunLightShadows[ i ];
shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
directionalLight = directionalLightShadows[ i ];
shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
SpotLightShadow spotLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
spotLight = spotLightShadows[ i ];
shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
PointLightShadow pointLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
pointLight = pointLightShadows[ i ];
shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
}
#pragma unroll_loop_end
#endif
/*
#if NUM_RECT_AREA_LIGHTS > 0
#endif
*/
#endif
return shadow;
}
`;var zh=`
#ifdef USE_SKINNING
mat4 boneMatX = getBoneMatrix( skinIndex.x );
mat4 boneMatY = getBoneMatrix( skinIndex.y );
mat4 boneMatZ = getBoneMatrix( skinIndex.z );
mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif
`;var Hh=`
#ifdef USE_SKINNING
uniform mat4 bindMatrix;
uniform mat4 bindMatrixInverse;
uniform highp sampler2D boneTexture;
mat4 getBoneMatrix( const in float i ) {
int size = textureSize( boneTexture, 0 ).x;
int j = int( i ) * 4;
int x = j % size;
int y = j / size;
vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
return mat4( v1, v2, v3, v4 );
}
#endif
`;var Vh=`
#ifdef USE_SKINNING
vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
vec4 skinned = vec4( 0.0 );
skinned += boneMatX * skinVertex * skinWeight.x;
skinned += boneMatY * skinVertex * skinWeight.y;
skinned += boneMatZ * skinVertex * skinWeight.z;
skinned += boneMatW * skinVertex * skinWeight.w;
transformed = ( bindMatrixInverse * skinned ).xyz;
#endif
`;var kh=`
#ifdef USE_SKINNING
mat4 skinMatrix = mat4( 0.0 );
skinMatrix += skinWeight.x * boneMatX;
skinMatrix += skinWeight.y * boneMatY;
skinMatrix += skinWeight.z * boneMatZ;
skinMatrix += skinWeight.w * boneMatW;
skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
#ifdef USE_TANGENT
objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
#endif
#endif
`;var Wh=`
float specularStrength;
#ifdef USE_SPECULARMAP
vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
specularStrength = texelSpecular.r;
#else
specularStrength = 1.0;
#endif
`;var Xh=`
#ifdef USE_SPECULARMAP
uniform sampler2D specularMap;
#endif
`;var qh=`
#if defined( TONE_MAPPING )
gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif
`;var Yh=`
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
color *= toneMappingExposure;
return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
color *= toneMappingExposure;
color = max( vec3( 0.0 ), color - 0.004 );
return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
const mat3 ACESInputMat = mat3(
vec3( 0.59719, 0.07600, 0.02840 ), 
vec3( 0.35458, 0.90834, 0.13383 ),
vec3( 0.04823, 0.01566, 0.83777 )
);
const mat3 ACESOutputMat = mat3(
vec3(  1.60475, -0.10208, -0.00327 ), 
vec3( -0.53108,  1.10813, -0.07276 ),
vec3( -0.07367, -0.00605,  1.07602 )
);
color *= toneMappingExposure / 0.6;
color = ACESInputMat * color;
color = RRTAndODTFit( color );
color = ACESOutputMat * color;
return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
vec3( 1.6605, - 0.1246, - 0.0182 ),
vec3( - 0.5876, 1.1329, - 0.1006 ),
vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
vec3( 0.6274, 0.0691, 0.0164 ),
vec3( 0.3293, 0.9195, 0.0880 ),
vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
vec3 x2 = x * x;
vec3 x4 = x2 * x2;
return + 15.5 * x4 * x2
- 40.14 * x4 * x
+ 31.96 * x4
- 6.868 * x2 * x
+ 0.4298 * x2
+ 0.1191 * x
- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
const mat3 AgXInsetMatrix = mat3(
vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
);
const mat3 AgXOutsetMatrix = mat3(
vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
);
const float AgxMinEv = - 12.47393;  
const float AgxMaxEv = 4.026069;    
color *= toneMappingExposure;
color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
color = AgXInsetMatrix * color;
color = max( color, 1e-10 ); 
color = log2( color );
color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
color = clamp( color, 0.0, 1.0 );
color = agxDefaultContrastApprox( color );
color = AgXOutsetMatrix * color;
color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
color = clamp( color, 0.0, 1.0 );
return color;
}
vec3 NeutralToneMapping( vec3 color ) {
const float StartCompression = 0.8 - 0.04;
const float Desaturation = 0.15;
color *= toneMappingExposure;
float x = min( color.r, min( color.g, color.b ) );
float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
color -= offset;
float peak = max( color.r, max( color.g, color.b ) );
if ( peak < StartCompression ) return color;
float d = 1. - StartCompression;
float newPeak = 1. - d * d / ( peak + d - StartCompression );
color *= newPeak / peak;
float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Zh=`
#ifdef USE_TRANSMISSION
material.transmission = transmission;
material.transmissionAlpha = 1.0;
material.thickness = thickness;
material.attenuationDistance = attenuationDistance;
material.attenuationColor = attenuationColor;
#ifdef USE_TRANSMISSIONMAP
material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
#endif
#ifdef USE_THICKNESSMAP
material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
#endif
vec3 pos = vWorldPosition;
vec3 v = normalize( cameraPosition - pos );
vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
vec4 transmitted = getIBLVolumeRefraction(
n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
material.attenuationColor, material.attenuationDistance );
material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif
`;var Jh=`
#ifdef USE_TRANSMISSION
uniform float transmission;
uniform float thickness;
uniform float attenuationDistance;
uniform vec3 attenuationColor;
#ifdef USE_TRANSMISSIONMAP
uniform sampler2D transmissionMap;
#endif
#ifdef USE_THICKNESSMAP
uniform sampler2D thicknessMap;
#endif
uniform vec2 transmissionSamplerSize;
uniform sampler2D transmissionSamplerMap;
uniform mat4 modelMatrix;
uniform mat4 projectionMatrix;
varying vec3 vWorldPosition;
float w0( float a ) {
return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
}
float w1( float a ) {
return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
}
float w2( float a ){
return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
}
float w3( float a ) {
return ( 1.0 / 6.0 ) * ( a * a * a );
}
float g0( float a ) {
return w0( a ) + w1( a );
}
float g1( float a ) {
return w2( a ) + w3( a );
}
float h0( float a ) {
return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
}
float h1( float a ) {
return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
}
vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
uv = uv * texelSize.zw + 0.5;
vec2 iuv = floor( uv );
vec2 fuv = fract( uv );
float g0x = g0( fuv.x );
float g1x = g1( fuv.x );
float h0x = h0( fuv.x );
float h1x = h1( fuv.x );
float h0y = h0( fuv.y );
float h1y = h1( fuv.y );
vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
}
vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
vec2 fLodSizeInv = 1.0 / fLodSize;
vec2 cLodSizeInv = 1.0 / cLodSize;
vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
return mix( fSample, cSample, fract( lod ) );
}
vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
vec3 modelScale;
modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
return normalize( refractionVector ) * thickness * modelScale;
}
float applyIorToRoughness( const in float roughness, const in float ior ) {
return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
}
vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
}
vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
if ( isinf( attenuationDistance ) ) {
return vec3( 1.0 );
} else {
vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); 
return transmittance;
}
}
vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
const in vec3 attenuationColor, const in float attenuationDistance ) {
vec4 transmittedLight;
vec3 transmittance;
#ifdef USE_DISPERSION
float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
for ( int i = 0; i < 3; i ++ ) {
vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
vec3 refractedRayExit = position + transmissionRay;
vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
vec2 refractionCoords = ndcPos.xy / ndcPos.w;
refractionCoords += 1.0;
refractionCoords /= 2.0;
vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
transmittedLight[ i ] = transmissionSample[ i ];
transmittedLight.a += transmissionSample.a;
transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
}
transmittedLight.a /= 3.0;
#else
vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
vec3 refractedRayExit = position + transmissionRay;
vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
vec2 refractionCoords = ndcPos.xy / ndcPos.w;
refractionCoords += 1.0;
refractionCoords /= 2.0;
transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
#endif
vec3 attenuatedColor = transmittance * transmittedLight.rgb;
vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
}
#endif
`;var Kh=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
varying vec2 vUv;
#endif
#ifdef USE_MAP
varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
uniform mat3 transmissionMapTransform;
varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
uniform mat3 thicknessMapTransform;
varying vec2 vThicknessMapUv;
#endif
`;var $h=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
varying vec2 vUv;
#endif
#ifdef USE_MAP
uniform mat3 mapTransform;
varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
uniform mat3 alphaMapTransform;
varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
uniform mat3 lightMapTransform;
varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
uniform mat3 aoMapTransform;
varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
uniform mat3 bumpMapTransform;
varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
uniform mat3 normalMapTransform;
varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
uniform mat3 displacementMapTransform;
varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
uniform mat3 emissiveMapTransform;
varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
uniform mat3 metalnessMapTransform;
varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
uniform mat3 roughnessMapTransform;
varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
uniform mat3 diffuseRoughnessMapTransform;
varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
uniform mat3 anisotropyMapTransform;
varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
uniform mat3 clearcoatMapTransform;
varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
uniform mat3 clearcoatNormalMapTransform;
varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
uniform mat3 clearcoatRoughnessMapTransform;
varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
uniform mat3 sheenColorMapTransform;
varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
uniform mat3 sheenRoughnessMapTransform;
varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
uniform mat3 iridescenceMapTransform;
varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
uniform mat3 iridescenceThicknessMapTransform;
varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
uniform mat3 specularMapTransform;
varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
uniform mat3 specularColorMapTransform;
varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
uniform mat3 specularIntensityMapTransform;
varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
uniform mat3 transmissionMapTransform;
varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
uniform mat3 thicknessMapTransform;
varying vec2 vThicknessMapUv;
#endif
`;var Qh=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif
`;var jh=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
worldPosition = batchingMatrix * worldPosition;
#endif
#ifdef USE_INSTANCING
worldPosition = instanceMatrix * worldPosition;
#endif
worldPosition = modelMatrix * worldPosition;
#endif
`;var ed=`
varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
gl_Position = vec4( position.xy, 1.0, 1.0 );
}
`,td=`
uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
vec4 texColor = texture2D( t2D, vUv );
#ifdef DECODE_VIDEO_TEXTURE
texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
#endif
texColor.rgb *= backgroundIntensity;
gl_FragColor = texColor;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}
`;var id=`
varying vec3 vWorldDirection;
#include <common>
void main() {
vWorldDirection = transformDirection( position, modelMatrix );
#include <begin_vertex>
#include <project_vertex>
gl_Position.z = gl_Position.w; 
}
`,rd=`
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
vec3 d = vec3( 2.0 * uv - 1.0, side );
return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
vec3 a = abs( direction );
int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
vec3 d = direction / max( max( a.x, a.y ), a.z );
float side = d[ axis ];
vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
float size = float( textureSize( envMap, 0 ).x );
vec2 p = uv * size - 0.5;
vec2 i = floor( p );
vec2 f = p - i;
vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
vec2 s0 = 1.0 - s1;
vec2 q = 1.0 - f;
vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
return mix(
mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
s1.y
);
}
#endif
void main() {
#ifdef ENVMAP_TYPE_PMREM
vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
#else
vec3 direction = backgroundRotation * vWorldDirection;
vec4 texColor;
if ( backgroundBlurriness > 0.0 ) {
texColor = sampleBlurred( direction );
} else {
texColor = textureCube( envMap, direction );
}
#endif
texColor.rgb *= backgroundIntensity;
gl_FragColor = texColor;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}
`;var nd=`
varying vec3 vWorldDirection;
#include <common>
void main() {
vWorldDirection = transformDirection( position, modelMatrix );
#include <begin_vertex>
#include <project_vertex>
gl_Position.z = gl_Position.w; 
}
`,od=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
gl_FragColor = texColor;
gl_FragColor.a *= opacity;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}
`;var sd=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
#include <uv_vertex>
#include <batching_vertex>
#include <skinbase_vertex>
#include <morphinstance_vertex>
#ifdef USE_DISPLACEMENTMAP
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinnormal_vertex>
#endif
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
vHighPrecisionZW = gl_Position.zw;
}
`,ad=`
#if DEPTH_PACKING == 3200
uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
vec4 diffuseColor = vec4( 1.0 );
#include <clipping_planes_fragment>
#if DEPTH_PACKING == 3200
diffuseColor.a = opacity;
#endif
#include <map_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <logdepthbuf_fragment>
#ifdef USE_REVERSED_DEPTH_BUFFER
float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
#else
float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
#endif
#if DEPTH_PACKING == 3200
gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
#elif DEPTH_PACKING == 3201
gl_FragColor = packDepthToRGBA( fragCoordZ );
#elif DEPTH_PACKING == 3202
gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
#elif DEPTH_PACKING == 3203
gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
#endif
}
`;var ld=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>
#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#endif
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
#include <worldpos_vertex>
#include <envmap_vertex>
#include <fog_vertex>
}
`,cd=`
uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <specularmap_fragment>
ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
#ifdef USE_LIGHTMAP
vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
#else
reflectedLight.indirectDiffuse += vec3( 1.0 );
#endif
#include <aomap_fragment>
reflectedLight.indirectDiffuse *= diffuseColor.rgb;
vec3 outgoingLight = reflectedLight.indirectDiffuse;
#include <envmap_fragment>
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}
`;var fd=`
#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <normal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
vViewPosition = - mvPosition.xyz;
#include <worldpos_vertex>
#include <shadowmap_vertex>
#include <fog_vertex>
#ifdef USE_TRANSMISSION
vWorldPosition = worldPosition.xyz;
#endif
}
`,ud=`
#define STANDARD
#ifdef PHYSICAL
#define IOR
#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
uniform float ior;
#endif
#ifdef USE_SPECULAR
uniform float specularIntensity;
uniform vec3 specularColor;
#ifdef USE_SPECULAR_COLORMAP
uniform sampler2D specularColorMap;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
uniform sampler2D specularIntensityMap;
#endif
#endif
#ifdef USE_CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
uniform float diffuseRoughness;
#ifdef USE_DIFFUSE_ROUGHNESSMAP
uniform sampler2D diffuseRoughnessMap;
#endif
#endif
#ifdef USE_DISPERSION
uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
uniform float iridescence;
uniform float iridescenceIOR;
uniform float iridescenceThicknessMinimum;
uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
uniform vec3 sheenColor;
uniform float sheenRoughness;
#ifdef USE_SHEEN_COLORMAP
uniform sampler2D sheenColorMap;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
uniform sampler2D sheenRoughnessMap;
#endif
#endif
#ifdef USE_ANISOTROPY
uniform vec2 anisotropyVector;
#ifdef USE_ANISOTROPYMAP
uniform sampler2D anisotropyMap;
#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
vec3 totalEmissiveRadiance = emissive;
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <roughnessmap_fragment>
#include <metalnessmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <clearcoat_normal_fragment_begin>
#include <clearcoat_normal_fragment_maps>
#include <emissivemap_fragment>
#include <lights_physical_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
#include <transmission_fragment>
vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
#ifdef USE_SHEEN
outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
#endif
#ifdef USE_CLEARCOAT
float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
#endif
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}
`;var hd=`
uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
vec4 mvPosition = modelViewMatrix[ 3 ];
vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
#ifndef USE_SIZEATTENUATION
bool isPerspective = isPerspectiveMatrix( projectionMatrix );
if ( isPerspective ) scale *= - mvPosition.z;
#endif
vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
vec2 rotatedPosition;
rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
mvPosition.xy += rotatedPosition;
gl_Position = projectionMatrix * mvPosition;
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
#include <fog_vertex>
}
`,dd=`
uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
vec3 outgoingLight = vec3( 0.0 );
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
outgoingLight = diffuseColor.rgb;
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}
`;var tt={alphahash_fragment:tu,alphahash_pars_fragment:iu,alphamap_fragment:ru,alphamap_pars_fragment:nu,alphatest_fragment:ou,alphatest_pars_fragment:su,aomap_fragment:au,aomap_pars_fragment:lu,batching_pars_vertex:cu,batching_vertex:fu,begin_vertex:uu,beginnormal_vertex:hu,bsdfs:du,iridescence_fragment:pu,bumpmap_pars_fragment:mu,clipping_planes_fragment:gu,clipping_planes_pars_fragment:xu,clipping_planes_pars_vertex:_u,clipping_planes_vertex:Mu,color_fragment:Su,color_pars_fragment:vu,color_pars_vertex:yu,color_vertex:Eu,common:Tu,defaultnormal_vertex:Au,displacementmap_pars_vertex:bu,displacementmap_vertex:wu,emissivemap_fragment:Ru,emissivemap_pars_fragment:Cu,colorspace_fragment:Pu,colorspace_pars_fragment:Lu,envmap_fragment:Du,envmap_common_pars_fragment:Iu,envmap_pars_fragment:Nu,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:qu,envmap_vertex:Fu,fog_vertex:Ou,fog_pars_vertex:Bu,fog_fragment:Gu,fog_pars_fragment:zu,gradientmap_pars_fragment:Hu,lightmap_pars_fragment:Vu,lights_lambert_fragment:ku,lights_lambert_pars_fragment:Wu,lights_pars_begin:Xu,lights_toon_fragment:Yu,lights_toon_pars_fragment:Zu,lights_phong_fragment:Ju,lights_phong_pars_fragment:Ku,lights_physical_fragment:$u,lights_physical_pars_fragment:Qu,lights_fragment_begin:ju,lights_fragment_maps:eh,lights_fragment_end:th,lightprobes_pars_fragment:ih,logdepthbuf_fragment:rh,logdepthbuf_pars_fragment:nh,logdepthbuf_pars_vertex:oh,logdepthbuf_vertex:sh,map_fragment:ah,map_pars_fragment:lh,map_particle_fragment:ch,map_particle_pars_fragment:fh,metalnessmap_fragment:uh,metalnessmap_pars_fragment:hh,morphinstance_vertex:dh,morphcolor_vertex:ph,morphnormal_vertex:mh,morphtarget_pars_vertex:gh,morphtarget_vertex:xh,normal_fragment_begin:_h,normal_fragment_maps:Mh,normal_pars_fragment:Sh,normal_pars_vertex:vh,normal_vertex:yh,normalmap_pars_fragment:Eh,clearcoat_normal_fragment_begin:Th,clearcoat_normal_fragment_maps:Ah,clearcoat_pars_fragment:bh,iridescence_pars_fragment:wh,opaque_fragment:Rh,packing:Ch,premultiplied_alpha_fragment:Ph,project_vertex:Lh,dithering_fragment:Dh,dithering_pars_fragment:Ih,roughnessmap_fragment:Nh,roughnessmap_pars_fragment:Uh,shadowmap_pars_fragment:Fh,shadowmap_pars_vertex:Oh,shadowmap_vertex:Bh,shadowmask_pars_fragment:Gh,skinbase_vertex:zh,skinning_pars_vertex:Hh,skinning_vertex:Vh,skinnormal_vertex:kh,specularmap_fragment:Wh,specularmap_pars_fragment:Xh,tonemapping_fragment:qh,tonemapping_pars_fragment:Yh,transmission_fragment:Zh,transmission_pars_fragment:Jh,uv_pars_fragment:Kh,uv_pars_vertex:$h,uv_vertex:Qh,worldpos_vertex:jh,background_vert:ed,background_frag:td,backgroundCube_vert:id,backgroundCube_frag:rd,cube_vert:nd,cube_frag:od,depth_vert:sd,depth_frag:ad,distance_vert:"",distance_frag:"",equirect_vert:"",equirect_frag:"",linedashed_vert:"",linedashed_frag:"",meshbasic_vert:ld,meshbasic_frag:cd,meshlambert_vert:"",meshlambert_frag:"",meshmatcap_vert:"",meshmatcap_frag:"",meshnormal_vert:"",meshnormal_frag:"",meshphong_vert:"",meshphong_frag:"",meshphysical_vert:fd,meshphysical_frag:ud,meshtoon_vert:"",meshtoon_frag:"",points_vert:"",points_frag:"",shadow_vert:"",shadow_frag:"",sprite_vert:hd,sprite_frag:dd};var Fr=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Kn(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Qi(5,5,5),o=new $t({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wt,blending:Ki});o.uniforms.tEquirect.value=t;let s=new bt(n,o),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=Nt),new Ur(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(o)}};var fo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new bt(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ai||e.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=md(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,o=this._cubeCamera;n.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),o.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uo(r,e,t){return new Fr(r,{minFilter:zi,generateMipmaps:e,type:Bt,colorSpace:Yr,depthBuffer:t})}function Or(r,e,t){return new $t({name:r,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:wt,blending:Ki,depthTest:!1,depthWrite:!1})}function pd(r){return Or(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function md(r){return Or(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vm=256,gd=256,km=512,Qa=class{constructor(e){this._cubeMapGenerator=new fo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,o=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,s=Math.min(Math.max(ts(6/o),16),Vm),a=Math.min(2*s,gd),l=2/a,c=2/s,f=Math.max(Math.sqrt(Math.max(o*o-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=uo(s,!1,!1),i.texture.minFilter=Nt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Wm());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=s>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===ai||e.mapping===vi?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max(ts(n),gd),km);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uo(o,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Wm(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}};var Fi={basic:{uniforms:ri([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:ri([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:ri([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:ri([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:ri([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Re(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:ri([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:ri([ve.points,ve.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:ri([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:ri([ve.common,ve.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:ri([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:ri([ve.sprite,ve.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:ri([ve.common,ve.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:ri([ve.lights,ve.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Fi.physical={uniforms:ri([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ja={r:0,b:0,g:0},Xm=new Ze,xd=new Oe;xd.set(-1,0,0,0,1,0,0,0,1);function _d(r,e,t,i,n,o){let s=new Re(0),a=n===!0?0:1,l,c,f=null,p=0,h=null,u=new WeakMap,g=null;function M(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let x=T.mapping;(x===ai||x===vi||x===dn||x===pn)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=d(C):T=e.get(T)}return T}function d(C){let T=C.background,x=u.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(C,x));let E=C.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==E){let D=T.image;if(!(D&&(T.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Qa(r)),x.renderTarget=g.fromTexture(T,E,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(C){let T=!1,x=M(C);x===null?A(s,a):x&&x.isColor&&(A(x,1),T=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(r.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(C,T){let x=M(T);x&&x.isCubeTexture?(c===void 0&&(c=new bt(new Qi(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:pr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=Qe.getTransfer(x.colorSpace)!==ct,(f!==x||p!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=x,p=x.version,h=r.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new bt(new Ui(2,2),new $t({name:"BackgroundMaterial",uniforms:pr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||p!==x.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,f=x,p=x.version,h=r.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,T){C.getRGB(ja,ka(r)),t.buffers.color.setClear(ja.r,ja.g,ja.b,T,o)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return s},setClearColor:function(C,T=1){s.set(C),a=T,A(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,A(s,a)},render:m,addToRenderList:v,dispose:y}}function Md(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null),o=n,s=!1;function a(N,O,U,F,V){let Q=!1,H=p(N,F,U,O);o!==H&&(o=H,c(o.object)),Q=u(N,F,U,V),Q&&g(N,F,U,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(Q||s)&&(s=!1,y(N,O,U,F),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function f(N){return r.deleteVertexArray(N)}function p(N,O,U,F){let V=F.wireframe===!0,Q=i[O.id];Q===void 0&&(Q={},i[O.id]=Q);let H=N.isInstancedMesh===!0?N.id:0,ee=Q[H];ee===void 0&&(ee={},Q[H]=ee);let W=ee[U.id];W===void 0&&(W={},ee[U.id]=W);let j=W[V];return j===void 0&&(j=h(l()),W[V]=j),j}function h(N){let O=[],U=[],F=[];for(let V=0;V<t;V++)O[V]=0,U[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:F,object:N,attributes:{},index:null}}function u(N,O,U,F){let V=o.attributes,Q=O.attributes,H=0,ee=U.getAttributes();for(let W in ee)if(ee[W].location>=0){let pe=V[W],be=Q[W];if(be===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(be=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(be=N.instanceColor)),pe===void 0||pe.attribute!==be||be&&pe.data!==be.data)return!0;H++}return o.attributesNum!==H||o.index!==F}function g(N,O,U,F){let V={},Q=O.attributes,H=0,ee=U.getAttributes();for(let W in ee)if(ee[W].location>=0){let pe=Q[W];pe===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor));let be={};be.attribute=pe,pe&&pe.data&&(be.data=pe.data),V[W]=be,H++}o.attributes=V,o.attributesNum=H,o.index=F}function M(){let N=o.newAttributes;for(let O=0,U=N.length;O<U;O++)N[O]=0}function d(N){m(N,0)}function m(N,O){let U=o.newAttributes,F=o.enabledAttributes,V=o.attributeDivisors;U[N]=1,F[N]===0&&(r.enableVertexAttribArray(N),F[N]=1),V[N]!==O&&(r.vertexAttribDivisor(N,O),V[N]=O)}function v(){let N=o.newAttributes,O=o.enabledAttributes;for(let U=0,F=O.length;U<F;U++)O[U]!==N[U]&&(r.disableVertexAttribArray(U),O[U]=0)}function A(N,O,U,F,V,Q,H){H===!0?r.vertexAttribIPointer(N,O,U,V,Q):r.vertexAttribPointer(N,O,U,F,V,Q)}function y(N,O,U,F){M();let V=F.attributes,Q=U.getAttributes(),H=O.defaultAttributeValues;for(let ee in Q){let W=Q[ee];if(W.location>=0){let j=V[ee];if(j===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let pe=j.normalized,be=j.itemSize,je=e.get(j);if(je===void 0)continue;let ne=je.buffer,Me=je.type,Ce=je.bytesPerElement,Be=Me===r.INT||Me===r.UNSIGNED_INT||j.gpuType===mn;if(j.isInterleavedBufferAttribute){let me=j.data,Fe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,gt=j.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ke=0;Ke<W.locationSize;Ke++)m(W.location+Ke,me.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ke=0;Ke<W.locationSize;Ke++)d(W.location+Ke);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let Ke=0;Ke<W.locationSize;Ke++)A(W.location+Ke,be/W.locationSize,Me,pe,Fe*Ce,(gt+be/W.locationSize*Ke)*Ce,Be)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)m(W.location+me,j.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<W.locationSize;me++)d(W.location+me);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let me=0;me<W.locationSize;me++)A(W.location+me,be/W.locationSize,Me,pe,be*Ce,be/W.locationSize*me*Ce,Be)}}else if(H!==void 0){let pe=H[ee];if(pe!==void 0)switch(pe.length){case 2:r.vertexAttrib2fv(W.location,pe);break;case 3:r.vertexAttrib3fv(W.location,pe);break;case 4:r.vertexAttrib4fv(W.location,pe);break;default:r.vertexAttrib1fv(W.location,pe)}}}}v()}function C(){D();for(let N in i){let O=i[N];for(let U in O){let F=O[U];for(let V in F){let Q=F[V];for(let H in Q)f(Q[H].object),delete Q[H];delete F[V]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let U in O){let F=O[U];for(let V in F){let Q=F[V];for(let H in Q)f(Q[H].object),delete Q[H];delete F[V]}}delete i[N.id]}function x(N){for(let O in i){let U=i[O];for(let F in U){let V=U[F];if(V[N.id]===void 0)continue;let Q=V[N.id];for(let H in Q)f(Q[H].object),delete Q[H];delete V[N.id]}}}function E(N){for(let O in i){let U=i[O],F=N.isInstancedMesh===!0?N.id:0,V=U[F];if(V!==void 0){for(let Q in V){let H=V[Q];for(let ee in H)f(H[ee].object),delete H[ee];delete V[Q]}delete U[F],Object.keys(U).length===0&&delete i[O]}}}function D(){R(),s=!0,o!==n&&(o=n,c(o.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:d,disableUnusedAttributes:v}}function Sd(r,e,t){let i;function n(l){i=l}function o(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,f){f!==0&&(r.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];t.update(h,i,1)}this.setMode=n,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function vd(r,e,t,i){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(x){return!(x!==yi&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let E=x===Bt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Xt&&x!==Lt&&!E&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(De("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_TEXTURE_SIZE),d=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),A=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:y,maxSamples:C,samples:T}}function yd(r){let e=this,t=null,i=0,n=!1,o=!1,s=new wi,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let u=p.length!==0||h||i!==0||n;return n=h,i=p.length,u},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,h){t=f(p,h,0)},this.setState=function(p,h,u){let g=p.clippingPlanes,M=p.clipIntersection,d=p.clipShadows,m=r.get(p);if(!n||g===null||g.length===0||o&&!d)o?f(null):c();else{let v=o?0:i,A=v*4,y=m.clippingState||null;l.value=y,y=f(g,h,A,u);for(let C=0;C!==A;++C)y[C]=t[C];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,h,u,g){let M=p!==null?p.length:0,d=null;if(M!==0){if(d=l.value,g!==!0||d===null){let m=u+M*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let A=0,y=u;A!==M;++A,y+=4)s.copy(p[A]).applyMatrix4(v,a),s.normal.toArray(d,y),d[y+3]=s.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}var Ed=256,qm=3,Ym=20,Td=256,Ad=16,Zm=3,Jm=new P,Km=new Re,Br=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,o={}){let{size:s=256,position:a=Jm}=o,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Km));let d=new Ur(i,n,f);return d.position.copy(a),d.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=g,e.background=M,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,ts(e))}_fromTexture(e,t){e.mapping===ai||e.mapping===vi?this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=uo(e,!1,!1),i=Math.log2(e)-qm;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$m(),this._integrationMaterial=Qm());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Ad);for(let s=0;s<=i;s++){let a=r.lodToRoughness(s,i);if(s>i-Zm)o.roughness.value=a,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Td*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jm());let i=this._blurMaterial,n=i.uniforms,o=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=o.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(o,0,i)}};function $m(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qm(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jm(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ym}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bd(r){let e=new WeakMap,t=new WeakMap,i=null;function n(h,u=!1){return h==null?null:u?s(h):o(h)}function o(h){if(h&&h.isTexture){let u=h.mapping;if(u===dn||u===pn)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let M=new Fr(g.height);return M.fromEquirectangularTexture(r,h),e.set(h,M),h.addEventListener("dispose",c),a(M.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,g=u===dn||u===pn,M=u===ai||u===vi;if(g||M){let d=t.get(h),m=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Br(r)),d=g?i.fromEquirectangular(h,d):i.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let v=h.image;return g&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new Br(r)),d=g?i.fromEquirectangular(h):i.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",f),d.texture):null}}}return h}function a(h,u){return u===dn?h.mapping=ai:u===pn&&(h.mapping=vi),h}function l(h){let u=0,g=6;for(let M=0;M<g;M++)h[M]!==void 0&&u++;return u===g}function c(h){let u=h.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:p}}function wd(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&gi("WebGLRenderer: "+i+" extension not supported."),n}}}function Rd(r,e,t,i){let n={},o=new WeakMap,s=new FinalizationRegistry(g=>delete n[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete n[g.id],s.unregister(g);let M=o.get(g);M&&(e.remove(M),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return n[M.id]!==void 0||(M.addEventListener("dispose",a),n[M.id]=new WeakRef(M),s.register(M,M.id,M),t.memory.geometries++),M}function f(g){let M=g.attributes;for(let d in M)e.update(M[d],r.ARRAY_BUFFER)}function p(g){let M=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let v=M!==null?M.count:d.count-1,A=d.count>=65535?tn:en,y=new A(Math.ceil(v/3)*6,1),C=y.array;if(M!==null){let x=M.array;m=M.version;for(let E=0,D=0;E<v;E+=3){let R=x[E+0],N=x[E+1],O=x[E+2];C[D++]=R,C[D++]=N,C[D++]=N,C[D++]=O,C[D++]=O,C[D++]=R}}else{m=d.version;for(let x=0,E=0;x<v;x+=3){let D=x+0,R=x+1,N=x+2;C[E++]=D,C[E++]=R,C[E++]=R,C[E++]=N,C[E++]=N,C[E++]=D}}y.version=m;let T=o.get(g);T&&e.remove(T),o.set(g,y)}function h(g){let M=o.get(g);if(M){let d=g.index;d!==null&&M.version<d.version&&p(g)}else p(g);return o.get(g)}function u(){for(let g in n){let M=n[g].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function Cd(r,e,t){let i;function n(p){i=p}let o,s;function a(p){o=p.type,s=p.bytesPerElement}function l(p,h){r.drawElements(i,h,o,p*s),t.update(h,i,1)}function c(p,h,u){u!==0&&(r.drawElementsInstanced(i,h,o,p*s,u),t.update(h,i,u))}function f(p,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,o,p,0,u);let M=0;for(let d=0;d<u;d++)M+=h[d];t.update(M,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Pd(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=a*(o/3);break;case r.LINES:t.lines+=a*(o/2);break;case r.LINE_STRIP:t.lines+=a*(o-1);break;case r.LINE_LOOP:t.lines+=a*o;break;case r.POINTS:t.points+=a*o;break;default:$e("WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Ld(r,e,t){let i=new WeakMap,n=new mt;function o(s,a,l){let c=s.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,h=i.get(a);if(h===void 0||h.count!==p){let D=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],A=0;u===!0&&(A=1),g===!0&&(A=2),M===!0&&(A=3);let y=a.attributes.position.count*A,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*C*4*p),x=new Ln(T,y,C,p);x.type=Lt,x.needsUpdate=!0;let E=A*4;for(let R=0;R<p;R++){let N=d[R],O=m[R],U=v[R],F=y*C*4*R;for(let V=0;V<N.count;V++){let Q=V*E;u===!0&&(n.fromBufferAttribute(N,V),T[F+Q+0]=n.x,T[F+Q+1]=n.y,T[F+Q+2]=n.z,T[F+Q+3]=0),g===!0&&(n.fromBufferAttribute(O,V),T[F+Q+4]=n.x,T[F+Q+5]=n.y,T[F+Q+6]=n.z,T[F+Q+7]=0),M===!0&&(n.fromBufferAttribute(U,V),T[F+Q+8]=n.x,T[F+Q+9]=n.y,T[F+Q+10]=n.z,T[F+Q+11]=U.itemSize===4?n.w:1)}}h={count:p,texture:x,size:new J(y,C)},i.set(a,h),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let M=0;M<c.length;M++)u+=c[M];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:o}}function Dd(r,e,t,i,n){let o=new WeakMap;function s(c){let f=n.render.frame,p=c.geometry,h=e.get(c,p);if(o.get(h)!==f&&(e.update(h),o.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==f&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),o.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;o.get(u)!==f&&(u.update(),o.set(u,f))}return h}function a(){o=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:a}}var e0={[Us]:"LINEAR_TONE_MAPPING",[Fs]:"REINHARD_TONE_MAPPING",[Os]:"CINEON_TONE_MAPPING",[Bs]:"ACES_FILMIC_TONE_MAPPING",[zs]:"AGX_TONE_MAPPING",[hn]:"NEUTRAL_TONE_MAPPING",[Gs]:"CUSTOM_TONE_MAPPING"};function Id(r,e,t,i,n,o){let s=new Jt(e,t,{type:r,depthBuffer:n,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new pt;f.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Je([0,2,0,0,2,0],2));let p=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new bt(f,p),u=new mr(-1,1,1,-1,0,1),g=null,M=null,d=!1,m,v=null,A=[],y=!1,C=performance.now();this.setSize=function(T,x){s.setSize(T,x),a!==null&&a.setSize(T,x),l!==null&&l.setSize(T,x);for(let E=0;E<A.length;E++){let D=A[E];D.setSize&&D.setSize(T,x)}},this.setEffects=function(T){A=T,y=A.length>0&&A[0].isRenderPass===!0;let x=s.width,E=s.height;A.length>0&&a===null&&(a=new Jt(x,E,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(x,E,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));let D=n===!0&&A.some(R=>R.needsDepthTexture===!0);D!==(s.depthTexture!==null)&&(D===!0&&c===null&&(c=new Zi(x,E),o===!0&&(c.format=Di,c.type=sr)),s.dispose(),s.depthTexture=D?c:null,s.resolveDepthBuffer=D,s.storeMultisampledDepthBuffer=D);for(let R=0;R<A.length;R++){let N=A[R];N.setSize&&N.setSize(x,E),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,x){if(d||T.toneMapping===Si&&A.length===0)return!1;if(v=x,x!==null){let E=x.width,D=x.height;(s.width!==E||s.height!==D)&&this.setSize(E,D)}return y===!1&&T.setRenderTarget(s),m=T.toneMapping,T.toneMapping=Si,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=m,d=!0;let x=performance.now(),E=(x-C)/1e3;C=x;let D=s,R=a;for(let N=0;N<A.length;N++){let O=A[N];O.enabled!==!1&&(O.render(T,R,D,E),O.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(g!==T.outputColorSpace||M!==T.toneMapping){g=T.outputColorSpace,M=T.toneMapping,p.defines={},Qe.getTransfer(g)===ct&&(p.defines.SRGB_TRANSFER="");let N=e0[M];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,T.setRenderTarget(v),T.render(h,u),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}var zd=new Ut,Hd=new Zi(1,1),Vd=new $n(1),kd=new Ln,Wd=new oa,Xd=new Kn,Nd=[],Ud=[],Fd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function ho(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,o=Nd[n];if(o===void 0&&(o=new Float32Array(n),Nd[n]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,r[s].toArray(o,a)}return o}function Ht(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Vt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function el(r,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function t0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function i0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;r.uniform2fv(this.addr,e),Vt(t,e)}}function r0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;r.uniform3fv(this.addr,e),Vt(t,e)}}function n0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;r.uniform4fv(this.addr,e),Vt(t,e)}}function o0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Bd.set(i),r.uniformMatrix2fv(this.addr,!1,Bd),Vt(t,i)}}function s0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Od.set(i),r.uniformMatrix3fv(this.addr,!1,Od),Vt(t,i)}}function a0(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Fd.set(i),r.uniformMatrix4fv(this.addr,!1,Fd),Vt(t,i)}}function l0(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function c0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;r.uniform2iv(this.addr,e),Vt(t,e)}}function f0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;r.uniform3iv(this.addr,e),Vt(t,e)}}function u0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;r.uniform4iv(this.addr,e),Vt(t,e)}}function h0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function d0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;r.uniform2uiv(this.addr,e),Vt(t,e)}}function p0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;r.uniform3uiv(this.addr,e),Vt(t,e)}}function m0(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;r.uniform4uiv(this.addr,e),Vt(t,e)}}function tl(r){return r.version===0&&(r.compareFunction=$s,r.needsUpdate=!0),r}function g0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let o;this.type===r.SAMPLER_2D_SHADOW?o=tl(Hd):o=zd,t.setTexture2D(e||o,n)}function x0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Wd,n)}function _0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let o;this.type===r.SAMPLER_CUBE_SHADOW?o=tl(Vd):o=Xd,t.setTextureCube(e||o,n)}function M0(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||kd,n)}function S0(r){switch(r){case 5126:return t0;case 35664:return i0;case 35665:return r0;case 35666:return n0;case 35674:return o0;case 35675:return s0;case 35676:return a0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return f0;case 35669:case 35673:return u0;case 5125:return h0;case 36294:return d0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return M0}}function v0(r,e){r.uniform1fv(this.addr,e)}function y0(r,e){let t=ho(e,this.size,2);r.uniform2fv(this.addr,t)}function E0(r,e){let t=ho(e,this.size,3);r.uniform3fv(this.addr,t)}function T0(r,e){let t=ho(e,this.size,4);r.uniform4fv(this.addr,t)}function A0(r,e){let t=ho(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function b0(r,e){let t=ho(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function w0(r,e){let t=ho(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function R0(r,e){r.uniform1iv(this.addr,e)}function C0(r,e){r.uniform2iv(this.addr,e)}function P0(r,e){r.uniform3iv(this.addr,e)}function L0(r,e){r.uniform4iv(this.addr,e)}function D0(r,e){r.uniform1uiv(this.addr,e)}function I0(r,e){r.uniform2uiv(this.addr,e)}function N0(r,e){r.uniform3uiv(this.addr,e)}function U0(r,e){r.uniform4uiv(this.addr,e)}function F0(r,e,t){let i=this.cache,n=e.length,o=el(t,n);Ht(i,o)||(r.uniform1iv(this.addr,o),Vt(i,o));let s;this.type===r.SAMPLER_2D_SHADOW?s=tl(Hd):s=zd;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||s,o[a])}function O0(r,e,t){let i=this.cache,n=e.length,o=el(t,n);Ht(i,o)||(r.uniform1iv(this.addr,o),Vt(i,o));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Wd,o[s])}function B0(r,e,t){let i=this.cache,n=e.length,o=el(t,n);Ht(i,o)||(r.uniform1iv(this.addr,o),Vt(i,o));let s;this.type===r.SAMPLER_CUBE_SHADOW?s=tl(Vd):s=Xd;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||s,o[a])}function G0(r,e,t){let i=this.cache,n=e.length,o=el(t,n);Ht(i,o)||(r.uniform1iv(this.addr,o),Vt(i,o));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||kd,o[s])}function z0(r){switch(r){case 5126:return v0;case 35664:return y0;case 35665:return E0;case 35666:return T0;case 35674:return A0;case 35675:return b0;case 35676:return w0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return I0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return G0}}var ec=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=S0(t.type)}},tc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let o=0,s=n.length;o!==s;++o){let a=n[o];a.setValue(e,t[a.id],i)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Gd(r,e){r.seq.push(e),r.map[e.id]=e}function H0(r,e,t){let i=r.name,n=i.length;for(jl.lastIndex=0;;){let o=jl.exec(i),s=jl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===n){Gd(t,c===void 0?new ec(a,r,e):new tc(a,r,e));break}else{let p=t.map[a];p===void 0&&(p=new ic(a),Gd(t,p)),t=p}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),l=e.getUniformLocation(t,a.name);H0(a,l,this)}let n=[],o=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):o.push(s);n.length>0&&(this.seq=n.concat(o))}setValue(e,t,i,n){let o=this.map[t];o!==void 0&&o.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,o=e.length;n!==o;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function rc(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var V0=37297,k0=0;function W0(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=n;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var qd=new Oe;function X0(r){Qe._getMatrix(qd,Qe.workingColorSpace,r);let e=`mat3( ${qd.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(r)){case Zr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Yd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),o=(r.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+W0(r.getShaderSource(e),a)}else return o}function q0(r,e){let t=X0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y0={[Us]:"Linear",[Fs]:"Reinhard",[Os]:"Cineon",[Bs]:"ACESFilmic",[zs]:"AgX",[hn]:"Neutral",[Gs]:"Custom"};function Z0(r,e){let t=Y0[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new P;function J0(){Qe.getLuminanceCoefficients(il);let r=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function $0(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Q0(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let o=r.getActiveAttrib(e,n),s=o.name,a=1;o.type===r.FLOAT_MAT2&&(a=2),o.type===r.FLOAT_MAT3&&(a=3),o.type===r.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:r.getAttribLocation(e,s),locationSize:a}}return t}function As(r){return r!==""}function Zd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(r){return r.replace(j0,eg)}function eg(r,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nc(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(r){return r.replace(tg,ig)}function ig(r,e,t,i){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function $d(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var rg={[_r]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function ng(r){return rg[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var og={[vi]:"ENVMAP_MODE_REFRACTION"};function sg(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":og[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ag={[Ns]:"ENVMAP_BLENDING_MULTIPLY",[kc]:"ENVMAP_BLENDING_MIX",[Wc]:"ENVMAP_BLENDING_ADD"};function lg(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":ag[r.combine]||"ENVMAP_BLENDING_NONE"}function Qd(r,e,t,i){let n=r.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=ng(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=sg(t),p=lg(t),h=K0(t),u=$0(o),g=n.createProgram(),M,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(As).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(As).join(`
`),d.length>0&&(d+=`
`)):(M=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),d=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?tt.tonemapping_pars_fragment:"",t.toneMapping!==Si?Z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),J0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),s=nc(s),s=Zd(s,t),s=Jd(s,t),a=nc(a),a=Zd(a,t),a=Jd(a,t),s=Kd(s),a=Kd(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+M+s,A=m+d+a,y=rc(n,n.VERTEX_SHADER,v),C=rc(n,n.FRAGMENT_SHADER,A);n.attachShader(g,y),n.attachShader(g,C),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function T(R){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(g)||"",O=n.getShaderInfoLog(y)||"",U=n.getShaderInfoLog(C)||"",F=N.trim(),V=O.trim(),Q=U.trim(),H=!0,ee=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,y,C);else{let W=Yd(n,y,"vertex"),j=Yd(n,C,"fragment");$e("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+W+`
`+j)}else F!==""?De("WebGLProgram: Program Info Log:",F):(V===""||Q==="")&&(ee=!1);ee&&(R.diagnostics={runnable:H,programLog:F,vertexShader:{log:V,prefix:M},fragmentShader:{log:Q,prefix:d}})}n.deleteShader(y),n.deleteShader(C),x=new Gr(n,g),E=Q0(n,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(g,V0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=C,this}var cg=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new oc(e),t.set(e,i)),i}},oc=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function fg(r){return r===Ti||r===Xr||r===qr}function jd(r,e,t,i,n,o){let s=new Tr,a=new rl,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,D,R,N,O){let U=R.fog,F=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||V,Q),ee=h[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=j!==void 0?j.length:0,be=0;F.morphAttributes.position!==void 0&&(be=1),F.morphAttributes.normal!==void 0&&(be=2),F.morphAttributes.color!==void 0&&(be=3);let je,ne,Me,Ce;if(ee){let Te=Fi[ee];je=Te.vertexShader,ne=Te.fragmentShader}else{je=x.vertexShader,ne=x.fragmentShader;let Te=a.getVertexShaderStage(x),ot=a.getFragmentShaderStage(x);a.update(x,Te,ot),Me=Te.id,Ce=ot.id}let Be=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,Ke=!!x.map,ut=!!x.matcap,St=!!H,se=St&&H.isPMREMTexture===!0,ce=!!x.aoMap,ae=!!x.lightMap,ye=!!x.bumpMap&&x.wireframe===!1,ue=!!x.normalMap,ke=!!x.displacementMap,Ie=!!x.emissiveMap,it=!!x.metalnessMap,rt=!!x.roughnessMap,st=x.anisotropy>0,w=x.clearcoat>0,xt=x.diffuseRoughness>0,et=x.dispersion>0,Xe=x.retroreflectivity>0,oe=x.iridescence>0,Ct=x.sheen>0,ze=x.transmission>0,qe=st&&!!x.anisotropyMap,b=w&&!!x.clearcoatMap,_=w&&!!x.clearcoatNormalMap,B=w&&!!x.clearcoatRoughnessMap,te=xt&&!!x.diffuseRoughnessMap,K=oe&&!!x.iridescenceMap,he=oe&&!!x.iridescenceThicknessMap,ge=Ct&&!!x.sheenColorMap,q=Ct&&!!x.sheenRoughnessMap,Z=!!x.specularMap,de=!!x.specularColorMap,we=!!x.specularIntensityMap,L=ze&&!!x.transmissionMap,X=ze&&!!x.thicknessMap,ie=!!x.gradientMap,le=!!x.alphaMap,Se=x.alphaTest>0,Ee=!!x.alphaHash,He=!!x.extensions,re=Si;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(re=r.toneMapping);let nt=se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:ne,defines:x.defines,customVertexShaderID:Me,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,outputColorSpace:Be===null?r.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ke,matcap:ut,envMap:St,envMapMode:St&&H.mapping,envMapPMREM:se,envMapMaxLod:se?nt.length-1:null,envMapSize:se?nt[0].width:null,aoMap:ce,lightMap:ae,bumpMap:ye,normalMap:ue,displacementMap:ke,emissiveMap:Ie,normalMapObjectSpace:ue&&x.normalMapType===Yc,normalMapTangentSpace:ue&&x.normalMapType===jo,packedNormalMap:ue&&x.normalMapType===jo&&fg(x.normalMap.format),metalnessMap:it,roughnessMap:rt,anisotropy:st,anisotropyMap:qe,clearcoat:w,clearcoatMap:b,clearcoatNormalMap:_,clearcoatRoughnessMap:B,diffuseRoughness:xt,diffuseRoughnessMap:te,dispersion:et,retroreflection:Xe,iridescence:oe,iridescenceMap:K,iridescenceThicknessMap:he,sheen:Ct,sheenColorMap:ge,sheenRoughnessMap:q,specularMap:Z,specularColorMap:de,specularIntensityMap:we,transmission:ze,transmissionMap:L,thicknessMap:X,gradientMap:ie,opaque:x.transparent===!1&&x.blending===Mr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:Se,alphaHash:Ee,combine:x.combine,mapUv:Ke&&u(x.map.channel),aoMapUv:ce&&u(x.aoMap.channel),lightMapUv:ae&&u(x.lightMap.channel),bumpMapUv:ye&&u(x.bumpMap.channel),normalMapUv:ue&&u(x.normalMap.channel),displacementMapUv:ke&&u(x.displacementMap.channel),emissiveMapUv:Ie&&u(x.emissiveMap.channel),metalnessMapUv:it&&u(x.metalnessMap.channel),roughnessMapUv:rt&&u(x.roughnessMap.channel),anisotropyMapUv:qe&&u(x.anisotropyMap.channel),clearcoatMapUv:b&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&u(x.sheenRoughnessMap.channel),specularMapUv:Z&&u(x.specularMap.channel),specularColorMapUv:de&&u(x.specularColorMap.channel),specularIntensityMapUv:we&&u(x.specularIntensityMap.channel),transmissionMapUv:L&&u(x.transmissionMap.channel),thicknessMapUv:X&&u(x.thicknessMap.channel),alphaMapUv:le&&u(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ue||st),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Ke||le),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:be,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Te=>Te.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:re,decodeVideoTexture:Ke&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ot,flipSided:x.side===wt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function M(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)E.push(D),E.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(d(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function d(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){s.disableAll(),E.instancing&&s.enable(0),E.instancingColor&&s.enable(1),E.instancingMorph&&s.enable(2),E.matcap&&s.enable(3),E.envMap&&s.enable(4),E.normalMapObjectSpace&&s.enable(5),E.normalMapTangentSpace&&s.enable(6),E.clearcoat&&s.enable(7),E.iridescence&&s.enable(8),E.alphaTest&&s.enable(9),E.vertexColors&&s.enable(10),E.vertexAlphas&&s.enable(11),E.vertexUv1s&&s.enable(12),E.vertexUv2s&&s.enable(13),E.vertexUv3s&&s.enable(14),E.vertexTangents&&s.enable(15),E.anisotropy&&s.enable(16),E.alphaHash&&s.enable(17),E.batching&&s.enable(18),E.dispersion&&s.enable(19),E.retroreflection&&s.enable(24),E.diffuseRoughness&&s.enable(25),E.batchingColor&&s.enable(20),E.gradientMap&&s.enable(21),E.packedNormalMap&&s.enable(22),E.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),E.numLightProbeGrids>0&&s.enable(22),E.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function v(x){let E=h[x.type],D;if(E){let R=Fi[E];D=Wf.clone(R.uniforms)}else D=x.uniforms;return D}function A(x,E){let D=f.get(E);return D!==void 0?++D.usedTimes:(D=new Qd(r,E,x,n),c.push(D),f.set(E,D)),D}function y(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:A,releaseProgram:y,releaseShaderCache:C,programs:c,dispose:T}}function ep(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function i(s){r.delete(s)}function n(s,a,l){r.get(s)[a]=l}function o(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:o}}function ug(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function tp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ip(){let r=[],e=0,t=[],i=[],n=[];function o(){e=0,t.length=0,i.length=0,n.length=0}function s(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,g,M,d,m){let v=r[e];return v===void 0?(v={id:h.id,object:h,geometry:u,material:g,materialVariant:s(h),groupOrder:M,renderOrder:h.renderOrder,z:d,group:m},r[e]=v):(v.id=h.id,v.object=h,v.geometry=u,v.material=g,v.materialVariant=s(h),v.groupOrder=M,v.renderOrder=h.renderOrder,v.z=d,v.group=m),e++,v}function l(h,u,g,M,d,m,v){v.reversedDepth===!0&&(d=-d);let A=a(h,u,g,M,d,m);g.transmission>0?i.push(A):g.transparent===!0?n.push(A):t.push(A)}function c(h,u,g,M,d,m){let v=a(h,u,g,M,d,m);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):t.unshift(v)}function f(h,u){t.length>1&&t.sort(h||ug),i.length>1&&i.sort(u||tp),n.length>1&&n.sort(u||tp)}function p(){for(let h=e,u=r.length;h<u;h++){let g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:o,push:l,unshift:c,finish:p,sort:f}}function rp(){let r=new WeakMap;function e(i,n){let o=r.get(i),s;return o===void 0?(s=new ip,r.set(i,[s])):n>=o.length?(s=new ip,o.push(s)):s=o[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function hg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Re};break;case"SpotLight":t={position:new P,direction:new P,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function dg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var pg=0;function mg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function np(r){let e=new hg,t=dg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new P,o=new Ze,s=new Ze;function a(c){let f=0,p=0,h=0,u=0,g=0,M=0,d=0,m=0,v=0,A=0,y=0,C=0,T=0,x=0,E=0,D=0;c.sort(mg);for(let N=0,O=c.length;N<O;N++){let U=c[N],F=U.color,V=U.intensity,Q=U.distance,H=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ti?H=U.shadow.map.texture:H=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=F.r*V,p+=F.g*V,h+=F.b*V;else if(U.isSunLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,j=t.get(U);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=H;let pe=W.getViewportCount();for(let be=0;be<pe;be++)i.sunShadowMatrix[M+be]=W.getMatrix(be),i.sunShadowCascade[M+be]=W._cascadeData[be];M+=pe,g++}i.sun[u]=ee,u++}else if(U.isDirectionalLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,j=t.get(U);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=U.shadow.matrix,C++}i.directional[d]=ee,d++}else if(U.isSpotLight){let ee=e.get(U);ee.position.setFromMatrixPosition(U.matrixWorld),ee.color.copy(F).multiplyScalar(V),ee.distance=Q,ee.coneCos=Math.cos(U.angle),ee.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ee.decay=U.decay,i.spot[v]=ee;let W=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,W.updateMatrices(U),U.castShadow&&D++),i.spotLightMatrix[v]=W.matrix,U.castShadow){let j=t.get(U);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=H,x++}v++}else if(U.isRectAreaLight){let ee=e.get(U);ee.color.copy(F).multiplyScalar(V),ee.halfWidth.set(U.width*.5,0,0),ee.halfHeight.set(0,U.height*.5,0),i.rectArea[A]=ee,A++}else if(U.isPointLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),ee.distance=U.distance,ee.decay=U.decay,U.castShadow){let W=U.shadow,j=t.get(U);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=U.shadow.matrix,T++}i.point[m]=ee,m++}else if(U.isHemisphereLight){let ee=e.get(U);ee.skyColor.copy(U.color).multiplyScalar(V),ee.groundColor.copy(U.groundColor).multiplyScalar(V),i.hemi[y]=ee,y++}}A>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=h;let R=i.hash;(R.sunLength!==u||R.directionalLength!==d||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==A||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==C||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==E)&&(i.sun.length=u,i.directional.length=d,i.spot.length=v,i.rectArea.length=A,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,R.sunLength=u,R.directionalLength=d,R.pointLength=m,R.spotLength=v,R.rectAreaLength=A,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=C,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=E,i.version=pg++)}function l(c,f){let p=0,h=0,u=0,g=0,M=0,d=0,m=f.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let y=c[v];if(y.isSunLight){let C=i.sun[p];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(m),p++}else if(y.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(m),h++}else if(y.isSpotLight){let C=i.spot[g];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let C=i.rectArea[M];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),s.identity(),o.copy(y.matrixWorld),o.premultiply(m),s.extractRotation(o),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(s),C.halfHeight.applyMatrix4(s),M++}else if(y.isPointLight){let C=i.point[u];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let C=i.hemi[d];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:i}}function op(r){let e=new np(r),t=[],i=[],n=[];function o(p){f.camera=p,t.length=0,i.length=0,n.length=0}function s(p){p.isLightProbeGrid?n.push(p):t.push(p)}function a(p){i.push(p)}function l(){e.setup(t),n.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function sp(r){let e=new WeakMap;function t(n,o=0){let s=e.get(n),a;return s===void 0?(a=new op(r),e.set(n,[a])):o>=s.length?(a=new op(r),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ap=`
void main() {
gl_Position = vec4( position, 1.0 );
}
`,lp=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
const float samples = float( VSM_SAMPLES );
float mean = 0.0;
float squared_mean = 0.0;
float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
for ( float i = 0.0; i < samples; i ++ ) {
float uvOffset = uvStart + i * uvStride;
#ifdef HORIZONTAL_PASS
vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
mean += distribution.x;
squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
#else
float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
mean += depth;
squared_mean += depth * depth;
#endif
}
mean = mean / samples;
squared_mean = squared_mean / samples;
float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}
`;var xg=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],_g=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],cp=new Ze,bs=new P,sc=new P;function fp(r,e,t){let i=new Yi,n=new J,o=new J,s=new mt,a=new Xa,l=new qa,c={},f=t.maxTextureSize,p={[Li]:wt,[wt]:Li,[Ot]:Ot},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:ap,fragmentShader:lp}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new bt(g,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let m=this.type;this.render=function(T,x,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===Tc&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let D=r.getRenderTarget(),R=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Ki),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=T.length;F<V;F++){let Q=T[F],H=Q.shadow;if(H===void 0){De("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let ee=H.getFrameExtents();n.multiply(ee),o.copy(H.mapSize),(n.x>f||n.y>f)&&(n.x>f&&(o.x=Math.floor(f/ee.x),n.x=o.x*ee.x,H.mapSize.x=o.x),n.y>f&&(o.y=Math.floor(f/ee.y),n.y=o.y*ee.y,H.mapSize.y=o.y));let W=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===kr){if(Q.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Jt(n.x,n.y,{format:Ti,type:Bt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new Zi(n.x,n.y,Lt),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=Ei,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Mt,H.map.depthTexture.magFilter=Mt}else Q.isPointLight?(H.map=new Fr(n.x),H.map.depthTexture=new $n(n.x,ei)):(H.map=new Jt(n.x,n.y),H.map.depthTexture=new Zi(n.x,n.y,ei)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=Ei,this.type===_r?(H.map.depthTexture.compareFunction=W?Ks:Js,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Mt,H.map.depthTexture.magFilter=Mt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,E);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let be=0;be<j;be++){let je=H.getCamera(be);if(Q.isPointLight){let ne=H.camera,Me=H.matrix,Ce=Q.distance||ne.far;Ce!==ne.far&&(ne.far=Ce,ne.updateProjectionMatrix()),bs.setFromMatrixPosition(Q.matrixWorld),ne.position.copy(bs),sc.copy(ne.position),sc.add(xg[be]),ne.up.copy(_g[be]),ne.lookAt(sc),ne.updateMatrixWorld(),Me.makeTranslation(-bs.x,-bs.y,-bs.z),cp.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cp,ne.coordinateSystem,ne.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,be),r.clear();else{be===0&&(r.setRenderTarget(H.map),r.clear());let ne=H.getViewport(be);s.set(o.x*ne.x,o.y*ne.y,o.x*ne.z,o.y*ne.w),O.viewport(s)}i=H.getFrustum(be),y(x,E,je,Q,pe,this.type)}H.isPointLightShadow!==!0&&this.type===kr&&v(H,E),H.needsUpdate=!1}m=this.type,d.needsUpdate=!1,r.setRenderTarget(D,R,N)};function v(T,x){let E=e.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Jt(n.x,n.y,{format:Ti,type:Bt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(x,null,E,h,M,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(x,null,E,u,M,null)}function A(T,x,E,D){let R=null,N=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,U=x.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let V=F[U];V===void 0&&(V=R.clone(),F[U]=V,x.addEventListener("dispose",C)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,D===kr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:p[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=r.properties.get(R);O.light=E}return R}function y(T,x,E,D,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===kr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let F=e.update(T),V=T.material;if(Array.isArray(V)){let Q=F.groups;for(let H=0,ee=Q.length;H<ee;H++){let W=Q[H],j=V[W.materialIndex];if(j&&j.visible){let pe=A(T,j,D,N);T.onBeforeShadow(r,T,x,E,F,pe,W),r.renderBufferDirect(E,null,F,pe,T,W),T.onAfterShadow(r,T,x,E,F,pe,W)}}}else if(V.visible){let Q=A(T,V,D,N);T.onBeforeShadow(r,T,x,E,F,Q,null),r.renderBufferDirect(E,null,F,Q,T,null),T.onAfterShadow(r,T,x,E,F,Q,null)}}let U=T.children;for(let F=0,V=U.length;F<V;F++)y(U[F],x,E,D,R,N)}function C(T){T.target.removeEventListener("dispose",C);for(let E in c){let D=c[E],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function up(r,e){function t(){let L=!1,X=new mt,ie=null,le=new mt(0,0,0,0);return{setMask:function(Se){ie!==Se&&!L&&(r.colorMask(Se,Se,Se,Se),ie=Se)},setLocked:function(Se){L=Se},setClear:function(Se,Ee,He,re,nt){nt===!0&&(Se*=re,Ee*=re,He*=re),X.set(Se,Ee,He,re),le.equals(X)===!1&&(r.clearColor(Se,Ee,He,re),le.copy(X))},reset:function(){L=!1,ie=null,le.set(-1,0,0,0)}}}function i(){let L=!1,X=!1,ie=null,le=null,Se=null;return{setReversed:function(Ee){if(X!==Ee){let He=e.get("EXT_clip_control");Ee?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),X=Ee;let re=Se;Se=null,this.setClear(re)}},getReversed:function(){return X},setTest:function(Ee){Ee?me(r.DEPTH_TEST):Fe(r.DEPTH_TEST)},setMask:function(Ee){ie!==Ee&&!L&&(r.depthMask(Ee),ie=Ee)},setFunc:function(Ee){if(X&&(Ee=sf[Ee]),le!==Ee){switch(Ee){case mo:r.depthFunc(r.NEVER);break;case go:r.depthFunc(r.ALWAYS);break;case xo:r.depthFunc(r.LESS);break;case vr:r.depthFunc(r.LEQUAL);break;case _o:r.depthFunc(r.EQUAL);break;case Mo:r.depthFunc(r.GEQUAL);break;case So:r.depthFunc(r.GREATER);break;case vo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}le=Ee}},setLocked:function(Ee){L=Ee},setClear:function(Ee){Se!==Ee&&(Se=Ee,X&&(Ee=1-Ee),r.clearDepth(Ee))},reset:function(){L=!1,ie=null,le=null,Se=null,X=!1}}}function n(){let L=!1,X=null,ie=null,le=null,Se=null,Ee=null,He=null,re=null,nt=null;return{setTest:function(Ue){L||(Ue?me(r.STENCIL_TEST):Fe(r.STENCIL_TEST))},setMask:function(Ue){X!==Ue&&!L&&(r.stencilMask(Ue),X=Ue)},setFunc:function(Ue,Te,ot){(ie!==Ue||le!==Te||Se!==ot)&&(r.stencilFunc(Ue,Te,ot),ie=Ue,le=Te,Se=ot)},setOp:function(Ue,Te,ot){(Ee!==Ue||He!==Te||re!==ot)&&(r.stencilOp(Ue,Te,ot),Ee=Ue,He=Te,re=ot)},setLocked:function(Ue){L=Ue},setClear:function(Ue){nt!==Ue&&(r.clearStencil(Ue),nt=Ue)},reset:function(){L=!1,X=null,ie=null,le=null,Se=null,Ee=null,He=null,re=null,nt=null}}}let o=new t,s=new i,a=new n,l={},c=new WeakMap,f={},p={},h={},u=new WeakMap,g=[],M=null,d=!1,m=null,v=null,A=null,y=null,C=null,T=null,x=null,E=new Re(0,0,0),D=0,R=!1,N=null,O=null,U=null,F=null,V=null,Q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=ee>=2);let j=null,pe={},be=r.getParameter(r.SCISSOR_BOX),je=r.getParameter(r.VIEWPORT),ne=new mt().fromArray(be),Me=new mt().fromArray(je);function Ce(L,X,ie,le){let Se=new Uint8Array(4),Ee=r.createTexture();r.bindTexture(L,Ee),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<ie;He++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(X,0,r.RGBA,1,1,le,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(X+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return Ee}let Be={};Be[r.TEXTURE_2D]=Ce(r.TEXTURE_2D,r.TEXTURE_2D,1),Be[r.TEXTURE_CUBE_MAP]=Ce(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[r.TEXTURE_2D_ARRAY]=Ce(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Be[r.TEXTURE_3D]=Ce(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),me(r.DEPTH_TEST),s.setFunc(vr),ue(!1),ke(cl),me(r.CULL_FACE),ae(Ki);function me(L){f[L]!==!0&&(r.enable(L),f[L]=!0)}function Fe(L){f[L]!==!1&&(r.disable(L),f[L]=!1)}function gt(L,X){return L===r.FRAMEBUFFER?h[r.DRAW_FRAMEBUFFER]===X&&h[r.READ_FRAMEBUFFER]===X?!1:(r.bindFramebuffer(r.FRAMEBUFFER,X),h[r.DRAW_FRAMEBUFFER]=X,h[r.READ_FRAMEBUFFER]=X,!0):h[L]===X?!1:(r.bindFramebuffer(L,X),h[L]=X,!0)}function Ke(L){return L===r.FRAMEBUFFER&&(L=r.DRAW_FRAMEBUFFER),h[L]||null}function ut(L,X){let ie=g,le=!1;if(L){ie=u.get(X),ie===void 0&&(ie=[],u.set(X,ie));let Se=L.textures;if(ie.length!==Se.length||ie[0]!==r.COLOR_ATTACHMENT0){for(let Ee=0,He=Se.length;Ee<He;Ee++)ie[Ee]=r.COLOR_ATTACHMENT0+Ee;ie.length=Se.length,le=!0}}else ie[0]!==r.BACK&&(ie[0]=r.BACK,le=!0);le&&r.drawBuffers(ie)}function St(L){return M!==L?(r.useProgram(L),M=L,!0):!1}let se={[Sr]:r.FUNC_ADD,[bc]:r.FUNC_SUBTRACT,[wc]:r.FUNC_REVERSE_SUBTRACT};se[Rc]=r.MIN,se[Cc]=r.MAX;let ce={[Pc]:r.ZERO,[Lc]:r.ONE,[Dc]:r.SRC_COLOR,[Ds]:r.SRC_ALPHA,[Bc]:r.SRC_ALPHA_SATURATE,[Fc]:r.DST_COLOR,[Nc]:r.DST_ALPHA,[Ic]:r.ONE_MINUS_SRC_COLOR,[Is]:r.ONE_MINUS_SRC_ALPHA,[Oc]:r.ONE_MINUS_DST_COLOR,[Uc]:r.ONE_MINUS_DST_ALPHA,[Gc]:r.CONSTANT_COLOR,[zc]:r.ONE_MINUS_CONSTANT_COLOR,[Hc]:r.CONSTANT_ALPHA,[Vc]:r.ONE_MINUS_CONSTANT_ALPHA};function ae(L,X,ie,le,Se,Ee,He,re,nt,Ue){if(L===Ki){d===!0&&(Fe(r.BLEND),d=!1);return}if(d===!1&&(me(r.BLEND),d=!0),L!==Ac){if(L!==m||Ue!==R){if((v!==Sr||C!==Sr)&&(r.blendEquation(r.FUNC_ADD),v=Sr,C=Sr),Ue)switch(L){case Mr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wr:r.blendFunc(r.ONE,r.ONE);break;case fl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ul:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:$e("WebGLState: Invalid blending: ",L);break}else switch(L){case Mr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case fl:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",L);break}A=null,y=null,T=null,x=null,E.set(0,0,0),D=0,m=L,R=Ue}return}Se=Se||X,Ee=Ee||ie,He=He||le,(X!==v||Se!==C)&&(r.blendEquationSeparate(se[X],se[Se]),v=X,C=Se),(ie!==A||le!==y||Ee!==T||He!==x)&&(r.blendFuncSeparate(ce[ie],ce[le],ce[Ee],ce[He]),A=ie,y=le,T=Ee,x=He),(re.equals(E)===!1||nt!==D)&&(r.blendColor(re.r,re.g,re.b,nt),E.copy(re),D=nt),m=L,R=!1}function ye(L,X){L.side===Ot?Fe(r.CULL_FACE):me(r.CULL_FACE);let ie=L.side===wt;X&&(ie=!ie),ue(ie),L.blending===Mr&&L.transparent===!1?ae(Ki):ae(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),o.setMask(L.colorWrite);let le=L.stencilWrite;a.setTest(le),le&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):Fe(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(L){N!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),N=L)}function ke(L){L!==yc?(me(r.CULL_FACE),L!==O&&(L===cl?r.cullFace(r.BACK):L===Ec?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Fe(r.CULL_FACE),O=L}function Ie(L){L!==U&&(H&&r.lineWidth(L),U=L)}function it(L,X,ie){L?(me(r.POLYGON_OFFSET_FILL),(F!==X||V!==ie)&&(F=X,V=ie,s.getReversed()&&(X=-X,ie=-ie),r.polygonOffset(X,ie))):Fe(r.POLYGON_OFFSET_FILL)}function rt(L){L?me(r.SCISSOR_TEST):Fe(r.SCISSOR_TEST)}function st(L){L===void 0&&(L=r.TEXTURE0+Q-1),j!==L&&(r.activeTexture(L),j=L)}function w(L,X,ie){ie===void 0&&(j===null?ie=r.TEXTURE0+Q-1:ie=j);let le=pe[ie];le===void 0&&(le={type:void 0,texture:void 0},pe[ie]=le),(le.type!==L||le.texture!==X)&&(j!==ie&&(r.activeTexture(ie),j=ie),r.bindTexture(L,X||Be[L]),le.type=L,le.texture=X)}function xt(){let L=pe[j];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function et(){try{r.compressedTexImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function Xe(){try{r.compressedTexImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function oe(){try{r.texSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function Ct(){try{r.texSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function ze(){try{r.compressedTexSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function qe(){try{r.compressedTexSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function b(){try{r.texStorage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function _(){try{r.texStorage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function B(){try{r.texImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function te(){try{r.texImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function K(L){return p[L]!==void 0?p[L]:r.getParameter(L)}function he(L,X){p[L]!==X&&(r.pixelStorei(L,X),p[L]=X)}function ge(L){ne.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),ne.copy(L))}function q(L){Me.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),Me.copy(L))}function Z(L,X){let ie=c.get(X);ie===void 0&&(ie=new WeakMap,c.set(X,ie));let le=ie.get(L);le===void 0&&(le=r.getUniformBlockIndex(X,L.name),r.uniformBlockBinding(X,le,le),ie.set(L,le))}function de(L,X,ie){let Se=c.get(X).get(L);l[Se]!==ie&&(r.bindBufferBase(r.UNIFORM_BUFFER,Se,ie),l[Se]=ie)}function we(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),f={},p={},j=null,pe={},h={},l={},u=new WeakMap,g=[],M=null,d=!1,m=null,v=null,A=null,y=null,C=null,T=null,x=null,E=new Re(0,0,0),D=0,R=!1,N=null,O=null,U=null,F=null,V=null,ne.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:me,disable:Fe,bindFramebuffer:gt,getBoundFramebuffer:Ke,drawBuffers:ut,useProgram:St,setBlending:ae,setMaterial:ye,setFlipSided:ue,setCullFace:ke,setLineWidth:Ie,setPolygonOffset:it,setScissorTest:rt,activeTexture:st,bindTexture:w,unbindTexture:xt,compressedTexImage2D:et,compressedTexImage3D:Xe,texImage2D:B,texImage3D:te,pixelStorei:he,getParameter:K,updateUBOMapping:Z,uniformBlockBinding:de,texStorage2D:b,texStorage3D:_,texSubImage2D:oe,texSubImage3D:Ct,compressedTexSubImage2D:ze,compressedTexSubImage3D:qe,scissor:ge,viewport:q,reset:we}}function hp(r,e,t,i,n,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new J,f=new WeakMap,p=new Set,h,u=new WeakMap,g=new Set,M=new FinalizationRegistry(b=>g.delete(b)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,_){return d?new OffscreenCanvas(b,_):wn("canvas")}function v(b,_,B){let te=1,K=qe(b);if((K.width>B||K.height>B)&&(te=B/Math.max(K.width,K.height)),te<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let he=Math.floor(te*K.width),ge=Math.floor(te*K.height);h===void 0&&(h=m(he,ge));let q=_?m(he,ge):h;return q.width=he,q.height=ge,q.getContext("2d").drawImage(b,0,0,he,ge),De("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+he+"x"+ge+")."),q}else return"data"in b&&De("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function A(b){return b.type===Lt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function y(b){r.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(b,_,B,te,K,he=!1){if(b!==null){if(r[b]!==void 0)return r[b];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ge;te&&(ge=e.get("EXT_texture_norm16"),ge||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=_;if(_===r.RED&&(B===r.FLOAT&&(q=r.R32F),B===r.HALF_FLOAT&&(q=r.R16F),B===r.UNSIGNED_BYTE&&(q=r.R8),B===r.UNSIGNED_SHORT&&ge&&(q=ge.R16_EXT),B===r.SHORT&&ge&&(q=ge.R16_SNORM_EXT)),_===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.R8UI),B===r.UNSIGNED_SHORT&&(q=r.R16UI),B===r.UNSIGNED_INT&&(q=r.R32UI),B===r.BYTE&&(q=r.R8I),B===r.SHORT&&(q=r.R16I),B===r.INT&&(q=r.R32I)),_===r.RG&&(B===r.FLOAT&&(q=r.RG32F),B===r.HALF_FLOAT&&(q=r.RG16F),B===r.UNSIGNED_BYTE&&(q=r.RG8),B===r.UNSIGNED_SHORT&&ge&&(q=ge.RG16_EXT),B===r.SHORT&&ge&&(q=ge.RG16_SNORM_EXT)),_===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RG8UI),B===r.UNSIGNED_SHORT&&(q=r.RG16UI),B===r.UNSIGNED_INT&&(q=r.RG32UI),B===r.BYTE&&(q=r.RG8I),B===r.SHORT&&(q=r.RG16I),B===r.INT&&(q=r.RG32I)),_===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RGB8UI),B===r.UNSIGNED_SHORT&&(q=r.RGB16UI),B===r.UNSIGNED_INT&&(q=r.RGB32UI),B===r.BYTE&&(q=r.RGB8I),B===r.SHORT&&(q=r.RGB16I),B===r.INT&&(q=r.RGB32I)),_===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),B===r.UNSIGNED_INT&&(q=r.RGBA32UI),B===r.BYTE&&(q=r.RGBA8I),B===r.SHORT&&(q=r.RGBA16I),B===r.INT&&(q=r.RGBA32I)),_===r.RGB&&(B===r.UNSIGNED_SHORT&&ge&&(q=ge.RGB16_EXT),B===r.SHORT&&ge&&(q=ge.RGB16_SNORM_EXT),B===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),_===r.RGBA){let Z=he?Zr:Qe.getTransfer(K);B===r.FLOAT&&(q=r.RGBA32F),B===r.HALF_FLOAT&&(q=r.RGBA16F),B===r.UNSIGNED_BYTE&&(q=Z===ct?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT&&ge&&(q=ge.RGBA16_EXT),B===r.SHORT&&ge&&(q=ge.RGBA16_SNORM_EXT),B===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(b,_){let B;return b?_===null||_===ei||_===sr?B=r.DEPTH24_STENCIL8:_===Lt?B=r.DEPTH32F_STENCIL8:_===or&&(B=r.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ei||_===sr?B=r.DEPTH_COMPONENT24:_===Lt?B=r.DEPTH_COMPONENT32F:_===or&&(B=r.DEPTH_COMPONENT16),B}function E(b,_){return A(b)===!0||b.isFramebufferTexture&&b.minFilter!==Mt&&b.minFilter!==Nt?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function D(b){let _=new WeakRef(b);i.get(b).__ref=_,g.add(_),M.register(b,_,_)}function R(b){let _=i.get(b).__ref;_!==void 0&&(g.delete(_),M.unregister(_))}function N(b){U(b.target)}function O(b){F(b.target)}function U(b){b.removeEventListener("dispose",N),R(b),Q(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&p.delete(b)}function F(b){b.removeEventListener("dispose",O),R(b),ee(b)}function V(){for(let b of g){let _=b.deref();_!==void 0&&(_.isRenderTarget===!0?F(_):U(_))}g.clear(),p.clear()}function Q(b){let _=i.get(b);if(_.__webglInit===void 0)return;let B=b.source,te=u.get(B);if(te){let K=te[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(b),Object.keys(te).length===0&&u.delete(B)}i.remove(b)}function H(b){let _=i.get(b);r.deleteTexture(_.__webglTexture);let B=b.source,te=u.get(B);delete te[_.__cacheKey],s.memory.textures--}function ee(b){let _=i.get(b);_.__depthDisposeCallback&&_.__depthDisposeCallback();let B=b.depthTexture;if(B&&B.renderTarget===b&&U(B),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let he=0;he<_.__webglFramebuffer[K].length;he++)r.deleteFramebuffer(_.__webglFramebuffer[K][he]);else r.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&r.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)r.deleteFramebuffer(_.__webglFramebuffer[K]);else r.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&r.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&r.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&r.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let te=b.textures;for(let K=0,he=te.length;K<he;K++){let ge=i.get(te[K]);ge.__webglTexture&&(r.deleteTexture(ge.__webglTexture),s.memory.textures--),i.remove(te[K])}i.remove(b)}let W=0;function j(){W=0}function pe(){return W}function be(b){W=b}function je(){let b=W;return b>=n.maxTextures&&De("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,b}function ne(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.mipmapsAutoUpdate),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function Me(b,_){let B=i.get(b);if(b.isVideoTexture&&Ct(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){let te=b.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(B,b,_);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+_)}function Ce(b,_){let B=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){ae(B,b,_);return}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+_)}function Be(b,_){let B=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){ae(B,b,_);return}t.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+_)}function me(b,_){let B=i.get(b);if(b.version>0&&B.__version!==b.version){ye(B,b,_);return}t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+_)}let Fe={[nr]:r.REPEAT,[mi]:r.CLAMP_TO_EDGE,[yo]:r.MIRRORED_REPEAT},gt={[Mt]:r.NEAREST,[Hs]:r.NEAREST_MIPMAP_NEAREST,[dl]:r.NEAREST_MIPMAP_LINEAR,[Nt]:r.LINEAR,[Xc]:r.LINEAR_MIPMAP_NEAREST,[zi]:r.LINEAR_MIPMAP_LINEAR},Ke={[Jc]:r.NEVER,[$s]:r.ALWAYS,[Kc]:r.LESS,[Js]:r.LEQUAL,[$c]:r.EQUAL,[Ks]:r.GEQUAL,[Qc]:r.GREATER,[jc]:r.NOTEQUAL};function ut(b,_){let B=_.magFilter,te=_.minFilter;if(_.type===Lt&&_.format!==Ei&&_.format!==Di&&e.has("OES_texture_float_linear")===!1&&((B!==Mt||te!==Mt&&te!==Hs)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Mt,te=te!==Mt&&te!==Nt&&_.mipmaps.length>0?Hs:Mt),r.texParameteri(b,r.TEXTURE_WRAP_S,Fe[_.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,Fe[_.wrapT]),(b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY)&&r.texParameteri(b,r.TEXTURE_WRAP_R,Fe[_.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,gt[B]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,gt[te]),_.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,Ke[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Mt||_.minFilter!==dl&&_.minFilter!==zi||_.type===Lt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function St(b,_){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",N),D(_));let te=_.source,K=u.get(te);K===void 0&&(K={},u.set(te,K));let he=ne(_);if(he!==b.__cacheKey){K[he]===void 0&&(K[he]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,B=!0),K[he].usedTimes++;let ge=K[b.__cacheKey];ge!==void 0&&(K[b.__cacheKey].usedTimes--,ge.usedTimes===0&&H(_)),b.__cacheKey=he,b.__webglTexture=K[he].texture}return B}function se(b,_,B){return Math.floor(Math.floor(b/B)/_)}function ce(b,_,B,te){let he=b.updateRanges;if(he.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,_.width,_.height,B,te,_.data);else{he.sort((we,L)=>we.start-L.start);let ge=0;for(let we=1;we<he.length;we++){let L=he[ge],X=he[we],ie=L.start+L.count,le=se(X.start,_.width,4),Se=se(L.start,_.width,4);X.start<=ie+1&&le===Se&&se(X.start+X.count-1,_.width,4)===le?L.count=Math.max(L.count,X.start+X.count-L.start):(++ge,he[ge]=X)}he.length=ge+1;let q=t.getParameter(r.UNPACK_ROW_LENGTH),Z=t.getParameter(r.UNPACK_SKIP_PIXELS),de=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,_.width);for(let we=0,L=he.length;we<L;we++){let X=he[we],ie=Math.floor(X.start/4),le=Math.ceil(X.count/4),Se=ie%_.width,Ee=Math.floor(ie/_.width),He=le,re=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(r.TEXTURE_2D,0,Se,Ee,He,re,B,te,_.data)}b.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(r.UNPACK_SKIP_ROWS,de)}}function ae(b,_,B){let te=r.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(te=r.TEXTURE_2D_ARRAY),_.isData3DTexture&&(te=r.TEXTURE_3D);let K=St(b,_),he=_.source;t.bindTexture(te,b.__webglTexture,r.TEXTURE0+B);let ge=i.get(he);if(he.version!==ge.__version||K===!0){if(t.activeTexture(r.TEXTURE0+B),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let re=Qe.getPrimaries(Qe.workingColorSpace),nt=_.colorSpace===Ii?null:Qe.getPrimaries(_.colorSpace),Ue=_.colorSpace===Ii||re===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(r.UNPACK_ALIGNMENT,_.unpackAlignment);let Z=v(_.image,!1,n.maxTextureSize);Z=ze(_,Z);let de=o.convert(_.format,_.colorSpace),we=o.convert(_.type),L=T(_.internalFormat,de,we,_.normalized,_.colorSpace,_.isVideoTexture);ut(te,_);let X,ie=_.mipmaps,le=_.isVideoTexture!==!0,Se=ge.__version===void 0||K===!0,Ee=he.dataReady,He=E(_,Z);if(_.isDepthTexture)L=x(_.format===Di,_.type),Se&&(le?t.texStorage2D(r.TEXTURE_2D,1,L,Z.width,Z.height):t.texImage2D(r.TEXTURE_2D,0,L,Z.width,Z.height,0,de,we,null));else if(_.isDataTexture)if(ie.length>0){le&&Se&&t.texStorage2D(r.TEXTURE_2D,He,L,ie[0].width,ie[0].height);for(let re=0,nt=ie.length;re<nt;re++)X=ie[re],le?Ee&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,X.width,X.height,de,we,X.data):t.texImage2D(r.TEXTURE_2D,re,L,X.width,X.height,0,de,we,X.data);_.generateMipmaps=!1}else le?(Se&&t.texStorage2D(r.TEXTURE_2D,He,L,Z.width,Z.height),Ee&&ce(_,Z,de,we)):t.texImage2D(r.TEXTURE_2D,0,L,Z.width,Z.height,0,de,we,Z.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){le&&Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,He,L,ie[0].width,ie[0].height,Z.depth);for(let re=0,nt=ie.length;re<nt;re++)if(X=ie[re],_.format!==yi)if(de!==null)if(le){if(Ee)if(_.layerUpdates.size>0){let Ue=$l(X.width,X.height,_.format,_.type);for(let Te of _.layerUpdates){let ot=X.data.subarray(Te*Ue/X.data.BYTES_PER_ELEMENT,(Te+1)*Ue/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,Te,X.width,X.height,1,de,ot)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,Z.depth,de,X.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,re,L,X.width,X.height,Z.depth,0,X.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ee&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,Z.depth,de,we,X.data):t.texImage3D(r.TEXTURE_2D_ARRAY,re,L,X.width,X.height,Z.depth,0,de,we,X.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{le&&Se&&t.texStorage2D(r.TEXTURE_2D,He,L,ie[0].width,ie[0].height);for(let re=0,nt=ie.length;re<nt;re++)X=ie[re],_.format!==yi?de!==null?le?Ee&&t.compressedTexSubImage2D(r.TEXTURE_2D,re,0,0,X.width,X.height,de,X.data):t.compressedTexImage2D(r.TEXTURE_2D,re,L,X.width,X.height,0,X.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ee&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,X.width,X.height,de,we,X.data):t.texImage2D(r.TEXTURE_2D,re,L,X.width,X.height,0,de,we,X.data)}else if(_.isDataArrayTexture)if(le){if(Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,He,L,Z.width,Z.height,Z.depth),Ee)if(_.layerUpdates.size>0){let re=$l(Z.width,Z.height,_.format,_.type);for(let nt of _.layerUpdates){let Ue=Z.data.subarray(nt*re/Z.data.BYTES_PER_ELEMENT,(nt+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,Z.width,Z.height,1,de,we,Ue)}_.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,de,we,Z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,de,we,Z.data);else if(_.isData3DTexture)le?(Se&&t.texStorage3D(r.TEXTURE_3D,He,L,Z.width,Z.height,Z.depth),Ee&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,de,we,Z.data)):t.texImage3D(r.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,de,we,Z.data);else if(_.isFramebufferTexture){if(Se)if(le)t.texStorage2D(r.TEXTURE_2D,He,L,Z.width,Z.height);else{let re=Z.width,nt=Z.height;for(let Ue=0;Ue<He;Ue++)t.texImage2D(r.TEXTURE_2D,Ue,L,re,nt,0,de,we,null),re>>=1,nt>>=1}}else if(_.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let re=r.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==re){re.appendChild(Z),p.add(_),re.onpaint=ot=>{let Ft=ot.changedElements;for(let Bi of p)Ft.includes(Bi.image)&&(Bi.needsUpdate=!0)},re.requestPaint();return}let nt;try{nt=re.getElementImageDefaultSize(Z)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;re.requestPaint();return}let Ue=Math.ceil(nt.width),Te=Math.ceil(nt.height);if(Ue===0||Te===0)return;(Se||b.__width!==Ue||b.__height!==Te)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Ue,Te,0,r.RGBA,r.UNSIGNED_BYTE,null),b.__width=Ue,b.__height=Te),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Z,{width:Ue,height:Te}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&Se){let re=qe(ie[0]);t.texStorage2D(r.TEXTURE_2D,He,L,re.width,re.height)}for(let re=0,nt=ie.length;re<nt;re++)X=ie[re],le?Ee&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,de,we,X):t.texImage2D(r.TEXTURE_2D,re,L,de,we,X);_.generateMipmaps=!1}else if(le){if(Se){let re=qe(Z);t.texStorage2D(r.TEXTURE_2D,He,L,re.width,re.height)}Ee&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,de,we,Z)}else t.texImage2D(r.TEXTURE_2D,0,L,de,we,Z);A(_)&&_.mipmapsAutoUpdate===!0&&y(te),ge.__version=he.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function ye(b,_,B){if(_.image.length!==6)return;let te=St(b,_),K=_.source;t.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture,r.TEXTURE0+B);let he=i.get(K);if(K.version!==he.__version||te===!0){t.activeTexture(r.TEXTURE0+B);let ge=Qe.getPrimaries(Qe.workingColorSpace),q=_.colorSpace===Ii?null:Qe.getPrimaries(_.colorSpace),Z=_.colorSpace===Ii||ge===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let de=_.isCompressedTexture||_.image[0].isCompressedTexture,we=_.image[0]&&_.image[0].isDataTexture,L=[];for(let Te=0;Te<6;Te++)!de&&!we?L[Te]=v(_.image[Te],!0,n.maxCubemapSize):L[Te]=we?_.image[Te].image:_.image[Te],L[Te]=ze(_,L[Te]);let X=L[0],ie=o.convert(_.format,_.colorSpace),le=o.convert(_.type),Se=T(_.internalFormat,ie,le,_.normalized,_.colorSpace),Ee=_.isVideoTexture!==!0,He=he.__version===void 0||te===!0,re=K.dataReady,nt=E(_,X);ut(r.TEXTURE_CUBE_MAP,_);let Ue;if(_.isDepthTexture){if(Se=x(_.format===Di,_.type),He)if(Ee)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Se,X.width,X.height);else for(let Te=0;Te<6;Te++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,X.width,X.height,0,ie,le,null)}else if(de){Ee&&He&&t.texStorage2D(r.TEXTURE_CUBE_MAP,nt,Se,X.width,X.height);for(let Te=0;Te<6;Te++){Ue=L[Te].mipmaps;for(let ot=0;ot<Ue.length;ot++){let Ft=Ue[ot];_.format!==yi?ie!==null?Ee?re&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,0,0,Ft.width,Ft.height,ie,Ft.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,Se,Ft.width,Ft.height,0,Ft.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,0,0,Ft.width,Ft.height,ie,le,Ft.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,Se,Ft.width,Ft.height,0,ie,le,Ft.data)}}}else{if(Ue=_.mipmaps,Ee&&He){Ue.length>0&&nt++;let Te=qe(L[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,nt,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(we){Ee?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,L[Te].width,L[Te].height,ie,le,L[Te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,L[Te].width,L[Te].height,0,ie,le,L[Te].data);for(let ot=0;ot<Ue.length;ot++){let Bi=Ue[ot].image[Te].image;Ee?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,0,0,Bi.width,Bi.height,ie,le,Bi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,Se,Bi.width,Bi.height,0,ie,le,Bi.data)}}else{Ee?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ie,le,L[Te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,ie,le,L[Te]);for(let ot=0;ot<Ue.length;ot++){let Ft=Ue[ot];Ee?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,0,0,ie,le,Ft.image[Te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,Se,ie,le,Ft.image[Te])}}}A(_)&&_.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),he.__version=K.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function ue(b,_,B,te,K,he){let ge=o.convert(B.format,B.colorSpace),q=o.convert(B.type),Z=T(B.internalFormat,ge,q,B.normalized,B.colorSpace),de=i.get(_),we=i.get(B);if(we.__renderTarget=_,!de.__hasExternalTextures){let L=Math.max(1,_.width>>he),X=Math.max(1,_.height>>he);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?t.texImage3D(K,he,Z,L,X,_.depth,0,ge,q,null):t.texImage2D(K,he,Z,L,X,0,ge,q,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),oe(_)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,te,K,we.__webglTexture,0,Xe(_)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,te,K,we.__webglTexture,he),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ke(b,_,B){if(r.bindRenderbuffer(r.RENDERBUFFER,b),_.depthBuffer){let te=_.depthTexture,K=te&&te.isDepthTexture?te.type:null,he=x(_.stencilBuffer,K),ge=_.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;oe(_)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xe(_),he,_.width,_.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xe(_),he,_.width,_.height):r.renderbufferStorage(r.RENDERBUFFER,he,_.width,_.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,b)}else{let te=_.textures;for(let K=0;K<te.length;K++){let he=te[K],ge=o.convert(he.format,he.colorSpace),q=o.convert(he.type),Z=T(he.internalFormat,ge,q,he.normalized,he.colorSpace);oe(_)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xe(_),Z,_.width,_.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xe(_),Z,_.width,_.height):r.renderbufferStorage(r.RENDERBUFFER,Z,_.width,_.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ie(b,_,B){let te=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(_.depthTexture);K.__renderTarget=_;let he=te?_.depthTexture.image[0]:_.depthTexture.image;(!K.__webglTexture||he.width!==_.width||he.height!==_.height)&&(he.width=_.width,he.height=_.height,_.depthTexture.needsUpdate=!0),te?me(_.depthTexture,0):Me(_.depthTexture,0);let ge=K.__webglTexture,q=Xe(_),Z=te?r.TEXTURE_CUBE_MAP_POSITIVE_X+B:r.TEXTURE_2D,de=_.depthTexture.format===Di?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ei)oe(_)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,Z,ge,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,de,Z,ge,0);else if(_.depthTexture.format===Di)oe(_)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,Z,ge,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,de,Z,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(b){let _=i.get(b),B=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let te=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),te){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,te.removeEventListener("dispose",K)};te.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=te}if(b.depthTexture&&!_.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)Ie(_.__webglFramebuffer[te],b,te);else b.texture.mipmaps.length>0?Ie(_.__webglFramebuffer[0],b,0):Ie(_.__webglFramebuffer,b,0);else if(B){_.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer[te]),_.__webglDepthbuffer[te]===void 0)_.__webglDepthbuffer[te]=r.createRenderbuffer(),ke(_.__webglDepthbuffer[te],b,!1);else{let K=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[te];r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,he)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=r.createRenderbuffer(),ke(_.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,he)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function rt(b,_,B){let te=i.get(b);_!==void 0&&ue(te.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&it(b)}function st(b){let _=b.texture,B=i.get(b),te=i.get(_);b.addEventListener("dispose",O),D(b);let K=b.textures,he=b.isWebGLCubeRenderTarget===!0,ge=K.length>1;if(ge||(te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture()),te.__version=_.version,s.memory.textures++),he){B.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps.length>0){B.__webglFramebuffer[q]=[];for(let Z=0;Z<_.mipmaps.length;Z++)B.__webglFramebuffer[q][Z]=r.createFramebuffer()}else B.__webglFramebuffer[q]=r.createFramebuffer()}else{if(_.mipmaps.length>0){B.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)B.__webglFramebuffer[q]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(ge)for(let q=0,Z=K.length;q<Z;q++){let de=i.get(K[q]);de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture(),s.memory.textures++)}if(b.samples>0&&oe(b)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let q=0;q<K.length;q++){let Z=K[q];B.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[q]);let de=o.convert(Z.format,Z.colorSpace),we=o.convert(Z.type),L=T(Z.internalFormat,de,we,Z.normalized,Z.colorSpace,b.isXRRenderTarget===!0),X=Xe(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,L,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,B.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),ke(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(he){t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture),ut(r.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)ue(B.__webglFramebuffer[q][Z],b,_,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,Z);else ue(B.__webglFramebuffer[q],b,_,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);A(_)?y(r.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let q=0,Z=K.length;q<Z;q++){let de=K[q],we=i.get(de),L=r.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(L=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,we.__webglTexture),ut(L,de),ue(B.__webglFramebuffer,b,de,r.COLOR_ATTACHMENT0+q,L,0),A(de)&&y(L)}t.unbindTexture()}else{let q=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(q=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(q,te.__webglTexture),ut(q,_),_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)ue(B.__webglFramebuffer[Z],b,_,r.COLOR_ATTACHMENT0,q,Z);else ue(B.__webglFramebuffer,b,_,r.COLOR_ATTACHMENT0,q,0);A(_)?y(q):_.mipmaps.length>0&&r.texParameteri(q,r.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&it(b)}function w(b){let _=b.textures;for(let B=0,te=_.length;B<te;B++){let K=_[B];if(A(K)&&K.mipmapsAutoUpdate===!0){let he=C(b),ge=i.get(K).__webglTexture;t.bindTexture(he,ge),y(he),t.unbindTexture()}}}let xt=[];function et(b){if(b.samples>0){if(oe(b)===!1){let _=b.textures,B=b.width,te=b.height,K=r.COLOR_BUFFER_BIT,he=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=i.get(b),q=_.length>1;if(q)for(let de=0;de<_.length;de++)t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<_.length;de++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let we=i.get(_[de]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,we,0)}r.blitFramebuffer(0,0,B,te,0,0,B,te,K,r.NEAREST),l===!0&&(xt.length=0,xt.push(r.COLOR_ATTACHMENT0+de),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&xt.push(he),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let de=0;de<_.length;de++){t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let we=i.get(_[de]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,we,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let _=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[_])}}}function Xe(b){return Math.min(n.maxSamples,b.samples)}function oe(b){let _=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ct(b){let _=s.render.frame;f.get(b)!==_&&(f.set(b,_),b.update())}function ze(b,_){let B=b.colorSpace,te=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==Yr&&B!==Ii&&(Qe.getTransfer(B)===ct?(te!==yi||K!==Xt)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",B)),_}function qe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=j,this.getTextureUnits=pe,this.setTextureUnits=be,this.setTexture2D=Me,this.setTexture2DArray=Ce,this.setTexture3D=Be,this.setTextureCube=me,this.rebindTextures=rt,this.setupRenderTarget=st,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=oe,this.dispose=V}function dp(r,e){function t(i,n=Ii){let o,s=Qe.getTransfer(n);if(i===Xt)return r.UNSIGNED_BYTE;if(i===gn)return r.UNSIGNED_SHORT_4_4_4_4;if(i===xn)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Ws)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Xs)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vs)return r.BYTE;if(i===ks)return r.SHORT;if(i===or)return r.UNSIGNED_SHORT;if(i===mn)return r.INT;if(i===ei)return r.UNSIGNED_INT;if(i===Lt)return r.FLOAT;if(i===Bt)return r.HALF_FLOAT;if(i===qs)return r.ALPHA;if(i===Ys)return r.RGB;if(i===yi)return r.RGBA;if(i===Ei)return r.DEPTH_COMPONENT;if(i===Di)return r.DEPTH_STENCIL;if(i===_n)return r.RED;if(i===Mn)return r.RED_INTEGER;if(i===Ti)return r.RG;if(i===Sn)return r.RG_INTEGER;if(i===vn)return r.RGBA_INTEGER;if(i===yn||i===En||i===Tn||i===An)if(s===ct)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===yn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===En)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===An)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===yn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===En)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===An)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===To||i===Ao||i===bo)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Eo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ao)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wo||i===Ro||i===Co||i===Po||i===Lo||i===Xr||i===Do)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===wo||i===Ro)return s===ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Co)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Po)return o.COMPRESSED_R11_EAC;if(i===Lo)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Xr)return o.COMPRESSED_RG11_EAC;if(i===Do)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Io||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===Go||i===zo||i===Ho||i===Vo||i===ko||i===Wo||i===Xo||i===qo)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Io)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Go)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ko)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return s===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===Zo||i===Jo)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Yo)return s===ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ko||i===$o||i===qr||i===Qo)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ko)return o.COMPRESSED_RED_RGTC1_EXT;if(i===$o)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var nl=class{constructor(){this.enabled=this.isPresenting=this.cameraAutoUpdate=!1}addEventListener(){}removeEventListener(){}setAnimationLoop(){}getSession(){return null}hasDepthSensing(){return!1}getEnvironmentBlendMode(){}getDepthSensingMesh(){}getFoveation(){}dispose(){}};var Mg=new Ze,pp=new Oe;pp.set(-1,0,0,0,1,0,0,0,1);function mp(r,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,ka(r)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function n(d,m,v,A,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(d,m):m.isMeshLambertMaterial?(o(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(d,m),p(d,m)):m.isMeshPhongMaterial?(o(d,m),f(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(d,m),h(d,m),m.isMeshPhysicalMaterial&&u(d,m,y)):m.isMeshMatcapMaterial?(o(d,m),g(d,m)):m.isMeshDepthMaterial?o(d,m):m.isMeshDistanceMaterial?(o(d,m),M(d,m)):m.isMeshNormalMaterial?o(d,m):m.isLineBasicMaterial?(s(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,v,A):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===wt&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===wt&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=e.get(m),A=v.envMap,y=v.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(pp),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function s(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,A){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=A*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function f(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function p(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function h(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function u(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wt&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function M(d,m){let v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function gp(r,e,t,i){let n={},o={};function s(v,A){let y=A.program;i.uniformBlockBinding(v,y,n[v.id])}function a(v,A){let y=n[v.id];y===void 0&&(g(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",d));let C=A.program;i.updateUBOMapping(v,C);let T=e.render.frame;o[v.id]!==T&&(c(v),o[v.id]=T)}function l(v){let A=r.createBuffer(),y=v.__size,C=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,A),r.bufferData(r.UNIFORM_BUFFER,y,C),r.bindBuffer(r.UNIFORM_BUFFER,null),A}function c(v){let A=n[v.id],y=v.uniforms,C=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,A);for(let T=0,x=y.length;T<x;T++){let E=y[T];if(Array.isArray(E))for(let D=0,R=E.length;D<R;D++)f(E[D],T,D,C);else f(E,T,0,C)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,A,y,C){if(h(v,A,y,C)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let D=0;D<x.length;D++){let R=x[D],N=M(R,!0);p(R,v.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,v.__data)}}function p(v,A,y){typeof v=="number"||typeof v=="boolean"?A[y]=v:v.isMatrix3?(A[y]=v.elements[0],A[y+1]=v.elements[1],A[y+2]=v.elements[2],A[y+3]=0,A[y+4]=v.elements[3],A[y+5]=v.elements[4],A[y+6]=v.elements[5],A[y+7]=0,A[y+8]=v.elements[6],A[y+9]=v.elements[7],A[y+10]=v.elements[8],A[y+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-y),y):v.toArray(A,y)}function h(v,A,y,C){let T=v.value,x=A+"_"+y;if(Array.isArray(T)){C[x]===void 0&&(C[x]=[]);let E=C[x],D=!1;for(let R=0;R<T.length;R++)u(T[R],E,R)===!0&&(D=!0);return D}return u(T,C,x)}function u(v,A,y){if(A[y]===void 0)return typeof v=="number"||typeof v=="boolean"?A[y]=v:ArrayBuffer.isView(v)?A[y]=v.slice():A[y]=v.clone(),!0;{let C=A[y];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function g(v){let A=v.uniforms,y=0,C=16;for(let x=0,E=A.length;x<E;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let R=0,N=D.length;R<N;R++){let O=D[R],U=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(A[x])||Array.isArray(O.value),V=y;for(let H=0,ee=U.length;H<ee;H++){let W=U[H],j=M(W,F),pe=y%C,be=pe%j.boundary,je=pe+be;y+=be,je!==0&&C-je<j.storage&&(y+=C-je),H===0&&(V=y),y+=j.storage}let Q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Q((y-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let T=y%C;return T>0&&(y+=C-T),v.__size=y,v.__cache={},this}function M(v,A){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(v){let A=v.target;A.removeEventListener("dispose",d),r.deleteBuffer(n[A.id]),delete n[A.id],delete o[A.id]}function m(){for(let v in n)r.deleteBuffer(n[v]);n={},o={}}return{bind:s,update:a,dispose:m}}var Sg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function xp(){return tr===null&&(tr=new Yn(Sg,16,16,Ti,Bt),tr.name="DFG_LUT",tr.minFilter=Nt,tr.magFilter=Nt,tr.wrapS=mi,tr.wrapT=mi,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var ws=class{constructor(e={}){let{canvas:t=rf(),context:i=null,depth:n=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:u=Xt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=s;let M=u,d=new Set([vn,Sn,Mn]),m=new Set([Xt,ei,or,sr,gn,xn]),v=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,x=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,U=null,F=null,V=null;this._outputColorSpace=Yt;let Q=0,H=0,ee=null,W=-1,j=null,pe=new mt,be=new mt,je=null,ne=new Re(0),Me=0,Ce=t.width,Be=t.height,me=1,Fe=null,gt=null,Ke=new mt(0,0,Ce,Be),ut=new mt(0,0,Ce,Be),St=!1,se=new Yi,ce=new Da,ae=!1,ye=!1,ue=new Ze,ke=new P,Ie=new mt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function st(){return ee===null?me:1}let w=i;function xt(S,I){return t.getContext(S,I)}let et,Xe,oe,Ct,ze,qe,b,_,B,te,K,he,ge,q,Z,de,we,L,X,ie,le,Se,Ee;try{let S={alpha:!0,depth:n,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Te,!1),w===null){let I="webgl2";if(w=xt(I,S),w===null)throw xt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(S){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),$e("WebGLRenderer: "+S.message),S}function He(){et=new wd(w),et.init(),le=new dp(w,et),Xe=new vd(w,et,e,le),oe=new up(w,et),Xe.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),U=w.createFramebuffer(),F=w.createFramebuffer(),V=w.createFramebuffer(),Ct=new Pd(w),ze=new ep,qe=new hp(w,et,oe,ze,Xe,le,Ct),b=new bd(R),_=new eu(w),Se=new Md(w,_),B=new Rd(w,_,Ct,Se),te=new Dd(w,B,_,Se,Ct),L=new Ld(w,Xe,qe),Z=new yd(ze),K=new jd(R,b,et,Xe,Se,Z),he=new mp(R,ze),ge=new rp,q=new sp(et),we=new _d(R,b,oe,te,g,l),de=new fp(R,te,Xe),Ee=new gp(w,Ct,Xe,oe),X=new Sd(w,et,Ct),ie=new Cd(w,et,Ct),Ct.programs=K.programs,R.capabilities=Xe,R.extensions=et,R.properties=ze,R.renderLists=ge,R.shadowMap=de,R.state=oe,R.info=Ct}M!==Xt&&(D=new Id(M,t.width,t.height,a,n,o));let re=new nl(R,w);this.xr=re,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(S){S===void 0||S===me||(me=S,this.setSize(Ce,Be,!1))},this.getSize=function(S){return S.set(Ce,Be)},this.setSize=function(S,I,k=!0){if(re.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=S,Be=I,t.width=Math.floor(S*me),t.height=Math.floor(I*me),k===!0&&(t.style.width=S+"px",t.style.height=I+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(Ce*me,Be*me).floor()},this.setDrawingBufferSize=function(S,I,k){Ce=S,Be=I,me=k,t.width=Math.floor(S*k),t.height=Math.floor(I*k),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(M===Xt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(pe)},this.getViewport=function(S){return S.copy(Ke)},this.setViewport=function(S,I,k,G){S.isVector4?Ke.set(S.x,S.y,S.z,S.w):Ke.set(S,I,k,G),oe.viewport(pe.copy(Ke).multiplyScalar(st()).round())},this.getScissor=function(S){return S.copy(ut)},this.setScissor=function(S,I,k,G){S.isVector4?ut.set(S.x,S.y,S.z,S.w):ut.set(S,I,k,G),oe.scissor(be.copy(ut).multiplyScalar(st()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(S){oe.setScissorTest(St=S)},this.setOpaqueSort=function(S){Fe=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,k=!0){let G=0;if(S){let z=!1;if(ee!==null){let xe=ee.texture.format;z=d.has(xe)}if(z){let xe=ee.texture.type,Pe=m.has(xe),_e=we.getClearColor(),Ae=we.getClearAlpha(),Ge=_e.r,We=_e.g,lt=_e.b;Pe?(v[0]=Ge,v[1]=We,v[2]=lt,v[3]=Ae,w.clearBufferuiv(w.COLOR,0,v)):(A[0]=Ge,A[1]=We,A[2]=lt,A[3]=Ae,w.clearBufferiv(w.COLOR,0,A))}else G|=w.COLOR_BUFFER_BIT}I&&(G|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(G|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&w.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),D!==null&&D.dispose(),we.dispose(),ge.dispose(),q.dispose(),qe.dispose(),ze.dispose(),b.dispose(),te.dispose(),B.dispose(),Se.dispose(),Ee.dispose(),K.dispose(),re.dispose(),re.removeEventListener("sessionstart",hc),re.removeEventListener("sessionend",dc),zr.stop()};function nt(S){S.preventDefault(),Rn("WebGLRenderer: Context Lost."),N=!0}function Ue(){Rn("WebGLRenderer: Context Restored."),N=!1;let S=Ct.autoReset,I=de.enabled,k=de.autoUpdate,G=de.needsUpdate,z=de.type;He(),Ct.autoReset=S,de.enabled=I,de.autoUpdate=k,de.needsUpdate=G,de.type=z}function Te(S){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ot(S){let I=S.target;I.removeEventListener("dispose",ot),Ft(I)}function Ft(S){Bi(S),ze.remove(S)}function Bi(S){let I=ze.get(S).programs;I!==void 0&&(I.forEach(function(k){K.releaseProgram(k)}),(S.isShaderMaterial||S.isNodeMaterial)&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,k,G,z,xe){I===null&&(I=it);let Pe=z.isMesh&&z.matrixWorld.determinantAffine()<0,_e=Bp(S,I,k,G,z);oe.setMaterial(G,Pe);let Ae=k.index,Ge=1;if(G.wireframe===!0){if(Ae=B.getWireframeAttribute(k),Ae===void 0)return;Ge=2}let We=k.drawRange,lt=k.attributes.position,Ne=We.start*Ge,at=(We.start+We.count)*Ge;xe!==null&&(Ne=Math.max(Ne,xe.start*Ge),at=Math.min(at,(xe.start+xe.count)*Ge)),Ae!==null?(Ne=Math.max(Ne,0),at=Math.min(at,Ae.count)):lt!=null&&(Ne=Math.max(Ne,0),at=Math.min(at,lt.count));let Pt=at-Ne;if(Pt<0||Pt===1/0)return;Se.setup(z,G,_e,k,Ae);let yt,vt=X;if(Ae!==null&&(yt=_.get(Ae),vt=ie,vt.setIndex(yt)),z.isMesh)G.wireframe===!0?(oe.setLineWidth(G.wireframeLinewidth*st()),vt.setMode(w.LINES)):vt.setMode(w.TRIANGLES);else if(z.isLine){let Qt=G.linewidth;Qt===void 0&&(Qt=1),oe.setLineWidth(Qt*st()),z.isLineSegments?vt.setMode(w.LINES):z.isLineLoop?vt.setMode(w.LINE_LOOP):vt.setMode(w.LINE_STRIP)}else z.isPoints?vt.setMode(w.POINTS):z.isSprite&&vt.setMode(w.TRIANGLES);if(z.isBatchedMesh)if(et.get("WEBGL_multi_draw"))vt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Qt=z._multiDrawStarts,Le=z._multiDrawCounts,si=z._multiDrawCount,_t=Ae?_.get(Ae).bytesPerElement:1,Hr=ze.get(G).currentProgram.getUniforms();for(let jt=0;jt<si;jt++)Hr.setValue(w,"_gl_DrawID",jt),vt.render(Qt[jt]/_t,Le[jt])}else if(z.isInstancedMesh)vt.renderInstances(Ne,Pt,z.count);else if(k.isInstancedBufferGeometry){let Qt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Le=Math.min(k.instanceCount,Qt);vt.renderInstances(Ne,Pt,Le)}else vt.render(Ne,Pt)};function uc(S,I,k,G){O!==null&&S.isNodeMaterial&&O.setObject(G,S),ae===!0&&Z.setState(S,k,!1),S.transparent===!0&&S.side===Ot&&S.forceSinglePass===!1?(S.side=wt,S.needsUpdate=!0,po(S,I,G),S.side=Li,S.needsUpdate=!0,po(S,I,G),S.side=Ot):po(S,I,G)}this.compile=function(S,I,k=null){k===null&&(k=S),O!==null&&O.renderStart(S,I,k),T=q.get(k),T.init(I),E.push(T),k.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),S!==k&&S.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),ye=this.localClippingEnabled,ae=Z.init(this.clippingPlanes,ye),ae===!0&&Z.setGlobalState(this.clippingPlanes,I),O!==null&&de.render(T.state.shadowsArray,k,I);let G=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let xe=z.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){let _e=xe[Pe];uc(_e,k,I,z),G.add(_e)}else uc(xe,k,I,z),G.add(xe)}),T=E.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(S,I,k=null){let G=this.compile(S,I,k);return new Promise(z=>{function xe(){if(G.forEach(function(Pe){let Ae=ze.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(Pe)}),G.size===0){z(S);return}setTimeout(xe,10)}et.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let al=null;function Fp(S){al&&al(S)}function hc(){zr.stop()}function dc(){zr.start()}let zr=new jf;zr.setAnimationLoop(Fp),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(S){al=S,re.setAnimationLoop(S),S===null?zr.stop():zr.start()},re.addEventListener("sessionstart",hc),re.addEventListener("sessionend",dc),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(S,I);let k=re.enabled===!0&&re.isPresenting===!0,G=D!==null&&(ee===null||k)&&D.begin(R,ee);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(I),I=re.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,I,ee),T=q.get(S,E.length),T.init(I),T.state.textureUnits=qe.getTextureUnits(),E.push(T),ue.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ce.setFromArrayCamera(I):se.setFromProjectionMatrix(ue,Zt,I.reversedDepth),ye=this.localClippingEnabled,ae=Z.init(this.clippingPlanes,ye),C=ge.get(S,x.length),C.init(),x.push(C),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&ll(Pe,I,-1/0,R.sortObjects)}ll(S,I,0,R.sortObjects),C.finish(),O!==null&&O.updateLights(T.state.lightsArray),R.sortObjects===!0&&C.sort(Fe,gt),rt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,rt&&we.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),ae===!0&&Z.beginShadows();let z=T.state.shadowsArray;if(de.render(z,S,I),ae===!0&&Z.endShadows(),(G&&D.hasRenderPass())===!1){let Pe=C.opaque,_e=C.transmissive;if(T.setupLights(),I.isArrayCamera){let Ae=I.cameras;if(_e.length>0)for(let Ge=0,We=Ae.length;Ge<We;Ge++){let lt=Ae[Ge];mc(Pe,_e,S,lt)}rt&&we.render(S);for(let Ge=0,We=Ae.length;Ge<We;Ge++){let lt=Ae[Ge];pc(C,S,lt,lt.viewport)}}else _e.length>0&&mc(Pe,_e,S,I),rt&&we.render(S),pc(C,S,I)}ee!==null&&H===0&&(qe.updateMultisampleRenderTarget(ee),qe.updateRenderTargetMipmap(ee)),G&&D.end(R),S.isScene===!0&&S.onAfterRender(R,S,I),Se.resetDefaultState(),W=-1,j=null,E.pop(),E.length>0?(T=E[E.length-1],qe.setTextureUnits(T.state.textureUnits),ae===!0&&Z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,O!==null&&O.renderEnd()};function ll(S,I,k,G){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)k=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Pe=I.isArrayCamera?ce:se;if(!S.frustumCulled||S.intersectsFrustum(Pe)){G&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ue);let _e=te.update(S),Ae=S.material;Ae.visible&&C.push(S,_e,Ae,k,Ie.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){let Pe=I.isArrayCamera?ce:se;if(!S.frustumCulled||S.intersectsFrustum(Pe)){let _e=te.update(S),Ae=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ie.copy(_e.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(ue)),Array.isArray(Ae)){let Ge=_e.groups;for(let We=0,lt=Ge.length;We<lt;We++){let Ne=Ge[We],at=Ae[Ne.materialIndex];at&&at.visible&&C.push(S,_e,at,k,Ie.z,Ne,I)}}else Ae.visible&&C.push(S,_e,Ae,k,Ie.z,null,I)}}}let xe=S.children;for(let Pe=0,_e=xe.length;Pe<_e;Pe++)ll(xe[Pe],I,k,G)}function pc(S,I,k,G){let{opaque:z,transmissive:xe,transparent:Pe}=S;T.setupLightsView(k),ae===!0&&Z.setGlobalState(R.clippingPlanes,k),G&&oe.viewport(pe.copy(G)),z.length>0&&Ps(z,I,k),xe.length>0&&Ps(xe,I,k),Pe.length>0&&Ps(Pe,I,k),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function mc(S,I,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ne=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Jt(1,1,{generateMipmaps:!0,type:Ne?Bt:Xt,minFilter:zi,samples:Math.max(4,Xe.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let xe=T.state.transmissionRenderTarget[G.id],Pe=G.viewport||pe;xe.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(ne),Me=R.getClearAlpha(),Me<1&&R.setClearColor(16777215,.5),R.clear(),rt&&we.render(k);let We=R.toneMapping;R.toneMapping=Si;let lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),ae===!0&&Z.setGlobalState(R.clippingPlanes,G),Ps(S,k,G),qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let at=0,Pt=I.length;at<Pt;at++){let yt=I[at],{object:vt,geometry:Qt,material:Le,group:si}=yt;if(Le.side===Ot&&vt.layers.test(G.layers)){let _t=Le.side;Le.side=wt,Le.needsUpdate=!0,gc(vt,k,G,Qt,Le,si),Le.side=_t,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe))}R.setRenderTarget(_e,Ae,Ge),R.setClearColor(ne,Me),lt!==void 0&&(G.viewport=lt),R.toneMapping=We}function Ps(S,I,k){let G=I.isScene===!0?I.overrideMaterial:null;for(let z=0,xe=S.length;z<xe;z++){let Pe=S[z],{object:_e,geometry:Ae,group:Ge}=Pe,We=Pe.material;We.allowOverride===!0&&G!==null&&(We=G),_e.layers.test(k.layers)&&gc(_e,I,k,Ae,We,Ge)}}function gc(S,I,k,G,z,xe){O!==null&&z.isNodeMaterial&&O.setObject(S,z),S.onBeforeRender(R,I,k,G,z,xe),S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(R,I,k,G,S,xe),z.transparent===!0&&z.side===Ot&&z.forceSinglePass===!1?(z.side=wt,z.needsUpdate=!0,R.renderBufferDirect(k,I,G,z,S,xe),z.side=Li,z.needsUpdate=!0,R.renderBufferDirect(k,I,G,z,S,xe),z.side=Ot):R.renderBufferDirect(k,I,G,z,S,xe),S.onAfterRender(R,I,k,G,z,xe)}function xc(S){let I=0;for(let k of S)k.texture!==null&&I++;return I}function po(S,I,k){I.isScene!==!0&&(I=it);let G=ze.get(S),z=T.state.lights,xe=T.state.shadowsArray,Pe=z.state.version,_e=K.getParameters(S,z.state,xe,I,k,T.state.lightProbeGridArray),Ae=K.getProgramCacheKey(_e),Ge=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;let We=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=b.get(S.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",ot),Ge=new Map,G.programs=Ge,G.programVariants=new Map);let lt=Ge.get(Ae);if(lt!==void 0){if(G.currentProgram===lt&&G.lightsStateVersion===Pe)return Mc(S,_e),lt}else _e.uniforms=K.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,k,_e),S.onBeforeCompile(_e,R),lt=K.acquireProgram(_e,Ae),Ge.set(Ae,lt),G.uniforms=_e.uniforms;let Ne=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=Z.uniform),Mc(S,_e),G.needsLights=zp(S),G.lightsStateVersion=Pe,G.needsLights&&(Ne.ambientLightColor.value=z.state.ambient,Ne.sunLights.value=z.state.sun,Ne.sunLightShadows.value=z.state.sunShadow,Ne.directionalLights.value=z.state.directional,Ne.directionalLightShadows.value=z.state.directionalShadow,Ne.spotLights.value=z.state.spot,Ne.spotLightShadows.value=z.state.spotShadow,Ne.rectAreaLights.value=z.state.rectArea,Ne.ltc_1.value=z.state.rectAreaLTC1,Ne.ltc_2.value=z.state.rectAreaLTC2,Ne.pointLights.value=z.state.point,Ne.pointLightShadows.value=z.state.pointShadow,Ne.hemisphereLights.value=z.state.hemi,Ne.sunShadowMatrix.value=z.state.sunShadowMatrix,Ne.sunShadowCascade.value=z.state.sunShadowCascade,Ne.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ne.spotLightMatrix.value=z.state.spotLightMatrix,Ne.spotLightMap.value=z.state.spotLightMap,Ne.pointShadowMatrix.value=z.state.pointShadowMatrix),G.numLightProbeGrids=xc(T.state.lightProbeGridArray),G.currentProgram=lt,G.uniformsList=null,lt}function Op(S,I,k,G,z){let xe=ze.get(S),Pe=xe.currentProgram.id+","+G+","+z,_e=xe.programVariants.get(Pe);return _e===void 0?(_e=po(S,I,k),xe.programVariants.set(Pe,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=G,xe.toneMapping=z),_e}function _c(S){if(S.uniformsList===null){let I=S.currentProgram.getUniforms();S.uniformsList=Gr.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function Mc(S,I){let k=ze.get(S);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function Bp(S,I,k,G,z){I.isScene!==!0&&(I=it),qe.resetTextureUnits();let xe=I.fog,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,_e=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Qe.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ge=b.get(G.envMap||Pe,Ae),We=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,lt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ne=!!k.morphAttributes.position,at=!!k.morphAttributes.normal,Pt=!!k.morphAttributes.color,yt=Si;G.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(yt=R.toneMapping);let vt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Qt=vt!==void 0?vt.length:0,Le=ze.get(G),si=T.state.lights;if(ae===!0&&(ye===!0||S!==j)){let Tt=S===j&&G.id===W;Z.setState(G,S,Tt)}let _t=!1,Hr=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==si.state.version||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Ge||G.fog===!0&&Le.fog!==xe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Z.numPlanes||Le.numIntersection!==Z.numIntersection)||Le.vertexAlphas!==We||Le.vertexTangents!==lt||Le.morphTargets!==Ne||Le.morphNormals!==at||Le.morphColors!==Pt||Le.morphTargetsCount!==Qt||Le.numLightProbeGrids!==xc(T.state.lightProbeGridArray)?_t=!0:(Le.outputColorSpace!==_e||Le.toneMapping!==yt)&&(Hr=!0):(_t=!0,Le.__version=G.version);let jt=Le.currentProgram;(_t===!0||Hr===!0)&&(jt=Hr===!0?Op(G,I,z,_e,yt):po(G,I,z),O&&G.isNodeMaterial&&O.onUpdateProgram(G,jt,Le));let Ls=!1,xr=!1,Vr=!1,ht=jt.getUniforms(),Wt=Le.uniforms;if(oe.useProgram(jt.program)&&(Ls=!0,xr=!0,Vr=!0),G.id!==W&&(W=G.id,xr=!0),Ls||j!==S){oe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ht.setValue(w,"projectionMatrix",S.projectionMatrix),ht.setValue(w,"viewMatrix",S.matrixWorldInverse);let zt=ht.map.cameraPosition;zt!==void 0&&zt.setValue(w,ke.setFromMatrixPosition(S.matrixWorld)),Xe.logarithmicDepthBuffer&&ht.setValue(w,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ht.setValue(w,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,xr=!0,Vr=!0)}if(Le.needsLights&&(si.state.sunShadowMap.length>0&&ht.setValue(w,"sunShadowMap",si.state.sunShadowMap,qe),si.state.directionalShadowMap.length>0&&ht.setValue(w,"directionalShadowMap",si.state.directionalShadowMap,qe),si.state.spotShadowMap.length>0&&ht.setValue(w,"spotShadowMap",si.state.spotShadowMap,qe),si.state.pointShadowMap.length>0&&ht.setValue(w,"pointShadowMap",si.state.pointShadowMap,qe)),z.isSkinnedMesh){ht.setOptional(w,z,"bindMatrix"),ht.setOptional(w,z,"bindMatrixInverse");let Tt=z.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ht.setValue(w,"boneTexture",Tt.boneTexture,qe))}z.isBatchedMesh&&(ht.setOptional(w,z,"batchingTexture"),ht.setValue(w,"batchingTexture",z._matricesTexture,qe),ht.setOptional(w,z,"batchingIdTexture"),ht.setValue(w,"batchingIdTexture",z._indirectTexture,qe),ht.setOptional(w,z,"batchingColorTexture"),z._colorsTexture!==null&&ht.setValue(w,"batchingColorTexture",z._colorsTexture,qe));let Gi=k.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&L.update(z,k,jt),(xr||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,ht.setValue(w,"receiveShadow",z.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(Wt.envMapIntensity.value=I.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=xp()),xr){if(ht.setValue(w,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&Gp(Wt,Vr),xe&&G.fog===!0&&he.refreshFogUniforms(Wt,xe),he.refreshMaterialUniforms(Wt,G,me,Be,T.state.transmissionRenderTarget[S.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Tt=y,zt=0;for(let Ji of T.state.lightProbeGridArray)Ji.texture!==null&&(Tt.textures[zt]=Ji.texture,Tt.min[zt]=Ji.boundingBox.min,Tt.max[zt]=Ji.boundingBox.max,Tt.resolution[zt]=Ji.resolution,Tt.intensity[zt]=Ji.intensity,zt++);for(let Ji in Tt)Tt[Ji].length=zt;Wt.probesSH.value=Tt.textures,Wt.probesMin.value=Tt.min,Wt.probesMax.value=Tt.max,Wt.probesResolution.value=Tt.resolution,Wt.probesIntensity.value=Tt.intensity}Gr.upload(w,_c(Le),Wt,qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Gr.upload(w,_c(Le),Wt,qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ht.setValue(w,"center",z.center),ht.setValue(w,"modelViewMatrix",z.modelViewMatrix),ht.setValue(w,"normalMatrix",z.normalMatrix),ht.setValue(w,"modelMatrix",z.matrixWorld),G.uniformsGroups!==void 0){let Tt=G.uniformsGroups;for(let zt=0,Ji=Tt.length;zt<Ji;zt++){let vc=Tt[zt];Ee.update(vc,jt),Ee.bind(vc,jt)}}return jt}function Gp(S,I){S.ambientLightColor.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function zp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(S,I,k){let G=ze.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ze.get(S.texture).__webglTexture=I,ze.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){let k=ze.get(S);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,k=0){ee=S,Q=I,H=k;let G=null,z=!1,xe=!1;if(S){let _e=ze.get(S);if(_e.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(w.FRAMEBUFFER,_e.__webglFramebuffer),pe.copy(S.viewport),be.copy(S.scissor),je=S.scissorTest,oe.viewport(pe),oe.scissor(be),oe.setScissorTest(je),W=-1;return}else if(_e.__webglFramebuffer===void 0)qe.setupRenderTarget(S);else if(_e.__hasExternalTextures)qe.rebindTextures(S,ze.get(S.texture).__webglTexture,ze.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let We=S.depthTexture;if(_e.__boundDepthTexture!==We){if(We!==null&&ze.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(S)}}let Ae=S.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);let Ge=ze.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ge[I])?G=Ge[I][k]:G=Ge[I],z=!0):S.samples>0&&qe.useMultisampledRTT(S)===!1?G=ze.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[k]:G=Ge,pe.copy(S.viewport),be.copy(S.scissor),je=S.scissorTest}else pe.copy(Ke).multiplyScalar(me).round(),be.copy(ut).multiplyScalar(me).round(),je=St;if(k!==0&&(G=U),oe.bindFramebuffer(w.FRAMEBUFFER,G)&&oe.drawBuffers(S,G),oe.viewport(pe),oe.scissor(be),oe.setScissorTest(je),z){let _e=ze.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+I,_e.__webglTexture,k)}else if(xe){let _e=I;for(let Ae=0;Ae<S.textures.length;Ae++){let Ge=ze.get(S.textures[Ae]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ae,Ge.__webglTexture,k,_e)}}else if(S!==null&&k!==0){let _e=ze.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,_e.__webglTexture,k)}W=-1};function Sc(S){let I=ze.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=Xe.textureFormatReadable(S.format),I.__typeReadable=Xe.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,k,G,z,xe,Pe,_e=0){if(!(S&&S.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ge=oe.getBoundFramebuffer(w.READ_FRAMEBUFFER);oe.bindFramebuffer(w.READ_FRAMEBUFFER,Ae);try{let We=S.textures[_e],lt=We.format,Ne=We.type;S.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+_e);let at=Sc(We);if(at.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-G&&k>=0&&k<=S.height-z&&w.readPixels(I,k,G,z,le.convert(lt),le.convert(Ne),xe)}finally{oe.bindFramebuffer(w.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,I,k,G,z,xe,Pe,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(I>=0&&I<=S.width-G&&k>=0&&k<=S.height-z){let Ge=oe.getBoundFramebuffer(w.READ_FRAMEBUFFER);oe.bindFramebuffer(w.READ_FRAMEBUFFER,Ae);let We=S.textures[_e],lt=We.format,Ne=We.type;S.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+_e);let at=Sc(We);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Pt),w.bufferData(w.PIXEL_PACK_BUFFER,xe.byteLength,w.STREAM_READ),w.readPixels(I,k,G,z,le.convert(lt),le.convert(Ne),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(w.READ_FRAMEBUFFER,Ge);let yt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await of(w,yt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Pt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,xe),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(Pt),w.deleteSync(yt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,k=0){let G=Math.pow(2,-k),z=Math.floor(S.image.width*G),xe=Math.floor(S.image.height*G),Pe=I!==null?I.x:0,_e=I!==null?I.y:0;qe.setTexture2D(S,0),oe.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,k,0,0,Pe,_e,z,xe),oe.unbindTexture()},this.copyTextureToTexture=function(S,I,k=null,G=null,z=0,xe=0){let Pe,_e,Ae,Ge,We,lt,Ne,at,Pt,yt=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(k!==null)Pe=k.max.x-k.min.x,_e=k.max.y-k.min.y,Ae=k.isBox3?k.max.z-k.min.z:1,Ge=k.min.x,We=k.min.y,lt=k.isBox3?k.min.z:0;else{let ht=Math.pow(2,-z);Pe=Math.floor(S.width*ht),_e=Math.floor(S.height*ht),S.isDataArrayTexture?Ae=yt.depth:S.isData3DTexture?Ae=Math.floor(yt.depth*ht):Ae=1,Ge=0,We=0,lt=0}G!==null?(Ne=G.x,at=G.y,Pt=G.z):(Ne=0,at=0,Pt=0);let vt=le.convert(I.format),Qt=le.convert(I.type),Le;I.isData3DTexture?(qe.setTexture3D(I,0),Le=w.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(qe.setTexture2DArray(I,0),Le=w.TEXTURE_2D_ARRAY):(qe.setTexture2D(I,0),Le=w.TEXTURE_2D),oe.activeTexture(w.TEXTURE0),oe.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,I.flipY),oe.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),oe.pixelStorei(w.UNPACK_ALIGNMENT,I.unpackAlignment);let si=oe.getParameter(w.UNPACK_ROW_LENGTH),_t=oe.getParameter(w.UNPACK_IMAGE_HEIGHT),Hr=oe.getParameter(w.UNPACK_SKIP_PIXELS),jt=oe.getParameter(w.UNPACK_SKIP_ROWS),Ls=oe.getParameter(w.UNPACK_SKIP_IMAGES);oe.pixelStorei(w.UNPACK_ROW_LENGTH,yt.width),oe.pixelStorei(w.UNPACK_IMAGE_HEIGHT,yt.height),oe.pixelStorei(w.UNPACK_SKIP_PIXELS,Ge),oe.pixelStorei(w.UNPACK_SKIP_ROWS,We),oe.pixelStorei(w.UNPACK_SKIP_IMAGES,lt);let xr=S.isDataArrayTexture||S.isData3DTexture,Vr=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){let ht=ze.get(S),Wt=ze.get(I),Gi=ze.get(ht.__renderTarget),Tt=ze.get(Wt.__renderTarget);oe.bindFramebuffer(w.READ_FRAMEBUFFER,Gi.__webglFramebuffer),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let zt=0;zt<Ae;zt++)xr&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ze.get(S).__webglTexture,z,lt+zt),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ze.get(I).__webglTexture,xe,Pt+zt)),w.blitFramebuffer(Ge,We,Ge+Pe,We+_e,Ne,at,Ne+Pe,at+_e,w.DEPTH_BUFFER_BIT,w.NEAREST);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||ze.has(S)){let ht=ze.get(S),Wt=ze.get(I);oe.bindFramebuffer(w.READ_FRAMEBUFFER,F),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,V);for(let Gi=0;Gi<Ae;Gi++)xr?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ht.__webglTexture,z,lt+Gi):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ht.__webglTexture,z),Vr?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Wt.__webglTexture,xe,Pt+Gi):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Wt.__webglTexture,xe),z!==0?w.blitFramebuffer(Ge,We,Ge+Pe,We+_e,Ne,at,Ne+Pe,at+_e,w.COLOR_BUFFER_BIT,w.NEAREST):Vr?w.copyTexSubImage3D(Le,xe,Ne,at,Pt+Gi,Ge,We,Pe,_e):w.copyTexSubImage2D(Le,xe,Ne,at,Ge,We,Pe,_e);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Vr?S.isDataTexture||S.isData3DTexture?w.texSubImage3D(Le,xe,Ne,at,Pt,Pe,_e,Ae,vt,Qt,yt.data):I.isCompressedArrayTexture?w.compressedTexSubImage3D(Le,xe,Ne,at,Pt,yt.width,yt.height,Ae,vt,yt.data):w.texSubImage3D(Le,xe,Ne,at,Pt,Pe,_e,Ae,vt,Qt,yt):S.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,xe,Ne,at,Pe,_e,vt,Qt,yt.data):S.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,xe,Ne,at,yt.width,yt.height,vt,yt.data):w.texSubImage2D(w.TEXTURE_2D,xe,Ne,at,Pe,_e,vt,Qt,yt);oe.pixelStorei(w.UNPACK_ROW_LENGTH,si),oe.pixelStorei(w.UNPACK_IMAGE_HEIGHT,_t),oe.pixelStorei(w.UNPACK_SKIP_PIXELS,Hr),oe.pixelStorei(w.UNPACK_SKIP_ROWS,jt),oe.pixelStorei(w.UNPACK_SKIP_IMAGES,Ls),xe===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&w.generateMipmap(Le),oe.unbindTexture()},this.initRenderTarget=function(S){ze.get(S).__webglFramebuffer===void 0&&qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qe.setTextureCube(S,0):S.isData3DTexture?qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qe.setTexture2DArray(S,0):qe.setTexture2D(S,0),oe.unbindTexture()},this.resetState=function(){Q=0,H=0,ee=null,oe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Rs=new P;function Oi(r,e,t,i,n,o){let s=2*Math.PI*n/4,a=Math.max(o-2*n,0),l=Math.PI/4;Rs.copy(e),Rs[i]=0,Rs.normalize();let c=.5*s/(s+a),f=1-Rs.angleTo(r)/l;return Math.sign(Rs[t])===1?f*c:a/(s+a)+c+c*(1-f)}var sl=class r extends Qi{constructor(e=1,t=1,i=1,n=2,o=.1){let s=n*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:o},s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,f=new P(e,t,i).divideScalar(2).subScalar(o),p=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,g=p.length/6,M=new P,d=.5/s;for(let m=0,v=0;m<p.length;m+=3,v+=2)switch(l.fromArray(p,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),p[m+0]=f.x*Math.sign(l.x)+c.x*o,p[m+1]=f.y*Math.sign(l.y)+c.y*o,p[m+2]=f.z*Math.sign(l.z)+c.z*o,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/g)){case 0:M.set(1,0,0),u[v+0]=Oi(M,c,"z","y",o,i),u[v+1]=1-Oi(M,c,"y","z",o,t);break;case 1:M.set(-1,0,0),u[v+0]=1-Oi(M,c,"z","y",o,i),u[v+1]=1-Oi(M,c,"y","z",o,t);break;case 2:M.set(0,1,0),u[v+0]=1-Oi(M,c,"x","z",o,e),u[v+1]=Oi(M,c,"z","x",o,i);break;case 3:M.set(0,-1,0),u[v+0]=1-Oi(M,c,"x","z",o,e),u[v+1]=1-Oi(M,c,"z","x",o,i);break;case 4:M.set(0,0,1),u[v+0]=1-Oi(M,c,"x","y",o,e),u[v+1]=1-Oi(M,c,"y","x",o,t);break;case 5:M.set(0,0,-1),u[v+0]=Oi(M,c,"x","y",o,e),u[v+1]=1-Oi(M,c,"y","x",o,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};function Mp(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),o={},s={},a=r[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=a;let c=0;for(let f=0;f<r.length;++f){let p=r[f],h=0,u=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(p.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==r[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(p.morphAttributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,f),c+=g}}if(t){let f=0,p=[];for(let h=0;h<r.length;++h){let u=r[h].index;for(let g=0;g<u.count;++g)p.push(u.getX(g)+f);f+=r[h].attributes.position.count}l.setIndex(p)}for(let f in o){let p=_p(o[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(let f in s){let p=s[f][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<p;++h){let u=[];for(let M=0;M<s[f].length;++M)u.push(s[f][M][h]);let g=_p(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function _p(r){let e,t,i,n=-1,o=0;for(let c=0;c<r.length;++c){let f=r[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=f.isInterleavedBufferAttribute?Lt:f.gpuType;if(n===-1&&(n=p),n!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*t}let s=new e(o),a=new Kt(s,t,i),l=0;for(let c=0;c<r.length;++c){let f=r[c];if(f.isInterleavedBufferAttribute){let p=l/t;for(let h=0,u=f.count;h<u;h++)for(let g=0;g<t;g++){let M=f.getComponent(h,g);a.setComponent(h+p,g,M)}}else s.set(f.array,l);l+=f.count*t}return n!==void 0&&(a.gpuType=n),a}var vg=new Float64Array(1),tP=new Int32Array(vg.buffer);var Et={ink:658968,steel:2765640,cyan:5096447,blue:2055167,yellow:16766474,red:16723261},Ri=(r,e,t,i={})=>new It({color:r,roughness:e,metalness:t,...i}),pi=(r,e=2.2)=>new It({color:0,emissive:r,emissiveIntensity:e,roughness:1}),$={black:Ri(1053727,.42,.35),matte:Ri(1448744,.78,.1),soft:Ri(790295,.95,0),steel:Ri(3752794,.34,.85),silver:Ri(13226722,.26,.95),mirror:Ri(15265528,.13,1),gold:Ri(14723388,.3,1),white:Ri(15922683,.35,.02),chip:Ri(461071,.5,.2),pcb:Ri(662090,.55,.25),rubber:Ri(592656,.9,0),dust:Ri(5196615,1,0),blade:Ri(1778227,.38,.25,{side:Ot}),cyan:pi(Et.cyan,1.5),blue:pi(Et.blue,2.2),yellow:pi(Et.yellow,1.3),red:pi(Et.red,2.4)},Sp=3,vp=r=>{Sp=r},fe=(r,e,t,i=.04,n=Sp)=>new sl(r,e,t,n,Math.min(i,r/2-.001,e/2-.001,t/2-.001)),At=(r,e,t=40,i=r)=>new Qn(r,i,e,t),Y=(r,e,t,i=0,n=0,o=0,s=0,a=0,l=0)=>{let c=new bt(e,t);return c.position.set(i,n,o),c.rotation.set(s,a,l),c.castShadow=c.receiveShadow=!0,r.add(c),c},Pi=(r,e,t,i,n=40)=>Y(r,new Va(new jn(e.map(o=>new P(...o))),n,t,10),i),ft=(r,e=0,t=0,i=0)=>{let n=new rs;return n.position.set(e,t,i),r&&r.add(n),n};function kt(r){r.updateMatrixWorld(!0);let e=r.matrixWorld.clone().invert(),t=new Map,i=[];return(function n(o){if(!(o!==r&&o.userData.live)){if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){let s=o.material.uuid+(o.castShadow?1:0);t.has(s)||t.set(s,[]),t.get(s).push(o)}o.children.forEach(n)}})(r),t.forEach(n=>{if(n.length<2)return;let o=n.map(a=>{let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();return Object.keys(l.attributes).forEach(c=>{["position","normal","uv"].includes(c)||l.deleteAttribute(c)}),l.applyMatrix4(a.matrixWorld).applyMatrix4(e)}),s=new bt(Mp(o),n[0].material);s.castShadow=n[0].castShadow,s.receiveShadow=!0,r.add(s),i.push(...n)}),i.forEach(n=>n.parent.remove(n)),r}var qt=r=>(r.userData.live=!0,r);function gr(r,e,t,i={}){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let o=new ms(n);return o.colorSpace=Yt,o.anisotropy=8,i.repeat&&(o.wrapS=o.wrapT=nr,o.repeat.set(...i.repeat)),o}var oi='Anton, Impact, "Arial Narrow Bold", sans-serif',ir=(r,e,t,i=.5)=>new It({map:gr(r,e,t),roughness:i,metalness:.1,transparent:!0}),ac=(r,e,t,i=1.15)=>{let n=gr(r,e,t);return new It({color:0,emissive:16777215,emissiveMap:n,emissiveIntensity:i,roughness:.25})},Mi=(r,e,t,i,n,o,s,a=0,l=0,c=0)=>{let f=Y(r,new Ui(e,t),i,n,o,s,a,l,c);return f.castShadow=!1,f},Ci=(r,e,t,i,n,o,s=.8)=>{Ci.map||(Ci.map=gr(128,128,l=>{let c=l.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.25,"rgba(255,255,255,.42)"),c.addColorStop(.6,"rgba(255,255,255,.09)"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,128,128)}));let a=new hs(new rn({map:Ci.map,color:e,transparent:!0,opacity:s,blending:Wr,depthWrite:!1}));return a.scale.setScalar(t),a.position.set(i,n,o),r.add(a),a},un=r=>{let e=r;return()=>(e=e*16807%2147483647,e/2147483647)};function yg(r,e,t,i=.3){let n=[],o=[];for(let c=0;c<t;c++)for(let f=0;f<=7;f++)for(let p=0;p<=5;p++){let h=f/7,u=p/5-.5,g=r+(e-r)*h,M=c/t*Math.PI*2+h*.55+u*(5.1/t)*(1-.12*h),d=c*8*6+f*6+p;n.push(Math.cos(M)*g,Math.sin(M)*g,-u*i*(1.15-.4*h)*e),f<7&&p<5&&o.push(d,d+1,d+5+1,d+1,d+5+2,d+5+1)}let l=new pt;return l.setAttribute("position",new Je(n,3)),l.setAttribute("uv",new Je(new Array(n.length/3*2).fill(0),2)),l.setIndex(o),l.computeVertexNormals(),l}function yp(r,e,t,i=$.blade,n=0){let o=qt(ft(r,0,0,n));return Y(o,yg(e*.3,e*.96,t),i),Y(o,At(e*.33,e*.34),$.black,0,0,0,Math.PI/2),Y(o,At(e*.22,e*.36),$.steel,0,0,.004,Math.PI/2),o}function lc(r=1.1,e=$.cyan,t=!1){let i=ft(),n=new Dr,o=r/2,s=.1;n.moveTo(-o+s,-o),n.lineTo(o-s,-o),n.quadraticCurveTo(o,-o,o,-o+s),n.lineTo(o,o-s),n.quadraticCurveTo(o,o,o-s,o),n.lineTo(-o+s,o),n.quadraticCurveTo(-o,o,-o,o-s),n.lineTo(-o,-o+s),n.quadraticCurveTo(-o,-o,-o+s,-o);let a=new Lr;a.absarc(0,0,o*.9,0,Math.PI*2,!0),n.holes.push(a),Y(i,new Ss(n,{depth:.24,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:40}),$.black,0,0,-.12),Y(i,new di(o*.92,.022,10,64),e,0,0,.135),[0,1,2].forEach(c=>Y(i,fe(o*1.7,.05,.03),$.matte,0,0,-.12,0,0,c*Math.PI/3)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([c,f])=>Y(i,At(.035,.28,12),$.steel,c*o*.86,f*o*.86,0,Math.PI/2));let l=yp(i,o*.88,9);if(t){let c=un(77),f=230,p=new It({color:9276038,roughness:1,transparent:!0,depthWrite:!1,side:Ot,alphaMap:gr(128,128,g=>{let M=un(3);g.fillStyle="#000",g.fillRect(0,0,128,128);let d=g.createRadialGradient(64,64,4,64,64,50);d.addColorStop(0,"rgba(255,255,255,.75)"),d.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=d,g.fillRect(0,0,128,128);for(let m=0;m<70;m++){g.strokeStyle=`rgba(255,255,255,${.12+M()*.5})`,g.lineWidth=.7+M()*1.4;let v=64+(M()-.5)*70,A=64+(M()-.5)*70;g.beginPath(),g.moveTo(v,A),g.quadraticCurveTo(v+(M()-.5)*46,A+(M()-.5)*46,v+(M()-.5)*52,A+(M()-.5)*52),g.stroke()}})}),h=new Rr(new Ui(1,1),p,f),u=new dt;h.renderOrder=2;for(let g=0;g<f;g++){let M=g%9,d=.34+c()*.62,m=M/9*Math.PI*2+(d-.3)/.66*.55+.2+(c()-.5)*.3;u.position.set(Math.cos(m)*o*.88*d,Math.sin(m)*o*.88*d,.07+c()*.06),u.scale.setScalar(.06+c()*c()*.2),u.rotation.set((c()-.5)*.7,(c()-.5)*.7,c()*6),u.updateMatrix(),h.setMatrixAt(g,u.matrix)}l.add(h)}return{o:kt(i),spin:l}}function Ep(){let r=ft(),e=3.05,t=1.24;Y(r,fe(e,t,.3,.07),$.black,0,0,0),Y(r,fe(e-.1,t-.02,.05,.02),$.steel,0,.02,-.19),Y(r,fe(e*.96,.05,.2),$.pcb,.02,-t/2-.01,-.1),[[-1],[0],[1]].forEach(([n],o)=>{Y(r,new di(.465,.045,12,56),$.steel,n,0,.15),Y(r,At(.45,.05,48),$.soft,n,0,.13,Math.PI/2),o===1&&Y(r,new di(.435,.014,8,56),$.cyan,n,0,.19)}),[[-.5,.43,.5],[.5,.43,-.5],[-.5,-.43,-.5],[.5,-.43,.5]].forEach(([n,o,s])=>Y(r,fe(.34,.1,.06,.02),$.steel,n,o,.15,0,0,s)),[-1.47,1.47].forEach(n=>Y(r,fe(.05,t*.72,.05),$.steel,n,0,.15)),Y(r,fe(e*.8,.06,.18,.02),$.cyan,.1,t/2+.015,.02),Y(r,fe(.05,t+.2,.42,.01),$.silver,-e/2-.03,-.02,-.02),[0,1,2].forEach(n=>Y(r,fe(.03,.22,.09,.01),$.chip,-e/2-.05,.3-n*.3,0));for(let n=0;n<26;n++)Y(r,fe(.045,.12,.03,.005),$.gold,-.95+n*.06,-t/2-.08,-.1);Y(r,fe(.42,.13,.16),$.chip,.95,t/2+.05,-.1),Mi(r,.66,.11,ir(512,86,n=>{n.fillStyle="#fff",n.font=`64px ${oi}`,n.fillText("SILICON",6,68),n.fillStyle="#FFD60A",n.fillText("RTX",232,68)}),0,-.55,.157),kt(r);let i=[-1,0,1].map((n,o)=>{let s=yp(r,.42,11,$.blade,.17);return s.position.x=n,s.userData.dir=o===1?-1:1,s});return{o:r,w:3.2,h:1.5,tick:(n,o)=>i.forEach(s=>{s.rotation.z=s.userData.dir*n*(o?1.4:5)})}}function Tp(){let r=ft(),e=[];[-.21,.21].forEach((i,n)=>{let o=ft(r,n?.1:-.1,n?-.05:.05,i);Y(o,fe(2.1,.52,.035,.01),$.pcb,0,-.02,0),[1,-1].forEach(s=>{Y(o,fe(2.12,.46,.035,.02),$.black,0,.04,s*.045),Y(o,fe(.7,.3,.02,.01),$.steel,-.56,.04,s*.066,0,0,0),Y(o,fe(.7,.3,.02,.01),$.steel,.56,.04,s*.066)});for(let s=0;s<44;s++)s!==25&&Y(o,fe(.03,.1,.045,.004),$.gold,-.99+s*.046,-.3,0);Mi(o,.5,.2,ir(256,100,s=>{s.fillStyle="#fff",s.font=`70px ${oi}`,s.textAlign="center",s.fillText("DDR5",128,78)}),0,.04,.068);for(let s=0;s<8;s++){let a=Y(o,fe(.25,.1,.1,.03),pi(Et.cyan,1.5),-.91+s*.26,.31,0);qt(a),a.castShadow=!1,e.push([a,s+n*2])}});let t=[new Re(Et.cyan),new Re(Et.blue),new Re(Et.yellow)];return{o:kt(r),w:2.3,h:.9,tick:(i,n)=>e.forEach(([o,s])=>{let a=.5+.5*Math.sin(i*(n?1.1:2.2)-s*.7);o.material.emissive.lerpColors(t[1],t[0],a),o.material.emissiveIntensity=.5+a*1.2})}}function Ap(){let r=ft();Y(r,fe(1.6,.44,.04,.01),$.pcb),[[-.42,.36,.34],[.02,.3,.34],[.4,.3,.34]].forEach(([t,i,n],o)=>Y(r,fe(i,n,.05,.015),o?$.chip:$.steel,t,0,.04));for(let t=0;t<12;t++)t!==8&&Y(r,fe(.07,.024,.046,.004),$.gold,.79,-.18+t*.032,0);Y(r,new di(.05,.016,8,24,Math.PI),$.gold,-.79,0,.022,0,0,-Math.PI/2),[[.62,.12],[.66,-.1],[.6,0],[-.7,.15],[-.7,-.15]].forEach(([t,i])=>Y(r,fe(.05,.03,.03,.004),$.silver,t,i,.03)),Mi(r,.98,.3,ir(512,156,(t,i,n)=>{t.fillStyle="#0A3FD1",t.fillRect(0,0,i,n),t.fillStyle="#FFD60A",t.fillRect(0,0,18,n),t.fillStyle="#fff",t.font=`78px ${oi}`,t.fillText("NVMe 2TB",40,98),t.font="600 24px sans-serif",t.fillText("PCIe 4.0 x4   M.2 2280",42,136)}),.08,0,.068);let e=qt(Y(r,fe(.05,.05,.03,.01),pi(Et.yellow,3),.7,.15,.035));return{o:kt(r),w:1.7,h:.5,tick:t=>{e.material.emissiveIntensity=Math.sin(t*3)>.2?4:.2}}}function bp(){let r=lc(1.1,pi(Et.red,1.25),!0),e=Ci(r.o,Et.red,2.6,0,0,.1,0);return{o:r.o,w:1.15,h:1.15,tick:(t,i)=>{r.spin.rotation.z=-(t*1.1+Math.sin(t*9)*.05),e.material.opacity=(i?.34:.16)*(.7+.3*Math.sin(t*2.6))}}}function wp(){let r=ft(),e=1.36,t=1;Y(r,fe(e,t,.3,.05),$.silver,0,0,-.06),Y(r,fe(e-.1,t-.1,.1,.06),$.black,0,0,.06);let i=qt(ft(r,-.13,.02,.125));Y(i,At(.42,.02,72),$.mirror,0,0,0,Math.PI/2),Y(i,At(.13,.05,40),$.silver,0,0,.015,Math.PI/2);for(let s=0;s<6;s++)Y(i,At(.016,.06,10),$.steel,Math.cos(s*1.047)*.085,Math.sin(s*1.047)*.085,.018,Math.PI/2);let n=qt(ft(r,.47,-.33,.16));Y(n,At(.09,.07,28),$.steel,0,0,0,Math.PI/2);let o=new Dr;return o.moveTo(-.07,.02),o.lineTo(-.02,.58),o.lineTo(.02,.58),o.lineTo(.07,.02),Y(n,new Ss(o,{depth:.02,bevelEnabled:!1}),$.silver,0,0,0),Y(n,fe(.06,.06,.02,.005),$.chip,0,.58,.01),[[-1,-1],[1,-1],[-1,1],[1,1],[1,.1]].forEach(([s,a])=>Y(r,At(.035,.03,6),$.steel,s*(e/2-.07),a*(t/2-.07),.1,Math.PI/2)),Mi(r,.34,.14,ir(200,84,(s,a,l)=>{s.fillStyle="#fff",s.fillRect(0,0,a,l),s.fillStyle="#05070C",s.font=`58px ${oi}`,s.textAlign="center",s.fillText("1 TB",a/2,64)}),.42,.36,.113),{o:kt(r),w:1.45,h:1.1,tick:s=>{i.rotation.z=-s*6,n.rotation.z=.5+.16*Math.sin(s*1.7)+.05*Math.sin(s*7)}}}function Rp(){let r=ft(),e=1.62,t=.96;Y(r,fe(e,t,1.2,.05),$.matte,0,0,-.6),Y(r,fe(e-.06,t-.06,.04,.04),$.black,0,0,.005),Mi(r,.86,.66,ir(420,322,(s,a,l)=>{s.fillStyle="#FFD60A",s.fillRect(0,0,a,l),s.fillStyle="#05070C",s.font=`168px ${oi}`,s.fillText("750",24,178),s.font=`84px ${oi}`,s.fillText("W",300,178),s.fillRect(24,204,a-48,6),s.font=`62px ${oi}`,s.fillText("80 PLUS GOLD",24,284)}),-.27,0,.03),Y(r,fe(.34,.5,.05,.03),$.soft,.47,.12,.02);let i=qt(ft(r,.47,.12,.05));Y(i,fe(.25,.38,.09,.04),$.black),Mi(i,.14,.24,ir(100,170,s=>{s.strokeStyle="#fff",s.lineWidth=11,s.beginPath(),s.arc(50,120,26,0,7),s.stroke(),s.beginPath(),s.moveTo(50,14),s.lineTo(50,66),s.stroke()}),0,0,.047),i.rotation.x=.2;let n=qt(Y(r,At(.05,.03,24),pi(Et.red,3),.47,-.3,.03,Math.PI/2)),o=Ci(r,Et.red,.9,.47,-.3,.1,.5);return{o:kt(r),w:1.7,h:1,tick:s=>{let a=s%3.4<.12||s%3.4>.3&&s%3.4<.42?1:.06;n.material.emissiveIntensity=.3+a*1.6,o.material.opacity=a*.7}}}function Eg(r,e,t,i){let n=r.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0B1E6B"),n.addColorStop(.55,"#2C74FF"),n.addColorStop(.8,"#8FD0FF"),r.fillStyle=n,r.fillRect(0,0,e,t);let o=r.createRadialGradient(e*.7,t*.32,10,e*.7,t*.32,t*.5);o.addColorStop(0,"#fff"),o.addColorStop(.16,"#FFF3B0"),o.addColorStop(.2,"rgba(255,220,120,.4)"),o.addColorStop(1,"rgba(255,220,120,0)"),r.fillStyle=o,r.fillRect(0,0,e,t);let s=(a,l,c,f,p)=>{r.fillStyle=f,r.beginPath(),r.moveTo(0,t);for(let h=0;h<=e;h+=8)r.lineTo(h,t*a-Math.abs(Math.sin(h*c+p)*l+Math.sin(h*c*2.7+p*2)*l*.35));r.lineTo(e,t),r.fill()};s(.74,t*.3,.006,"#1C49C4",1),s(.82,t*.24,.009,"#122F8E",3),s(.93,t*.2,.012,"#0A1A55",5),r.fillStyle="#050B26",r.fillRect(0,t*.9,e,t),r.strokeStyle="rgba(255,255,255,.9)",r.lineWidth=4,r.beginPath(),r.moveTo(e/2-26,t/2),r.lineTo(e/2-8,t/2),r.moveTo(e/2+8,t/2),r.lineTo(e/2+26,t/2),r.moveTo(e/2,t/2-26),r.lineTo(e/2,t/2-8),r.moveTo(e/2,t/2+8),r.lineTo(e/2,t/2+26),r.stroke(),r.fillStyle="rgba(5,7,12,.72)",r.fillRect(28,28,330,170),r.fillStyle="#FFD60A",r.font=`76px ${oi}`,r.fillText(i?"143 FPS":"144 HZ",48,106),r.strokeStyle="#FF2D3D",r.lineWidth=5,r.beginPath();for(let a=0;a<30;a++)r.lineTo(48+a*10,176-(i&&a%7===3?56:6+a*7%5));r.stroke(),r.fillStyle="rgba(255,255,255,.85)",r.fillRect(e-330,t-60,300,20),r.fillStyle="#FF2D3D",r.fillRect(e-330,t-60,190,20)}function Tg(r,e,t){r.fillStyle="#EAF1FF",r.fillRect(0,0,e,t),r.fillStyle="#0A3FD1",r.fillRect(0,0,e,74),r.fillStyle="#fff",r.font="700 34px sans-serif",r.fillText("Advanced display",36,50),r.fillStyle="#05070C",r.font="700 40px sans-serif",r.fillText("Refresh rate",60,170),r.fillStyle="#fff",r.fillRect(60,200,e-120,120),r.strokeStyle="#0A3FD1",r.lineWidth=6,r.strokeRect(60,200,e-120,120),r.fillStyle="#FF2D3D",r.font=`92px ${oi}`,r.fillText("60 Hz",90,296),["120 Hz","144 Hz"].forEach((i,n)=>{r.fillStyle=n?"#FFD60A":"#D6E3FF",r.fillRect(60,334+n*104,e-120,94),r.fillStyle="#05070C",r.font=`64px ${oi}`,r.fillText(i,90,404+n*104)})}function cc(r,e){let t=ft(),i=r*.575,n=qt(ft(t));Y(n,fe(r,i,.1,.05),$.black,0,0,0),Y(n,fe(r*.5,i*.5,.16,.08),$.matte,0,0,-.1),Y(n,fe(r*.97,.03,.02,.008),$.steel,0,-i/2+.05,.052);let o=ac(1024,576,e?Tg:(a,l,c)=>Eg(a,l,c,!0),e?.75:1.1),s=qt(Mi(n,r-.1,i-.14,o,0,.015,.056));return o.emissiveMap.wrapS=nr,Y(n,fe(.05,.02,.02,.005),$.yellow,r/2-.2,-i/2+.05,.055),Y(t,fe(.26,1.3,.12,.05),$.steel,0,-i/2-.1,-.2),Y(t,fe(r*.36,.05,.95,.03),$.steel,0,-i/2-.62,-.05),kt(n),kt(t),{o:t,w:r,h:i+.8,foot:i/2+.645,tick:(a,l)=>{if(e){o.emissiveIntensity=.72+.06*Math.sin(Math.floor(a*6)*2.1);return}let c=a%2.6,f=l&&c>1.2&&c<1.75?Math.floor((c-1.2)*11):0;o.emissiveMap.offset.x=[0,.03,-.02,.045,.01,-.03,0][f]||0}}}function Cp(){let r=ft();Y(r,fe(2.1,.3,1,.1),$.black,0,-.2,0),Y(r,fe(1.7,.05,.7,.02),$.steel,0,-.05,0);for(let n=0;n<9;n++)Y(r,fe(.9,.02,.03,.005),$.soft,0,-.02,-.28+n*.07);[-.9,-.42,.42,.9].forEach((n,o)=>{let s=ft(r,n,-.12,-.42);s.rotation.z=-n*.16,Y(s,At(.05,.16,16),$.steel,0,.05,0),Y(s,fe(.1,1.05,.06,.03),$.black,0,.62,0)});let t=[];for(let n=0;n<6;n++)t.push(qt(Y(r,fe(.1,.04,.03,.01),pi(n===5?Et.yellow:Et.cyan,2),-.5+n*.2,-.2,.5)));let i=[.45,.75,1.05].map(n=>{let o=Y(r,new di(n,.028,8,40,1.5),new dr({color:Et.cyan,transparent:!0,blending:Wr,depthWrite:!1}),0,.35,0,0,0,Math.PI/2-.75);return o.castShadow=o.receiveShadow=!1,qt(o)});return kt(r),{o:r,w:2.4,h:1.9,tick:n=>{let o=n%2.4;i.forEach((s,a)=>{s.material.opacity=Math.max(0,Math.min(1,1.3-Math.abs(o-.4-a*.38)*2))*(n%7>5.6?.12:1)}),t.forEach((s,a)=>{s.material.emissiveIntensity=Math.sin(n*(5+a*1.7))>-.3?2.4:.15})}}}function Pp(){let r=ft(),e=new so(1,56,32),t=e.attributes.position;for(let n=0;n<t.count;n++){let o=t.getX(n),s=t.getY(n),a=t.getZ(n),l=.33*(1-.13*Math.exp(-((a-.05)**2)*7));s=s<0?s*.12:Math.pow(s,.82)*(.33+.07*a),t.setXYZ(n,Math.sign(o)*Math.pow(Math.abs(o),.86)*l,s,a*.6)}e.computeVertexNormals(),Y(r,e,$.black,0,.06,0),Y(r,fe(.012,.02,.5,.004),$.soft,0,.335,-.33,-.32);let i=qt(Y(r,At(.085,.07,28),$.rubber,0,.33,-.34,0,0,Math.PI/2));return Y(r,fe(.035,.03,.16,.01),$.cyan,0,.4,-.1,.02),Y(r,new di(.3,.014,8,40,Math.PI),$.cyan,0,.16,.3,-1.05,0,Math.PI),[0,1].forEach(n=>Y(r,fe(.04,.05,.16,.015),$.steel,-.305,.2,-.08+n*.2)),Pi(r,[[0,.1,-.6],[.05,.06,-.95],[.35,.04,-1.3],[.3,.04,-1.9]],.022,$.rubber),{o:kt(r),w:.85,h:1.3,flat:!0,tick:(n,o)=>{i.rotation.x=n}}}function Lp(){let r=ft(),e=ft(r);Y(e,fe(.82,1.68,.09,.1,5),$.steel),Y(e,fe(.79,1.65,.095,.09,5),$.chip);let i=ac(384,800,(o=>(s,a,l)=>{let c=s.createLinearGradient(0,0,0,l);c.addColorStop(0,o?"#3A0710":"#06206F"),c.addColorStop(1,"#05070C"),s.fillStyle=c,s.fillRect(0,0,a,l),s.fillStyle="#fff",s.font="600 34px sans-serif",s.textAlign="center",s.fillText("21:47",a/2,122),s.strokeStyle="#fff",s.lineWidth=12,s.strokeRect(a/2-80,190,160,270),s.fillStyle="#fff",s.fillRect(a/2-34,164,68,22),s.fillStyle="#FF2D3D",s.fillRect(a/2-62,402,124,40),s.fillStyle="#fff",s.font=`120px ${oi}`,s.fillText("9%",a/2,610),s.fillStyle="#FFD60A",s.font="700 32px sans-serif",s.fillText("Phone is too hot",a/2,680)})(!0),1.1);qt(Mi(e,.74,1.58,i,0,0,.049)),Y(e,fe(.2,.045,.01,.02),$.chip,0,.7,.052),Y(r,fe(.5,.06,.5,.03),$.steel,0,-.86,-.12),Y(r,fe(.3,.7,.05,.02),$.steel,0,-.52,-.22,.2),e.rotation.x=-.16;let n=Ci(r,Et.red,2.2,0,0,-.1,.1);return kt(r),{o:r,w:.95,h:1.8,tick:(o,s)=>{i.emissiveIntensity=.95+.2*Math.sin(o*3),n.material.opacity=(s?.3:.12)*(.7+.3*Math.sin(o*3))}}}function Dp(){let r=ft();Pi(r,[[-.62,-.15,0],[-.6,.35,0],[-.32,.74,0],[0,.84,0],[.32,.74,0],[.6,.35,0],[.62,-.15,0]],.055,$.steel,60),Pi(r,[[-.44,.5,0],[-.24,.68,0],[0,.74,0],[.24,.68,0],[.44,.5,0]],.1,$.rubber,40),[-1,1].forEach(i=>{let n=ft(r,i*.6,-.32,0);n.rotation.z=i*-.06,Y(n,At(.36,.2,48),$.black,i*.06,0,0,0,0,Math.PI/2),Y(n,new di(.27,.1,14,44),$.rubber,-i*.09,0,0,0,Math.PI/2),Y(n,new di(.25,.018,8,48),$.cyan,i*.165,0,0,0,Math.PI/2),Y(n,At(.12,.22,32),$.steel,i*.07,0,0,0,0,Math.PI/2)}),Pi(r,[[-.66,-.5,.1],[-.62,-.72,.3],[-.4,-.82,.55],[-.12,-.8,.66]],.024,$.steel);let e=qt(Y(r,new Ia(.055,.1,6,16),pi(Et.red,1.1),-.06,-.8,.67,0,0,Math.PI/2)),t=Ci(r,Et.red,.7,-.06,-.8,.7,.5);return kt(r),{o:r,w:1.75,h:1.9,tick:i=>{let n=.5+.5*Math.sin(i*5)*Math.sin(i*13);e.material.emissiveIntensity=.5+n*1,t.material.opacity=.15+n*.5}}}async function Ip(r){let e=ft(),t=4.7,i=4.9,n=2.3,o=ft(e);Y(o,fe(t,.16,n,.05),$.black,0,.22,0),Y(o,fe(t,.16,n,.05),$.black,0,i-.08,0),Y(o,fe(t,i-.2,.08,.02),$.matte,0,i/2+.1,-n/2+.04),Y(o,fe(.1,i-.2,n,.03),$.black,-t/2+.05,i/2+.1,0),[[-1,1],[1,1],[1,-1]].forEach(([u,g])=>Y(o,fe(.1,i-.2,.1,.02),$.black,u*(t/2-.05),i/2+.1,g*(n/2-.05))),[[-1.9,.8],[1.9,.8],[-1.9,-.8],[1.9,-.8]].forEach(([u,g])=>Y(o,At(.17,.15,24,.13),$.rubber,u,.07,g));for(let u=0;u<26;u++)Y(o,fe(.09,.012,n*.7,.004),$.soft,-1.9+u*.152,i+.002,0);Y(o,fe(.26,.04,.26,.02),$.steel,1.9,i+.01,.7),Y(o,new di(.1,.014,8,32),$.cyan,1.9,i+.035,.7,Math.PI/2),Y(o,fe(t-.24,.035,.035,.01),$.cyan,0,i-.19,n/2-.14),Y(o,fe(t-.24,.035,.035,.01),$.blue,0,.34,n/2-.1);let s=ft(o,-.78,3.14,-.92);Y(s,fe(2.72,3.1,.07,.02),$.pcb),Mi(s,2.7,3.08,new It({roughness:.5,metalness:.35,map:gr(1024,1168,(u,g,M)=>{let d=un(9);u.fillStyle="#0A1746",u.fillRect(0,0,g,M),u.lineWidth=3;for(let m=0;m<150;m++){u.strokeStyle=m%9?"rgba(77,123,255,.45)":"rgba(255,214,10,.5)";let v=d()*g,A=d()*M;u.beginPath(),u.moveTo(v,A);for(let y=0;y<3;y++){let C=30+d()*130,T=Math.floor(d()*4)*Math.PI/4;v+=Math.cos(T)*C,A+=Math.sin(T)*C,u.lineTo(v,A)}u.stroke(),u.fillStyle="rgba(160,190,255,.6)",u.beginPath(),u.arc(v,A,5,0,7),u.fill()}u.fillStyle="rgba(255,255,255,.85)",u.font=`54px ${oi}`,u.fillText("SILICON VERDICT  X870",60,M-60)})}),0,0,.037),Y(s,fe(.36,1.45,.5,.06),$.steel,-1.14,.72,.26);for(let u=0;u<9;u++)Y(s,fe(.38,.03,.52,.005),$.soft,-1.14,.12+u*.15,.26);Y(s,fe(1,.26,.36,.05),$.steel,-.32,1.36,.2);for(let u=0;u<9;u++)Y(s,fe(.03,.28,.38,.005),$.soft,-.74+u*.105,1.36,.2);Y(s,fe(.7,.7,.1,.02),$.silver,-.28,.62,.07),Y(s,fe(.62,.42,.12,.04),$.steel,.82,-1,.08),[0,1,2].forEach(u=>Y(s,At(.06,.16,16),$.silver,-.95+u*.16,-.2,.1,Math.PI/2)),[.55,.69,.83,.97].forEach(u=>Y(s,fe(.07,1.5,.09,.01),$.chip,u,.62,.07)),[-.42,-1.16].forEach(u=>Y(s,fe(2,.09,.1,.01),$.chip,-.2,u,.07)),await r();let a=ft(s,-.28,.62,.3);Y(a,At(.44,.4,56),$.black,0,0,0,Math.PI/2),Y(a,new di(.4,.028,10,64),$.cyan,0,0,.2),Mi(a,.62,.62,ir(256,256,u=>{u.fillStyle="#05070C",u.beginPath(),u.arc(128,128,126,0,7),u.fill(),u.fillStyle="#fff",u.font=`112px ${oi}`,u.textAlign="center",u.fillText("94\xB0",138,164),u.fillStyle="#FF2D3D",u.fillRect(66,184,124,10)}),0,0,.203),Ci(a,Et.cyan,1.5,0,0,.15,.35),[[.3,.12],[.3,-.12]].forEach(([u,g],M)=>Pi(s,[[-.28+u,.62+g,.42],[.2+M*.1,.66+g,.6],[.3+M*.14,1.15,.56],[.16+M*.17,1.62,.4]],.068,$.rubber)),Y(o,fe(3.6,.2,1.1,.03),$.matte,-.35,i-.3,-.2);let l=[3.96,1.98].map(u=>{let g=lc(1.1);return g.o.position.set(1.62,u,-.72),e.add(qt(g.o)),g});Y(o,fe(t-.2,.06,n-.3,.01),$.black,0,1.36,0),Y(o,fe(.08,.95,n-.3,.01),$.black,.12,.84,0),Y(o,fe(1.9,.06,1.4,.01),$.steel,1.2,.37,0),Pi(o,[[.66,1.35,-.5],[.95,1.9,-.62],[.86,2.9,-.66],[.62,3.2,-.75]],.075,$.rubber),Pi(o,[[-1.9,1.36,-.6],[-2.1,2.4,-.7],[-2.08,4.1,-.7],[-1.7,4.45,-.72]],.05,$.rubber),await r(),kt(o),await r();let c=new It({color:10470655,roughness:.04,metalness:0,transparent:!0,opacity:.1,envMapIntensity:2.6,depthWrite:!1}),f=qt(ft(e,-t/2+.06,i/2+.1,n/2+.02)),p=Y(f,fe(t-.12,i-.36,.035,.03),c,t/2-.06,0,0);p.castShadow=p.receiveShadow=!1,p.renderOrder=5;let h=Y(e,fe(.035,i-.36,n-.24,.01),c,t/2-.02,i/2+.1,0);return h.castShadow=h.receiveShadow=!1,[[1,1],[1,-1]].forEach(([,u])=>Y(f,At(.05,.06,20),$.silver,t-.34,u*(i/2-.34),.02,Math.PI/2)),{o:e,door:f,fans:l,W:t,H:i,D:n}}function bg(){let r=ft();Y(r,fe(3.5,.14,1.24,.06),$.black,0,.09,0,.05);let e=fe(.19,.13,.19,.035,2),t=70,i=new Rr(e,new It({roughness:.55}),t+1),n=new dt,o=new Re,s=0;for(let l=0;l<5;l++)for(let c=0;c<14;c++){if(l===4&&c>3&&c<10){c===4&&(n.position.set(-1.56+6.5*.24,.21,.47),n.scale.set(7,1,1),n.updateMatrix(),i.setMatrixAt(s,n.matrix),i.setColorAt(s++,o.set(1778742)),n.scale.set(1,1,1));continue}n.position.set(-1.56+c*.24,.235-l*.008,-.47+l*.235),n.updateMatrix(),i.setMatrixAt(s,n.matrix);let f=l===0&&c===0||l===1&&c===2||l===2&&c>0&&c<4;i.setColorAt(s++,o.set(f?16766474:(c+l)%13===12?671697:1778742))}i.count=s,i.castShadow=i.receiveShadow=!0;let a=Y(r,fe(3.36,.03,1.12,.01),pi(Et.blue,1.6),0,.155,0,.05);return a.castShadow=!1,r.add(i),r}function wg(){let r=ft(),e=[[0,0],[.3,0],[.34,.04],[.35,.72],[.32,.72],[.31,.1],[0,.08]].map(i=>new J(...i));Y(r,new Ha(e,56),$.white),Y(r,new di(.2,.045,14,40),$.white,.4,.38,0),Y(r,At(.31,.02,40),new It({color:2823177,roughness:.15}),0,.62,0);let t=new Qn(.355,.347,.46,40,1,!0,-.75,1.5);return Y(r,t,ir(300,160,i=>{i.fillStyle="#0A3FD1",i.font=`140px ${oi}`,i.textAlign="center",i.fillText("SV",150,136)}),0,.36,0),kt(r)}function Rg(){let r=ft(),e=un(5),t=new so(1,14,8),i=new It({color:3112266,roughness:.55,side:Ot});Y(r,At(.34,.55,40,.26),$.white,0,.27,0),Y(r,At(.31,.03,30),$.soft,0,.53,0);for(let n=0;n<26;n++){let o=n*2.4,s=.35+e()*.75,a=ft(r,0,.5,0);a.rotation.set(0,o,0),Y(a,t,i,0,.42+(1-s)*.55,.26*s+.08,.5+s*.75,0,0).scale.set(.09+e()*.05,.34+e()*.16,.012)}return kt(r)}async function Np(r,e,t){let i=gr(1024,512,(d,m,v)=>{let A=un(31);d.fillStyle="#5A3A26",d.fillRect(0,0,m,v);for(let y=0;y<420;y++){let C=A()*v,T=2+A()*7;d.strokeStyle=A()>.5?`rgba(32,16,8,${.05+A()*.2})`:`rgba(190,128,84,${.03+A()*.13})`,d.lineWidth=.6+A()*2.4,d.beginPath();for(let x=-20;x<=m+20;x+=26)d.lineTo(x,C+Math.sin(x*.006+y)*T+Math.sin(x*.021+y*3)*T*.3);d.stroke()}[170,340].forEach(y=>{d.fillStyle="rgba(20,9,4,.7)",d.fillRect(0,y,m,2.5)})},{repeat:[2.4,1]}),n=ft(r);Y(n,fe(26,.34,6.3,.07),new It({map:i,roughness:.42,metalness:.05}),0,-.17,.75).castShadow=!1;let o=Y(n,fe(26,.05,.05,.02),$.yellow,0,-.38,3.7);o.castShadow=!1,Mi(n,60,30,new It({color:461596,roughness:.9}),0,-15.4,3.2),Mi(r,60,34,new It({color:1318986,roughness:.85}),0,9,-3.2);let s=new Rr(fe(.2,20,.16,.03,2),new It({color:1582418,roughness:.6,metalness:.1}),120),a=new dt;for(let d=0;d<120;d++)a.position.set(-20+d*.34,9,-3.1),a.updateMatrix(),s.setMatrixAt(d,a.matrix);s.receiveShadow=!0,r.add(s),Y(n,fe(24,.06,.06,.02),pi(Et.blue,4),0,.02,-2.6).castShadow=!1;let l=(d,m,v,A,y,C)=>{let T=Ci(r,d,1,A,y,-2.92,C);return T.scale.set(m,v,1),T};l(2055167,30,9,-1,.3,.6),l(5096447,11,9,e?1.2:3.8,3.2,.4),await t();let c=ft(r,e?-2.3:-.1,e?6.1:5.55,-2.85),f=pi(Et.yellow,3),p=.46;c.scale.setScalar(e?.8:1),[Pi(c,[[.42-1,.78,0],[.12-1,.95,0],[-.3-.9,.82,0],[-.3-.9,.5,0],[.02-.92,.3,0],[.4-1,.1,0],[.4-1,-.24,0],[.02-.95,-.42,0],[-.4-.85,-.24,0]].map(([d,m,v])=>[d*1.05+.45,m,v]),.045,f,70),Pi(c,[[.1,.9,0],[.31,.23,0],[.5,-.42,0]],.045,f,20),Pi(c,[[.5,-.42,0],[.7,.23,0],[.92,.9,0]],.045,f,20)].forEach(d=>{d.castShadow=!1}),Ci(c,Et.yellow,5,.1,.25,.05,.42);let h=bg(),u=Y(r,fe(e?7.6:6.7,.03,2.3,.015),new It({map:gr(1024,360,(d,m,v)=>{let A=d.createLinearGradient(0,0,m,v);A.addColorStop(0,"#0A3FD1"),A.addColorStop(1,"#071336"),d.fillStyle=A,d.fillRect(0,0,m,v),d.save(),d.translate(m*.86,v*1);for(let y=0;y<18;y++)d.rotate(Math.PI/9),d.fillStyle="rgba(120,180,255,.1)",d.beginPath(),d.moveTo(0,0),d.lineTo(1200,-100),d.lineTo(1200,100),d.fill();d.restore()}),roughness:.92}),e?-.6:-2.7,.015,2.15);if(u.castShadow=!1,r.add(h),e)h.position.set(1.3,.03,2.3),h.scale.setScalar(.95);else{h.position.set(-3.3,.03,2.2);let d=wg();d.position.set(.95,0,1.75),d.rotation.y=-.35,r.add(d);let m=Rg();m.position.set(-7.7,0,-1.1),m.scale.setScalar(1.25),r.add(m)}await t();let g=ft(r);e||(Y(g,fe(3.1,.12,1.15,.03),new It({map:i,roughness:.5}),-.35,3.72,-2.35),Y(g,fe(3,.03,.03,.01),$.blue,-.35,3.65,-1.85));let M=ft(r,...e?[-.25,4.9,-.3]:[7.1,0,.9]);Y(M,At(.46,.07,48),$.steel,0,.035,-.1),Y(M,At(.05,1.75,20),$.steel,0,.9,-.16),Y(M,fe(.62,.1,.3,.05),$.black,0,1.78,-.1),kt(M),e&&M.scale.setScalar(.72),e||Pi(r,[[-.6,.04,-1],[.4,.04,-1.5],[1.2,.04,-1.2],[1.7,.3,-1.2]],.045,$.rubber),await t(),kt(n)}function Up(r,e,t,i){let n=new Ar,o=(h,u,g,M,d,m,v)=>{let A=new bt(new Ui(g,M),new dr({color:new Re(h).multiplyScalar(u),side:Ot}));A.position.set(d,m,v),A.lookAt(0,0,0),n.add(A)};n.background=new Re(461856),o(16777215,9,5,1.6,-4,6,5),o(5096447,7,1,7,8,1,2),o(2055167,6,9,2,0,-1,-7),o(16771504,5,1.2,5,-8,1,3),o(16777215,3,7,.5,1,2.5,8);let s=new Br(e);r.environment=s.fromScene(n,.03).texture,r.environmentIntensity=.75,s.dispose(),r.add(new vs(8363519,2759186,.55));let a=(h,u,g,M)=>(h.position.set(u,g,M),h.decay=0,r.add(h),h),l=a(new ys(16773340,3.3,0,.62,.7),-6.5,11,11);l.target.position.set(.6,1.2,0),r.add(l.target),l.castShadow=!0,l.shadow.mapSize.setScalar(i?1024:2048),l.shadow.camera.near=6,l.shadow.camera.far=28,l.shadow.bias=-6e-4,l.shadow.normalBias=.02,l.shadow.radius=5;let c=a(new fn(7314431,.8),9,5,8),f=t?1.25:3.85,p=(h,u,g,M,d,m)=>{let v=new Es(h,u,g,1.6);return v.position.set(M,d,m),r.add(v),v};return p(7323903,17,5,f-.2,4.2,.7),p(4159743,13,4,f+.6,1.8,.9),p(4160511,10,9,t?-2.4:-3.2,1.6,.9),p(16763200,5,7,t?-2.3:0,5.4,-1.9),{key:l}}/*! The 3D desk of fix.html. Built from scripts/setup3d with three.js (MIT licence, https://threejs.org). window.SVSetup(canvas, ids, options) draws it; docs/bench.js drives it. */var Ve=(r,e,t)=>new P(r,e,t),fc=r=>r*r*(3-2*r),Cs=(r,e=0,t=1)=>Math.max(e,Math.min(t,r)),rr=()=>window.scheduler&&scheduler.yield?scheduler.yield():new Promise(r=>setTimeout(r));window.SVSetup=async function(r,e,{narrow:t,still:i}){document.fonts&&await document.fonts.load("40px Anton","SV09").catch(()=>{});let n=new ws({canvas:r,antialias:!0,powerPreference:"high-performance"});n.toneMapping=hn,n.toneMappingExposure=1.25,n.shadowMap.enabled=!0,n.shadowMap.type=_r,n.shadowMap.autoUpdate=!1;let o=new Ar;o.background=new Re(395802),o.fog=new ns(395802,26,60);let s=new ni(28,1,.1,90);vp(t?2:3),await rr(),Up(o,n,t,t),await rr(),await Np(o,t,rr),await rr();let a=await Ip(rr),l=t?1.25:3.85;a.o.position.set(l,0,-.35),o.add(a.o);let c=(ne,Me,Ce)=>Ve(l+ne,Me,Ce-.35),f=t,p={fps:[Ep,c(-.62,2.12,.05),[0,0,0],Ve(-.2,.3,3.4),Ve(-.35,.25,1),[-.05,.06,0]],ram:[Tp,c(-.02,3.76,-.6),[0,Math.PI/2,Math.PI/2],Ve(.2,.1,3.7),Ve(-.3,.3,1),[.1,.05,0],.68],slow:[Ap,c(-1,2.98,-.8),[0,0,0],Ve(.3,.2,3.6),Ve(-.25,.4,1),[-.2,0,.06],.86],hot:[bp,c(1.62,2.97,-.72),[0,0,0],Ve(-.5,.1,3.9),Ve(-.3,.2,1),[0,0,0]],disk:[wp,c(1.2,.87,.42),[0,0,0],Ve(-.2,1.1,2.9),Ve(-.3,.35,1),[-.1,.05,0]],dead:[Rp,c(-1.3,.86,.55),[0,0,0],Ve(.2,1.1,2.7),Ve(-.4,.3,1),[-.05,.1,0],.95],stutter:[()=>cc(f?3.35:4.35),f?Ve(-2.7,4.15,-.9):Ve(-4.55,0,-.95),[0,f?.1:.14,0],Ve(0,.1,.5),Ve(.12,.06,1),[0,0,0]],hz:[()=>cc(f?2.9:3.35,!0),f?Ve(-2.7,0,-.75):Ve(-.45,0,-1),[0,f?.1:0,0],Ve(0,.1,.6),Ve(-.12,.08,1),[0,0,0]],wifi:[Cp,f?Ve(2.35,5.42,-.4):Ve(-.35,4.14,-2.3),[0,0,0],Ve(0,.1,1.1),Ve(-.2,.42,1),[0,.25,0]],aim:[Pp,f?Ve(-1.75,.03,2.2):Ve(-.45,.03,2.25),[0,0,0],Ve(0,.7,.4),Ve(.35,1,.75),[.25,.35,0],1.12],phone:[Lp,f?Ve(-3.5,.86,2):Ve(-6.5,.89,1.5),[0,f?.2:.3,0],Ve(0,.3,.7),Ve(.2,.12,1),[0,-.2,0]],calls:[Dp,f?Ve(-.25,5.68,-.3):Ve(7.1,1.03,.9),[0,-.45,0],Ve(0,.35,.6),Ve(-.3,.2,1),[0,.5,0],f?.72:1]},h=[];for(let ne of e){await rr();let Me=p[ne];if(!Me){h.push(null);continue}let Ce=Me[0](),Be=Ce.o,me=Me[6]||1;(ne==="stutter"&&!f||ne==="hz")&&(Me[1].y=Ce.foot),Be.position.copy(Me[1]),Be.rotation.set(...Me[2]),Be.scale.setScalar(me),o.add(Be);let Fe=["fps","ram","slow","hot","disk","dead"].includes(ne);h.push({id:ne,o:Be,tick:Ce.tick,w:Ce.w*me,h:Ce.h*me,home:Me[1].clone(),hq:Be.quaternion.clone(),out:Me[1].clone().add(Me[3]),oq:new ci().setFromEuler(new fi(...Me[5])),dir:Me[4].clone().normalize(),inside:Fe,pull:0,hot:0,k:me,zone:new ui().setFromObject(Be),low:ne==="stutter"||ne==="hz"?Ce.h*me/2-.62:Ce.h*me/2})}await rr();let u=1,g=1,M=[0,0],d,m=null,v=0,A=2,y=0,C=Ve(9,9,9),T=(ne={})=>new Jt(4,4,{type:Bt,...ne}),x=T({samples:f?2:4}),E=T(),D=T(),R=new mr(-1,1,1,-1,0,1),N=new bt(new Ui(2,2)),O=new Ar;N.frustumCulled=!1,O.add(N);let U="varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",F=new $t({uniforms:{t:{value:null},d:{value:new J}},vertexShader:U,fragmentShader:"uniform sampler2D t; uniform vec2 d; varying vec2 v; void main() { vec4 c = texture2D(t, v) * .1964; "+[[1.41,.1748],[3.29,.121],[5.18,.065],[7.06,.0271],[8.94,.0089],[10.8,.005]].map(([ne,Me])=>`c += (min(texture2D(t, v + d * ${ne.toFixed(2)}), 6.) + min(texture2D(t, v - d * ${ne.toFixed(2)}), 6.)) * ${Me.toFixed(4)};`).join(" ")+" gl_FragColor = c; }",depthTest:!1,depthWrite:!1,toneMapped:!1}),V=new $t({uniforms:{a:{value:x.texture},b:{value:D.texture},k:{value:0}},vertexShader:U,fragmentShader:`uniform sampler2D a, b; uniform float k; varying vec2 v; void main() { vec3 c = mix(texture2D(a, v).rgb, texture2D(b, v).rgb, smoothstep(0., .55, k)); c *= mix(1., .5, k); gl_FragColor = vec4(c, 1.); #include <tonemapping_fragment>
#include <colorspace_fragment>
 }`.replace("#include <ton",`
#include <ton`),depthTest:!1,depthWrite:!1}),Q=(ne,Me)=>{N.material=ne,n.setRenderTarget(Me),n.render(O,R)},H=[[16773856,5.2,-4,5,7],[6273279,3.2,7,2,-2],[16777215,1.7,3,0,8]].map(([ne,Me,Ce,Be,me])=>{let Fe=new fn(ne,0);return Fe.userData={k:Me,at:Ve(Ce,Be,me)},Fe.layers.enableAll(),o.add(Fe,Fe.target),Fe});o.traverse(ne=>{ne.isLight&&ne.layers.enableAll()});let ee=ne=>{if(ne<0||!h[ne])return d;let Me=h[ne],Ce=Math.tan(s.fov*Math.PI/360),Be=u/g,me=Math.max(Me.w/(2*Ce*Be*(f?.7:.36)),Me.h/(2*Ce*(f?.23:.52)));return{p:Me.out.clone().addScaledVector(Me.dir,me),t:Me.out,s:f?[0,.5-(84+.29*Math.min(u*.74,g*.4))/g]:[.22,.01]}},W=(ne,Me,Ce,Be)=>({p:ne.p.clone().lerp(Me.p,Ce).add(Ve(0,Be*.25,Be)),t:ne.t.clone().lerp(Me.t,Ce),s:[ne.s[0]+(Me.s[0]-ne.s[0])*Ce,ne.s[1]+(Me.s[1]-ne.s[1])*Ce]}),j=new Ts,pe=Ve(0,0,0),be={size(ne,Me,Ce){u=ne,g=Me,n.setPixelRatio(Ce),n.setSize(ne,Me,!1),s.aspect=ne/Me,x.setSize(ne*Ce,Me*Ce),E.setSize(ne*Ce/3,Me*Ce/3),D.setSize(ne*Ce/3,Me*Ce/3);let Be=Math.tan(s.fov*Math.PI/360);if(f){let gt=(Me-150-62)/Me,Ke=8.5,ut=8.3,St=Math.max(Ke/(2*Be*s.aspect),ut/(2*Be*gt));d={p:Ve(-.35,5.2+St*.04,St+.6),t:Ve(-.35,2.72,0),s:[0,-(88/2)/Me]}}else{let me=Math.max(16.6/(2*Be*s.aspect),7.7/(2*Be*(Me-150)/Me));d={p:Ve(.3,4.3,me),t:Ve(.36,2.42,0),s:[0,0]}}o.fog.near=d.p.z+6,o.fog.far=d.p.z+40,m=null,A=2,C.x=999,h.forEach(me=>{me&&(me.pull=0)})},frame(ne,Me,Ce,Be,me){let Fe=Me/1e3,gt=Math.min(.05,Fe-v||.016);v=Fe;let Ke=Math.floor(ne),ut=fc(Cs((ne-Ke-.3)/.4)),St=ee(Math.min(Ke,h.length-1)),se=ee(Math.min(Ke+1,h.length-1)),ce=W(St,se,ut,Ke>=0&&Ke<h.length-1?Math.sin(Math.PI*ut)*3.2:0),ae=1-Math.pow(9e-4,gt);!m||i?m={p:ce.p.clone(),t:ce.t.clone(),s:ce.s.slice()}:(m.p.lerp(ce.p,ae),m.t.lerp(ce.t,ae),m.s=m.s.map((w,xt)=>w+(ce.s[xt]-w)*ae));let ye=0,ue=!1,ke=0;h.forEach((w,xt)=>{if(!w)return;let et=fc(Cs((.5-Math.abs(ne-xt))/.22)),Xe=i?et:w.pull+(et-w.pull)*ae;Math.abs(Xe-w.pull)>8e-4&&(ue=!0),w.pull=Xe,ye=Math.max(ye,Xe),w.inside&&(ke=Math.max(ke,Cs(Xe*1.6))),w.hot+=((me===xt?1:0)-w.hot)*ae;let oe=fc(Cs(Xe));w.o.position.lerpVectors(w.home,w.out,oe),w.hot>.002&&(w.o.position.z+=w.hot*.22),w.o.quaternion.slerpQuaternions(w.hq,w.oq,oe),oe>.01&&(w.o.rotateY(Math.sin(Fe*.8)*.24*oe),w.o.rotateX(Math.sin(Fe*.6)*.05*oe),w.o.position.y+=Math.sin(Fe*1.1)*.05*oe),w.id==="aim"&&(w.o.position.x+=Math.sin(Fe*1.9)*.22*oe),w.tick(Fe,Xe>.5)}),a.fans.forEach(w=>{w.spin.rotation.z=-Fe*7}),a.door.rotation.y=-ke*1.9,s.position.copy(m.p);let Ie=1-ye;s.position.x+=Ce*(.9*Ie+.25),s.position.y-=Be*(.5*Ie+.15),s.lookAt(m.t),s.setViewOffset(u,g,m.s[0]*u,m.s[1]*g,u,g),s.updateMatrixWorld();let it=h.reduce((w,xt)=>xt&&xt.pull>w.pull?xt:w,{pull:-1});if((ue||A>0)&&(n.shadowMap.needsUpdate=!0,A--),ye<.004)n.setRenderTarget(null),n.render(o,s);else{let w=Xe=>it.o.traverse(oe=>oe.layers.set(Xe)),xt=ye>.995&&!ue&&A<=0&&C.distanceToSquared(s.position)<4e-6&&++y%4;w(1),xt||(y=0,C.copy(s.position),n.setRenderTarget(x),n.render(o,s),[[x,.55],[D,1],[D,1.25]].forEach(([Xe,oe])=>{oe*=ye,F.uniforms.t.value=Xe.texture,F.uniforms.d.value.set(oe/E.width,0),Q(F,E),F.uniforms.t.value=E.texture,F.uniforms.d.value.set(0,oe/E.height),Q(F,D)})),V.uniforms.k.value=ye,Q(V,null),H.forEach(Xe=>{Xe.intensity=Xe.userData.k*ye,Xe.position.copy(Xe.userData.at).applyQuaternion(s.quaternion).add(it.o.position),Xe.target.position.copy(it.o.position),Xe.target.updateMatrixWorld()}),s.layers.set(1),n.autoClear=!1,n.clearDepth();let et=o.background;o.background=null,n.render(o,s),o.background=et,n.autoClear=!0,s.layers.set(0),w(0),H.forEach(Xe=>{Xe.intensity=0})}let rt=w=>(pe.copy(w).project(s),[(pe.x+1)/2*u,(1-pe.y)/2*g]),st=a.o.position;return{wide:Cs(1-ye*1.8),pts:h.map(w=>w&&rt(w.home)),under:h.map(w=>w&&rt(Ve(w.home.x,w.home.y-(w.id==="aim"?0:w.low),w.home.z+(w.id==="aim"?.75:.3)))),left:rt(Ve(st.x-a.W/2,2,st.z+a.D/2))[0],right:rt(Ve(st.x+a.W/2,2,st.z+a.D/2))[0],foot:rt(Ve(st.x,0,st.z+a.D/2))[1]}},pick(ne,Me){j.setFromCamera(new J(ne/u*2-1,1-Me/g*2),s);let Ce=-1,Be=1e9;return h.forEach((me,Fe)=>{if(!me)return;let gt=j.ray.intersectBox(me.zone,pe);if(gt){let Ke=gt.distanceTo(j.ray.origin);Ke<Be&&(Be=Ke,Ce=Fe)}}),Ce},info:()=>({calls:n.info.render.calls,tris:n.info.render.triangles}),async warm(){n.setRenderTarget(x);let ne=n.compileAsync(o,s);n.setRenderTarget(null),await ne},dispose(){[x,E,D].forEach(ne=>ne.dispose()),n.dispose(),n.forceContextLoss()}};s.position.set(0,4,24),s.updateMatrixWorld(),await rr(),await n.compileAsync(o,s);let je=new Set;o.traverse(ne=>{ne.material&&["map","emissiveMap","alphaMap"].forEach(Me=>{ne.material[Me]&&je.add(ne.material[Me])})});for(let ne of je)await rr(),n.initTexture(ne);return await rr(),be};window.dispatchEvent(new Event("svsetup"));})();
