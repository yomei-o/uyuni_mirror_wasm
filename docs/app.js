(()=>{var cs=1;var ls=3,mi=0,Dn=1,Ie=2;var hs=1,Ai=2;var us=100;var fs=204,ds=205;var $n=0,ti=1,ei=2,rn=3,ni=4,ii=5,si=6,ri=7,xi=0,ps=1,gs=2;var wi=1,Ci=2,Mi=3,Ei=4,vi=5,yi=6,_i=7;var Bi=300;var ms=302;var pe=1e3,ye=1001,ai=1002;var As=1006;var xs=1008;var ws=1009;var Cs=1015;var Ms=1023;var Be=2300,an=2301,$e=2302,oi=2303,ci=2400,li=2401,hi=2402;var Es=0;var Si="",ct="srgb",ui="srgb-linear",fi="linear",tn="srgb";var en=7680;var vs=519;var ys=35044;var _e=2e3,di=2001;function zs(u){for(let t=u.length-1;t>=0;--t)if(u[t]>=65535)return!0;return!1}function Vs(u){return ArrayBuffer.isView(u)&&!(u instanceof DataView)}function on(u){return document.createElementNS("http://www.w3.org/1999/xhtml",u)}var zi={},cn=null;function _s(u){let t=u[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=u[1];e&&e.isStackTrace?u[0]+=" "+e.getLocation():u[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return u}function $(...u){u=_s(u);let t="THREE."+u.shift();if(cn)cn("warn",t,...u);else{let e=u[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...u)}}function J(...u){u=_s(u);let t="THREE."+u.shift();if(cn)cn("error",t,...u);else{let e=u[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...u)}}function nn(...u){let t=u.join(" ");t in zi||(zi[t]=!0,$(...u))}var Ws={[$n]:$n,[ei]:si,[ni]:ni,[rn]:ii,[ti]:ti,[si]:ei,[ri]:ri,[ii]:rn},zt=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},at=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Ys=180/Math.PI;function Re(){let u=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(at[u&255]+at[u>>8&255]+at[u>>16&255]+at[u>>24&255]+"-"+at[t&255]+at[t>>8&255]+"-"+at[t>>16&15|64]+at[t>>24&255]+"-"+at[e&63|128]+at[e>>8&255]+"-"+at[e>>16&255]+at[e>>24&255]+at[n&255]+at[n>>8&255]+at[n>>16&255]+at[n>>24&255]).toLowerCase()}function G(u,t,e){return Math.max(t,Math.min(e,u))}function Js(u,t){return(u%t+t)%t}function Rn(u,t,e){return(1-e)*u+e*t}function Di(u){switch(u.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ks(u,t){if(t.constructor===Float32Array)return u;let e=Di(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(u/e,-1)}function qs(u,t){if(t.constructor===Float32Array)return u;let e=Di(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(u*e)}var Pi=class Pi{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=G(this.x,t.x,e.x),this.y=G(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=G(this.x,t,e),this.y=G(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(G(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pi.prototype.isVector2=!0;var K=Pi,Rt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],f=s[r+0],d=s[r+1],p=s[r+2],g=s[r+3];if(h!==g||o!==f||c!==d||l!==p){let A=o*f+c*d+l*p+h*g;A<0&&(f=-f,d=-d,p=-p,g=-g,A=-A);let w=1-a;if(A<.9995){let E=Math.acos(A),M=Math.sin(E);w=Math.sin(w*E)/M,a=Math.sin(a*E)/M,o=o*w+f*a,c=c*w+d*a,l=l*w+p*a,h=h*w+g*a}else{o=o*w+f*a,c=c*w+d*a,l=l*w+p*a,h=h*w+g*a;let E=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=E,c*=E,l*=E,h*=E}}t[e]=o,t[e+1]=c,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],h=s[r],f=s[r+1],d=s[r+2],p=s[r+3];return t[e]=a*p+l*h+o*d-c*f,t[e+1]=o*p+l*f+c*h-a*d,t[e+2]=c*p+l*d+a*f-o*h,t[e+3]=l*p-a*h-o*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,o=Math.sin,c=a(n/2),l=a(i/2),h=a(s/2),f=o(n/2),d=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=f*l*h+c*d*p,this._y=c*d*h-f*l*p,this._z=c*l*p+f*d*h,this._w=c*l*h-f*d*p;break;case"YXZ":this._x=f*l*h+c*d*p,this._y=c*d*h-f*l*p,this._z=c*l*p-f*d*h,this._w=c*l*h+f*d*p;break;case"ZXY":this._x=f*l*h-c*d*p,this._y=c*d*h+f*l*p,this._z=c*l*p+f*d*h,this._w=c*l*h-f*d*p;break;case"ZYX":this._x=f*l*h-c*d*p,this._y=c*d*h+f*l*p,this._z=c*l*p-f*d*h,this._w=c*l*h+f*d*p;break;case"YZX":this._x=f*l*h+c*d*p,this._y=c*d*h+f*l*p,this._z=c*l*p-f*d*h,this._w=c*l*h-f*d*p;break;case"XZY":this._x=f*l*h-c*d*p,this._y=c*d*h-f*l*p,this._z=c*l*p+f*d*h,this._w=c*l*h+f*d*p;break;default:$("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-o)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(l-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+l)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(o+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(G(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,o=e._y,c=e._z,l=e._w;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,r=-r,a=-a);let o=1-e;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);o=Math.sin(o*c)/l,e=Math.sin(e*c)/l,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ii=class Ii{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vi.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vi.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,o=t.w,c=2*(r*i-a*n),l=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+o*c+r*h-a*l,this.y=n+o*l+a*c-s*h,this.z=i+o*h+s*l-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=G(this.x,t.x,e.x),this.y=G(this.y,t.y,e.y),this.z=G(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=G(this.x,t,e),this.y=G(this.y,t,e),this.z=G(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,o=e.z;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ln.copy(this).projectOnVector(t),this.sub(Ln)}reflect(t){return this.sub(Ln.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(G(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ii.prototype.isVector3=!0;var x=Ii,Ln=new x,Vi=new Rt,Ri=class Ri{constructor(t,e,n,i,s,r,a,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,o,c)}set(t,e,n,i,s,r,a,o,c){let l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],h=n[7],f=n[2],d=n[5],p=n[8],g=i[0],A=i[3],w=i[6],E=i[1],M=i[4],v=i[7],_=i[2],b=i[5],S=i[8];return s[0]=r*g+a*E+o*_,s[3]=r*A+a*M+o*b,s[6]=r*w+a*v+o*S,s[1]=c*g+l*E+h*_,s[4]=c*A+l*M+h*b,s[7]=c*w+l*v+h*S,s[2]=f*g+d*E+p*_,s[5]=f*A+d*M+p*b,s[8]=f*w+d*v+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],l=t[8];return e*r*l-e*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],l=t[8],h=l*r-a*c,f=a*o-l*s,d=c*s-r*o,p=e*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=h*g,t[1]=(i*c-l*n)*g,t[2]=(a*n-i*r)*g,t[3]=f*g,t[4]=(l*e-i*o)*g,t[5]=(i*s-a*e)*g,t[6]=d*g,t[7]=(n*o-c*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+t,-i*c,i*o,-i*(-c*r+o*a)+a+e,0,0,1),this}scale(t,e){return nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nn.makeScale(t,e)),this}rotate(t){return nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nn.makeRotation(-t)),this}translate(t,e){return nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ri.prototype.isMatrix3=!0;var R=Ri,Nn=new R,Wi=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yi=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xs(){let u={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===tn&&(i.r=Pt(i.r),i.g=Pt(i.g),i.b=Pt(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===tn&&(i.r=de(i.r),i.g=de(i.g),i.b=de(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?fi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return u.define({[ui]:{primaries:t,whitePoint:n,transfer:fi,toXYZ:Wi,fromXYZ:Yi,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:t,whitePoint:n,transfer:tn,toXYZ:Wi,fromXYZ:Yi,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),u}var xt=Xs();function Pt(u){return u<.04045?u*.0773993808:Math.pow(u*.9478672986+.0521327014,2.4)}function de(u){return u<.0031308?u*12.92:1.055*Math.pow(u,.41666)-.055}var ee,ln=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ee===void 0&&(ee=on("canvas")),ee.width=t.width,ee.height=t.height;let i=ee.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ee}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=on("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Pt(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pt(e[n]/255)*255):e[n]=Pt(e[n]);return{data:e,width:t.width,height:t.height}}else return $("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zs=0,hn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zs++}),this.uuid=Re(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Fn(i[r].image)):s.push(Fn(i[r]))}else s=Fn(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Fn(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap?ln.getDataURL(u):u.data?{data:Array.from(u.data),width:u.width,height:u.height,type:u.data.constructor.name}:($("Texture: Unable to serialize Texture."),{})}var js=0,Un=new x,$t=class u extends zt{constructor(t=u.DEFAULT_IMAGE,e=u.DEFAULT_MAPPING,n=ye,i=ye,s=As,r=xs,a=Ms,o=ws,c=u.DEFAULT_ANISOTROPY,l=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:js++}),this.uuid=Re(),this.name="",this.source=new hn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Un).x}get height(){return this.source.getSize(Un).y}get depth(){return this.source.getSize(Un).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bi)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pe:t.x=t.x-Math.floor(t.x);break;case ye:t.x=t.x<0?0:1;break;case ai:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pe:t.y=t.y-Math.floor(t.y);break;case ye:t.y=t.y<0?0:1;break;case ai:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Bi;$t.DEFAULT_ANISOTROPY=1;var Li=class Li{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,o=t.elements,c=o[0],l=o[4],h=o[8],f=o[1],d=o[5],p=o[9],g=o[2],A=o[6],w=o[10];if(Math.abs(l-f)<.01&&Math.abs(h-g)<.01&&Math.abs(p-A)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+g)<.1&&Math.abs(p+A)<.1&&Math.abs(c+d+w-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,_=(w+1)/2,b=(l+f)/4,S=(h+g)/4,L=(p+A)/4;return M>v&&M>_?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=b/n,s=S/n):v>_?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=b/i,s=L/i):_<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(_),n=S/s,i=L/s),this.set(n,i,s,e),this}let E=Math.sqrt((A-p)*(A-p)+(h-g)*(h-g)+(f-l)*(f-l));return Math.abs(E)<.001&&(E=1),this.x=(A-p)/E,this.y=(h-g)/E,this.z=(f-l)/E,this.w=Math.acos((c+d+w-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=G(this.x,t.x,e.x),this.y=G(this.y,t.y,e.y),this.z=G(this.z,t.z,e.z),this.w=G(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=G(this.x,t,e),this.y=G(this.y,t,e),this.z=G(this.z,t,e),this.w=G(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Li.prototype.isVector4=!0;var ge=Li;var Sn=class Sn{constructor(t,e,n,i,s,r,a,o,c,l,h,f,d,p,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,o,c,l,h,f,d,p,g,A)}set(t,e,n,i,s,r,a,o,c,l,h,f,d,p,g,A){let w=this.elements;return w[0]=t,w[4]=e,w[8]=n,w[12]=i,w[1]=s,w[5]=r,w[9]=a,w[13]=o,w[2]=c,w[6]=l,w[10]=h,w[14]=f,w[3]=d,w[7]=p,w[11]=g,w[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ne.setFromMatrixColumn(t,0).length(),s=1/ne.setFromMatrixColumn(t,1).length(),r=1/ne.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=r*l,d=r*h,p=a*l,g=a*h;e[0]=o*l,e[4]=-o*h,e[8]=c,e[1]=d+p*c,e[5]=f-g*c,e[9]=-a*o,e[2]=g-f*c,e[6]=p+d*c,e[10]=r*o}else if(t.order==="YXZ"){let f=o*l,d=o*h,p=c*l,g=c*h;e[0]=f+g*a,e[4]=p*a-d,e[8]=r*c,e[1]=r*h,e[5]=r*l,e[9]=-a,e[2]=d*a-p,e[6]=g+f*a,e[10]=r*o}else if(t.order==="ZXY"){let f=o*l,d=o*h,p=c*l,g=c*h;e[0]=f-g*a,e[4]=-r*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*l,e[9]=g-f*a,e[2]=-r*c,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let f=r*l,d=r*h,p=a*l,g=a*h;e[0]=o*l,e[4]=p*c-d,e[8]=f*c+g,e[1]=o*h,e[5]=g*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let f=r*o,d=r*c,p=a*o,g=a*c;e[0]=o*l,e[4]=g-f*h,e[8]=p*h+d,e[1]=h,e[5]=r*l,e[9]=-a*l,e[2]=-c*l,e[6]=d*h+p,e[10]=f-g*h}else if(t.order==="XZY"){let f=r*o,d=r*c,p=a*o,g=a*c;e[0]=o*l,e[4]=-h,e[8]=c*l,e[1]=f*h+g,e[5]=r*l,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*l,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($s,t,tr)}lookAt(t,e,n){let i=this.elements;return ft.subVectors(t,e),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),Ot.crossVectors(n,ft),Ot.lengthSq()===0&&(Math.abs(n.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),Ot.crossVectors(n,ft)),Ot.normalize(),Fe.crossVectors(ft,Ot),i[0]=Ot.x,i[4]=Fe.x,i[8]=ft.x,i[1]=Ot.y,i[5]=Fe.y,i[9]=ft.y,i[2]=Ot.z,i[6]=Fe.z,i[10]=ft.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],h=n[5],f=n[9],d=n[13],p=n[2],g=n[6],A=n[10],w=n[14],E=n[3],M=n[7],v=n[11],_=n[15],b=i[0],S=i[4],L=i[8],T=i[12],m=i[1],P=i[5],I=i[9],D=i[13],Q=i[2],N=i[6],z=i[10],U=i[14],q=i[3],tt=i[7],Y=i[11],ht=i[15];return s[0]=r*b+a*m+o*Q+c*q,s[4]=r*S+a*P+o*N+c*tt,s[8]=r*L+a*I+o*z+c*Y,s[12]=r*T+a*D+o*U+c*ht,s[1]=l*b+h*m+f*Q+d*q,s[5]=l*S+h*P+f*N+d*tt,s[9]=l*L+h*I+f*z+d*Y,s[13]=l*T+h*D+f*U+d*ht,s[2]=p*b+g*m+A*Q+w*q,s[6]=p*S+g*P+A*N+w*tt,s[10]=p*L+g*I+A*z+w*Y,s[14]=p*T+g*D+A*U+w*ht,s[3]=E*b+M*m+v*Q+_*q,s[7]=E*S+M*P+v*N+_*tt,s[11]=E*L+M*I+v*z+_*Y,s[15]=E*T+M*D+v*U+_*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],c=t[13],l=t[2],h=t[6],f=t[10],d=t[14],p=t[3],g=t[7],A=t[11],w=t[15],E=o*d-c*f,M=a*d-c*h,v=a*f-o*h,_=r*d-c*l,b=r*f-o*l,S=r*h-a*l;return e*(g*E-A*M+w*v)-n*(p*E-A*_+w*b)+i*(p*M-g*_+w*S)-s*(p*v-g*b+A*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],c=t[6],l=t[10];return e*(r*l-a*c)-n*(s*l-a*o)+i*(s*c-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],l=t[8],h=t[9],f=t[10],d=t[11],p=t[12],g=t[13],A=t[14],w=t[15],E=e*a-n*r,M=e*o-i*r,v=e*c-s*r,_=n*o-i*a,b=n*c-s*a,S=i*c-s*o,L=l*g-h*p,T=l*A-f*p,m=l*w-d*p,P=h*A-f*g,I=h*w-d*g,D=f*w-d*A,Q=E*D-M*I+v*P+_*m-b*T+S*L;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/Q;return t[0]=(a*D-o*I+c*P)*N,t[1]=(i*I-n*D-s*P)*N,t[2]=(g*S-A*b+w*_)*N,t[3]=(f*b-h*S-d*_)*N,t[4]=(o*m-r*D-c*T)*N,t[5]=(e*D-i*m+s*T)*N,t[6]=(A*v-p*S-w*M)*N,t[7]=(l*S-f*v+d*M)*N,t[8]=(r*I-a*m+c*L)*N,t[9]=(n*m-e*I-s*L)*N,t[10]=(p*b-g*v+w*E)*N,t[11]=(h*v-l*b-d*E)*N,t[12]=(a*T-r*P-o*L)*N,t[13]=(e*P-n*T+i*L)*N,t[14]=(g*M-p*_-A*E)*N,t[15]=(l*_-h*M+f*E)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,o=t.z,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,o=e._w,c=s+s,l=r+r,h=a+a,f=s*c,d=s*l,p=s*h,g=r*l,A=r*h,w=a*h,E=o*c,M=o*l,v=o*h,_=n.x,b=n.y,S=n.z;return i[0]=(1-(g+w))*_,i[1]=(d+v)*_,i[2]=(p-M)*_,i[3]=0,i[4]=(d-v)*b,i[5]=(1-(f+w))*b,i[6]=(A+E)*b,i[7]=0,i[8]=(p+M)*S,i[9]=(A-E)*S,i[10]=(1-(f+g))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=ne.set(i[0],i[1],i[2]).length(),a=ne.set(i[4],i[5],i[6]).length(),o=ne.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Ct.copy(this);let c=1/r,l=1/a,h=1/o;return Ct.elements[0]*=c,Ct.elements[1]*=c,Ct.elements[2]*=c,Ct.elements[4]*=l,Ct.elements[5]*=l,Ct.elements[6]*=l,Ct.elements[8]*=h,Ct.elements[9]*=h,Ct.elements[10]*=h,e.setFromRotationMatrix(Ct),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=_e,o=!1){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,g;if(o)p=s/(r-s),g=r*s/(r-s);else if(a===_e)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===di)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=_e,o=!1){let c=this.elements,l=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,g;if(o)p=1/(r-s),g=r/(r-s);else if(a===_e)p=-2/(r-s),g=-(r+s)/(r-s);else if(a===di)p=-1/(r-s),g=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sn.prototype.isMatrix4=!0;var nt=Sn,ne=new x,Ct=new nt,$s=new x(0,0,0),tr=new x(1,1,1),Ot=new x,Fe=new x,ft=new x,Ji=new nt,Ki=new Rt,Lt=class u{constructor(t=0,e=0,n=0,i=u.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(G(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-G(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-G(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:$("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ji.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ji,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ki.setFromEuler(this),this.setFromQuaternion(Ki,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lt.DEFAULT_ORDER="XYZ";var un=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},er=0,qi=new x,ie=new Rt,Bt=new nt,Ue=new x,Ce=new x,nr=new x,ir=new Rt,Xi=new x(1,0,0),Zi=new x(0,1,0),ji=new x(0,0,1),$i={type:"added"},sr={type:"removed"},se={type:"childadded",child:null},On={type:"childremoved",child:null},vt=class u extends zt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=Re(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=u.DEFAULT_UP.clone();let t=new x,e=new Lt,n=new Rt,i=new x(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nt},normalMatrix:{value:new R}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=u.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=u.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new un,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ie.setFromAxisAngle(t,e),this.quaternion.multiply(ie),this}rotateOnWorldAxis(t,e){return ie.setFromAxisAngle(t,e),this.quaternion.premultiply(ie),this}rotateX(t){return this.rotateOnAxis(Xi,t)}rotateY(t){return this.rotateOnAxis(Zi,t)}rotateZ(t){return this.rotateOnAxis(ji,t)}translateOnAxis(t,e){return qi.copy(t).applyQuaternion(this.quaternion),this.position.add(qi.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xi,t)}translateY(t){return this.translateOnAxis(Zi,t)}translateZ(t){return this.translateOnAxis(ji,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ue.copy(t):Ue.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ce.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bt.lookAt(Ce,Ue,this.up):Bt.lookAt(Ue,Ce,this.up),this.quaternion.setFromRotationMatrix(Bt),i&&(Bt.extractRotation(i.matrixWorld),ie.setFromRotationMatrix(Bt),this.quaternion.premultiply(ie.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(J("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($i),se.child=t,this.dispatchEvent(se),se.child=null):J("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sr),On.child=t,this.dispatchEvent(On),On.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($i),se.child=t,this.dispatchEvent(se),se.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ce,t,nr),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ce,ir,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let h=o[c];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),c=r(t.textures),l=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new x(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var te=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Bs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qt={h:0,s:0,l:0},Oe={h:0,s:0,l:0};function Qn(u,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?u+(t-u)*6*e:e<1/2?t:e<2/3?u+(t-u)*6*(2/3-e):u}var k=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ct){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xt.workingColorSpace){if(t=Js(t,1),e=G(e,0,1),n=G(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Qn(r,s,t+1/3),this.g=Qn(r,s,t),this.b=Qn(r,s,t-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(t,e=ct){function n(s){s!==void 0&&parseFloat(s)<1&&$("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:$("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);$("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ct){let n=Bs[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pt(t.r),this.g=Pt(t.g),this.b=Pt(t.b),this}copyLinearToSRGB(t){return this.r=de(t.r),this.g=de(t.g),this.b=de(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ct){return xt.workingToColorSpace(ot.copy(this),t),Math.round(G(ot.r*255,0,255))*65536+Math.round(G(ot.g*255,0,255))*256+Math.round(G(ot.b*255,0,255))}getHexString(t=ct){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xt.workingColorSpace){xt.workingToColorSpace(ot.copy(this),e);let n=ot.r,i=ot.g,s=ot.b,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let h=r-a;switch(c=l<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=c,t.l=l,t}getRGB(t,e=xt.workingColorSpace){return xt.workingToColorSpace(ot.copy(this),e),t.r=ot.r,t.g=ot.g,t.b=ot.b,t}getStyle(t=ct){xt.workingToColorSpace(ot.copy(this),t);let e=ot.r,n=ot.g,i=ot.b;return t!==ct?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qt),this.setHSL(Qt.h+t,Qt.s+e,Qt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qt),t.getHSL(Oe);let n=Rn(Qt.h,Oe.h,e),i=Rn(Qt.s,Oe.s,e),s=Rn(Qt.l,Oe.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ot=new k;k.NAMES=Bs;var Se=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lt,this.environmentIntensity=1,this.environmentRotation=new Lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mt=new x,St=new x,Gn=new x,Dt=new x,re=new x,ae=new x,ts=new x,kn=new x,Hn=new x,zn=new x,Vn=new ge,Wn=new ge,Yn=new ge,Ht=class u{constructor(t=new x,e=new x,n=new x){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mt.subVectors(t,e),i.cross(Mt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Mt.subVectors(i,e),St.subVectors(n,e),Gn.subVectors(t,e);let r=Mt.dot(Mt),a=Mt.dot(St),o=Mt.dot(Gn),c=St.dot(St),l=St.dot(Gn),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*o-a*l)*f,p=(r*l-a*o)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dt)===null?!1:Dt.x>=0&&Dt.y>=0&&Dt.x+Dt.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){return this.getBarycoord(t,e,n,i,Dt)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Dt.x),o.addScaledVector(r,Dt.y),o.addScaledVector(a,Dt.z),o)}static getInterpolatedAttribute(t,e,n,i,s,r){return Vn.setScalar(0),Wn.setScalar(0),Yn.setScalar(0),Vn.fromBufferAttribute(t,e),Wn.fromBufferAttribute(t,n),Yn.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Vn,s.x),r.addScaledVector(Wn,s.y),r.addScaledVector(Yn,s.z),r}static isFrontFacing(t,e,n,i){return Mt.subVectors(n,e),St.subVectors(t,e),Mt.cross(St).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mt.subVectors(this.c,this.b),St.subVectors(this.a,this.b),Mt.cross(St).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return u.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return u.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return u.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return u.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return u.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;re.subVectors(i,n),ae.subVectors(s,n),kn.subVectors(t,n);let o=re.dot(kn),c=ae.dot(kn);if(o<=0&&c<=0)return e.copy(n);Hn.subVectors(t,i);let l=re.dot(Hn),h=ae.dot(Hn);if(l>=0&&h<=l)return e.copy(i);let f=o*h-l*c;if(f<=0&&o>=0&&l<=0&&o-l>0)return r=o/(o-l),e.copy(n).addScaledVector(re,r);zn.subVectors(t,s);let d=re.dot(zn),p=ae.dot(zn);if(p>=0&&d<=p)return e.copy(s);let g=d*c-o*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ae,a);let A=l*p-d*h;if(A<=0&&h-l>=0&&d-p>=0)return ts.subVectors(s,i),a=(h-l)/(h-l+(d-p)),e.copy(i).addScaledVector(ts,a);let w=1/(A+g+f);return r=g*w,a=f*w,e.copy(n).addScaledVector(re,r).addScaledVector(ae,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vt=class{constructor(t=new x(1/0,1/0,1/0),e=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Et.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Et.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Et.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Et):Et.fromBufferAttribute(s,r),Et.applyMatrix4(t.matrixWorld),this.expandByPoint(Et);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qe.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qe.copy(n.boundingBox)),Qe.applyMatrix4(t.matrixWorld),this.union(Qe)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Et),Et.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Me),Ge.subVectors(this.max,Me),oe.subVectors(t.a,Me),ce.subVectors(t.b,Me),le.subVectors(t.c,Me),Gt.subVectors(ce,oe),kt.subVectors(le,ce),Xt.subVectors(oe,le);let e=[0,-Gt.z,Gt.y,0,-kt.z,kt.y,0,-Xt.z,Xt.y,Gt.z,0,-Gt.x,kt.z,0,-kt.x,Xt.z,0,-Xt.x,-Gt.y,Gt.x,0,-kt.y,kt.x,0,-Xt.y,Xt.x,0];return!Jn(e,oe,ce,le,Ge)||(e=[1,0,0,0,1,0,0,0,1],!Jn(e,oe,ce,le,Ge))?!1:(ke.crossVectors(Gt,kt),e=[ke.x,ke.y,ke.z],Jn(e,oe,ce,le,Ge))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Et).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Et).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bt=[new x,new x,new x,new x,new x,new x,new x,new x],Et=new x,Qe=new Vt,oe=new x,ce=new x,le=new x,Gt=new x,kt=new x,Xt=new x,Me=new x,Ge=new x,ke=new x,Zt=new x;function Jn(u,t,e,n,i){for(let s=0,r=u.length-3;s<=r;s+=3){Zt.fromArray(u,s);let a=i.x*Math.abs(Zt.x)+i.y*Math.abs(Zt.y)+i.z*Math.abs(Zt.z),o=t.dot(Zt),c=e.dot(Zt),l=n.dot(Zt);if(Math.max(-Math.max(o,c,l),Math.min(o,c,l))>a)return!1}return!0}var j=new x,He=new K,rr=0,It=class extends zt{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rr++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ys,this.updateRanges=[],this.gpuType=Cs,this.version=0,this._normalizationScale=t!==void 0?Di(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXY(e,He.x,He.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)j.fromBufferAttribute(this,e),j.applyMatrix3(t),this.setXYZ(e,j.x,j.y,j.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)j.fromBufferAttribute(this,e),j.applyMatrix4(t),this.setXYZ(e,j.x,j.y,j.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)j.fromBufferAttribute(this,e),j.applyNormalMatrix(t),this.setXYZ(e,j.x,j.y,j.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)j.fromBufferAttribute(this,e),j.transformDirection(t),this.setXYZ(e,j.x,j.y,j.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ks(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qs(t,this.array)}};var fn=class extends It{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dn=class extends It{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var wt=class extends It{constructor(t,e,n){super(new Float32Array(t),e,n)}},ar=new Vt,Ee=new x,Kn=new x,De=class{constructor(t=new x,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ar.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ee.subVectors(t,this.center);let e=Ee.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ee,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ee.copy(t.center).add(Kn)),this.expandByPoint(Ee.copy(t.center).sub(Kn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},or=0,At=new nt,qn=new vt,he=new x,dt=new Vt,ve=new Vt,it=new x,yt=class u extends zt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=Re(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zs(t)?dn:fn)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new R().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return At.makeRotationFromQuaternion(t),this.applyMatrix4(At),this}rotateX(t){return At.makeRotationX(t),this.applyMatrix4(At),this}rotateY(t){return At.makeRotationY(t),this.applyMatrix4(At),this}rotateZ(t){return At.makeRotationZ(t),this.applyMatrix4(At),this}translate(t,e,n){return At.makeTranslation(t,e,n),this.applyMatrix4(At),this}scale(t,e,n){return At.makeScale(t,e,n),this.applyMatrix4(At),this}lookAt(t){return qn.lookAt(t),qn.updateMatrix(),this.applyMatrix4(qn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(he).negate(),this.translate(he.x,he.y,he.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&$("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){J("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];dt.setFromBufferAttribute(s),this.morphTargetsRelative?(it.addVectors(this.boundingBox.min,dt.min),this.boundingBox.expandByPoint(it),it.addVectors(this.boundingBox.max,dt.max),this.boundingBox.expandByPoint(it)):(this.boundingBox.expandByPoint(dt.min),this.boundingBox.expandByPoint(dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&J('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new De);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){J("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(t){let n=this.boundingSphere.center;if(dt.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];ve.setFromBufferAttribute(a),this.morphTargetsRelative?(it.addVectors(dt.min,ve.min),dt.expandByPoint(it),it.addVectors(dt.max,ve.max),dt.expandByPoint(it)):(dt.expandByPoint(ve.min),dt.expandByPoint(ve.max))}dt.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)it.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(it));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)it.fromBufferAttribute(a,c),o&&(he.fromBufferAttribute(t,c),it.add(he)),i=Math.max(i,n.distanceToSquared(it))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&J('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){J("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],o=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new x,o[T]=new x;let l=new x,h=new x,f=new x,d=new K,p=new K,g=new K,A=new x,w=new x;function E(T,m,P){c[T]=c[m]=c[P]=1,l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,m),f.fromBufferAttribute(n,P),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,m),g.fromBufferAttribute(s,P),h.sub(l),f.sub(l),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(A.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),w.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[T].add(A),a[m].add(A),a[P].add(A),o[T].add(w),o[m].add(w),o[P].add(w))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,m=M.length;T<m;++T){let P=M[T],I=P.start,D=P.count;for(let Q=I,N=I+D;Q<N;Q+=3)E(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let v=new x,_=new x,b=new x,S=new x;function L(T){b.fromBufferAttribute(i,T),S.copy(b);let m=a[T];v.copy(m),v.sub(b.multiplyScalar(b.dot(m))).normalize(),_.crossVectors(S,m);let I=_.dot(o[T])<0?-1:1;r.setXYZW(T,v.x,v.y,v.z,I)}for(let T=0,m=n.count;T<m;++T)c[T]&&L(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new It(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new x,s=new x,r=new x,a=new x,o=new x,c=new x,l=new x,h=new x;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),A=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,A),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),a.add(l),o.add(l),c.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)it.fromBufferAttribute(t,e),it.normalize(),t.setXYZ(e,it.x,it.y,it.z)}toNonIndexed(){function t(a,o){let c=a.array,l=a.itemSize,h=a.normalized,f=new c.constructor(o.length*l),d=0,p=0;for(let g=0,A=o.length;g<A;g++){a.isInterleavedBufferAttribute?d=o[g]*a.data.stride+a.offset:d=o[g]*l;for(let w=0;w<l;w++)f[p++]=c[d++]}return new It(f,l,h)}if(this.index===null)return $("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new u,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=t(o,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,h=c.length;l<h;l++){let f=c[l],d=t(f,n);o.push(d)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];l.push(d.toJSON(t.data))}l.length>0&&(i[o]=l,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(e))}let s=t.morphAttributes;for(let c in s){let l=[],h=s[c];for(let f=0,d=h.length;f<d;f++)l.push(h[f].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,l=r.length;c<l;c++){let h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xn=new x,cr=new x,lr=new R,pn=class{constructor(t=new x(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Xn.subVectors(n,e).cross(cr.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Xn),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lr.getNormalMatrix(t),i=this.coplanarPoint(Xn).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hr=0,be=class extends zt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=Re(),this.name="",this.type="Material",this.blending=hs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fs,this.blendDst=ds,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new k(0,0,0),this.blendAlpha=0,this.depthFunc=rn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=en,this.stencilZFail=en,this.stencilZPass=en,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new k().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new K().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Tt=new x,Zn=new x,ze=new x,Ve=new x,gn=class{constructor(t=new x,e=new x(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tt.copy(this.origin).addScaledVector(this.direction,e),Tt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Zn.copy(t).add(e).multiplyScalar(.5),ze.copy(e).sub(t).normalize(),Ve.copy(this.origin).sub(Zn);let s=t.distanceTo(e)*.5,r=-this.direction.dot(ze),a=Ve.dot(this.direction),o=-Ve.dot(ze),c=Ve.lengthSq(),l=Math.abs(1-r*r),h,f,d,p;if(l>0)if(h=r*o-a,f=r*a-o,p=s*l,h>=0)if(f>=-p)if(f<=p){let g=1/l;h*=g,f*=g,d=h*(h+r*f+2*a)+f*(r*h+f+2*o)+c}else f=s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*o)+c;else f=-s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*o)+c;else f<=-p?(h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+f*(f+2*o)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-o),s),d=f*(f+2*o)+c):(h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+f*(f+2*o)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Zn).addScaledVector(ze,f),d}intersectSphere(t,e){if(t.radius<0)return null;Tt.subVectors(t.center,this.origin);let n=Tt.dot(this.direction),i=Tt.dot(Tt)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),l>=0?(s=(t.min.y-f.y)*l,r=(t.max.y-f.y)*l):(s=(t.max.y-f.y)*l,r=(t.min.y-f.y)*l),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(t.min.z-f.z)*h,o=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,o=(t.min.z-f.z)*h),n>o||a>i)||((a>n||n!==n)&&(n=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Tt)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,o=a.x,c=a.y,l=a.z,h=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,g=e.y-r.y,A=e.z-r.z,w=n.x-r.x,E=n.y-r.y,M=n.z-r.z,v=Math.abs(o),_=Math.abs(c),b=Math.abs(l),S,L,T,m,P,I,D,Q,N,z,U,q;if(v>=_&&v>=b?(T=o,I=h,N=p,q=w,o>=0?(S=c,L=l,m=f,P=d,D=g,Q=A,z=E,U=M):(S=l,L=c,m=d,P=f,D=A,Q=g,z=M,U=E)):_>=b?(T=c,I=f,N=g,q=E,c>=0?(S=l,L=o,m=d,P=h,D=A,Q=p,z=M,U=w):(S=o,L=l,m=h,P=d,D=p,Q=A,z=w,U=M)):(T=l,I=d,N=A,q=M,l>=0?(S=o,L=c,m=h,P=f,D=p,Q=g,z=w,U=E):(S=c,L=o,m=f,P=h,D=g,Q=p,z=E,U=w)),T===0)return null;let tt=S/T,Y=L/T,ht=1/T,ut=m-tt*I,st=P-Y*I,Ft=D-tt*N,Ut=Q-Y*N,C=z-tt*q,F=U-Y*q,V=C*Ut-F*Ft,H=ut*F-st*C,rt=Ft*st-Ut*ut;if(i){if(V<0||H<0||rt<0)return null}else if((V<0||H<0||rt<0)&&(V>0||H>0||rt>0))return null;let X=V+H+rt;if(X===0)return null;let B=ht*(V*I+H*N+rt*q);return(X>0?B<0:B>0)?null:this.at(B/X,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends be{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new k(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=xi,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},es=new nt,jt=new gn,We=new De,ns=new x,Ye=new x,Je=new x,Ke=new x,jn=new x,qe=new x,is=new x,Xe=new x,Nt=class extends vt{constructor(t=new yt,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){qe.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=a[o],h=s[o];l!==0&&(jn.fromBufferAttribute(h,t),r?qe.addScaledVector(jn,l):qe.addScaledVector(jn.sub(e),l))}e.add(qe)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),We.copy(n.boundingSphere),We.applyMatrix4(s),jt.copy(t.ray).recast(t.near),!(We.containsPoint(jt.origin)===!1&&(jt.intersectSphere(We,ns)===null||jt.origin.distanceToSquared(ns)>(t.far-t.near)**2))&&(es.copy(s).invert(),jt.copy(t.ray).applyMatrix4(es),!(n.boundingBox!==null&&jt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jt)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,g=f.length;p<g;p++){let A=f[p],w=r[A.materialIndex],E=Math.max(A.start,d.start),M=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let v=E,_=M;v<_;v+=3){let b=a.getX(v),S=a.getX(v+1),L=a.getX(v+2);i=Ze(this,w,t,n,c,l,h,b,S,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=A.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let A=p,w=g;A<w;A+=3){let E=a.getX(A),M=a.getX(A+1),v=a.getX(A+2);i=Ze(this,r,t,n,c,l,h,E,M,v),i&&(i.faceIndex=Math.floor(A/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,g=f.length;p<g;p++){let A=f[p],w=r[A.materialIndex],E=Math.max(A.start,d.start),M=Math.min(o.count,Math.min(A.start+A.count,d.start+d.count));for(let v=E,_=M;v<_;v+=3){let b=v,S=v+1,L=v+2;i=Ze(this,w,t,n,c,l,h,b,S,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=A.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let A=p,w=g;A<w;A+=3){let E=A,M=A+1,v=A+2;i=Ze(this,r,t,n,c,l,h,E,M,v),i&&(i.faceIndex=Math.floor(A/3),e.push(i))}}}};function ur(u,t,e,n,i,s,r,a){let o;if(t.side===Dn?o=n.intersectTriangle(r,s,i,!0,a):o=n.intersectTriangle(i,s,r,t.side===mi,a),o===null)return null;Xe.copy(a),Xe.applyMatrix4(u.matrixWorld);let c=e.ray.origin.distanceTo(Xe);return c<e.near||c>e.far?null:{distance:c,point:Xe.clone(),object:u}}function Ze(u,t,e,n,i,s,r,a,o,c){u.getVertexPosition(a,Ye),u.getVertexPosition(o,Je),u.getVertexPosition(c,Ke);let l=ur(u,t,e,n,Ye,Je,Ke,is);if(l){let h=new x;Ht.getBarycoord(is,Ye,Je,Ke,h),i&&(l.uv=Ht.getInterpolatedAttribute(i,a,o,c,h,new K)),s&&(l.uv1=Ht.getInterpolatedAttribute(s,a,o,c,h,new K)),r&&(l.normal=Ht.getInterpolatedAttribute(r,a,o,c,h,new x),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:o,c,normal:new x,materialIndex:0};Ht.getNormal(Ye,Je,Ke,f.normal),l.face=f,l.barycoord=h}return l}function Ss(u){let t={};for(let e in u){t[e]={};for(let n in u[e]){let i=u[e][n];if(ss(i))i.isRenderTargetTexture?($("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ss(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function lt(u){let t={};for(let e=0;e<u.length;e++){let n=Ss(u[e]);for(let i in n)t[i]=n[i]}return t}function ss(u){return u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)}var _t=class extends be{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new k(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Es,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ue(u,t){return!u||u.constructor===t?u:typeof t.BYTES_PER_ELEMENT=="number"?new t(u):Array.prototype.slice.call(u)}function je(u){return u!==void 0&&u.inTangents!==void 0&&u.outTangents!==void 0}var Wt=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},An=class extends Wt{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ci,endingEnd:ci}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case li:s=t,a=2*e-n;break;case hi:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case li:r=t,o=2*n-e;break;case hi:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,l=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),g=p*p,A=g*p,w=-f*A+2*f*g-f*p,E=(1+f)*A+(-1.5-2*f)*g+(-.5+f)*p+1,M=(-1-d)*A+(1.5+d)*g+.5*p,v=d*A-d*g;for(let _=0;_!==a;++_)s[_]=w*r[l+_]+E*r[c+_]+M*r[o+_]+v*r[h+_];return s}},xn=class extends Wt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,l=(n-e)/(i-e),h=1-l;for(let f=0;f!==a;++f)s[f]=r[c+f]*h+r[o+f]*l;return s}},wn=class extends Wt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class extends Wt{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let p=(n-e)/(i-e),g=1-p;for(let A=0;A!==a;++A)s[A]=r[c+A]*g+r[o+A]*p;return s}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let g=r[c+p],A=r[o+p],w=d*f+p*2,E=h[w],M=h[w+1],v=t*f+p*2,_=l[v],b=l[v+1],S=dr(n,e,E,_,i);s[p]=Ds(S,g,M,b,A)}return s}};function Ds(u,t,e,n,i){let s=1-u;return s*s*s*t+3*s*s*u*e+3*s*u*u*n+u*u*u*i}function fr(u,t,e,n,i){let s=1-u;return 3*s*s*(e-t)+6*s*u*(n-e)+3*u*u*(i-n)}function dr(u,t,e,n,i){let s=(u-t)/(i-t);for(let r=0;r<8;r++){let a=Ds(s,t,e,n,i)-u;if(Math.abs(a)<1e-10)break;let o=fr(s,t,e,n,i);if(Math.abs(o)<1e-10)break;s=Math.max(0,Math.min(1,s-a/o))}return s}var pt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ue(e,this.TimeBufferType),this.values=ue(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ue(t.times,Array),values:ue(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),je(t.settings)&&(n.settings={inTangents:ue(t.settings.inTangents,Array),outTangents:ue(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wn(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xn(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new An(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cn(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Be:e=this.InterpolantFactoryMethodDiscrete;break;case an:e=this.InterpolantFactoryMethodLinear;break;case $e:e=this.InterpolantFactoryMethodSmooth;break;case oi:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Be;case this.InterpolantFactoryMethodLinear:return an;case this.InterpolantFactoryMethodSmooth:return $e;case this.InterpolantFactoryMethodBezier:return oi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;je(this.settings)&&(rs(this.settings.inTangents,t),rs(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;je(this.settings)&&(as(this.settings.inTangents,t),as(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(J("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(J("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o=="number"&&isNaN(o)){J("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){J("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0&&Vs(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){J("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$e,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=t[a],l=t[a+1];if(c!==l&&(a!==1||c!==t[0]))if(i)o=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let g=e[h+p];if(g!==e[f+p]||g!==e[d+p]){o=!0;break}}}if(o){if(a!==r){t[r]=t[a];let h=a*n,f=r*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)e[o+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,je(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function rs(u,t){for(let e=0,n=u.length;e!==n;e+=2)u[e]+=t}function as(u,t){for(let e=0,n=u.length;e!==n;e+=2)u[e]*=t}pt.prototype.ValueTypeName="";pt.prototype.TimeBufferType=Float32Array;pt.prototype.ValueBufferType=Float32Array;pt.prototype.DefaultInterpolation=an;var Yt=class extends pt{constructor(t,e,n){super(t,e,n)}};Yt.prototype.ValueTypeName="bool";Yt.prototype.ValueBufferType=Array;Yt.prototype.DefaultInterpolation=Be;Yt.prototype.InterpolantFactoryMethodLinear=void 0;Yt.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends pt{constructor(t,e,n,i){super(t,e,n,i)}};Mn.prototype.ValueTypeName="color";var En=class extends pt{constructor(t,e,n,i){super(t,e,n,i)}};En.prototype.ValueTypeName="number";var vn=class extends Wt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),c=t*a;for(let l=c+a;c!==l;c+=4)Rt.slerpFlat(s,0,r,c-a,r,c,o);return s}},Te=class extends pt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new vn(this.times,this.values,this.getValueSize(),t)}};Te.prototype.ValueTypeName="quaternion";Te.prototype.InterpolantFactoryMethodSmooth=void 0;var Jt=class extends pt{constructor(t,e,n){super(t,e,n)}};Jt.prototype.ValueTypeName="string";Jt.prototype.ValueBufferType=Array;Jt.prototype.DefaultInterpolation=Be;Jt.prototype.InterpolantFactoryMethodLinear=void 0;Jt.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends pt{constructor(t,e,n,i){super(t,e,n,i)}};yn.prototype.ValueTypeName="vector";var sn={enabled:!1,files:{},add:function(u,t){this.enabled!==!1&&(os(u)||(this.files[u]=t))},get:function(u){if(this.enabled!==!1&&!os(u))return this.files[u]},remove:function(u){delete this.files[u]},clear:function(){this.files={}}};function os(u){try{let t=u.slice(u.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var _n=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,a),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),o?o(l):l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bs=new _n,me=class{constructor(t){this.manager=t!==void 0?t:bs,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};me.DEFAULT_MATERIAL_NAME="__DEFAULT";var fe=new WeakMap,Bn=class extends me{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,r=sn.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let h=fe.get(r);h===void 0&&(h=[],fe.set(r,h)),h.push({onLoad:e,onError:i})}return r}let a=on("img");function o(){l(),e&&e(this);let h=fe.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}fe.delete(this),s.manager.itemEnd(t)}function c(h){l(),i&&i(h),sn.remove(`image:${t}`);let f=fe.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}fe.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function l(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),sn.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Pe=class extends me{constructor(t){super(t)}load(t,e,n,i){let s=new $t,r=new Bn(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}};var bi="\\[\\]\\.:\\/",pr=new RegExp("["+bi+"]","g"),Ti="[^"+bi+"]",gr="[^"+bi.replace("\\.","")+"]",mr=/((?:WC+[\/:])*)/.source.replace("WC",Ti),Ar=/(WCOD+)?/.source.replace("WCOD",gr),xr=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ti),wr=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ti),Cr=new RegExp("^"+mr+Ar+xr+wr+"$"),Mr=["material","materials","bones","map"],pi=class{constructor(t,e,n){let i=n||W.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},W=class u{constructor(t,e,n){this.path=e,this.parsedPath=n||u.parseTrackName(e),this.node=u.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new u.Composite(t,e,n):new u(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pr,"")}static parseTrackName(t){let e=Cr.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Mr.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=u.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){J("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){J("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){J("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){J("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){J("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){J("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){J("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;J("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){J("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){J("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};W.Composite=pi;W.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};W.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};W.prototype.GetterByBindingType=[W.prototype._getValue_direct,W.prototype._getValue_array,W.prototype._getValue_arrayElement,W.prototype._getValue_toArray];W.prototype.SetterByBindingTypeAndVersioning=[[W.prototype._setValue_direct,W.prototype._setValue_direct_setNeedsUpdate,W.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[W.prototype._setValue_array,W.prototype._setValue_array_setNeedsUpdate,W.prototype._setValue_array_setMatrixWorldNeedsUpdate],[W.prototype._setValue_arrayElement,W.prototype._setValue_arrayElement_setNeedsUpdate,W.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[W.prototype._setValue_fromArray,W.prototype._setValue_fromArray_setNeedsUpdate,W.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mc=new Float32Array(1);var Ni=class Ni{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Ni.prototype.isMatrix2=!0;var gi=Ni;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Er=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vr=`#ifdef USE_ALPHAHASH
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
#endif`,yr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_r=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Br=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dr=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,br=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tr=`#ifdef USE_BATCHING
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
#endif`,Pr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ir=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lr=`float G_BlinnPhong_Implicit( ) {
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
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nr=`#ifdef USE_IRIDESCENCE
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
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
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
#endif`,Fr=`#ifdef USE_BUMPMAP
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
#endif`,Ur=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Or=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wr=`#define PI 3.141592653589793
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
} // validated`,Yr=`vec3 transformedNormal = objectNormal;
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
#endif`,Jr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zr="gl_FragColor = linearToOutputTexel( gl_FragColor );",jr=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$r=`#ifdef USE_ENVMAP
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
#endif`,ta=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ea=`#ifdef USE_ENVMAP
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
#endif`,na=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ia=`#ifdef USE_ENVMAP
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
#endif`,sa=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ra=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aa=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oa=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ca=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,la=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ha=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ua=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fa=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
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
#endif
#include <lightprobes_pars_fragment>`,da=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pa=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ga=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ma=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Aa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xa=`PhysicalMaterial material;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,wa=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ca=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ma=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ea=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,va=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,ya=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_a=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ba=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sa=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Da=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ba=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ta=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pa=`#if defined( USE_POINTS_UV )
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
#endif`,Ia=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ra=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,La=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Na=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fa=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ua=`#ifdef USE_MORPHTARGETS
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
#endif`,Oa=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qa=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ga=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ka=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ha=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,za=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Va=`#ifdef USE_NORMALMAP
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
#endif`,Wa=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ya=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ja=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ka=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qa=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xa=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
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
}`,Za=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ja=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$a=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,to=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eo=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,no=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,io=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,so=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ro=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ao=`float getShadowMask() {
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
	#endif
	return shadow;
}`,oo=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,co=`#ifdef USE_SKINNING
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
#endif`,lo=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ho=`#ifdef USE_SKINNING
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
#endif`,uo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fo=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,po=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,go=`#ifndef saturate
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
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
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
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mo=`#ifdef USE_TRANSMISSION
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
#endif`,Ao=`#ifdef USE_TRANSMISSION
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
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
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
#endif`,xo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Co=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mo=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vo=`uniform sampler2D t2D;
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
}`,yo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_o=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,So=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Do=`#include <common>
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
}`,bo=`#if DEPTH_PACKING == 3200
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
}`,To=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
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
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Po=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Io=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ro=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lo=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,No=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fo=`#include <common>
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
}`,Uo=`uniform vec3 diffuse;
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
}`,Oo=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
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
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qo=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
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
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Go=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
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
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ko=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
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
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ho=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zo=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vo=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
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
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wo=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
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
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yo=`#define STANDARD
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
}`,Jo=`#define STANDARD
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
}`,Ko=`#define TOON
varying vec3 vViewPosition;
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
}`,qo=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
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
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xo=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zo=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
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
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jo=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$o=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tc=`uniform float rotation;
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
}`,ec=`uniform vec3 diffuse;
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
}`,O={alphahash_fragment:Er,alphahash_pars_fragment:vr,alphamap_fragment:yr,alphamap_pars_fragment:_r,alphatest_fragment:Br,alphatest_pars_fragment:Sr,aomap_fragment:Dr,aomap_pars_fragment:br,batching_pars_vertex:Tr,batching_vertex:Pr,begin_vertex:Ir,beginnormal_vertex:Rr,bsdfs:Lr,iridescence_fragment:Nr,bumpmap_pars_fragment:Fr,clipping_planes_fragment:Ur,clipping_planes_pars_fragment:Or,clipping_planes_pars_vertex:Qr,clipping_planes_vertex:Gr,color_fragment:kr,color_pars_fragment:Hr,color_pars_vertex:zr,color_vertex:Vr,common:Wr,defaultnormal_vertex:Yr,displacementmap_pars_vertex:Jr,displacementmap_vertex:Kr,emissivemap_fragment:qr,emissivemap_pars_fragment:Xr,colorspace_fragment:Zr,colorspace_pars_fragment:jr,envmap_fragment:$r,envmap_common_pars_fragment:ta,envmap_pars_fragment:ea,envmap_pars_vertex:na,envmap_physical_pars_fragment:da,envmap_vertex:ia,fog_vertex:sa,fog_pars_vertex:ra,fog_fragment:aa,fog_pars_fragment:oa,gradientmap_pars_fragment:ca,lightmap_pars_fragment:la,lights_lambert_fragment:ha,lights_lambert_pars_fragment:ua,lights_pars_begin:fa,lights_toon_fragment:pa,lights_toon_pars_fragment:ga,lights_phong_fragment:ma,lights_phong_pars_fragment:Aa,lights_physical_fragment:xa,lights_physical_pars_fragment:wa,lights_fragment_begin:Ca,lights_fragment_maps:Ma,lights_fragment_end:Ea,lightprobes_pars_fragment:va,logdepthbuf_fragment:ya,logdepthbuf_pars_fragment:_a,logdepthbuf_pars_vertex:Ba,logdepthbuf_vertex:Sa,map_fragment:Da,map_pars_fragment:ba,map_particle_fragment:Ta,map_particle_pars_fragment:Pa,metalnessmap_fragment:Ia,metalnessmap_pars_fragment:Ra,morphinstance_vertex:La,morphcolor_vertex:Na,morphnormal_vertex:Fa,morphtarget_pars_vertex:Ua,morphtarget_vertex:Oa,normal_fragment_begin:Qa,normal_fragment_maps:Ga,normal_pars_fragment:ka,normal_pars_vertex:Ha,normal_vertex:za,normalmap_pars_fragment:Va,clearcoat_normal_fragment_begin:Wa,clearcoat_normal_fragment_maps:Ya,clearcoat_pars_fragment:Ja,iridescence_pars_fragment:Ka,opaque_fragment:qa,packing:Xa,premultiplied_alpha_fragment:Za,project_vertex:ja,dithering_fragment:$a,dithering_pars_fragment:to,roughnessmap_fragment:eo,roughnessmap_pars_fragment:no,shadowmap_pars_fragment:io,shadowmap_pars_vertex:so,shadowmap_vertex:ro,shadowmask_pars_fragment:ao,skinbase_vertex:oo,skinning_pars_vertex:co,skinning_vertex:lo,skinnormal_vertex:ho,specularmap_fragment:uo,specularmap_pars_fragment:fo,tonemapping_fragment:po,tonemapping_pars_fragment:go,transmission_fragment:mo,transmission_pars_fragment:Ao,uv_pars_fragment:xo,uv_pars_vertex:wo,uv_vertex:Co,worldpos_vertex:Mo,background_vert:Eo,background_frag:vo,backgroundCube_vert:yo,backgroundCube_frag:_o,cube_vert:Bo,cube_frag:So,depth_vert:Do,depth_frag:bo,distance_vert:To,distance_frag:Po,equirect_vert:Io,equirect_frag:Ro,linedashed_vert:Lo,linedashed_frag:No,meshbasic_vert:Fo,meshbasic_frag:Uo,meshlambert_vert:Oo,meshlambert_frag:Qo,meshmatcap_vert:Go,meshmatcap_frag:ko,meshnormal_vert:Ho,meshnormal_frag:zo,meshphong_vert:Vo,meshphong_frag:Wo,meshphysical_vert:Yo,meshphysical_frag:Jo,meshtoon_vert:Ko,meshtoon_frag:qo,points_vert:Xo,points_frag:Zo,shadow_vert:jo,shadow_frag:$o,sprite_vert:tc,sprite_frag:ec},y={common:{diffuse:{value:new k(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new k(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new k(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new k(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},Ts={basic:{uniforms:lt([y.common,y.specularmap,y.envmap,y.aomap,y.lightmap,y.fog]),vertexShader:O.meshbasic_vert,fragmentShader:O.meshbasic_frag},lambert:{uniforms:lt([y.common,y.specularmap,y.envmap,y.aomap,y.lightmap,y.emissivemap,y.bumpmap,y.normalmap,y.displacementmap,y.fog,y.lights,{emissive:{value:new k(0)},envMapIntensity:{value:1}}]),vertexShader:O.meshlambert_vert,fragmentShader:O.meshlambert_frag},phong:{uniforms:lt([y.common,y.specularmap,y.envmap,y.aomap,y.lightmap,y.emissivemap,y.bumpmap,y.normalmap,y.displacementmap,y.fog,y.lights,{emissive:{value:new k(0)},specular:{value:new k(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:O.meshphong_vert,fragmentShader:O.meshphong_frag},standard:{uniforms:lt([y.common,y.envmap,y.aomap,y.lightmap,y.emissivemap,y.bumpmap,y.normalmap,y.displacementmap,y.roughnessmap,y.metalnessmap,y.fog,y.lights,{emissive:{value:new k(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:O.meshphysical_vert,fragmentShader:O.meshphysical_frag},toon:{uniforms:lt([y.common,y.aomap,y.lightmap,y.emissivemap,y.bumpmap,y.normalmap,y.displacementmap,y.gradientmap,y.fog,y.lights,{emissive:{value:new k(0)}}]),vertexShader:O.meshtoon_vert,fragmentShader:O.meshtoon_frag},matcap:{uniforms:lt([y.common,y.bumpmap,y.normalmap,y.displacementmap,y.fog,{matcap:{value:null}}]),vertexShader:O.meshmatcap_vert,fragmentShader:O.meshmatcap_frag},points:{uniforms:lt([y.points,y.fog]),vertexShader:O.points_vert,fragmentShader:O.points_frag},dashed:{uniforms:lt([y.common,y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:O.linedashed_vert,fragmentShader:O.linedashed_frag},depth:{uniforms:lt([y.common,y.displacementmap]),vertexShader:O.depth_vert,fragmentShader:O.depth_frag},normal:{uniforms:lt([y.common,y.bumpmap,y.normalmap,y.displacementmap,{opacity:{value:1}}]),vertexShader:O.meshnormal_vert,fragmentShader:O.meshnormal_frag},sprite:{uniforms:lt([y.sprite,y.fog]),vertexShader:O.sprite_vert,fragmentShader:O.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:O.background_vert,fragmentShader:O.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:O.backgroundCube_vert,fragmentShader:O.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:O.cube_vert,fragmentShader:O.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:O.equirect_vert,fragmentShader:O.equirect_frag},distance:{uniforms:lt([y.common,y.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:O.distance_vert,fragmentShader:O.distance_frag},shadow:{uniforms:lt([y.lights,y.fog,{color:{value:new k(0)},opacity:{value:1}}]),vertexShader:O.shadow_vert,fragmentShader:O.shadow_frag}};Ts.physical={uniforms:lt([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new k(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new k(0)},specularColor:{value:new k(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:O.meshphysical_vert,fragmentShader:O.meshphysical_frag};var nc=new R;nc.set(-1,0,0,0,1,0,0,0,1);var Tp={[wi]:"LINEAR_TONE_MAPPING",[Ci]:"REINHARD_TONE_MAPPING",[Mi]:"CINEON_TONE_MAPPING",[Ei]:"ACES_FILMIC_TONE_MAPPING",[yi]:"AGX_TONE_MAPPING",[_i]:"NEUTRAL_TONE_MAPPING",[vi]:"CUSTOM_TONE_MAPPING"};var Pp=new Float32Array(16),Ip=new Float32Array(9),Rp=new Float32Array(4);var Lp={[wi]:"Linear",[Ci]:"Reinhard",[Mi]:"Cineon",[Ei]:"ACESFilmic",[yi]:"AgX",[_i]:"Neutral",[vi]:"Custom"};var Np={[cs]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};var Fp={[ms]:"ENVMAP_MODE_REFRACTION"};var Up={[xi]:"ENVMAP_BLENDING_MULTIPLY",[ps]:"ENVMAP_BLENDING_MIX",[gs]:"ENVMAP_BLENDING_ADD"};var ic=new R;ic.set(-1,0,0,0,1,0,0,0,1);var Op=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Le=.02;var Gp=new x(-.35,.78,-.52).normalize(),kp=new k(1,.97,.92);var Fi={start:{x:0,z:0,yaw:0,pitch:-.05,hfov:70},down:{x:0,z:0,yaw:.6,pitch:-.45,hfov:70}};function sc(u){let n=[],i=[];n.push(0,Le,0);for(let o=1;o<=60;o++){let c=2*Math.pow(15e3,o/60);for(let l=0;l<96;l++){let h=l/96*Math.PI*2;n.push(Math.cos(h)*c,Le,Math.sin(h)*c)}}for(let o=0;o<96;o++)i.push(0,1+(o+1)%96,1+o);for(let o=1;o<60;o++)for(let c=0;c<96;c++){let l=1+(o-1)*96+c,h=1+(o-1)*96+(c+1)%96,f=l+96,d=h+96;i.push(l,h,f,h,d,f)}let s=new yt;s.setAttribute("position",new wt(n,3)),s.setIndex(i),s.computeVertexNormals();let r=new _t({color:16777215,roughness:.05});r.userData.sea=!0,r.name="mirror";let a=new Nt(s,r);a.receiveShadow=!0,a.userData.noGI=!0,u.add(a)}function rc(u){let t=Math.sin(u*127.1)*43758.5453;return t-Math.floor(t)}function xe(u,t,e){let n=Math.floor(u),i=Math.floor(t),s=u-n,r=t-i,a=(l,h)=>rc(l*157+h*311+e*1013),o=s*s*(3-2*s),c=r*r*(3-2*r);return(a(n,i)*(1-o)+a(n+1,i)*o)*(1-c)+(a(n,i+1)*(1-o)+a(n+1,i+1)*o)*c}function ac(u,t,e){let n=0,i=.5,s=1;for(let r=0;r<6;r++)n+=i*(1-Math.abs(xe(u*s,t*s,e+r)*2-1)),i*=.5,s*=2.1;return n}function bn(u,t,{x:e,z:n,rx:i,rz:s,h:r,seed:a,peak:o=.5,crag:c=.5,NR:l=40,NS:h=160,freq:f=3}){let d=[],p=[],g=[];for(let E=0;E<=l;E++){let M=E/l;for(let v=0;v<h;v++){let _=v/h*Math.PI*2,b=Math.cos(_),S=Math.sin(_),L=ac(b*M*f+5,S*M*f+5,a),T=1-Math.abs(xe(_*h/9,M*2.5,a+50)*2-1),m=Math.pow(Math.max(0,1-M),1.6+o)*(1-c+c*L*1.4)*(1-.12*T*M),P=E===l?-8:-2+r*m;d.push(e+b*M*i,P,n+S*M*s);let I=xe(b*M*6+9,S*M*6+9,a+70),D=.75+.35*L-.2*T;g.push((.9+.25*I)*D,(.82+.1*I)*D,(.78-.08*I)*D)}}for(let E=0;E<l;E++)for(let M=0;M<h;M++){let v=E*h+M,_=E*h+(M+1)%h,b=v+h,S=_+h;p.push(v,b,_,_,b,S)}let A=new yt;A.setAttribute("position",new wt(d,3)),A.setAttribute("color",new wt(g,3)),A.setIndex(p),A.computeVertexNormals();let w=new Nt(A,t);w.userData.distant=!0,u.add(w)}function oc(u){let t=new _t({color:6968390,roughness:1,vertexColors:!0});t.name="rock";let e=new _t({color:8023658,roughness:1,vertexColors:!0});e.name="farRange",bn(u,t,{x:3200,z:-8600,rx:1700,rz:1100,h:620,seed:3,peak:1.2,crag:.6,NR:90,NS:300,freq:9}),bn(u,t,{x:5600,z:-9300,rx:1500,rz:900,h:300,seed:7,peak:.3,crag:.5,NR:60,NS:220,freq:7}),bn(u,e,{x:-2500,z:-32e3,rx:9e3,rz:7e3,h:1550,seed:11,peak:.6,crag:.45,NR:80,NS:280,freq:8}),[[-60,26e3,380],[-35,3e4,520],[10,4e4,450],[55,28e3,300],[95,34e3,600],[140,3e4,420],[175,36e3,700],[215,27e3,380],[250,38e3,500],[300,31e3,350]].forEach(([i,s,r],a)=>{let o=i*Math.PI/180;bn(u,e,{x:Math.sin(o)*s,z:-Math.cos(o)*s,rx:s*.22,rz:s*.08,h:r,seed:20+a,peak:.2,crag:.5,freq:6})})}function cc(u){let t=new _t({color:4867652,roughness:1});t.name="shore";let e=1440,n=[],i=[];for(let a=0;a<e;a++){let o=a/e*Math.PI*2,c=31e3+6e3*xe(o*3,.5,91),l=8+55*Math.pow(xe(o*40,.5,92),2)+30*xe(o*9,2.5,93),h=Math.cos(o),f=Math.sin(o);n.push(h*c,-6,f*c,h*(c+400),l,f*(c+400),h*(c+2500),-6,f*(c+2500))}for(let a=0;a<e;a++){let o=a*3,c=(a+1)%e*3;i.push(o,c,o+1,c,c+1,o+1,o+1,c+1,o+2,c+1,c+2,o+2)}let s=new yt;s.setAttribute("position",new wt(n,3)),s.setIndex(i),s.computeVertexNormals();let r=new Nt(s,t);r.userData.distant=!0,u.add(r)}function Ps(){let u=new te;return u.name="salt",sc(u),oc(u),cc(u),u}var Is=[{name:"Material_49",nv:86,ni:210},{name:"Material_48",nv:4854,ni:12978}],Ui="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HANX/1IBJgNW/7ABXgN2/VIBHwNn/bwBXgMKCcACaAEPCasDawFSAW8G0QJWAXcG1wIiAX0GzgIkAYUG1AL0AIEGzQL1AIkG0gJBAo4EaQM+AroEjgM+AroEaQNCAlgEgwNCAlgEgwNmAroEjgM+AroEjgNrAlkEgwNqAo4EaQNmAroEjgNrAlkEgwNmAroEaQPw9qoCngDw9qoCngCy94IGJAKv93gGQQG093MGIwKt94kGQQHk9vYDBwPO9uUDQQHc9uQDBgPX9vgDQQFCA0cDlQOlA9UErgEWBMQEFAJpA8sEkQLXA6oEAQM1A8UE/QKSA6MEJQNKA6AEOwMWA8MEIQMMBIIESQMMBKEEAgMdA4oETwPlAr4EOgMkA4EEYAP5BYEE9gIMBHkEWAM5A0gEfQMMBHkEWAMkA4EEYAP6BW8ENwMNBEUEdAM/A/wDkQP8BWgEQQMMBIIESQP8BWgEQQP6BW8ENwN5B1cEHwN5B1cEHwN6B2QE6AJgCEcECAP8BT0EVwNgCEoE3QJ4B1AEKQNgCEcECAN3BzIEPANlCD8EEwN4B1AEKQNlCD8EEwNqCCUEJgObCCIEHAPACP0DJAOGCDsECQOGCDsECQN9CEMEAQObCCIEHAOVCDoEAAOrCCAEEgOrCCAEEgPACP0DJAO3CCAEAQOrCCAEEgO3CCAEAQPJCPwDDwPRCPwD3wK9CB8E3AKICEIE9wKiCDsE8wKiCDsE8wKlCDwE2QKSCEQE2wKlCDwE2QKRCEME5wIx/7YESwNj/7YESwNL/5UEVgM2+kwDmgMW96MCdAOg+ZsCiwMM92cDgQPH+mwDnQMJ9+UDfgMh/GwDnQMyCXsC7wIICdQB5gIACXsC5AIzCcgB7wI6CXIC8AJX/wEEnQNQ/1QEhwNL/4oEawNL/4oEawNL/5UEVgNd/5UCjwNe/08DoANb/20CmANd/3cCmANMAuoEjANgAuoEnQNlAuoEcQNEAuoEaAM2AuoEggNB/XQCnAM7/ZACkQND/WgCmwPx+wMEmAPi+1YEgQPa+4wEZQPa+4wEZQPZ+5YEUAPK/DkDmwPNCBgCqgDOCB0ClwHJCOMBlgGrCOYBywKtCCMCywKVCCwCFwN6CPcBHwNbCBECTQN8CGACTAMlCb0DcgEPCasDawEXCZcCbQHzCG0CkwEACbUCpgEZCcECjAEM9/UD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CQQKArsEFgQBArcEHgQLAmIFFQQBAmUFHQQNAm8FDgQFAnkFEQQqAKwDqAMuANoDmgMnANUDpwMxAK4DnAOE/60DqgMxAK4DnAMqAKwDqAN9/64DngOB/9YDqQN9/64DngOE/60DqgN5/9wDnAPT/KcDqgPY/NUDmgPQ/NADpwPa/KkDnQMt/KkDqAPa/KkDnQPT/KcDqgMm/KoDmwMq/NIDpQMm/KoDmwMt/KkDqAMj/NgDmAO59qADFAHS9tIDMwG39sIDFgHU9qMDOwGZA+cErQGlA9UErgFgA94EjgJpA8sEkQIqA9gE/gI1A8UE/QIaA9cEEAM1A8UE/QIqA9gE/gKfAaMGkwKyAa0GRALTAbkGXQHU9qMDOwEnAN8DmgMnANUDpwMuANoDmgMnANUDpwMnAN8DmgMgANwDoAOA/+EDnAMgANwDoAOI/90DogN5/9wDnAOI/90DogOA/+EDnAN5/9wDnAOB/9YDqQNOAroElwM1AroEgwNEAroEZgNlAroEbwNdAroEpwPQ/NsDmgPQ/NADpwPY/NUDmgPQ/NADpwPQ/NsDmgPJ/NcDoAMq/N0DmAPJ/NcDoAMx/NkDngMj/NgDmAMx/NkDngMq/N0DmAMj/NgDmAMq/NIDpQMWCbcCYgEWCbcCYgEKCcACaAEKCcACaAEfCdMCeAEWCbcCYgEPCasDawEfCdMCeAEKCcACaAEfCdMCeAEPCasDawElCb0DcgEdCegBGQFPCdUBFwEiCegBhAFOCdUBgAExCdcB7wILCeIB6AKE/60DqgMqAKwDqAOB/9YDqQOI/90DogMt/KkDqAPT/KcDqgMq/NIDpQMx/NkDngO39sIDFgEWCbcCYgEfCdMCeAEZCcECjAHkCLYCzgIACbUCpgHrCMUCKQPtCNICKQPcCLYCDwPrCMUCKQPfCMcCQQPfCMcCQQPCCLYCPgMaCeQC6QElCb0DcgEhCRUDiQEMCeUCTAIACeICrAIgCYIDqAEgCRYDqgHvCOQCKQPyCL0DJgMcCbMD4QEOCbIDQwIDCbQDpALxCLIDJgPnCLIDQwPhCNICQgPiCOQCQgPhCNICQgPJCMcCUAPfCMcCQQPJCMcCUAPiCOQCQgPLCNICUQPLCOMCUgNtCM8CYwNzCNoCZAN6COQCYANICA4DbwNTCA4DawNTCLcDbQM/CA4DcANCCM0DbQNICMIDbgPQCMkDVwPPCL0DWAPPCLIDWAPPCLIDWAPnCL0DQgPPCL0DWAPQCMkDVwPnCMkDQQPDCNcDTAPQCMkDVwPnCMkDQQPZCNYDOAPzCMkDJgPzCMkDJgPjCNYDIAMjCckDcAE1AroEgwNEAp4EpAMuAqAEmANEAp4EpAM1AroEgwNOAroElwNEAp4EpAMIAp4ECQQuAqAEmANOAroElwNWAqYEsANEAp4EpANdAroEpwMjAp4EDwRWAqYEsAMBArcEHgQ3ArYEFgRWAqYEsAM4AqkECAQ4AqkECAQ3ArYEFgQeArcEJgQjAp4EDwQ3ArYEFgQeArcEJgQbAmMFIwQBArcEHgQBAmUFHQQ4AloFFAQ4AloFFAQcAnYFFQQFAnkFEQQ4AmIFCwRcAlgFqgM4AmIFCwRMAuoEjANXAmUFsgMcAnYFFQQ4AmIFCwRXAmUFsgNAAnkFqQMFAnkFEQQqAn4FpQNEAmcFmgNAAnkFqQNEAmcFmgM2AuoEggNEAmcFmgNMAuoEjAMxAmsFkQMxAmsFkQNPCdUBFwEXCVMCDQFVCUwCFQFLCVMCEAFVCUwCFQEcCW4CdgFVCWYCfQFVCWYCfQFOCdUBgAExCdcB7wI4CWYC8QIwCW4C7wI4CWYC8QJNCW4CeQECCW4C5gLD9pABMwHL9pAB7QKj9vYBOgGu9vYB9QKg9goCEgGg9goCEgGr9hACEwGn9h4CPwGn9h4CPwGy9hsC9gK79iAC9gKy9hsC9gKv9iQCPQEK9ygCEAES9ygC9gIb9wYCAAAK9ygCAAC59qADFAHS9tIDMwHo9mYDbwPo9mYDbwP7CJkDMAP5CPwCMwMHCfoC5wIICZsD4QLhCO8CMwLqCO8C9wHvCCsDtwHvCG0DtgHrCKkD8gHiCKkDLALdCG0DdgLcCCsDeALwCJkDTQPtCPwCTQPYCJkDYgPYCJkDYgPVCPsCXQPtCPwCTQN1CJ0DcgN1CBcDcQOPCPwCaQMGCdwCfQEdCdwCfQEdCfcCfQEGCfcCfQEdCdwCfQEGCdwCfQEdCfcCfQEdCdwCfQEGCfcCfQEdCfcCfQEGCRIDhQEdCRIDhQEdCS4DhQEGCS4DhQEdCRIDhQEGCRIDhQEdCS4DhQEdCRIDhQEGCS4DhQEdCS4DhQEGCVADjgEdCVADjgEdCWsDjgEGCWsDjgEbCVADuwAqCVADuwAdCVADjgEGCVADjgEqCVADuwAqCWsDuwAdCWsDjgEdCVADjgEqCWsDuwAbCWsDuwAGCWsDjgEdCWsDjgEGCYYDlQEdCYYDlQEdCaIDlQEGCaIDlQEdCYYDlQEGCYYDlQEdCaIDlQEdCYYDlQEGCaIDlQEdCaIDlQEMCeUCTAIaCeQC6QHqCO8C9wHhCO8CMwIgCRYDqgEgCYIDqAHvCG0DtgHvCCsDtwEcCbMD4QEOCbIDQwLiCKkDLALrCKkD8gEICYIDggIHCRUDhQLcCCsDeALdCG0DdgIHCRUDhQIICYIDggIHCRUDhQLcCCsDeAIaCeQC6QEgCRYDqgHvCCsDtwHqCO8C9wEcCbMD4QHrCKkD8gEICYIDggLdCG0DdgLWCEoDoAHWCJADtgECCYMDyAECCUoDtQHWCJADtgHWCLsD8gECCaYD+AECCYMDyAHWCLsDOwICCaYDNALWCJADdgICCYMDZQLWCJADdgLWCEoDjQICCUoDdwICCYMDZQLWCAQDdgICCREDZQLWCAQDdgLWCNkCOwICCe4CNAICCREDZQLWCNkC8gECCe4C+AHWCAQDtgECCREDyAHWCAQDtgECCREDyAECCYMDyAECCaYD+AECCaYDNAICCYMDZQICCUoDdwICCREDZQICCe4CNAICCe4C+AECCREDyAECCUoDtQH/COwCzwLvCO4CKQMBCaoDyALxCKgDJgPnCKgDQwPPCKgDWANdCKwDagPPCKgDWANdCBIDagN/CO8CYAPLCO0CUgPjCO4CQwPjCO4CQwPnCKgDQwPPCKgDWAPYCJkDYgPwCJkDTQPLCO0CUgPjCO4CQwPtCPwCTQPVCPsCXQOLBJwBVgOLBJwBZAIWBakCZAIWBakCoAPYBSMDrANeBfgCrQNeBfgCZALYBSMDZAJxBFwBZAI+CDcCZwPsB88CjAPsB88CZAI+CDcCZAJ2/VIBHwNP/bgBXwNP/bgBZAJ2/VIBZALv/HECpQOd/PoCrwOd/PoCZALv/HECZAKj+dABawOj+dABZALr+XECZALr+XECngPr+XECngPr+XECZAJW+v8CZAJW+v8CrQMmA1IBIgNX/1IBJgN2/VIBHwN2/VIBZAKA+XoBZAKA+XoBGQPS+h0DsQPS+h0DZAIZ/BwDZAIZ/BwDswM/ByIDZAI/ByIDoAMWBakCoAMWBakCZAJxBFwBIgNxBFwBZAKxBwEDZAKxBwEDlwPsB88CZALsB88CjAM+CDcCZAJbCBECZAJbCBECTQM+CDcCZwOrCOYBywJ6CPcBHwNbCBECTQPJCOMBlgGrCOYBywKd/PoCZAKd/PoCrwOA+XoBGQOA+XoBZAJP/bgBZAKj+dABZAKA+XoBZAJ2/VIBZALv/HECZALr+XECZAKd/PoCZAJW+v8CZAJbCBECZAI+CDcCZAKLBJwBZAJxBFwBZALsB88CZAIWBakCZAKxBwEDZAJeBfgCZALYBSMDZAI/ByIDZAIZ/BwDZALS+h0DZAKA+XoBZAIbCWsDuwAqCWsDuwAqCVADuwAbCVADuwAYCTEDtAApCTEDtAApCWsDtAAYCWsDtAApCTEDtAAYCTEDtAApCWsDtAApCTEDtAAYCWsDtAApCWsDtADd9uEC3wDp9uEC3wDp9n4D3wDd9n4D3wDp9uEC3wDd9uEC3wDp9n4D3wDp9uEC3wDd9n4D3wDp9n4D3wDd9uEC3wDd9n4D3wBUCZoB3wBgCZoB3wBgCTcC3wBUCTcC3wBgCZoB3wBUCZoB3wBgCTcC3wBgCZoB3wBUCTcC3wBgCTcC3wBUCZoB3wBUCTcC3wB+AwIFagF2A/cEaQGDA/sEaQF1AxQFNP98Ax8FNf+CAxgFNP+xA+4EGQK0A88EHQKzA8sEPQKZA/0EHv+SA/IEIP+fA/YEHP8LA/oEEf0SAwYFD/0XA/8EDf3XA/cE0P/VA9sE3P/gA94E+v/RA8gEOgKzA8sEPQK0A88EHQLRA9cEGQKTAxgFQQCOAx8FQwCTAyQFQgCYAx0FQADRA8gEOgLKA/AEHAKxA+4EGQKzA8sEPQL5A9YE9f/gA94E+v/VA9sE3P/wA9kEzP9rAwoF/v1mAxEF//1rAxUF/v1wAw4F/P35A9YE9f/rA/QEy//XA/cE0P/gA94E+v98Ax8FNf91AxQFNP9+AxAFxv+JAyIFx/9/AwoFSACOAx8FSQB+AwIFygCKAxQFywB2A/cEaQF+AwIFagF1AxQFNP+CAxgFNP+QAxkFxv9+AxAFxv+VAxUFSQB/AwoFSACRAwsFygB+AwIFygCDA/sEaQF2A/cEaQGCAxgFNP98Ax8FNf+JAyIFx/+QAxkFxv+OAx8FSQCVAxUFSQCRAwsFygCKAxQFywCDA/sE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lQN8Bk8BlQONBkQBlQOgBkABlQO0BkQBlQPFBk8BlQPQBmABlQP4B+UApwKnB20ApwIvBxwApwKgBgAApwISBhwApwKaBW0ApwJJBeUApwItBXQBpwJJBQICpwKaBXsCpwISBssCpwKgBucCpwIvB8sCpwKnB3sCpwL4BwICpwIUCHQBpwIUCHQBbwP4BwICbwPbB/YBggP1B3QBggOnB3sCbwORB2UCggMvB8sCbwMjB68CggOgBucCbwOgBsgCggMSBssCbwMeBq8CggOaBXsCbwOvBWUCggNJBQICbwNmBfYBggMtBXQBbwNMBXQBggNJBeUAbwNmBfEAggOaBW0AbwOvBYMAggMSBhwAbwMeBjkAggOgBgAAbwOgBh8AggMvBxwAbwMjBzkAggOnB20AbwORB4MAggP4B+UAbwPbB/EAggNwB8oBggOBB3QBggNwBx4BggNAB9UAggP3BqQAggOgBpMAggNKBqQAggMBBtUAggPRBR4BggO/BXQBggPRBcoBggMBBhMCggNKBkQCggOgBlUCggP3BkQCggNABxMCggNwB8oBggNbB8EBGANrB3QBGAOBB3QBggNbByYBGANwBx4BggMvB+UAGANAB9UAggNAB9UAggMvB+UAGAPuBrkAGAP3BqQAggOgBqkAGAOgBpMAggNTBrkAGANKBqQAggMRBuUAGAMBBtUAggMBBtUAggMRBuUAGAPmBSYBGAPRBR4BggPWBXQBGAO/BXQBggPmBcEBGAPRBcoBggMRBgMCGAMBBhMCggMBBhMCggMRBgMCGANTBi8CGANKBkQCggOgBj4CGAOgBlUCggPuBi8CGAP3BkQCggMvBwMCGANABxMCggNABxMCggMvBwMCGANbB8EBGAMgB6gBSQMqB3QBSQNrB3QBGAMgBz8BSQNbByYBGAMCBxIBSQMvB+UAGAPVBvQASQPuBrkAGAOgBuoASQOgBqkAGANsBvQASQNTBrkAGAM/BhIBSQMRBuUAGAMhBj8BSQPmBSYBGAMXBnQBSQPWBXQBGAMhBqgBSQPmBcEBGAM/BtUBSQMRBgMCGANsBvMBSQNTBi8CGAOgBv4BSQOgBj4CGAPVBvMBSQPuBi8CGAMCB9UBSQMvBwMCGAMgB6gBSQPUBokBJwPZBnQBJwMqB3QBSQPUBl4BJwMgBz8BSQPIBkwBJwMCBxIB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Q8S/sB/Dv7AfwxayQ8QWskPEv7Afw7+wH8MWskPEFrJDxL+wH8O/sB/DFrJDxBayQ8S/sEPEFrIfwxayH8O/sEPEv7BDxBayH8MWsh/Dv7BDxL+wQ8QWsh/DFrIfw7+wQ8S/sEPEFrIfwxayH8O/sEPEv7BDxBayH8MWsh/Dv7BDxL+wH8O/sB/DFrJDxBayQ8S/sB/DFrJDxBayH8MWskPEFrIfwxayQ8QWsh/DFrJDxBayH8O/sB/DFrJDxBayQ8S/sB/Dv7AfwxayQ8QWskPEv7Afw7+wH8MWskPEFrJDxL+wH8O/sB/DFrJDxBayQ8S/sEPEFrIfwxayH8O/sEPEv7BDxBayH8MWsh/Dv7BDxL+wQ8QWsh/DFrIfw7+wQ8S/sEPEFrIfwxayH8O/sEPEv7BDxBayH8MWsh/Dv7BDxL+wH8O/sB/DFrJDxBayQ8S/sB/DFrJDxBayH8MWskPEFrIfwxayQ8QWsh/DFrJDxBayQ8QWsh/DFrIfw7+wQ8S/sEPEFrIfwxayH8O/sEPEv7BDxBayH8MWsh/Dv7BDxL+wQ8QWsh/DFrIfw7+wQ8S/sPrDv7AqxL+wKsQWsvrDFrJbxL+wW8QWsjfDv7Bow7+waMMWsjfDFrKZw7+wmcMWssnDv7DJwxayQ8QWsh/DFrIfw7+wQ8S/sEPEFrIfwxayH8O/sEPEv7BDxBayH8MWsh/Dv7BDxL+wQ8QWsh/DFrIfw7+wQ8S/sEPEFrIfwxayH8O/sEPEv7Afw7+wH8MWskPEFrJDxL+wH8MWskPEFrIfwxayQ8QWsh/DFrJDxBayH8MWskPEFrJDxBayH8MWsh/Dv7BDxL+wQ8QWsh/DFrIfw7+wQ8S/sEPEFrIfwxayH8O/sEPEv7BDxBayH8MWsh/Dv7BDxL+wzAJNxJAEr8S1BJbJ7cQFecLFBHkOwlV+NMHeeBrBBnkOwlV+bq0GeV7MdbEwzK62Kst1sc63lCLNt5QeoLm4HnrT/L2tzpHCjc65wdDN+r3VfbQZ93xEH918Gx/XaBsfKKcoI8uzAwSItK8jiIPJnHOHvJxsh6qegIO2nsuNNrJDjeuyDIDIsvl/HrJiXGEhYlzcH21o3B+Ja8nswWuA7Ll4Xf0ZeBf9kMXHf/nFWID6sPp/+1SE6ldV2uqdV439qleNsqVX4rHtvOa54ry6uNa+vLjpvse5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IfIor57tFq8h8vqvnu36ryHyy7Ce7d2wIfJ9sZ7tnbHq0BZjbNU2Y+rQZWJs1XZi6tCTYWzVk2Hq0MFgbNWwYOrQD2Bs1e9fZ8AwyeW7EMlnwOLJ5bvQyWfAs8rlu7PKZ8CFy+W7lstnwDfM5btXzMbK56RExsekNMOmsBPDp7BHw/qxR8P6sX7ELLE0w6awgsP+sXvD+bF/wxiyf8MYsobDE7KCw/6xbcSXsXnEPLFZxDyxWcQ8sYzEl7FtxJexVcSgsYPE0LFjxNCxY8TQsXTEoLFVxKCxkMMjsjTDFbEUwxWxFMMVsUbEdLGQwyOyWMNBslzDI7JUwyeyVMMnslHDPbJYw0GyFMM6shrDKLI0xCKxNMQisTjEOrEUwzqyFMM9shTDOrI4xDqxOMQ6sTjEO7EUwz2yOMQ7sTfEPLEVwz+yFcM/shTDPbI4xDuxGsMoshvDJrIzxCGxM8QhsTTEIrEawyiyM8QhsRvDJrIdwyWyHcMlsjHEILEzxCGx5sMisb3D/7HCwxGywsMRsuLDOrHmwyKx58MhsbzD/LG9w/+xvcP/sebDIrHnwyGx58MhsenDILG6w/uxusP7sbzD/LHnwyGx4sM6scLDEbLCwxSywsMUsuLDO7Hiwzqx4sM7scLDFLLCwxWywsMVsuTDPLHiwzuxicMXsk7DQLIaw0GyGsNBsr3DGLKJwxeyWMNBsn/DGLI0w6awNMOmsBTDFbFYw0GyEMMYssfDQrJGxHSxRsR0sX7ELLEQwxiyyMNBshDDGrEowyCxKMMgsbTDJrLIw0GyD8MXsiPD/bEow3ixKMN4sRDDf7EPwxeyicMXsn/DGLJYw0GyWMNBsk7DQLKJwxeyNMOmsH7ELLFGxHSxRsR0sRTDFbE0w6awH8MkslHDJLJrww+ya8MPsmvDELIfwySyNMMVsSTD3rBrww6ya8MOslzDI7I0wxWxrMMjsmzDD7Jsww6ybMMOspDDI7KswyOyJMPesGzDDrJHw/qxR8P6sRPDp7Akw96wa8MPsmvDDrJ7w/mxe8P5sYbD+rFrww+yF8NAshXDP7I3xDyxN8Q8sSLEPLEXw0Cy5MM8scLDFbLAwxeywMMXsvjDPLHkwzyxIsQ8sQ3EPLH4wzyx+MM8scDDF7K9wxiy+MM8sb3DGLIaw0GyIsQ8sfjDPLEaw0GyF8NAsiLEPLEaw0Gya8MQsg3EILEixCCxIsQgsTHEILEdwyWya8MQsiLEILEdwyWyH8MksmvDELIdwyWytMMmsijDILGywyWyd8MZsSXD+7Eow/qxd8MZsSjD+rErw/qxd8MZsSPD/bElw/uxyMMasbrDG7GjwxuxyMMasaPDG7Fsww+yyMMasWzDD7KswyOyKMMgscjDGrGswyOyKMMgsazDI7KvwySyKMMgsa/DJLKywyWyUMM/sk7DQLJYw0GyWMNBslHDPbJQwz+yU8MlslTDJ7JcwyOyXMMjslHDJLJTwyWye8P5sYLD/rGEw/uxhMP7sYbD+rF7w/mxf8MYsonDF7KHwxayh8MWsobDE7J/wxiyEMMYsg/DF7IQw3+xEMN/sQzDd7EJw2mxEMMYshDDf7EJw2mxCcNpsQfDTLEJwzCxCcMwsQzDIbEQwxqxCcNpsQnDMLEQwxqxEMMYsgnDabEQwxqxEMMYshDDGrHIw0Gyx8NCshDDGLLIw0Gya8MPsobD+rG4w/uxuMP7sWvDELJrww+yE8OnsHvD+bFrww6ya8MOsiTD3rATw6ewK8P6sUfD+rFsww6ybMMOsmzDD7Irw/qxNMMVsZDDI7Jsww6ybMMOsiTD3rA0wxWxa8MPslHDJLJcwyOyXMMjsmvDDrJrww+yuMP7sbrD+7HpwyCxuMP7senDILH4wyCxuMP7sfjDILENxCCxa8MQsrjD+7ENxCCxi8MbsX3DGrF3wxmxi8MbsXfDGbErw/qxi8MbsSvD+rFsww+yo8MbsYvDG7Fsww+yFMMVsVjDQbJYw0GyWMNBshTDFbEUwxWxWMNBsk7DQLJOw0CyTsNAsljDQbJYw0GyTsNAshrDQbIaw0GyGsNBsk7DQLJOw0CyGsNBshfDQLIXw0CyF8NAshrDQbIaw0GyF8NAshXDP7IVwz+yFcM/shfDQLIXw0CyFcM/sjfEPLE3xDyxN8Q8sRXDP7IVwz+yN8Q8sSLEPLEixDyxIsQ8sTfEPLE3xDyxIsQ8sQ3EPLENxDyxDcQ8sSLEPLEixDyxDcQ8sfjDPLH4wzyx+MM8sQ3EPLENxDyx+MM8seTDPLHkwzyx5MM8sfjDPLH4wzyx5MM8scLDFbLCwxWywsMVsuTDPLHkwzyxwsMVssDDF7LAwxeywMMXssLDFbLCwxWywMMXsr3DGLK9wxiyvcMYssDDF7LAwxeyvcMYsonDF7KJwxeyicMXsr3DGLK9wxiyicMXsn/DGLJ/wxiyf8MYsonDF7KJwxeyf8MYsjTDprA0w6awNMOmsH/DGLJ/wxiyNMOmsH7ELLF+xCyxfsQssTTDprA0w6awfsQssRDDGLIQwxiyEMMYsn7ELLF+xCyxEMMYsg/DF7IPwxeyD8MXshDDGLIQwxiyD8MXshDDf7EQw3+xEMN/sQ/DF7IPwxeyEMN/sQzDd7EMw3exDMN3sRDDf7EQw3+xDMN3sQnDabEJw2mxCcNpsQzDd7EMw3exCcNpsQfDTLEHw0yxB8NMsQnDabEJw2mxB8NMsQnDMLEJwzCxCcMwsQfDTLEHw0yxCcMwsQzDIbEMwyGxDMMhsQnDMLEJwzCxDMMhsRDDGrEQwxqxEMMasQzDIbEMwyGxEMMascjDQbLIw0GyyMNBshDDGrEQwxqxyMNBssfDQrLHw0Kyx8NCssjDQbLIw0Gyx8NCskbEdLFGxHSxRsR0scfDQrLHw0KyRsR0sRTDFbEUwxWxFMMVsUbEdLFGxHSxs8ODsbPDZbGfw2Wxn8ODsaPDg7Gjw2Wxn8NlsZ/Dg7HCw4OxwsNlsbbDZbG2w4OxssODsbLDZbGvw2Wxr8ODscbDg7HGw2WxxsODscbDZbGfw4OxqcODsanDgLGfw4Cxs8ODsbPDgLG8w4OxvMOAscbDg7HGw4CxqcN9sZ/DfbGzw32xvMN9scbDfbGpw3qxn8N6sbPDerG8w3qxxsN6sanDd7Gfw3exs8N3sbzDd7HGw3exqcN0sZ/DdLGzw3SxvMN0scbDdLGpw3Gxn8NxsbPDcbG8w3GxxsNxsanDbrGfw26xs8NusbzDbrHGw26xqcNrsZ/Da7Gzw2uxvMNrscbDa7Gpw2ixn8NosbPDaLG8w2ixxsNosanDZbGfw2Wxs8NlsbzDZbHGw2Wxn8ODsZ/DZbHGw2WxxsODsZ/Dg7Gfw2WxxsNlscbDg7Gfw4Oxn8NlscbDZbHGw4Oxn8ODsZ/DZbHGw2WxxsODsZ/Dg7Gfw2WxxsNlscbDg7Gfw4Oxn8NlscbDZbHGw4Oxn8ODsZ/DZbHGw2WxxsODsZ/Dg7Gfw2WxxsNlscbDg7Gfw4Oxn8NlscbDZbHGw4Oxn8ODsZ/DZbHGw2WxxsODsZ/Dg7Gfw2WxxsNlscbDg7Gfw4Oxn8NlscbDZbHGw4Oxn8ODsZ/DZbHGw2WxxsODsZ/Dg7Gfw2WxxsNlscbDg7Gfw4Oxn8NlscbDZbHGw4Oxn8ODsZ/DZbHGw2WxxsODsZ/Dg7Gfw2WxxsNlscbDg7Gfw4Oxn8NlscbDZbHGw4Oxn8ODsZ/DZbHGw2WxxsODsZ/Dg7Gfw2WxxsNlscbDg7HGw4OxxsNlsZ/DZbGfw4Oxn8ODscbDg7HGw2Wxn8NlsZ/Dg7HGw4OxxsNlsZ/DZbGfw4OxxsODscbDZbGfw2Wxn8ODscbDg7HGw2Wxn8NlsZ/Dg7HGw4OxxsNlsZ/DZbHGw4OxxsNlsZ/DZbGfw4Oxn8ODscbDg7HGw2Wxn8NlsZ/Dg7HGw4OxxsNlsZ/DZbGfw4OxxsODscbDZbGfw2Wxn8ODscbDg7HGw2Wxn8NlsZ/Dg7HGw4OxxsNlsZ/DZbEAAAEAAgACAAMAAAABAAQABQAFAAIAAQAGAAcACAAIAAkABgAHAAoACwALAAgABwAKAAwADQANAAsACgAMAAAAAwADAA0ADAAOAA8AEAAQABEADgASABMAFAAUABUAEgAWABcAGAAYABkAFgAaABsAHAAcAB0AGgAeAB8AIAAgACEAHgAiACMAJAAkACUAIgAUACYAJwAnABUAFAAYACgAKQApABkAGAAcACoAKwArAB0AHAAgACwALQAtACEAIAAuAC8AMAAwADEALgAyADMANAA0ADUAMgA2ADcAOAA4ADkANgA6ADsAPAA8AD0AOgA+AD8AQABAAEEAPgBCAEMARABEAEUAQgBGAEcASABIAEkARgBKAEsATABMAE0ASgBOAE8AUABQAFEATgBSAFMAVABUAFUAUgBEAFYAVwBXAEUARABIAFgAWQBZAEkASABMAFoAWwBbAE0ATABQAFwAXQBdAFEAUABeAF8AYABgAGEAXgBiAGMAZABkAGUAYgBmAGcAaABoAGkAZgBqAGsAbABsAG0AagBuAG8AcABwAHEAbgByAHMAdAB0AHUAcgB2AHcAeAB4AHkAdgB6AHsAfAB8AH0AegB+AH8AgACAAIEAfgCCAIMAhACEAIUAggB0AIYAhwCHAHUAdAB4AIgAiQCJAHkAeAB8AIoAiwCLAH0AfACAAIwAjQCNAIEAgACOAI8AkACQAJEAjgCSAJMAlACUAJUAkgCWAJcAmACYAJkAlgCaAJsAnACcAJ0AmgCeAJ8AoACgAKEAngCfAKIAowCjAKAAnwCkAKUApgCmAKcApAClAKgAqQCpAKYApQCoAKoAqwCrAKkAqACqAJ4AoQChAKsAqgCsAK0ArgCuAK8ArACwALEAsgCyALMAsAC0ALUAtgC2ALcAtAC4ALkAugC6ALsAuAC8AL0AvgC+AL8AvADAAMEAwgDCAMMAwACyAMQAxQDFALMAsgC2AMYAxwDHALcAtgC6AMgAyQDJALsAugC+AMoAywDLAL8AvgDMAM0AzgDOAM8AzADQANEA0gDSANMA0ADUANUA1gDWANcA1ADYANkA2gDaANsA2ADcAN0A3gDfAOAA4QDiAN8A4QDjAOIA5ADlAOMA5ADmAOcA6ADpAOoA6wDsAO0A7gDsAO4A7wDwAPEA8gDwAPIA8wD0APUA9gD3APgA+QD5APoA9wD7APwA/QD9AP4A+wD/AAABAQECAQMBBAEEAQUBAgEGAQcBCAEJAQoBCwEMAQ0B/gD+AP0ADAEOAQ8BEAEQAREBDgESARMBFAEUARUBEgEWARcBGAEYARkBFgEaARsBHAEcAR0BGgEeAR8BIAEgASEBHgEiASMBJAEkASUBIgEVARQBJgEmAScBFQEoASkBKgErASwBLQEuAS8BMAEwATEBLgEyATMBNAE0ATUBMgE2ATcBOAEyATUBOQE6ATsBDQENAQwBOgE8AT0BPgE/AUABQQFCAUMB5QBDAUQB5QDjAOUARAFEAUUB4wBGAUcBSAFIAUkBRgFJAUgBSgFLAUkBSgFKAUwBSwFLAUwBTQFNAU4BSwFPAVABUQFSAUwBSgFKAVMBUgFSAVMBVAFNAUwBVQFVAUwBUgFRAVYBTwFUAVcBUgFPAVYBWAFYAVkBTwFaAVsBWQFZAVgBWgFaAVgBXAFcAVgBVgFcAV0BWgFeAV8BYAFgAWEBXgFiAWEBYAFWAWMBXAFgAWQBYgFlAWYBZwFiAWQBaAFnAU0BZQFoAWkBYgFVAWUBTQFpAWgBagFVAWsBbAFtAW4BbwFSAXABVQFvAXEBbQFwAVIBVwFxAW8BcgFXAXMBcAFzAXQBdQF2AXQBcwF3AXMBVwF2AXMBdwF4AXkBegF3AfwAdgFXAXsBdwF7AVcBVAFUAXwBewH8AHcBfQF9AX4B/AB3AXsBfwF/AXsBfAF/AX0BdwF8AYABfwF+AX0BgQGBAX0BfwGBAYIBfgGDAX8BgAF/AYMBgQGAAYQBgwGDAYQBhQGFAYYBgwGBAYMBhgGGAYcBgQGCAYEBhwGHAYgBggGJAYoBiwGLAYwBiQGMAYsBjQGNAY4BjAGPAZABkQGSAZMBjwGRAZQBjwGUAZEBlQGPAZYBkgGWAY8BlAGVAZcBlAGXAZUBmAGUAZkBlgGZAZQBlwGSAZYBmgGaAZYBmQGaAZsBkgGcAZsBmgGdAZ4BnwGdAaABngGeAaABoQGaAaIBnAGjAZwBogGhAaQBngGkAaEBpQGmAZcBpwGXAaYBmQGoAacBqQGnAagBpgGqAasBqQGsAaUBrQGuAZkBpgGZAa4BmgGiAZoBrgGmAa8BrgGvAaYBqAGuAbABogGwAa4BrwGxAaIBsAGiAbEBowGvAbIBsAGwAbMBsQGzAbABsgGyAbQBswG1AbYBtwG3AbgBtQG5AbgBtwG3AboBuQG7AbwBvQG9Ab4BuwG9AbwBvwHAAcEBvgG+Ab0BwAG5AboBwgHDAcEBwAHCAcQBuQHCAcUBxAHGAccBwwHDAcgBxgHGAcgBqwHAAckBwwHDAckByAHKAasByAHIAckBygHJAcABywHLAcoByQHLAcABvQGrAcoBzAHMAakBqwGpAcwBqAHNAcwBygHKAcsBzQHOAagBzAHMAc0BzgGoAc4BrwGyAa8BzgHOAc8BsgHPAc4BzQG0AbIBzwHQAc0BywHNAdABzwHPAdEBtAHRAc8B0AHLAdIB0AG9AdIBywG/AdIBvQHTAdAB0gHSAb8B0wHQAdMB0QHUAdUB1gHWAdcB1AHXAdYB2AHYAdkB1wHZAdgB2gHaAdsB2QHcAdsB2gHaAd0B3AHeAdwB3QHdAd8B3gHeAd8B4AHgAeEB3gHhAeAB4gHiAeMB4QHjAeIB5AHkAeUB4wHlAeQB5gHmAecB5QHnAeYB6AHoAekB5wHpAegB6gHqAesB6QHrAeoB7AHsAe0B6wHuAe0B7AHsAe8B7gHwAe4B7wHvAfEB8AHwAfEB1QHVAdQB8AHyAcQBxQHFAfMB8gHzAcUB9AGtAfUB9gH1Aa0B4QHeAeEBrQHhAeMB9QGtAaUB3gHlAfUB4wGlAdwB3gHlAecB9QHcAaUB2wHpAfUB5wHbAaUBoQH1AekB6wGhAdkB2wH3AfUB6wHXAdkBoQHrAe0B9wGhAfgB1wH3Ae0B+QHUAdcB+AHUAfgB+QHtAe4B+QH5AfAB1AHwAfkB7gGEAfoB+wH7AYUBhAGFAfsB/AH8Af0BhQH9AfwB/gH+Af8B/QEAAgECAgIBAgMCAgIDAQIBBAIEAgUCAwEFAgQCBgIGAgcCBQIHAgYCCAIIAgkCBwIJAggCCgEKAQkBCQIKAgsCDAIMAg0CCgIOAg8CEAIQAhECDgISAhMCFAIUAhUCEgIWAhcCGAJAARkCGgIaAkEBQAEbAhwCHQIdAh4CGwIeAh0CHwIfAiACHgIhAiICIwIjAiQCIQIkAiMCJQIlAiYCJAJ+AYIBiAGIAScCfgH8AH4BJwInAv0A/AAoAikCKgIqAisCKAIsAigCKwIrAi0CLAIuAiwCLQItAi8CLgIuAi8CMAIwAjECLgIyAi8CLQIwAi8CMgItAjMCMgIxAjACNAI0AjUCMQIyAjQCMAI2AjQCMgIyAjMCNwIyAjgCNgI5AjoCOwI3AjwCMgI7Aj0COQI+AjkCPQI/AjgCMgJAAkECQgI9AjsCQgJDAjwCNwJCAkECRAI3AkUCQwI9AnYBPgL+AD4CdgF2AfsA/gB0AXYBPQJGAkMCRQI9AkcCdAFCAkcCPQJFAkgCRgJEAkkCQgJHAkICSQJJAkQCSgJ0AUcCSwJJAksCRwJLAnUBdAFLAkkCTAJGAk0CTgJ1AUsCTwJMAk8CSwJPAmsBdQFsAWsBTwJPAlACbAFQAk8CTAJRAmwBUAJSAk0CRgJMAlMCUAJGAlQCUgJUAkYCSAJVAlICVgJWAlICVAJQAlcCUQJWAlgCVQJZAloCWwJcAlgCVgJbAl0CWQJeAl0CWwJbAl8CXgJUAmACVgJIAmACVAJWAmECXAJfAlsCYgJhAlYCYAJiAmMCXwJkAmUCYQJmAmACSAJgAmYCYQJIAmQCZgJhAmYCZAJnAqABnQGdAWgCZwJnAmgCaQJqAmsCbAJsAm0CagJqAm0CbgJuAm0CbwJvAjoBbgI6AXACbgJxAnICcwJzAnQCcQJ1AnECdAI+Av4ADQENAXYCPgI5Aj4CdgJ2AncCOQI6AjkCdwJ3AngCOgI0AjYCeQJ5AnoCNAInAogBewJ7AnwCJwL9ACcCfAJ8AgwB/QCGAYUB/QH9AX0ChgGHAYYBfQJ9An4ChwGIAYcBfgJ+AnsCiAF/AoACgQKAAn8CggKCAn8CgwKEAoUCewJ7An4ChAKGAoQCfgJ+An0ChgL/AYYCfQJ9Av0B/wF2Ag0BOwE7AYcCdgJ3AnYChwKHAogCdwJ4AncCiAKIAokCeAJ6AnkCigKKAosCegJwAjoBDAEMAXwCcAKMAnACfAKFAowCfAJ8AnsChQKNAo4CjwKQAo4CjQKNApECkAKQApECkgKSApMCkAKUApMCkgKSApUClAKUApUClgKWApcClAKYApkCmgKaApsCmAKcAp0CngKeAp8CnAKcAp8CoAKgAqECnAI7AToBbwJvAqICOwGjAqICbwJvAqQCowKlAqYCIgIiAiECpQLjAEUB4gDfAOIARQFFAacC3wCoAt8ApwKnAkUBqQKnAqoCqALdANwAqwKpAqwCpwKqAqcCrAKtAqwCqQKpAq4CrQKtAq4CrwKvArACrQKxArICqwKzAqwCrQKrArIC3QC0ArUCtgK1ArQCsgK2AmwCtAK0AmwCawKyArQCtwJrArcCtALdALICuAK3ArgCsgK4ArkC3QDeAN0AuQK5AroC3gC7AroCuQK8ArsCuQK5ArgCvAK8ArgCtwK9ArwCtwK3Ar4CvQK+ArcCawJrAmoCvgK/Ar0CvgK+AmoCbgJuAsACvgK+AsACvwLAAm4CcAK/AsACwQJwAsECwALBAsICvwLBAnACjALCAsECwwKMAsMCwQLDAsQCwgLDAowChQLEAsMCxQKFAsUCwwLFAsYCxALFAoUChALHAsYCxQLHAsUChAKEAoYCxwLIAsYCxwLHAoYC/wHHAv8ByAL+AcgC/wHJAlsBWgFaAcoCyQLLAsoCWgFaAV0BywLMAssCXQFfAV4BzQLMAl4CXwJfAs4CzALPAs4CXwJfAmMCzwLQAs8CYwJlAmQC0QLSAtECZAJkAkgC0gLTAtICSAJIAkUC0wLUAtMCRQJFAjcC1ALVAtQCNwI3AjMC1QLVAjMCLQItAisC1QLWAtcC2ALYAtkC1gLaAtkC2ALYAtsC2gLaAtsC3ALcAt0C2gLeAt8C4ALgAuEC3gLiAuMC5ALkAuUC4gLmAgUBBAEEAecC5gLmAucC6ALpAuoC6wLsAu0C7gLuAu8C7ALwAvEC8gLyAvMC8AL0AvUC9gL2AvcC9AL3AvYC+AL4AvkC9wL5AvgC+gL6AvsC+QL8AvsC+gL6Av0C/AL+AvwC/QL9Av8C/gIAA/4C/wL/AgEDAAMAAwEDHAIcAhsCAAM/AQIDJQIlAiMCPwEDAz8BIwIjAiICAwNAAT8BAwMDA68CQAEEAwUDBgMHAwQDBgMGAwgDBwMaAgkDCgMKA0EBGgILA44CkAKeAgsDDAOQAgwDCwMMA58CngIMA5ACkwINA58CDAOgAp8CDQMNAw4DoAKTAg8DDAMMAw8DDQMQAw4DDQMRAw8DkwINAw8DEQOTApQCEQMNAxIDEAMRAxIDDQMQAxIDEQMTAxEDlAIQAxEDEwOUApcCEwMUAxADEwMVAxYDRwFHAUYBFQMXAxgDGQMZAxoDFwMbAxcDGgMcAx0DHgMaAx8DGwMeAyADHAMhAxwDIAMiAyADHgMeAyMDIgMkAyUDJgMnAyADIgMoAykDKgMrAywDLQMuAy8DMAMxAy8DLgMqAzIDMwM0AzUDKwMtAzYDKwMrAzYDNAM3AyUDOAMiAzkDJwM6AzsDPAM9AzwDOwM8Az4DOgM/Az4DPAM8A0ADPwNBA0ADPAM8Az0DQQM5AyIDQgNCA0MDOQNCAyIDIwMjA0QDQgNFA0YDRwNHA0gDRQNJA0UDSANKA0gDRwNIA0oDSQNHA0sDSgNMA0kDSgNKA0sDTAMBAU0DTgNPA04DTQNNA1ADTwNRA1ADTQNNA1IDUQOHAjsBogKiAlMDhwKIAocCUwNUA1MDogKiAqMCVANTA1UDiAJVA1MDVAOJAogCVQNWA1cDpQKlAiECVgNYA1cDVgNUA1kDVQNWA1oDWANVA1sDiQJbA1UDWQOLAooCXANcA10DiwJeA1gDWgNZA18DWwNdA1wDYANaA2EDXgNgA2IDXQNeA2ED8gFjA2IDYANkA2UDZgNmA2cDZANkA2cDaANoA2kDZANqA2sDbANtA24DbwNvA3ADbQNxA3IDcwN0A3UDdgN3A3gDeQN6A3UDdAN7A3kDeAN8A30DfgN+A38DfAOAA4EDggN4A4MDewOCA4QDgAOFA4YDhwOIA4ADhAOHA4kDhQOEA4oDiAOLAxkCQAFEAUMBjANAAY0DiwOMA44DRAGOA4wDiwOLA40DjgNFAUQBjgOOA6kCRQGuAqkCjgOOA40DrgKuAo0DQAFAAa8CrgKPA5ADkQOSA5MDlAOVA5QDkwOSA/IBYQNhA5MDkgOWA5MDYQOTA5YDlQNhA1oDlgOXA5UDlgOYA5YDWgOWA5gDlwNaA1YDmAOYA1YDIQIhAiQCmAOXA5gDJAIkAiYClwOZA5oDmwOcA5cClgKaA5kDnQOXApwDngOdA58DmgOeA6ADlwKfA50DoQNIAZ8DogOhA6IDnwOiA0oBSAGiA6EDowNKAaIDpAOjA6QDogOkA1MBSgGkA6MDpQNTAaQDpgOlA6YDpAOmA1QBUwF8AVQBpgOnA6YDpQOmA6cDfAGlA6gDpwOAAXwBpwOpA6cDqAOnA6kDgAGoA6oDqQOEAYABqQOrA6kDqgOpA6sDhAGqA6wDqwOEAasD+gGtA64DrwOvA7ADrQP4AaEBsQOxA6EBoAH5AfgBsQOgAbIDsQOxA7MD+QGyA6ABZwL5AbMD9wFnArQDsgP3AbMDtANnAmkCtAO0A2kC9wEgArUBuAG4AR4CIAKSA7UD9AIeArgBuQH0AvcCkgO5ARsCHgKSA/cC+QIbArkBxAH5AvIBkgPEAQADGwLyAfkC+wIAA8QB/gL8AvIB+wL8Av4CxAHEAfIB/AK2A7cDyQLJAsoCtgO4A7YDygLKAssCuAO4A8sCzALMArkDuAO5A8wCugPOAroDzAK6A84CzwK6A7sDuQPPArwDugO7A7oDvAO8A70DuwO+A78DwAPBA8IDwwPPAtACxAPDA9EC0gLDA8UDwQPGA8UDwwPSAscDwwPDA8cDxgPIA8cD0gLSAtMCyAPJA8YDxwPHA8gDyQPIA9MC1ALKA8kDyAPUAssDyAPIA8sDygPLA9QC1QLVAswDywMrAswD1QLMAysCKgLLA8wDzQMqAs0DzAPNA8oDywPOA88D0APQA9EDzgPSA84D0QPRA9MD0gPUA9ID0wPVA9YD1wPTA9gD1APXA9kD1QPYA9oD1APbA9UD2QPcA9QD2gPZA90D2wPaA94D3APfA9sD3QPgA98D4QPdA+ED3wMJAZ0B4gNoAp0BCQHiAwkCCQEJAegCaAIJAuID4wNpAmgC6ALjAwcCCQLkA2kC6AIHAuMDjQHoAucC5AONAQUCBwLkA+cCBAEFAo0BiwEEAYoB5AOLAQMBBQKKAQQBAwEDAYsBigHlA+YD5wPnA+gD5QPpAxEB5gPmA+UD6QPqAw4BEQERAekD6gPrA+wDDgEOAeoD6wPtA+4D7APsA+sD7QPvA/AD7gPuA+0D7wPxA/ID8APwA+8D8QPzA/QD8gPyA/ED8wPoA+cD9AP0A/MD6AP1A/YD9wP3A/gD9QP5A/oD+wP7A/wD+QP9A/4D/wP/AwAE/QMBBAIEAwQDBAQEAQQFBAYEBwQHBAgEBQQJBAoECwQLBAwECQQNBA4EDwQPBBAEDQQRBBIEEwQTBBQEEQQVBBEEFAQUBBYEFQQXBBUEFgQWBBgEFwQZBBoEGwQbBIkBGQQZBIkBjAGTAd4D2gPeA5MBkgGSARwE3gMdBBwEkgGSAZsBHQQeBB0EmwGbAZwBHgQfBB4EnAGcAaMBHwTtA+sD6gPqA+8D7QPvA+oD6QPpA/ED7wPpA+UD8QPxA+UD6APoA/MD8QMgBCEEIgQjBCQEJQQmBCcEKAQpBCMEKgQqBCsEKQQsBC0ELgQrBC8EMAQxBDIEMwQxBDQEMgQ0BDEENQQ2BDcEOAQ5BDoEOwQ8BDYEPQQ9BD4EPAQ/BEAEQQQ+BEIEQwREBEUERgRHBEgESQRKBEsETARNBE4ETwRQBFEEUgRTBFQEVQRVBFYEUwRWBFUEVwRXBFgEVgRZBFgEVwRXBFoEWQQmBFsEXARcBF0EJgQmBF0EXgReBCcEJgQ5BF8EYARgBGEEOQQ5BGEEYgRiBDoEOQRjBGQEZQQNBGYEZwRoBJ0CnAKcAmkEaARqBGkEnAKcAqECagRrBGwEbQQOA24EoQJuBA4DEANvBGoEoQKhAm4EbwRwBHEEcgRvBG4EcwRxBHAEdARqBG8EdQRqBHYEdwR1BG8EeAR4BHkEdQR6BHcEdgR7BHoEdgRvBHwEeAR3BH0EfgR/BIAEfgR+BH0EfwSABIEEfgR+BIEEggR8BG8EgwRzBIMEbwSDBIQEfASFBIYEhwR0BIgEcQSHBBUDRgGJBIUEigSHBIoEhQSKBIsEiQRGAYwEhwSKBIcEjASMBEYBSQGLBIoEjQSMBI0EigSNBI4EiwSOBI0EjwSPBI0EjASPBJAEjgSRBJAEjwRJAZIEjASMBJIEjwSTBJIESQFJAUsBkwSUBI8EkgSSBJMElASPBJQEkQSVBJMESwGRBJQElgSWBJQEkwSTBJUElgSWBJcEkQRLAU4BlQSYBJkEmgSaBJkEmwSaBIIEmAScBJ0EngSbBJ8EmgSeBKAEnASCBJoEfgShBJwEoASaBJ8EogSiBH4EmgSgBKMEoQSiBFkBWwF+BKIEpASkBKIEWwGkBHcEfgRbAckCpASlBHcEpASmBKQEyQKkBKYEpQTJArcDpgSnBKgEqQSqBKsErAStBK4ErwSwBLEEsgSyBLMEsASvBLQErQS1BK0EtAS0BK8EtgS3BO0CuATuAu0CtwS0BLkEtQS4BLoEtwS7BLkEtAS2BLwEtAS9BL4EvwTABL4EwQTBBMIEwATDBL8EvgS+BMAEwwS3BMQE7gLFBMAEwgTCBMYExQTHBMMEwATIBMkEygTLBO4CxATLBMQEygTMBO4CywTNBM4EzwTKBNAEywTRBM8E0gTPBNEEzQTSBNME0QTUBMsE0ATQBNUE1ATLBNQEzATWBNEE0wTXBNgE2QTTBNoE1gTZBNsE1wTcBN0E3gTfBOAE4QTeBOIE3AThBOME3wTjBOEE5ATkBOUE4wTmBN8E4wTnBOIE3gTjBOUE6ATeBOkE5wTnBOkE6gTqBOsE5wToBOwE7QToBO4E4wTtBO4E6ATjBO4E5gTuBO0E7wTvBOYE7gTwBPEE8gTzBPAE9AT0BPUE8wT2BPcE+AT5BPoE+wT8BP0E/gT0BPgE/wQABfkE/AT1BPQE/wT/BAEF9QQCBQMFAAUEBfwEBQX8BAQFAAUABQQFAgUEBQUFBgUGBQIFBAUHBUIB5ABCAeUA5AAIBfMACQXwAPMACAX/AE4DCgUBAU4D/wCPAo4CCwMhBCAECwVlBAwFYwRnBA4EDQTyBA0F8AQNBfQE8AT2BPQEDQX4BPQE9gT7BP0E+QT9BPwE+QT+BA4F/AQOBQUF/AQiAqYCDwUPBQMDIgIDAw8FsAKwAq8CAwNvAm0CEAUQBaQCbwIQBW0CbAJsArYCEAURBRIFEwUTBRQFEQUVBRYFFwUXBRgFGQUZBRoFGwUXBRkFGwUVBRcFGwUcBRUFGwUUBR0FHgUeBREFFAUfBSAFIQUiBR4FHQUjBSQFIQUlBSMFIQUgBSUFIQUmBScFKAUoBSkFJgUqBSsFLAUsBS0FKgUuBS8FMAUwBTEFLgUyBTMFNAU0BTUFMgU2BTcFOAU4BTkFNgU6BTsFPAU8BT0FOgU+BT8FQAVABUEFPgVCBUMFRAVEBUUFQgVGBUcFSAVIBUkFRgVKBUsFTAVMBU0FSgVOBU8FUAVQBVEFTgVSBVMFVAVUBVUFUgVWBVcFWAVYBVkFVgVaBVsFXAVcBV0FWgVeBV8FYAVgBWEFXgViBWMFZAVkBWUFYgVmBWcFaAVoBWkFZgVqBWsFbAVsBW0FagVuBW8FcAVwBXEFbgVyBXMFdAV0BXUFcgV2BGoEdQR1BHsEdgR5BHgEdgV3BHoEfQR3BYAEfwR4BXkFZwVnBWYFeAV6BXsFfAV8BX0FegVtBWwFfgV+BX8FbQVxBXAFgAWABYEFcQWCBYMFhAWEBYUFggWGBYcFiAWIBYkFhgWJBYgFigWKBYsFiQWLBYoFjAWMBY0FiwWOBY8FkAWQBZEFjgWRBZAFkgWSBZMFkQWUBZUFlgWWBZcFlAWXBZYFmAWYBZkFlwWZBZgFmgWaBZsFmQWcBZ0FgwWDBYIFnAWeBZ8FoAWgBaEFogWeBaAFogWiBaMFpAWeBaIFpAWkBaUFpgWeBaQFpgWnBZ4FpgV2BXgEgASABHcFdgV8BKgFqQWpBXgEfAR4BKkFqgWqBYAEeASABKoFqwWrBYEEgASBBKsFrAWsBYIEgQSCBKwFrQWtBZgEggSXBK4FrwWvBZEElwSRBK8FsAWwBZAEkQSQBLAFsQWxBY4EkASOBLEFsgWyBYsEjgSLBLIFswWzBYkEiwSEBLQFqAWoBXwEhASoBRQFEwUTBakFqAWpBRMFEgUSBaoFqQWqBRIFEQURBasFqgWrBREFHgUeBawFqwW1BbYFtwW3BbgFtQWuBSEFJAUkBa8FrgWvBSQFIwUjBbAFrwWwBSMFJQUlBbEFsAWxBSUFIAUgBbIFsQW5BboFuwW7BbwFuQW0BR0FFAUUBagFtAW9Bb4FCQMJAxoCvQW/BcAFwQXBBcIFvwXDBcQFxQXFBcYFwwWwA68DxwXHBcgFsAPJBcoFywXLBcwFyQXNBc4FzwXPBdAFzQXRBdIF0wXTBdQF0QXVBdYF1wXXBdgF1QXZBdoF2wXbBdwF2QXdBd4FsAOwA8gF3QXfBd4F3QXdBeAF3wXhBd8F4AXgBeIF4QXnAOMF5AXkBegA5wDlBeYF5wXnBegF5QXEBcMF6QXpBeoFxAXrBcYFxQXFBewF6wXtBb8FwgXCBe4F7QXqBekF7wXvBfAF6gXwBe8F8QXxBfIF8AXzBfQF9QX1BfYF8wX3BfgF+QX1BfoF+wX1BfsF/AX2BfUF/AXSBdEF0AXQBc8F0gXmBf0F/gX+BecF5gXaBeUF6AXoBdsF2gX/BdUF2AXYBQAG/wUBBgIGAwYDBgQGAQYFBgEGBAYEBgYGBQYFBgYGBwYHBggGBQYJBgoGCwYLBgwGCQYMBgsGDQYNBg4GDAYOBg0GDwYPBhAGDgYRBhIGEAYQBg8GEQYHBhMGFAYUBggGBwbkBeIF4AXgBegA5AXHBfYF/AX8BcgFxwUVBhYGFwYXBhgGFQYZBhoGGwYbBhwGGQYdBh4GHwYfBiAGHQYhBiIGIwYjBiQGIQYlBiYGJwYnBigGJQYpBioGKwYrBiwGKQYtBi4GLwYvBjAGLQYxBjIGMwYzBjQGMQY1BjYGNwY3BjgGNQY5BjoGOwY7BjwGOQY9Bj4GPwY/BkAGPQZBBkIGQwZDBkQGQQZFBkYGRwZHBkgGRQZJBkoGSwZLBkwGSQZNBk4GTwZPBlAGTQZRBlIGUwZUBlUGVgZXBlUGVAZYBlUGVwZZBlUGWAZaBlsGXAZdBl4GXwZgBmEGYgZgBmMGYQZgBmQGYwZgBmUGZAb0APYAZgZnBmgGaQZoBmcGagZrBmwGbQZsBmsGbgb/AG8GAAFwBnEGcgZxBnAGcwZ0BnUGdgZ3BngGeQZ6Bm4GewZuBnoGbAZ8Bn0GfgZ9BnwGfwaABoEGggaBBoAGgwaEBoUGhgaFBoQGhwaIBokGigaJBogGiwaMBo0GjgaNBowGjwaQBpEGkgaRBpAGkwaDBpQGgQaUBoMGlQaWBpcGmAaZBpoGmwacBp0GngadBpwGnwagBqEGogahBqAGowakBqUGpgagBqcGowaoBnsGqQZ7BqgGegaqBqsGrAatBq4GrwZCAbAGQwFDAbAGsQayBrEGsAaxBrIGswa0BrUGtga1BrQGtwa3BrgGtQa5BrgGtwa4BrkGuga5BrsGuga7BrkGvAa9Br4GvwbABrgGuga4BsAGwQbABsIGwQa7BsMGugbDBsAGuga+Br0GxAbCBsAGxQa9BsYGxAbGBr0GxwbIBscGyQbHBsgGxgbIBsoGxgbKBsQGxgbKBsgGywbMBs0GzgbNBswGzwbQBs0GzwbEBsoG0QbNBtAG0gbTBtQG1QbQBtYG0gbUBtMGuwbWBtAG1wbDBrsG0wbXBtgG1gbDBtkG2gbbBtwG3QbABsMG3gbcBtsG3wbeBsUGwAbfBuAG3AbFBt4G4QbhBuIG4wbkBuEG4wblBsUG4QbkBuUG4QbmBucG6AblBuQGbQbFBuUG6QbpBsIGxQbCBukG6gZtBusG5QbrBm0G7AblBu0G6QbtBuoG6QbtBuUG6wbqBu0G7gbsBu8G6wbvBu0G6wbvBuwG8AbxBu4G7QbtBu8G8QbuBvEG8gbxBvMG8gbzBvEG9AbvBvQG8Qb0Bu8G9QbwBvUG7wb1BvAG9gb3BvgG+Qb4BvcG+gb6BvsG+Ab7BvoG/Ab9Bv4G/wYAB/0GAQf+Bv0GAgcCBwMH/gb9BgAHBAcEBwIH/QYDBwIHBQcFBwYHAwcCBwQHBwcHBwUHAgcABwgHBAcIBwcHBAcIBwAHCQcKBwgHCQcLBwwHDQcLBw0HDgcNBw8HDgcIBwoHEAejARAHCgcPBw0HEQcRBxIHDwcTBxQHBQcFBwcHEwcVBxYHFAcUBxMHFQcXBxYHGAcZBxoHEgcbBxMHBwcHBwgHGwcQBxsHCAcTBxsHHAccBxUHEwcbBxAHHQcdBxwHGwexAR0HEAcQB6MBsQEcBx0HHgcdB7EBswGzAR4HHQceB7MBtAG1AR8HtgEfB7UBIAchBx8HIAcfByEHIge7ASMHvAEjB7sBJAcjB78BvAElByQHJgckByUHIwchBycHIgcoByUHJgcnByEHKQcnBykHKgcrBygHLAcoBysHLQcrBxgHLQclBygHLgcoBy0HLgcvBy0HGActBy8HLgcuBzAHJQcwBy4HLwcwByMHJQcYBzEHLwcxBxgHFgcWBxUHMQcyBy8HMQcvBzIHMAczBzEHFQcxBzMHMgcVBxwHMwceBzMHHAczBx4HNAc0BzIHMwe0ATQHHgc1BzAHMgcyBzQHNQc0B7QB0QHRATUHNAcwBzUHNgcjBzAHNge/ASMHNgfTATYHNQc2B9MBvwE1B9EB0wE3BzgHOQc4BzcHOgc6BzsHOAc7BzoHPAc8Bz0HOwc9BzwHPgc/Bz0HPgc9Bz8HQAdBB0AHPwdAB0EHQgdBB0MHQgdDB0EHRAdEB0UHQwdFB0QHRgdGB0cHRQdHB0YHSAdIB0kHRwdJB0gHSgdKB0sHSQdLB0oHTAdMB00HSwdNB0wHTgdOB08HTQdPB04HUAdRB08HUAdPB1EHUgdTB1IHUQdSB1MHVAdTBzkHVAc5B1MHNwdVByoHKQcqB1UHVgdWB1cHKgcaB1gHWQdZB0QHGgdBBxoHRAdEB1kHRgcaB0EHEgdIB0YHWQcSB0EHPwdIB1kHSgc/Bz4HEgdMB0oHWQc+Bw8HEgdZB04HTAcPBz4HPAdaB04HWQc6Bw8HPAdOB1oHUAcPBzoHWwdaB1wHUAc3B1sHOgc3B1wHWwdQB1wHUQdcBzcHUwdTB1EHXAfyBl0HXgddB/IG8wbzBl8HXQdfB/MGYAdgB2EHXwdhB2AHYgdjBwICZAdkBwICAwJyBmUHcAZlB3IGZgdmB2cHZQdnB2YHaAdoB2kHZwdpB2gHagdqB3kGaQd5BmoHdwZrB2wHbQdsB2sHbgdvB3AHcQdwB28HcgdzB3QHdQd0B3MHdgcWAncHFwKvBngHGQJ4B68GrgZ5B3oHewd6B3kHfAd8Bx8CegcfAnwHIAJ9B34Hfwd+B30HgAeAByUCfgclAoAHJgLsBvYG8Ab2BuwGgQdtBoEH7AaBB20GbAaCByoCKQIqAoIHgweEB4MHggeDB4QHhQeGB4UHhAeFB4YHhweGB4gHhweIB4YHiQeKB4UHhweIB4oHhweFB4oHiweJB4wHiAeMB4kHjQeKB4gHjAeOB4oHjAeKB48HiweKB44HkAeRB5IHkwePB4oHlAeSB5EHlQeWB5UHkQeXB4oHkAeYB5kHmgeVB5kHkgebB48HlAeZB5wHmgePB5sHnQeVB5YH5AZuBuQGlgfkBm4GawbjBpUH5AaeB50HmweVB+MGnweZB5UHnwedB54HoAecB5kHoQefB6EHmQehB6IHnAfjBqMHnwehB58HowejB+MG4gajB6QHoQeeB6UHpgfiBqcHowekB6MHpwenB+IG2gbZBqcH2ganB9kGqAeoB6QHpwepB6gH2QaqB54HpgekB6gHqweeB6oHrAesB6AHngetB64HqgeuB6wHqgeoB6kHrweuB60HsAexB7IHswe0B64HsAeyB7EHtQe2B7IHtQeyB7YHtwesB64HuAegB6wHuAeuB7QHuQe3B7oHsge5B7gHrge6B7cHuwe8B7kHvQe+B6AHuAe4B7kHvgegB74HvAe5B7wHvge/BwsHDgcLB78HwAe/B8EHwAfCB8MHxAfDB8IHxQfCB8YHxQfGB8cHxQfHB8YHqAaoBsYHyAfJB8oHywfKB8kHzAfNB8wHyQeWB3sGbgZ7BpYHzgeRB84HlgfOB5EHzweTB88HkQfPB5MH0AeMB9EHjgfRB4wH0geBB9MH9gbTB4EH1AdsBtQHgQfUB2wGegb0BmAH8wZgB/QG1Qf1BtUH9AbVB/UG1gf2BtYH9QbWB/YG0wfXB9gH2QfZB9oH1wfaB9sH1wfcB9MH3QfTB9wH1gfeB9YH3AfWB94H1QdiB9UH3gfVB2IHYAfOB6kGewapBs4H3wfPB98HzgffB88H4AfQB+AHzwfgB9AH4QfSB+IH0QfiB9IH4wfIB3oGqAZ6BsgH1AfkB9QHyAfdB9QH5AfUB90H0weNAo8C5QfmB40C5QeNAuYH5wfmB+gH5wfoB+YH6QfqB+gH6QfoB+oH6wfqB+wH6wfsB+oH7QfuB5oCmQKaAu4H7wfwB54CnQKeAvAH8QfwB/IH8QfyB/AH8wepBscHqAbHB6kG9Af1B8cH9AfHB/UH9gf3B38H+Ad/B/cHfQeyBlcGswZUBrMGVwazBlQG+QdWBvkHVAb5B/oHswb5B1YG+wdTBvwHUQb6B/kH/Qf7B/0H+Qf+B/oH/Qf6B/4H/wf+BwAI/wcACP4HAQgCCPwHAwgECP4H/Qf8B1MGAwgFCAYIBwgHCAMIBQgGCAUIwwcFCMQHwwcDCAgIBQjEBwUICAhTBgkIAwgICAMICQgJCFMGCghSBgoIUwYKCFIGCwgMCAoICwgNCAoIDAgKCA0ICQgNCAgICQgOCAgIDQgICA4IDwgPCMQHCAjEBw8IwgcQCA8IDggPCMYHwgfGBw8IEQgPCBAIEQgRCMgHxgcQCBIIEQjIBxEIEggSCBAIEwgSCOQHyAcTCBQIEgjkBxIIFAgUCBMIFQgUCN0H5AcVCBYIFAjdBxQIFggWCBUIFwgWCNwH3QcYCBYIFwgYCNwHFgjcBxgI3gcZCBgIFwgYCGIH3gcYCBkIYgdhB2IHGQgaCMgGyQbIBhoIGwgcCMgGGwjIBhwIywYdCMsGHAjOBh4IzAYdCLcHtge3Bx0IHwggCLcHHwi3ByAIuwchCLsHIAi9ByIIvAcjCLwHIgi8ByMIoAckCKAHIwigByQInQclCJ0HJAidByUIjwcmCI8HJQiPByYIiwcmCIUHiweFByYIgwfWAicI1wInCNYCKAgpCCcIKAgnCCkIKggpCCsIKggrCCkILAgtCC4ILwguCC0IMAgxCDIIMwgyCDEINAg1CHEGcwZxBjUINgg1CDcINgg4CDkIOgg7CDwIPQg8CDsIPgg/CEAIQQhACD8IQgj0AkMI9QJDCPQCRAhECEUIQwhFCEQIRghGCEcIRQhHCEYISAhJCEcISAhHCEkISghLCEoISQhKCEsITAhNCEwISwhMCE0ITghNCHsHTgh7B00IeQetBiUCAgMlAq0GfgdPCH4HrQZ+B08IfwevBk8IrQZPCK8GAAhQCAYDBQNRCAYDUAgGA1EIUgh4B1MIVAhTCHgHrgYLA+YH5QeeAlUICwPmBwsDVQhVCJ4C8QdVCOkH5gdWCFUI8QfyB1YI8QdWCPIHVwjpB1UIWAhVCFYIWAhZCFYIVwhaCOkHWAhWCFoIWAjpB1oI6gdWCFkIWwhaCFYIWwhZCFoIWwhcCOoHWghZCFwIWgjqB1wI7QddCFwIWQheCLYGXwi2Bl4ItAZgCGEIYghjCGQIZQhmCGcIYAhoCGkIaghnCGYIawhpCGgIbAhtCGwIaAhuCGkIbAhpCG4IbwhwCHEIcghzCG4IbAhmCHQIawh1CHYIdwh4CHkIegh7CHgIegh0CHwIfQh+CHUIfwh2CHUIgAh1CH4IgAiBCIIIcghuCHMIgwiECIUIhgiHCIYIhQiFCIQIiAiJCIUIiAiFCIkIigiLCIUIigiFCIsIhwiDCIwIbgiMCIMIjQiMCG8IbghvCIwIjgiPCJAIkQiQCI8IkgiTCJIIjwiUCJAIkgiSCJMIlAiQCJQIlQiWCJQIkwiUCJYIlQhvBpcImAiZCJgIlwiYCJkImgibCJgImgiYCJsInAjfB/QHqQb0B98HnQjgB50I3weeCPQHnQj0B54I9QedCOAHnwifCJ4InQjhB58I4AegCPcHoQj3B6AIfQeiCKAIoQieCJ8IowigCKIIpAifCOEHpQilCKMInwjjB6YI4gemCOMHpwioCKQIogijCKUIqQinCKoIpgikCKgIqwiqCKcIrAioCFUHqwitCKoIrAiuCK8IsAivCK4IsQiuCLIIsQiyCK4Iswi0CLUItgi3CLgIuQi4CLcIugi7CLwIvQi+CL8IwAjBCMIIwwjECL4IwAjFCMMIwgjGCMcIyAjHCMYIyQjKCMsIzAjDCMUIzQjLCMoIzgjPCNAI0QjSCM4IygjQCM8I0wjOCNII1AiLA68GGQKxBowDQwGvBosD1QiMA7EG1gjWCIsDjAOLA9YI1QizBtYIsQbWCLMG+gf/B9YI+gfWCP8H1Qj/B68G1QivBv8HAAiPA9cIkAPYCJQD2QiVA9kIlAPYCKsIVQerCNgI2QjaCKsI2QjZCJUD2girCNoIpAiXA9oIlQPbCKQI2gjaCJcD2wikCNsIoAjbCH0HoAh9B9sIgAeXA4AH2wiAB5cDJgLcCN0I3gjfCOwH7QfeCOAI3AjtB+EI3wjgCN4I4gjhCO0H4wjiCOQI4Ai1BuUI4gjkCOII5QjlCLUGuAblCOYI5Ai4BucI5QjmCOUI5wjnCLgGwQbnCOgI5gjBBukI5wjoCOcI6QjpCMEGwgbqBukIwgbqCOgI6QjpCOoG6gjoCOoI6wjuBuoI6gbsCOsI6gjqCO4G7AjrCOwI7QjyBuwI7gbuCO0I7AjsCPIG7gjtCO4I7wjyBl4H7gjwCPEI8gjxCPAI8whbB/QIDwf0CA4HDwdcB/QIWwcOB/QI9Qj0CFwH9gj1CL8HDgdcB1oH9gi/B/UI9whaB/cI9gi/B/cIwQf3CFoHwQcgAiAHtQEgByACfAfYCPQCtQN8ByEHIAf0AtgIRAghB3wHeQfYCEYIRAh5BykHIQdGCNgIVQcpB3kHTQhVB0gIRghNCEsIKQdJCEgIVQdJCCkHSwgpB0kIVQe2AxoItwMaCLYDGwi4AxsItgMbCLgDHAi4Ax0IHAgdCLgDuQO5A/gIHQgfCB0I+Aj4CCAIHwj4CLkDuwMgCPgI+Qi7A/kI+Aj5CLsDvQP6CPsI/AjBA/0I/gggCP8IIQj9CCMIIgj9CMEDxQPGA/0IxQMjCP0IAAn9CMYDAAkBCSMIAAkjCAEJJAjJAwAJxgMACckDAQkBCSUIJAjKAwEJyQMlCAEJAgkBCcoDAgkCCSYIJQgmCAIJAwmDByYIAwkDCSoCgwcCCc0DAwkqAgMJzQPNAwIJygMECdADzwPQAwQJBQkGCQUJBAkFCQYJBwkICQcJBgkJCdcD1gMHCQgJCgnXAwkJCwkKCQgJDAkNCQsJCQkOCQwJCAkLCQ0JDwkMCQ4JEAkRCQ8JDQkSCRMJEQkPCREJEwl3BhQJCwfAB3cGCwcUCXcGagd3BsAHNwhqBxUJFAnBBzcIwAcVCWoHaAcWCTcIwQdoB/sGFQk3CBYJNgj7BmgHZgcWCXEGNghmB/gG+wZxBhYJ+Qb4BmYHcgb5BnIGcQZyBvkG+AYXCRgJGQkYCRcJGgkbCRkJfwYZCRsJFwkcCX8GfAZ/BhwJGwkdCXwGHgl8Bh0JHAkfCR4JIAkeCR8JHQkhCSAJIgkgCSEJHwkjCSIJJAkiCSMJIQklCSQJJgkkCSUJIwkaCSYJGAkmCRoJJQknCSgJKQkoCScJKgkrCSwJLQksCSsJLgkvCTAJMQkwCS8JMgkzCTQJNQk0CTMJNgk3CTgJOQk4CTcJOgk7CTwJPQk8CTsJPgk/CUAJQQlACT8JQglDCRMEEgQTBEMJRAlFCUQJQwlECUUJRglHCUYJRQlGCUcJSAlJCUoJSwlKCUkJ9wZJCfoG9wYBBwwJEAkQCQAHAQcABxAJTAlNCQAHTAkAB00JCQdOCQkHTQkJB04JCgcfBAoHTgkKBx8EowEfCRwJHQkcCR8JIQkhCRsJHAkbCSEJIwkbCSMJFwkjCRoJFwkaCSMJJQkgBCIETwlQCVEJUglTCVQJVQlWCVcJUAlXCVYJWAlZCVoJWwlYCVwJXQleCV8JYAleCWAJYQlhCWIJXgljCWQJZQlmCWcJaAlpCWoJYwlqCWkJawlsCW0JbglrCW8JcAlEBHEJRQRyCUkEcwl0CXUJdgl3CXgJeQl6CXsJfAlTBH0JVAR9CVMEfgl+CX8JfQl/CX4JgAmBCX8JgAl/CYEJgglTCYMJhAmDCVMJhQlTCYYJhQmGCVMJVQlmCYcJiAmHCWYJiQlmCYoJiQmKCWYJaAmLCWUEZAQ/CWcEZgRoBPAHnQLwB2gEjAmNCfAHjAnwB40J8weOCY8JkAlXCPMHkQmRCVkIVwiSCfMHjQnzB5IJkQmTCZQJlQmSCZYJkQmVCZcJkwmYCZIJjQmZCZoJjQmYCZsJnAmcCZIJmAmaCZkJnQmeCZoJnQmSCZwJnwmgCaEJmQmiCaEJoAmgCaMJogmjCaAJpAmgCaUJpAmfCaYJkgmWCZIJpgmmCZ8JpwmoCakJqgmXCZUJqwmpCbQGXgisCa0JqAmpCagJrQmtCawJrgm0BqkJrwmtCa8JqQmvCbcGtAauCbAJrQmvCa0JsAmwCa4JsQmxCbIJsAmyCa8JsAmyCbEJswm0CbIJswm3Bq8JtQmvCbIJtQm2CbcGtQm3BrYJuQa3CbUJsgm1CbcJtgmyCbQJtwm4CbkGtgm0CbkJtwm5CbYJtwm2CbkJuAm5CbQJugm5BrgJvAa7CbwJvQm8Cb4JvQm8CbsJpQm/CcAJwQm+CbwJwgnACb8JwwmlCaAJvAnECcMJvwm8CcUJwgnFCbwJoAnDCcQJxgnFCckGxwagCccJxQnHCckGxQnHCaAJmQnJBscJGgilBMcJmQmmBBoIxwnHCaUEpgQaCKYEtwPICckJygnLCcwJzQnOCc8J0AnRCdIJ0wnSCdEJ1AnPCc4J1QnWCdUJzgnVCdcJzwnYCdkJPQg8CNgJPQjVCdYJ2gnZCdgJ2wncCdUJ2gnXCdUJ3QneCd8J4AnhCeIJ4AniCeEJ4wnkCeAJ3wngCeQJ4QnYCTwI5QnmCeMJ4QnjCeYJ5wnoCeEJ5AnhCegJ5gnpCeUJPAjpCeoJ5QnrCekJPAjsCe0J7gnqCekJ7wnwCfEJ7QntCewJ8AnxCfAJ8gnzCe8J6QnvCfMJ9AnpCesJ8wn1CfIJ8An2CfcJ+AnyCfUJ+Qn3CfYJ+gncBPsJ3QT8CeEE4AT7CdwE/QnhBPwJ/gn+CeQE4QTkBP4J/wkACv4J/AkBCvsJ/Qn+CQIK/wn7CQEKAwoBCgQKAwoECgEKBQoCCgYKBwoCCv4JCAoGCgIKCAr+CQAKCAoICgkKBgoJCggKAAoKCvIE8QQLCgwKCgoMCgsKDQr2BA4K9wQPCvsE+gQQCv4E/QQMChEKDgoSChAKDwoNChEKDAoRCg0KEwoUChIKFQoWChcKEAoQChIKFgoSChQKFgoWChgKFwoYChYKFAoZClUGGgoaClUGWQYIBQkFZQZgBggFZQb/AAoFlwhvBv8AlwiPAgsD5QdPCRsKIARlBIsJHApnBD8JQQnyBAoKDQUNBQoKDAr2BA0FDAoOCvYEDAr7BA8K/QT9BA8KEAr+BBAKDgUOBRAKFwp/B08IHQodCvgHfwdPCAAIAQgBCB0KTwjHB/YHHgoeCsUHxwceCgYIwwfDB8UHHgofCiAKIQohCiIKHwojCiQKJQolCiYKJwojCiUKJwonCigKKQojCicKKQoqCiMKKQogCh8KKworCiwKIAosCisKLQouCi8KMAouCjEKMgouCjIKMwovCi4KMwo0CjUKNgo2CjcKNAoqBS0FOAo4CjkKKgUuBTEFOgo6CjsKLgUyBTUFPAo8Cj0KMgU+Cj8KQApACkEKPgo6BT0FQgpCCkMKOgU+BUEFRApECkUKPgVCBUUFRgpGCkcKQgVICkkKSgpKCksKSApMCk0KTgpOCk8KTApQClEKUgpSClMKUApUClUKVgpWClcKVApYClkKWgpaClsKWApaBV0FXApcCl0KWgVeBWEFXgpeCl8KXgViBWUFYApgCmEKYgViCmMKZApkCmUKYgpmCmcKaApoCmkKZgpqCmsKbApsCm0KagpuCm8KcApwCnEKbgqaCZ4JmAmYCY0JmgmbCXIKnAmZCaEJnQlzCqIJowl0CmIKZQplCnUKdAp2CncKeAp4CnkKdgpnCnoKewp7CmgKZwprCnwKfQp9CmwKawp+Cn8KgAqACoEKfgqCCoMKhAqECoUKggqDCoYKhwqHCoQKgwqGCogKiQqJCocKhgqKCosKjAqMCo0KigqLCo4KjwqPCowKiwqQCpEKkgqSCpMKkAqRCpQKlQqVCpIKkQqUCpYKlwqXCpUKlAqYCn4KgQqBCpkKmAqaCpsKnAqcCp0KngqeCp8KoAqgCqEKogqeCqAKogqcCp4KogqaCpwKogqjCpoKogpyCnMKowmjCZwJcgqfCZwJpAqkCqUKnwmcCaMJpgqmCqQKnAmjCaQJpwqnCqYKowmkCaUJqAqoCqcKpAmlCbsJqQqpCqgKpQm6CbQJqgqqCqsKugm0CbMJrAqsCqoKtAmzCbEJrQqtCqwKswmxCa4JrgquCq0KsQmuCawJrwqvCq4KrgmnCZ8JpQqlCrAKpwmlCqQKIQohCiAKpQqkCqYKIgoiCiEKpAqmCqcKHwofCiIKpgqnCqgKKworCh8KpwqxCrIKswqzCrQKsQqrCqoKMQoxCi4KqwqqCqwKMgoyCjEKqgqsCq0KMwozCjIKrAqtCq4KLwovCjMKrQq1CrYKtwq3CrgKtQqwCqUKIAogCiwKsAq9BXgHVAhUCL4FvQW5CroKuwq7CrwKuQq9Cr4Kvwq/CsAKvQrzCMgFwQrBCvEI8wjCCsMKxArECsUKwgrGCscKyArICskKxgrKCssKzArMCs0KygrOCs8K0ArQCtEKzgrSCtMK1ArUCtUK0grdBcgF8wjzCNYK3QXXCuAF3QXdBdYK1wrYCtkK4AXgBdcK2ApcBlsG2graCtsKXAbcCt0K3greCt8K3ArACuAK4QrhCr0KwAriCuMKvwq/Cr4K4grkCuUKugq6CrkK5ArgCuYK5wrnCuEK4ArmCugK6QrpCucK5grqCusK7ArsCu0K6gruCu8K8ArxCvIK7Ar8BfEK7ArrCvwF7ArNCsgKxwrHCsoKzQrfCt4K8wrzCvQK3wrVCtQK3QrdCtwK1Qr1CvYKzwrPCs4K9Qr3CvgK+Qr5CvoK9wr7CvwK+Ar4CvcK+wr7Cv0K/gr+CvwK+wr/CgALAQsBCwIL/woACwMLBAsECwELAAsDCwULBgsGCwQLAwsHCwYLBQsFCwgLBwv+Cv0KCQsJCwoL/goLC+gA4AXgBdkKCwvBCsgF/AX8BesKwQoMCw0LDgsOCw8LDAsQCxELEgsSCxMLEAsdBiAGFAsUCxULHQYhBiQGFgsWCxcLIQYlBigGGAsYCxkLJQYaCxsLHAscCx0LGgstBjAGHgseCx8LLQYxBjQGIAsgCyELMQY1BjgGIgsiCyMLNQY5BjwGJAskCyULOQYmCycLKAsoCykLJgtBBkQGKgsqCysLQQZFBkgGLAssCy0LRQZJBkwGLgsuCy8LSQZNBlAGMAswCzELTQYyCzMLNAs1CzYLNws4CzkLOgs7CzwLPQs+Cz8LQAtBC0ILQwtEC0ULRgtGC0cLRAtIC0kLSgtKC0sLSAtMC00LTgtOC08LTAtQC1ELUgtSC1MLUAtUC1ULVgtWC1cLVAtYC1kLWgtaC1sLWAtcC10LXgteC18LXAtfC14LYAtgC2ELXwthC2ALYgtiC2MLYQtjC2ILZAtkC2ULYwtmC2cLaAtoC2kLZgtpC2gLagtqC2sLaQtrC2oLbAtsC20LawttC2wLbgtuC28LbQtwC3ELcgtyC3MLcAtzC3ILdAt0C3ULcwt2C3ULdAt0C3cLdgt4C3YLdwt3C3kLeAt6C3sLfAt8C30Legt9C3wLfgt+C38LfQt/C34LgAuBC4ILgwuCC4ELhAuFC4YLhwuHC4gLhQuIC4cLiQuJC4oLiAuKC4kLiwtHC4wLjQtGC4wLRwuOC48LkAuRC5ILkwuSC5ELlAuUC5ULkguVC5QLlguWC5cLlQuYC5kLmguaC5sLmAubC5oLnAubC5wLnQueC5sLnQueC50LnwueC58LoAuhC54LoAuhC6ALoguiC6MLoQukC6ULpgumC6cLpAunC6YLqAupC6cLqAuqC6kLqAuqC6sLqQusC6sLqgusC6oLqAutC6wLqAutC6gLrgutC64LrwuvC7ALrQuxC7ILswuzC7QLsQu0C7MLtQu1C7YLtAu3C7YLtQu1C7gLtwu5C7cLuAu4C7oLuQu7C7wLvQu9C74Luwu+C70Lvwu/C8ALvgvAC78LwQvCC8MLxAvDC8ILxQvGC8cLyAvIC8kLxgvJC8gLygvKC8sLyQvLC8oLUwtTC8wLywtSC8wLUwtaC1kLzQvNC84LWgvOC80LzwvPC9ALzgvQC88L0QvRC9IL0AvTC9QL1QvVC9YL0wvXC9gL2QvZC9oL1wvbC9wL3QveC98LOAs4C98LOQvgC+EL4gviC+ML4AvkC+AL4wvjC+UL5AtBC+YL5wvnC+gLQQtBC+gLQgvpC+oL6wvrC+wL6QvtC+4L7wvvC/AL7QvxC/IL8wvzC/QL8Qv1C/YL9wv4C/cL9gv5C/oL+wv8C/sL+gv9C/4L/wsADP8L/gsBDAIMAwwDDAQMAQwCDAUMBgwGDAMMAgwHDAgMCQwJDAoMBwwIDAsMDAwMDAkMCAwLDA0MDgwODAwMCwwNDA8MEAwQDA4MDQwRDBIMEwwTDBQMEQwSDBUMFgwWDBMMEgwVDBcMGAwYDBYMFQwXDBkMGgwaDBgMFwwbDBwMHQwdDB4MGwwcDB8MIAwgDB0MHAwfDCEMIgwiDCAMHwwhDCMMJAwkDCIMIQwlDCYMJwwnDCgMJQwmDAEMBAwEDCcMJgwpDCoMKwwrDCwMLQwtDC4MLwwrDC0MLwwvDDAMMQwxDDIMMwwvDDEMMwwzDDQMNQw1DDYMNwwzDDUMNwwvDDMMNwwrDC8MNwwpDCsMNww4DCkMNww5DDoMOww7DDwMPQw9DD4MPww7DD0MPww/DEAMQQxBDEIMQww/DEEMQwxDDEQMRQxFDEYMRwxDDEUMRww/DEMMRww7DD8MRww5DDsMRwxIDDkMRwxJDEoMSwxLDEwMSQxMDEsMTQxNDE4MTAxODE0MTwxPDFAMTgxQDE8MUQxRDFIMUAxSDFEMUwxTDFQMUgxUDFMMVQxVDFYMVAxWDFUMVwxXDFgMVgxYDFcMWQxZDFoMWAxaDFkMWwxbDFwMWgxcDFsMXQxdDF4MXAxeDF0MXwxfDGAMXgxgDF8MYQxhDGIMYAxiDGEMYwxjDGQMYgxkDGMMZQxlDGYMZAxmDGUMZwxnDGgMZgxoDGcMSgxKDEkMaAxLDEoMaQxpDGoMSwxKDGcMawxrDGkMSgxnDGUMbAxsDGsMZwxlDGMMbQxtDGwMZQxjDGEMbgxuDG0MYwxhDF8MbwxvDG4MYQxfDF0McAxwDG8MXwxdDFsMcQxxDHAMXQxbDFkMcgxyDHEMWwxZDFcMcwxzDHIMWQxXDFUMdAx0DHMMVwxVDFMMdQx1DHQMVQxTDFEMdgx2DHUMUwxRDE8Mdwx3DHYMUQxPDE0MeAx4DHcMTwxNDEsMagxqDHgMTQx5DHoMewx7DHwMeQx6DH0Mfgx+DHsMegx9DH8MgAyADH4MfQyBDIIMgwyDDIQMgQyCDIUMhgyGDIMMggyFDIcMiAyIDIYMhQyHDIkMigyKDIgMhwyLDIwMjQyNDI4MiwyMDI8MkAyQDI0MjAyPDJEMkgySDJAMjwyRDJMMlAyUDJIMkQyVDJYMlwyXDJgMlQyWDJkMmgyaDJcMlgyZDJsMnAycDJoMmQybDJ0MngyeDJwMmwyfDHkMfAx8DKAMnwyhDKIMowyjDKQMoQyiDKUMpgymDKMMogylDKcMqAyoDKYMpQynDKkMqgyqDKgMpwypDKsMrAysDKoMqQyrDK0MrgyuDKwMqwytDK8MsAywDK4MrQyvDLEMsgyyDLAMrwyxDLMMtAy0DLIMsQyzDLUMtgy2DLQMswy1DLcMuAy4DLYMtQy3DLkMugy6DLgMtwy5DLsMvAy8DLoMuQy7DL0Mvgy+DLwMuwy9DL8MwAzADL4MvQy/DKEMpAykDMAMvwzBDMIMwwzDDMQMwQzCDMUMxgzGDMMMwgzFDMcMyAzIDMYMxQzHDMkMygzKDMgMxwzJDMsMzAzMDMoMyQzLDM0MzgzODMwMywzNDM8M0AzQDM4MzQzPDNEM0gzSDNAMzwzRDNMM1AzUDNIM0QzTDNUM1gzWDNQM0wzVDNcM2AzYDNYM1QzXDNkM2gzaDNgM1wzZDNsM3AzcDNoM2QzbDN0M3gzeDNwM2wzdDN8M4AzgDN4M3QzfDMEMxAzEDOAM3wzhDOIM4wzjDOQM4QziDOUM5gzmDOMM4gzlDOcM6AzoDOYM5QzpDOoM6wzrDOwM6QzqDO0M7gzuDOsM6gztDO8M8AzwDO4M7QzvDPEM8gzyDPAM7wzzDPQM9Qz1DPYM8wz0DPcM+Az4DPUM9Az3DPkM+gz6DPgM9wz5DPsM/Az8DPoM+Qz9DP4M/wz/DAAN/Qz+DAENAg0CDf8M/gwBDQMNBA0EDQINAQ0DDQUNBg0GDQQNAw0HDeEM5AzkDAgNBw0JDQoNCw0LDQwNCQ0MDQsNDQ0NDQ4NDA0PDRANEQ0RDRINDw0SDRENEw0TDRQNEg0UDRMNFQ0VDRYNFA0WDRUNFw0XDRgNFg0ZDRoNGw0bDRwNGQ0cDRsNHQ0dDR4NHA0eDR0NHw0fDSANHg0gDR8NIQ0hDSINIA0jDSQNJQ0lDSYNIw0mDSUNJw0nDSgNJg0oDScNKQ0pDSoNKA0qDSkNKw0rDSwNKg0tDS4NLw0vDTANLQ0wDS8NCg0KDQkNMA0xDTINMw0zDTQNNQ0xDTMNNQ01DTYNNw03DTgNOQ01DTcNOQ0xDTUNOQ05DToNOw07DTwNPQ05DTsNPQ0xDTkNPQ09DT4NPw0xDT0NPw1ADTENPw1BDUINQw1DDUQNRQ1BDUMNRQ1FDUYNRw1HDUgNSQ1FDUcNSQ1BDUUNSQ1JDUoNSw1LDUwNTQ1JDUsNTQ1BDUkNTQ1NDU4NTw1BDU0NTw1QDUENTw1RDVINUw1TDVQNUQ1SDVUNVg1WDVMNUg1VDVcNWA1YDVYNVQ1XDVkNWg1aDVgNVw1ZDVsNXA1cDVoNWQ1bDV0NXg1eDVwNWw1dDV8NYA1gDV4NXQ1fDWENYg1iDWANXw1hDWMNZA1kDWINYQ1jDWUNZg1mDWQNYw1lDWcNaA1oDWYNZQ1nDWkNag1qDWgNZw1pDWsNbA1sDWoNaQ1rDW0Nbg1uDWwNaw1tDW8NcA1wDW4NbQ1vDVENVA1UDXANbw1TDXENcg1yDVQNUw1UDXINcw1zDXANVA1wDXMNdA10DW4NcA1uDXQNdQ11DWwNbg1sDXUNdg12DWoNbA1qDXYNdw13DWgNag1oDXcNeA14DWYNaA1mDXgNeQ15DWQNZg1kDXkNeg16DWINZA1iDXoNew17DWANYg1gDXsNfA18DV4NYA1eDXwNfQ19DVwNXg1cDX0Nfg1+DVoNXA1aDX4Nfw1/DVgNWg1YDX8NgA2ADVYNWA1WDYANcQ1xDVMNVg2BDYINgw2DDYQNgQ2EDYMNhQ2FDYYNhA2GDYUNhw2HDYgNhg2JDYoNiw2LDYwNiQ2MDYsNjQ2NDY4NjA2ODY0Njw2PDZANjg2QDY8NkQ2RDZINkA2TDZQNlQ2VDZYNkw2WDZUNlw2XDZgNlg2YDZcNmQ2ZDZoNmA2aDZkNmw2bDZwNmg2dDZ4Nnw2fDaANnQ2gDZ8NoQ2hDaINoA2iDaENow2jDaQNog2kDaMNpQ2lDaYNpA2nDagNgg2CDYENpw2pDaoNqw2rDawNqQ2sDasNrQ2tDa4NrA2uDa0Nrw2vDbANrg2wDa8NsQ2xDbINsA2yDbENsw2zDbQNsg20DbMNtQ21DbYNtA22DbUNtw23DbgNtg24DbcNuQ25DboNuA26DbkNuw27DbwNug28DbsNvQ29Db4NvA2+Db0Nvw2/DcANvg3ADb8NwQ3BDcINwA3CDcENww3DDcQNwg3EDcMNxQ3FDcYNxA3GDcUNxw3HDcgNxg3IDccNqg2qDakNyA3JDcoNyw3LDcwNyQ3MDcsNzQ3NDc4NzA3ODc0Nzw3PDdANzg3QDc8N0Q3RDdIN0A3SDdEN0w3TDdQN0g3UDdMN1Q3VDdYN1A3WDdUN1w3XDdgN1g3YDdcN2Q3ZDdoN2A3aDdkN2w3bDdwN2g3cDdsN3Q3dDd4N3A3eDd0N3w3fDeAN3g3gDd8N4Q3hDeIN4A3iDeEN4w3jDeQN4g3kDeMN5Q3lDeYN5A3mDeUN5w3nDegN5g3oDecNyg3KDckN6A3pDeoN6w3rDewN6Q3sDesN7Q3tDe4N7A3uDe0N7w3vDfAN7g3xDfIN8w3zDfQN8Q30DfMN9Q31DfYN9A32DfUN9w33DfgN9g34DfcN+Q35DfoN+A37DfwN/Q39Df4N+w3+Df0N/w3/DQAO/g0ADv8NAQ4BDgIOAA4CDgEOAw4DDgQOAg4FDgYOBw4HDggOBQ4IDgcOCQ4JDgoOCA4KDgkOCw4LDgwOCg4MDgsODQ4NDg4ODA4PDhAO6g3qDekNDw4RDhIOEw4UDhMOEg4VDhEOFg4TDhYOEQ4XDhgOGQ4aDhkOGA4bDhcOHA4ZDhwOFw4dDhsOHg4cDh4OGw4fDh0OIA4eDiAOHQ4hDiIOIw4kDiMOIg4lDiEOJg4jDiYOIQ4nDiUOKA4mDigOJQ4pDicOKg4oDioOJw4rDiwOLQ4uDi0OLA4vDisOMA4tDjAOKw4xDi8OMg4wDjIOLw4zDjEONA4yDjQOMQ41DjYONw44DjcONg4SDjUOFA43DhQONQ45DjoOOw48DjsOPQ4+Dj0OPw49DjsOPw5ADj8OQQ5CDkEOQw5BDj8OQw5EDkMORQ5GDkUORw5FDkMORw5DDj8ORw4/DjsORw47DjoORw46DkgORw5JDkoOSw5MDksOTQ5ODk0OTw5NDksOTw5QDk8OUQ5SDlEOUw5RDk8OUw5UDlMOVQ5WDlUOVw5VDlMOVw5TDk8OVw5PDksOVw5LDkoOVw5KDlgOVw5ZDloOWw5cDlsOWg5bDlwOXQ5eDl0OXA5dDl4OXw5gDl8OXg5fDmAOYQ5iDmEOYA5hDmIOYw5kDmMOYg5jDmQOZQ5mDmUOZA5lDmYOZw5oDmcOZg5nDmgOaQ5qDmkOaA5pDmoOaw5sDmsOag5rDmwObQ5uDm0ObA5tDm4Obw5wDm8Obg5vDnAOcQ5yDnEOcA5xDnIOcw50DnMOcg5zDnQOdQ52DnUOdA51DnYOdw54DncOdg53DngOWQ5aDlkOeA5ZDlsOeQ56DnkOWw53DlkOew55DnsOWQ51DncOfA57DnwOdw5zDnUOfQ58Dn0OdQ5xDnMOfg59Dn4Ocw5vDnEOfw5+Dn8OcQ5tDm8OgA5/DoAObw5rDm0OgQ6ADoEObQ5pDmsOgg6BDoIOaw5nDmkOgw6CDoMOaQ5lDmcOhA6DDoQOZw5jDmUOhQ6EDoUOZQ5hDmMOhg6FDoYOYw5fDmEOhw6GDocOYQ5dDl8OiA6HDogOXw5bDl0Oeg6IDnoOXQ6JDooOiw6MDosOig6NDokOjg6LDo4OiQ6PDo0OkA6ODpAOjQ6RDpIOkw6UDpMOkg6VDpEOlg6TDpYOkQ6XDpUOmA6WDpgOlQ6ZDpcOmg6YDpoOlw6bDpwOnQ6eDp0OnA6fDpsOoA6dDqAOmw6hDp8Oog6gDqIOnw6jDqEOpA6iDqQOoQ6lDqYOpw6oDqcOpg6pDqUOqg6nDqoOpQ6rDqkOrA6qDqwOqQ6tDqsOrg6sDq4Oqw6KDq8OjA6wDowOrw6xDrIOsw60DrMOsg61DrEOtg6zDrYOsQ63DrUOuA62DrgOtQ65DrcOug64DroOtw67DrkOvA66DrwOuQ69DrsOvg68Dr4Ouw6/Dr0OwA6+DsAOvQ7BDr8Owg7ADsIOvw7DDsEOxA7CDsQOwQ7FDsMOxg7EDsYOww7HDsUOyA7GDsgOxQ7JDscOyg7IDsoOxw7LDskOzA7KDswOyQ7NDssOzg7MDs4Oyw7PDs0O0A7ODtAOzQ6yDs8OtA7QDrQOzw7RDtIO0w7UDtMO0g7VDtEO1g7TDtYO0Q7XDtUO2A7WDtgO1Q7ZDtcO2g7YDtoO1w7bDtkO3A7aDtwO2Q7dDtsO3g7cDt4O2w7fDt0O4A7eDuAO3Q7hDt8O4g7gDuIO3w7jDuEO5A7iDuQO4Q7lDuMO5g7kDuYO4w7nDuUO6A7mDugO5Q7pDucO6g7oDuoO5w7rDukO7A7qDuwO6Q7tDusO7g7sDu4O6w7vDu0O8A7uDvAO7Q7SDu8O1A7wDtQO7w7xDvIO8w70DvMO8g71DvEO9g7zDvYO8Q73DvUO+A72DvgO9Q75DvoO+w78DvsO+g79DvkO/g77Dv4O+Q7/Dv0OAA/+DgAP/Q4BD/8OAg8ADwIP/w4DDwQPBQ8GDwUPBA8HDwMPCA8FDwgPAw8JDwcPCg8IDwoPBw8LDwkPDA8KDwwPCQ8NDw4PDw8QDw8PDg8RDw0PEg8PDxIPDQ8TDxEPFA8SDxQPEQ8VDxMPFg8UDxYPEw/yDhcP9A4YD/QOFw8ZDxoPGw8cDxsPGg8bDxwPHQ8eDx0PHA8fDyAPIQ8iDyEPIA8hDyIPIw8kDyMPIg8jDyQPJQ8mDyUPJA8lDyYPJw8oDycPJg8pDyoPKw8sDysPKg8rDywPLQ8uDy0PLA8tDy4PLw8wDy8PLg8vDzAPMQ8yDzEPMA8zDzQPNQ82DzUPNA81DzYPNw84DzcPNg83DzgPOQ86DzkPOA85DzoPOw88DzsPOg89Dz4PPw9ADz8PPg8/D0APGQ8aDxkPQA9BD0IPQw9ED0MPRQ9DD0IPRQ9GD0UPRw9ID0cPSQ9HD0UPSQ9FD0IPSQ9KD0kPSw9MD0sPTQ9LD0kPTQ9JD0IPTQ9OD00PTw9ND0IPTw9CD1APTw9RD1IPUw9UD1MPVQ9TD1IPVQ9WD1UPVw9YD1cPWQ9XD1UPWQ9VD1IPWQ9aD1kPWw9cD1sPXQ9bD1kPXQ9ZD1IPXQ9eD10PXw9dD1IPXw9SD2APXw9hD2IPYw9kD2MPYg9lD2EPZg9jD2YPYQ9nD2UPaA9mD2gPZQ9pD2cPag9oD2oPZw9rD2kPbA9qD2wPaQ9tD2sPbg9sD24Paw9vD20PcA9uD3APbQ9xD28Pcg9wD3IPbw9zD3EPdA9yD3QPcQ91D3MPdg90D3YPcw93D3UPeA92D3gPdQ95D3cPeg94D3oPdw97D3kPfA96D3wPeQ99D3sPfg98D34Pew9/D30PgA9+D4APfQ9iD38PZA+AD2QPfw+BD2MPgg9kD4IPYw+CD2QPgw+AD4MPZA+DD4APhA9+D4QPgA+ED34PhQ98D4UPfg+FD3wPhg96D4YPfA+GD3oPhw94D4cPeg+HD3gPiA92D4gPeA+ID3YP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8RHyEfMR9BH1EfYR9xH4EfkR+hH7EfwR/RH+Ef8RABIBEgISAxIEEgUSBhIHEggSCRIKEgsSDBINEg4SDxIQEhESEhITEhQSFRIWEhcSGBIZEhoSGxIcEh0SHhIfEiASIRIiEiMSJBIlEiYSJxIoEikSKhIrEiwSLRItEi4SKxIvEjASMRIxEjISLxIzEjQSNRI1EjYSMxI3EjgSORI5EjoSNxI6EjkSMBIwEi8SOhI7EjwSNBI0EjMSOxI2EjUSLBIsEisSNhI9Ej4SOBI4EjcSPRI/EkASQRJBEkISPxJAEkMSRBJEEkESQBJDEkUSRhJGEkQSQxJFEkcSSBJIEkYSRRJCEkESSRJJEkoSQhJBEkQSSxJLEkkSQRJEEkYSTBJMEksSRBJGEkgSTRJNEkwSRhJKEkkSThJOEk8SShJJEksSUBJQEk4SSRJLEkwSURJRElASSxJMEk0SUhJSElESTBJPEk4SUxJTElQSTxJOElASVRJVElMSThJQElESVhJWElUSUBJRElISVxJXElYSURJUElMSWBJYElkSVBJTElUSWhJaElgSUxJVElYSWxJbEloSVRJWElcSXBJcElsSVhJZElgSXRJdEl4SWRJYEloSXxJfEl0SWBJaElsSYBJgEl8SWhJbElwSYRJhEmASWxJeEl0SYhJiEmMSXhJdEl8SZBJkEmISXRJfEmASZRJlEmQSXxJgEmESZhJmEmUSYBJjEmISZxJnEmgSYxJiEmQSaRJpEmcSYhJkEmUSahJqEmkSZBJlEmYSaxJrEmoSZRJoEmcSbBJsEm0SaBJnEmkSbhJuEmwSZxJpEmoSbxJvEm4SaRJqEmsScBJwEm8SahJtEmwScRJxEnISbRJsEm4ScxJzEnESbBJuEm8SdBJ0EnMSbhJvEnASdRJ1EnQSbxJ2EncSeBJ4EnkSdhJ6EnsSfBJ8En0SehJ+En8SgBKAEoESfhKCEoMShBKEEoUSghKGEocSiBKIEokShhKKEosSjBKMEo0SihKOEo8SkBKQEpESjhKSEpMSlBKUEpUSkhKWEpcSmBKYEpkSlhKaEpsSnBKcEp0SmhKeEp8SoBKgEqESnhKiEqMSpBKkEqUSohKmEqcSqBKoEqkSphKqEqsSrBKsEq0SqhKuEq8SsBKwErESrhKyErMStBK0ErUSshK2ErcSuBK4ErkSthK6ErsSvBK8Er0SuhK+Er8SwBLAEsESvhLCEsMSxBLEEsUSwhLGEscSyBLIEskSxhLKEssSzBLMEs0SyhLOEs8S0BLQEtESzhLSEtMS1BLUEtUS0hLWEtcS2BLYEtkS1hLaEtsS3BLcEt0S2hLeEt8S4BLgEuES3hLiEuMS5BLkEuUS4hLmEucS6BLoEukS5hLqEusS7BLsEu0S6hLuEu8S8BLwEvES7hLyEvMS9BL0EvUS8hI=";function lc(){let u=typeof atob=="function"?Uint8Array.from(atob(Ui),n=>n.charCodeAt(0)):new Uint8Array(Buffer.from(Ui,"base64")),t=[],e=0;for(let n of Is){let i=new Int16Array(u.buffer.slice(e,e+n.nv*6));e+=n.nv*6;let s=new Uint16Array(u.buffer.slice(e,e+n.nv*4));e+=n.nv*4;let r=new Uint16Array(u.buffer.slice(e,e+n.ni*2));e+=n.ni*2;let a=new yt;a.setAttribute("position",new wt(Array.from(i,o=>o/1e3),3)),a.setAttribute("uv",new wt(Array.from(s,(o,c)=>c%2?1-o/65535:o/65535),2)),a.setIndex(Array.from(r)),a.computeVertexNormals(),t.push({name:n.name,g:a})}return t}function Rs({x:u,z:t,yaw:e}){let n=new Pe().load("assets/landcruiser.jpg");n.colorSpace=ct;let i=new _t({map:n,roughness:.45,side:Ie,name:"landcruiser"}),s=new te;s.name="landcruiser";for(let{name:r,g:a}of lc())s.add(new Nt(a,i));return s.position.set(u,Le-.03,t),s.rotation.y=e,s}var Kt=0;function hc(u){let t=u>>>0;Math.random=()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}async function Ls(u=async()=>{}){hc(1);let t=new Se;t.add(Ps()),await u("salt"),t.add(Rs({x:.5,z:-13,yaw:2.55})),await u("car");for(let n=0;n<1e3;n++){let i=0;if(t.traverse(s=>{s.material?.map&&!(s.material.map.image?.width>0)&&i++}),!i)break;await new Promise(s=>setTimeout(s,30))}return t.updateMatrixWorld(!0),{scene:t,animate:()=>{t.updateMatrixWorld(!0)}}}var uc={transparent:1,double:2,back:4,vcolor:8,basic:16,nodepth:32,additive:64,sea:128,anim:256,marking:512,foliage:1024,wire:2048},Ns={uv:1,col:2,gain:4,noGI:8,distant:16},fc=Number(globalThis.process?.env?.MAX_TEX??1024);function dc(u,t){let e=document.createElement("canvas");return e.width=u,e.height=t,e}function pc(u){let t=u.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(t.data&&typeof t.data!="function"&&t.data.length){let l=t.data,h=e*n,f=l.length/h,d=l instanceof Uint8Array||l instanceof Uint8ClampedArray?1:255,p=new Uint8Array(h*4);for(let g=0;g<n;g++)for(let A=0;A<e;A++){let w=((n-1-g)*e+A)*f,E=(g*e+A)*4;for(let M=0;M<4;M++){let v=M<f?l[w+M]*d:M===3?255:f===1?l[w]*d:0;p[E+M]=Math.max(0,Math.min(255,Math.round(v)))}}return{w:e,h:n,data:p,dataTex:!0}}let i=1;for(;Math.max(e*i,n*i)>fc;)i/=2;let s=Math.max(1,Math.round(e*i)),r=Math.max(1,Math.round(n*i)),o=dc(s,r).getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(t,0,0,s,r);let c=o.getImageData(0,0,s,r).data;return{w:s,h:r,data:new Uint8Array(c.buffer,c.byteOffset,c.byteLength),dataTex:!1}}function gc(u){for(let t=u;t;t=t.parent)if(!t.visible)return!0;return!1}function Fs(u,t){for(let e=u;e;e=e.parent)if(e.userData[t])return!0;return!1}function mc(u,t){let e=[];u.traverse(l=>{l.isMesh&&e.push(l)});let n=()=>{let l=new Map,h=new Map,f=new nt;for(let d of e){let p=[d.matrixWorld.clone()];if(d.isInstancedMesh)for(let A=0;A<d.count;A++)d.getMatrixAt(A,f),p.push(f.clone());l.set(d,p);let g=d.material;g&&!Array.isArray(g)&&g.emissiveIntensity!==void 0&&h.set(g,g.emissiveIntensity)}return{m:l,e:h}},s=[Kt,Kt+1.3,Kt+31,Kt+50,Kt+75.6].map(l=>(t(l),n()));t(Kt);let r=n(),a=new Set,o=new Map,c=new Set;for(let l of s){for(let h of e){let f=r.m.get(h),d=l.m.get(h);f[0].equals(d[0])||a.add(h);for(let p=1;p<f.length;p++)f[p].equals(d[p])||(o.has(h)||o.set(h,new Set),o.get(h).add(p-1))}for(let[h,f]of l.e)r.e.get(h)!==f&&c.add(h)}return{movingMesh:a,movingInst:o,animMats:c}}async function Us(u,t,e,n){let i=new Map,s=new Map,{movingMesh:r,movingInst:a,animMats:o}=mc(u,t);t(Kt);let c=0,l=0;function h(m){if(!m)return-1;if(i.has(m))return i.get(m);let P=m.source.uuid+":"+m.wrapS+":"+m.wrapT+":"+m.colorSpace+":"+m.flipY;if(i.has(P))return i.set(m,i.get(P)),i.get(P);let I=pc(m);if(!I)return console.warn("unreadable texture",m.name,m.image&&m.image.constructor.name,m.image&&m.image.width),i.set(m,-1),-1;let D=(m.wrapS===pe?1:0)|(m.wrapT===pe?2:0)|(m.colorSpace===ct?4:0)|(I.dataTex||m.flipY?8:0);return e.texture(I.w,I.h,D,m.name||"",I.data),i.set(m,c),i.set(P,c),c++}let f=[];function d(m){if(s.has(m))return s.get(m);let P=m.color??new k(1,1,1),I=o.has(m),D=m.emissiveIntensity??1,Q=m.emissive?m.emissive.clone().multiplyScalar(I?1:D):new k(0,0,0),N=new Int32Array([h(m.map),h(m.emissiveMap),h(m.alphaMap)]),z=new Float32Array([P.r,P.g,P.b,Q.r,Q.g,Q.b,m.roughness??1,m.metalness??0,m.opacity??1,m.alphaTest??0]),U=uc,q=(m.transparent?U.transparent:0)|(m.side===Ie?U.double:0)|(m.side===Dn?U.back:0)|(m.vertexColors?U.vcolor:0)|(m.isMeshBasicMaterial?U.basic:0)|(m.depthWrite===!1?U.nodepth:0)|(m.blending===Ai?U.additive:0)|(m.userData.sea?U.sea:0)|(I?U.anim:0)|(m.userData.marking?U.marking:0)|(m.userData.foliage?U.foliage:0)|(m.userData.wire?U.wire:0),tt={type:m.type,name:m.name,weather:m.userData.weather??null};return e.material(z,N,q,JSON.stringify(tt)),s.set(m,l),I&&f.push({material:m,id:l,intensity:D}),l++}let p=[],g=new Map,A=new Set,w=[];u.updateMatrixWorld(!0),u.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||gc(m))return;if(Array.isArray(m.material)){A.add("multi-material "+m.name);return}if(!m.material.isMeshStandardMaterial&&!m.material.isMeshBasicMaterial){A.add(m.material.type+" "+(m.material.name||m.name));return}let P=m.isInstancedMesh?m.count:1;for(let I=0;I<P;I++){let D=m.isInstancedMesh?I:-1,Q=-1;if(r.has(m)||D>=0&&a.get(m)?.has(D)){let z=D>=0?m.uuid+":"+D:m.uuid;if(!g.has(z)){let U=m.matrixWorld.clone();if(D>=0){let q=new nt;m.getMatrixAt(D,q),U.multiply(q)}g.set(z,p.length),p.push({mesh:m,instance:D,restInv:U.clone().invert()})}Q=g.get(z)}w.push({mesh:m,instance:D,mover:Q})}});for(let m of A)console.warn("skipped:",m);e.begin(p.length);let E=new nt,M=new nt,v=new R,_=new x,b=new R,S=new K,L=new k,T=0;for(let{mesh:m,instance:P,mover:I}of w){let D=m.geometry,Q=D.attributes.position;if(!Q)continue;D.attributes.normal||D.computeVertexNormals();let N=D.attributes.normal,z=D.attributes.uv,U=D.attributes.color,q=D.attributes.emissiveGain;E.copy(m.matrixWorld);let tt=null;P>=0&&(m.getMatrixAt(P,M),E.multiply(M),m.instanceColor&&(m.getColorAt(P,L),tt=L)),v.getNormalMatrix(E);let Y=Q.count,ht=D.index,ut=ht?ht.count:Y,st=m.material,Ft=d(st),Ut=new Float32Array(Y*3),C=new Float32Array(Y*3);for(let B=0;B<Y;B++)_.fromBufferAttribute(Q,B).applyMatrix4(E).toArray(Ut,B*3),_.fromBufferAttribute(N,B).applyNormalMatrix(v).toArray(C,B*3);let F=null,V=null,H=null;if(z){let B=st.map??st.emissiveMap??st.alphaMap,et=!1;B&&(B.updateMatrix(),b.copy(B.matrix),et=!b.equals(new R)),F=new Float32Array(Y*2);for(let mt=0;mt<Y;mt++)S.set(z.getX(mt),z.getY(mt)),et&&S.applyMatrix3(b),F[mt*2]=S.x,F[mt*2+1]=S.y}if(U&&st.vertexColors||tt){V=new Float32Array(Y*3);for(let B=0;B<Y;B++){let et=U&&st.vertexColors;V[B*3]=et?U.getX(B):1,V[B*3+1]=et?U.getY(B):1,V[B*3+2]=et?U.getZ(B):1,tt&&(V[B*3]*=tt.r,V[B*3+1]*=tt.g,V[B*3+2]*=tt.b)}}if(q){H=new Float32Array(Y);for(let B=0;B<Y;B++)H[B]=q.getX(B)}let rt=new Uint32Array(ut);for(let B=0;B<ut;B++)rt[B]=ht?ht.getX(B):B;if(E.determinant()<0)for(let B=0;B<ut;B+=3){let et=rt[B+1];rt[B+1]=rt[B+2],rt[B+2]=et}let X=(Fs(m,"noGI")?Ns.noGI:0)|(Fs(m,"distant")?Ns.distant:0);await e.mesh({material:Ft,mover:I,flags:X,pos:Ut,nrm:C,uv:F,col:V,gain:H,idx:rt}),n&&await n(++T,w.length)}return{movers:p,anim:f}}var Qi=null;function ks(){return Qi.wasmMemory?.buffer??Qi.HEAPU8.buffer}var Tn=null,Pn=null;function Hi(){let u=ks();return(!Tn||Tn.buffer!==u)&&(Tn=new Uint8Array(u)),Tn}function Os(){let u=ks();return(!Pn||Pn.buffer!==u)&&(Pn=new Float32Array(u)),Pn}var gt=u=>document.getElementById(u),Gi=gt("stage"),Z=new URLSearchParams(location.search),Hs=gt("status"),Ac=gt("bar");function qt(u,t){Ac.style.width=Math.round(u)+"%",t&&(Hs.textContent=t)}var we=()=>new Promise(u=>setTimeout(u,0));function Qs(){let u=document,t=Gi;u.fullscreenElement||u.webkitFullscreenElement?(u.exitFullscreen||u.webkitExitFullscreen).call(u):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}async function Gs(u){let t=await fetch(u);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+u);return new Uint8Array(await t.arrayBuffer())}var ki=class{constructor(t){this.M=t}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Hi().set(e,n),n}begin(t){this.M._kc_begin(t)}texture(t,e,n,i,s){let r=this.put(s);this.M.ccall("kc_texture","number",["number","number","number","string","number"],[t,e,n,i,r]),this.M._free(r)}material(t,e,n,i){let s=this.put(t),r=this.put(e);this.M.ccall("kc_material","number",["number","number","number","string"],[s,r,n,i]),this.M._free(s),this.M._free(r)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._kc_mesh(t.material,t.mover,t.flags,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}};async function xc(){qt(1,"WASM \u3068\u5149\u306E\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let u=In[Z.get("tod")]?Z.get("tod"):"day",t=u==="day"?"":"_"+u,[e,n,i]=await Promise.all([createKC(),Gs("sky"+t+".bin"),Gs("gi"+t+".bin")]);Qi=e,e._kc_threads(KC_THREADS),qt(3,"\u96F2\u3092\u751F\u6210\u4E2D\uFF08\u7ACB\u4F53\u306E\u96F2\u3092\u5149\u7DDA\u3067\u8FFD\u8DE1\u3057\u3066\u7A7A\u306B\u713C\u304D\u8FBC\u3093\u3067\u3044\u307E\u3059\uFF09"),await we();for(let[d,p,g]of[["sky",n,"_kc_sky"],["gi",i,"_kc_probes"]]){let A=e._malloc(p.length);Hi().set(p,A),e[g](A,p.length)||console.warn("bad",d),e._free(A)}Z.has("gis")&&e._kc_gi_strength(parseFloat(Z.get("gis"))),Z.has("sharpen")&&e._kc_sharpen(parseFloat(Z.get("sharpen"))),(Z.has("ao")||Z.has("aor"))&&e._kc_ao(parseFloat(Z.get("ao")??"1"),parseFloat(Z.get("aor")??"0")),qt(5,"\u30A6\u30E6\u30CB\u5869\u6E56\u3092\u7D44\u307F\u7ACB\u3066\u4E2D\uFF08three.js \u306E\u30B7\u30FC\u30F3\u306E\u30B3\u30FC\u30C9\u3092\u305D\u306E\u307E\u307E\u5B9F\u884C\uFF09"),await we();let s=["salt","car"],{scene:r,animate:a}=await Ls(async d=>{qt(5+(s.indexOf(d)+1)*30,"\u7D44\u307F\u7ACB\u3066\u4E2D: "+d),await we()});qt(40,"\u9802\u70B9\u3054\u3068\u306B\u5149\u3092\u5F53\u3066\u3066 WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await we();let o=new ki(e),c=performance.now(),{movers:l,anim:h}=await Us(r,a,o,async(d,p)=>{performance.now()-c>60&&(qt(40+50*d/p),c=performance.now(),await we())});qt(92,"\u5F71\u3092\u8A08\u7B97\u4E2D"),await we(),e._kc_finish();let f=Fi[Z.get("view")??"start"]??Fi.start;e._kc_view(f.x,f.z,f.yaw,f.pitch,f.hfov??70),qt(100,""),wc(e,a,l,h)}var In={day:"\u663C\u306E\u9752\u7A7A",gold:"\u30B4\u30FC\u30EB\u30C7\u30F3\u30A2\u30EF\u30FC",eve:"\u5915\u713C\u3051",blue:"\u30D6\u30EB\u30FC\u30A2\u30EF\u30FC"},Oi=["day","gold","eve","blue"],Ne={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,ArrowLeft:5,ArrowRight:6,ArrowUp:7,ArrowDown:8};function wc(u,t,e,n){let i=gt("view"),s=i.getContext("2d"),r=document.createElement("canvas"),a=!!(r.getContext("webgl2")||r.getContext("webgl")),o=!1;navigator.gpu?.requestAdapter().then(C=>{o=!!C},()=>{});let c=gt("engine"),l=0;document.body.classList.add("ready");let h=gt("info"),f=[.25,.33,.4,.5,.6,.75,1],d=Number(Z.get("scale")??0)||.5,p=0,g=!Z.get("scale"),A=(()=>{try{return localStorage.getItem("uyuni_quality")}catch{return null}})(),w=Z.has("quality")?Z.get("quality")!=="0":A!=="0",E=()=>Math.min(2,window.devicePixelRatio||1),M=-1e9,v=.5;w&&(d=E());function _(C){w=C,d=C?E():v,p=performance.now();try{localStorage.setItem("uyuni_quality",C?"1":"0")}catch{}gt("quality").textContent=C?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)",document.body.classList.toggle("quality",C)}_(w),gt("quality").addEventListener("click",C=>{C.stopPropagation(),_(!w)});let b=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]),S=new Set;addEventListener("keydown",C=>{b.has(C.code)&&!C.metaKey&&!C.ctrlKey&&!C.altKey&&S.add(C.code)}),addEventListener("keyup",C=>S.delete(C.code)),addEventListener("blur",()=>S.clear()),addEventListener("mousemove",()=>{document.pointerLockElement===i&&(M=performance.now())}),addEventListener("pointermove",C=>{C.pointerType!=="mouse"&&(M=performance.now())});let L=Z.get("perf")==="1";h.hidden=!L;let T=()=>{document.body.classList.remove("help"),i.requestPointerLock?.()};i.addEventListener("click",T),gt("help").addEventListener("click",T),addEventListener("mousemove",C=>{document.pointerLockElement===i&&u._kc_look(C.movementX,C.movementY)}),addEventListener("keydown",C=>{if(!(C.metaKey||C.ctrlKey||C.altKey)){if(C.code in Ne){C.preventDefault(),u._kc_key(Ne[C.code],1);return}C.repeat||(C.code==="KeyR"?u._kc_restart():C.code==="KeyH"?document.body.classList.toggle("help"):C.code==="KeyF"?Qs():C.code==="KeyP"?(L=!L,h.hidden=!L):C.code==="KeyT"&&!gt("tod").hidden?I():C.code==="KeyG"?_(!w):C.code==="Escape"&&document.body.classList.add("help"))}}),addEventListener("keyup",C=>{C.code in Ne&&u._kc_key(Ne[C.code],0)}),addEventListener("blur",()=>{for(let C of Object.values(Ne))u._kc_key(C,0)}),gt("full").addEventListener("click",C=>{C.stopPropagation(),Qs()});let m=In[Z.get("tod")]?Z.get("tod"):"day",P=Oi[(Oi.indexOf(m)+1)%Oi.length];gt("tod").textContent=`${In[m]} \u2192 ${In[P]} (T)`;function I(){let C=new URLSearchParams(location.search);P==="day"?C.delete("tod"):C.set("tod",P);let F=C.toString();location.search=F?"?"+F:""}gt("tod").addEventListener("click",C=>{C.stopPropagation(),I()});let D=new Map;i.addEventListener("pointerdown",C=>{C.pointerType!=="mouse"&&(D.set(C.pointerId,{x:C.clientX,y:C.clientY}),document.body.classList.remove("help"),D.size>=2&&u._kc_key(0,1))}),i.addEventListener("pointermove",C=>{let F=D.get(C.pointerId);F&&(u._kc_look((C.clientX-F.x)*1.6,(C.clientY-F.y)*1.6),F.x=C.clientX,F.y=C.clientY)});let Q=C=>{D.delete(C.pointerId),D.size<2&&u._kc_key(0,0)};i.addEventListener("pointerup",Q),i.addEventListener("pointercancel",Q);let N=u._malloc(Math.max(1,e.length)*13*4),z=new nt,U=new nt,q=C=>{for(let F=C;F;F=F.parent)if(!F.visible)return!0;return!1};function tt(C){t(C);let F=Os(),V=N>>2;e.forEach((H,rt)=>{z.copy(H.mesh.matrixWorld),H.instance>=0&&(H.mesh.getMatrixAt(H.instance,U),z.multiply(U)),z.multiply(H.restInv);let X=z.elements,B=V+rt*13;F[B]=X[0],F[B+1]=X[4],F[B+2]=X[8],F[B+3]=X[12],F[B+4]=X[1],F[B+5]=X[5],F[B+6]=X[9],F[B+7]=X[13],F[B+8]=X[2],F[B+9]=X[6],F[B+10]=X[10],F[B+11]=X[14],F[B+12]=q(H.mesh)?0:1}),u._kc_movers(N,e.length);for(let H of n)u._kc_emissive(H.id,H.material.emissiveIntensity)}let Y=Z.has("time")?parseFloat(Z.get("time")):0,ht=performance.now(),ut=40,st=null;function Ft(C){let F=Math.min(.1,(C-ht)/1e3);ht=C,Y+=F,S.size&&(M=C),w&&(d=C-M<400?v:E());let V=Math.max(1,Math.round(Gi.clientWidth*d)),H=Math.max(1,Math.round(Gi.clientHeight*d));(i.width!==V||i.height!==H)&&(i.width=V,i.height=H);let rt=performance.now();tt(Y);let X=u._kc_frame(F,Y,V,H);(!st||st.width!==V||st.height!==H)&&(st=new ImageData(V,H)),st.data.set(Hi().subarray(X,X+V*H*4)),s.putImageData(st,0,0);let B=performance.now()-rt;if(ut=ut*.9+B*.1,g&&!w&&C-p>1500){let et=f.indexOf(d);ut>45&&et>0?(d=f[et-1],p=C):ut<22&&et<f.length-1&&(d=f[et+1],p=C),v=d}if(L){let et=u._kc_info()>>2,mt=Os();h.textContent=`${V}x${H}  ${ut.toFixed(1)} ms  ${KC_THREADS} threads  ${mt[et+1]} clusters  ${mt[et+2]} tris  x ${mt[et+4].toFixed(2)} z ${mt[et+5].toFixed(2)}  t ${Y.toFixed(1)}  scene ${mt[et+9].toFixed(2)}M tris`}C-l>500&&(l=C,c.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KC_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${w?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${V}\xD7${H} ${ut.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${a?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${o?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),window.__frames=(window.__frames??0)+1,Ut?setTimeout(()=>Ft(performance.now()),1e3/Ut):requestAnimationFrame(Ft)}let Ut=parseFloat(Z.get("fps")??"0");requestAnimationFrame(Ft)}xc().catch(u=>{console.error(u),Hs.textContent="\u30A8\u30E9\u30FC: "+(u?.message??u),document.body.classList.add("failed")});})();
