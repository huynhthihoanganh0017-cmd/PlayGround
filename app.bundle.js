(()=>{var Ls=1,Oo=2,hn=3,wn=0,yt=1;var Vn=100;var Ua=204,Na=205;var Fc=0,Xh=1,jh=2,Tn=0,qh=1,Yh=2,Zh=3,Fo=4,Jh=5,Kh=6;var Bc=300,wi=301,Ai=302,Oa=303,Fa=304,Is=306,ir=1e3,dn=1001,Ba=1002,mt=1003,pl=1004;var Ks=1005;var Gt=1006,$h=1007;var Qr=1008;var qn=1009;var Bo=1012,zc=1013,bn=1014,Sn=1015,rr=1016,kc=1017,Hc=1018,Yn=1020;var Zt=1023;var Zn=1026,Ri=1027;var Gc=1029;var Vc=1031,Wc=1033,$s=33776,Qs=33777,ea=33778,ta=33779,fl=35840,ml=35841,gl=35842,vl=35843,Xc=36196,_l=37492,yl=37496,xl=37808,Ml=37809,bl=37810,Sl=37811,Tl=37812,El=37813,wl=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Ll=37819,Il=37820,Dl=37821,na=36492,Ul=36494,Nl=36495;var Ol=36284,Fl=36285,Bl=36286;var es=2300,ts=2301,ia=2302,zl=2400,kl=2401,Hl=2402;var jc=3e3,Jn=3001;var Jt="",qe="srgb",pn="srgb-linear",zo="display-p3",Ds="display-p3-linear",ns="linear",ke="srgb",is="rec709",rs="p3";var oi=7680;var Gl=35044;var Vl="300 es",za=1035,Ci=2e3,ss=2001,An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $r=Math.PI/180,ka=180/Math.PI;function Fi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(ct[255&i]+ct[i>>8&255]+ct[i>>16&255]+ct[i>>24&255]+"-"+ct[255&e]+ct[e>>8&255]+"-"+ct[e>>16&15|64]+ct[e>>24&255]+"-"+ct[63&t|128]+ct[t>>8&255]+"-"+ct[t>>16&255]+ct[t>>24&255]+ct[255&n]+ct[n>>8&255]+ct[n>>16&255]+ct[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Qh(i,e){return(i%e+e)%e}function ra(i,e,t){return(1-t)*i+t*e}function Wl(i){return(i&i-1)==0&&i!==0}function Ha(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],_=r[0],f=r[3],y=r[6],g=r[1],v=r[4],S=r[7],R=r[2],A=r[5],M=r[8];return s[0]=a*_+o*g+c*R,s[3]=a*f+o*v+c*A,s[6]=a*y+o*S+c*M,s[1]=l*_+h*g+d*R,s[4]=l*f+h*v+d*A,s[7]=l*y+h*S+d*M,s[2]=u*_+p*g+m*R,s[5]=u*f+p*v+m*A,s[8]=u*y+p*S+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*s,p=l*s-a*c,m=t*d+n*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(r*l-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=u*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sa.makeScale(e,t)),this}rotate(e){return this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sa=new Ae;function qc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function as(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eu(){let i=as("canvas");return i.style.display="block",i}var Xl={};function $i(i){i in Xl||(Xl[i]=!0,console.warn(i))}var jl=new Ae().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ql=new Ae().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sr={[pn]:{transfer:ns,primaries:is,toReference:i=>i,fromReference:i=>i},[qe]:{transfer:ke,primaries:is,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ds]:{transfer:ns,primaries:rs,toReference:i=>i.applyMatrix3(ql),fromReference:i=>i.applyMatrix3(jl)},[zo]:{transfer:ke,primaries:rs,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ql),fromReference:i=>i.applyMatrix3(jl).convertLinearToSRGB()}},tu=new Set([pn,Ds]),Be={enabled:!0,_workingColorSpace:pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!tu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Sr[e].toReference;return(0,Sr[t].fromReference)(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Sr[i].primaries},getTransfer:function(i){return i===Jt?ns:Sr[i].transfer}};function Ti(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function aa(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var li,os=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{li===void 0&&(li=as("canvas")),li.width=e.width,li.height=e.height;let n=li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=as("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ti(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ti(t[n]/255)):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nu=0,ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Fi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(oa(r[a].image)):s.push(oa(r[a]))}else s=oa(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?os.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var iu=0,Rt=class i extends An{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Fi(),this.name="",this.source=new ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:($i("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Jn?qe:Jt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return $i("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qe?Jn:jc}set encoding(e){$i("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Jn?qe:Jt}};Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=Bc,Rt.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],_=c[2],f=c[6],y=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,S=(p+1)/2,R=(y+1)/2,A=(h+u)/4,M=(d+_)/4,O=(m+f)/4;return v>S&&v>R?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=A/n,s=M/n):S>R?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=A/r,s=O/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=M/s,r=O/s),this.set(n,r,s,t),this}let g=Math.sqrt((f-m)*(f-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(d-_)/g,this.z=(u-h)/g,this.w=Math.acos((l+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends An{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ze(0,0,e,t),this.scissorTest=!1,this.viewport=new ze(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&($i("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Jn?qe:Jt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Rt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ls(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cs=class extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Va=class extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],p=s[a+1],m=s[a+2],_=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(d!==_||c!==u||l!==p||h!==m){let f=1-o,y=c*u+l*p+h*m+d*_,g=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let R=Math.sqrt(v),A=Math.atan2(R,y*g);f=Math.sin(f*A)/R,o=Math.sin(o*A)/R}let S=o*g;if(c=c*f+u*S,l=l*f+p*S,h=h*f+m*S,d=d*f+_*S,f===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[a],u=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*d+c*p-l*u,e[t+1]=c*m+h*u+l*d-o*p,e[t+2]=l*m+h*p+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),d=o(s/2),u=c(n/2),p=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"YZX":this._x=u*h*d+l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d-u*p*m;break;case"XZY":this._x=u*h*d-l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=r+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},la=new L,Yl=new Kt,Pt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zt):zt.fromBufferAttribute(s,a),zt.applyMatrix4(e.matrixWorld),this.expandByPoint(zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,zt),zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ji),Er.subVectors(this.max,ji),ci.subVectors(e.a,ji),hi.subVectors(e.b,ji),ui.subVectors(e.c,ji),vn.subVectors(hi,ci),_n.subVectors(ui,hi),Bn.subVectors(ci,ui);let t=[0,-vn.z,vn.y,0,-_n.z,_n.y,0,-Bn.z,Bn.y,vn.z,0,-vn.x,_n.z,0,-_n.x,Bn.z,0,-Bn.x,-vn.y,vn.x,0,-_n.y,_n.x,0,-Bn.y,Bn.x,0];return!!ca(t,ci,hi,ui,Er)&&(t=[1,0,0,0,1,0,0,0,1],!!ca(t,ci,hi,ui,Er)&&(wr.crossVectors(vn,_n),t=[wr.x,wr.y,wr.z],ca(t,ci,hi,ui,Er)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(zt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},sn=[new L,new L,new L,new L,new L,new L,new L,new L],zt=new L,Tr=new Pt,ci=new L,hi=new L,ui=new L,vn=new L,_n=new L,Bn=new L,ji=new L,Er=new L,wr=new L,zn=new L;function ca(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){zn.fromArray(i,s);let o=r.x*Math.abs(zn.x)+r.y*Math.abs(zn.y)+r.z*Math.abs(zn.z),c=e.dot(zn),l=t.dot(zn),h=n.dot(zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ru=new Pt,qi=new L,ha=new L,$t=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ru.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qi.subVectors(e,this.center);let t=qi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(qi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qi.copy(e.center).add(ha)),this.expandByPoint(qi.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},an=new L,ua=new L,Ar=new L,yn=new L,da=new L,Rr=new L,pa=new L,Pi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,an)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=an.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(an.copy(this.origin).addScaledVector(this.direction,t),an.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ua.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),yn.copy(this.origin).sub(ua);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ar),o=yn.dot(this.direction),c=-yn.dot(Ar),l=yn.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*c-o,u=a*o-c,m=s*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ua).addScaledVector(Ar,u),p}intersectSphere(e,t){an.subVectors(e.center,this.origin);let n=an.dot(this.direction),r=an.dot(an)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>r?null:((o>n||n!=n)&&(n=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,an)!==null}intersectTriangle(e,t,n,r,s){da.subVectors(t,e),Rr.subVectors(n,e),pa.crossVectors(da,Rr);let a,o=this.direction.dot(pa);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}yn.subVectors(this.origin,e);let c=a*this.direction.dot(Rr.crossVectors(yn,Rr));if(c<0)return null;let l=a*this.direction.dot(da.cross(yn));if(l<0||c+l>o)return null;let h=-a*yn.dot(pa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class i{constructor(e,t,n,r,s,a,o,c,l,h,d,u,p,m,_,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,d,u,p,m,_,f)}set(e,t,n,r,s,a,o,c,l,h,d,u,p,m,_,f){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=h,y[10]=d,y[14]=u,y[3]=p,y[7]=m,y[11]=_,y[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/di.setFromMatrixColumn(e,0).length(),s=1/di.setFromMatrixColumn(e,1).length(),a=1/di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=l*h,_=l*d;t[0]=u+_*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,_=o*d;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+m,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(su,e,au)}lookAt(e,t,n){let r=this.elements;return Mt.subVectors(e,t),Mt.lengthSq()===0&&(Mt.z=1),Mt.normalize(),xn.crossVectors(n,Mt),xn.lengthSq()===0&&(Math.abs(n.z)===1?Mt.x+=1e-4:Mt.z+=1e-4,Mt.normalize(),xn.crossVectors(n,Mt)),xn.normalize(),Cr.crossVectors(Mt,xn),r[0]=xn.x,r[4]=Cr.x,r[8]=Mt.x,r[1]=xn.y,r[5]=Cr.y,r[9]=Mt.y,r[2]=xn.z,r[6]=Cr.z,r[10]=Mt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],_=n[6],f=n[10],y=n[14],g=n[3],v=n[7],S=n[11],R=n[15],A=r[0],M=r[4],O=r[8],T=r[12],N=r[1],X=r[5],E=r[9],F=r[13],j=r[2],ne=r[6],oe=r[10],$=r[14],H=r[3],G=r[7],V=r[11],P=r[15];return s[0]=a*A+o*N+c*j+l*H,s[4]=a*M+o*X+c*ne+l*G,s[8]=a*O+o*E+c*oe+l*V,s[12]=a*T+o*F+c*$+l*P,s[1]=h*A+d*N+u*j+p*H,s[5]=h*M+d*X+u*ne+p*G,s[9]=h*O+d*E+u*oe+p*V,s[13]=h*T+d*F+u*$+p*P,s[2]=m*A+_*N+f*j+y*H,s[6]=m*M+_*X+f*ne+y*G,s[10]=m*O+_*E+f*oe+y*V,s[14]=m*T+_*F+f*$+y*P,s[3]=g*A+v*N+S*j+R*H,s[7]=g*M+v*X+S*ne+R*G,s[11]=g*O+v*E+S*oe+R*V,s[15]=g*T+v*F+S*$+R*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*c*d-r*l*d-s*o*u+n*l*u+r*o*p-n*c*p)+e[7]*(+t*c*p-t*l*u+s*a*u-r*a*p+r*l*h-s*c*h)+e[11]*(+t*l*d-t*o*p-s*a*d+n*a*p+s*o*h-n*l*h)+e[15]*(-r*o*h-t*c*d+t*o*u+r*a*d-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],_=e[13],f=e[14],y=e[15],g=d*f*l-_*u*l+_*c*p-o*f*p-d*c*y+o*u*y,v=m*u*l-h*f*l-m*c*p+a*f*p+h*c*y-a*u*y,S=h*_*l-m*d*l+m*o*p-a*_*p-h*o*y+a*d*y,R=m*d*c-h*_*c-m*o*u+a*_*u+h*o*f-a*d*f,A=t*g+n*v+r*S+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/A;return e[0]=g*M,e[1]=(_*u*s-d*f*s-_*r*p+n*f*p+d*r*y-n*u*y)*M,e[2]=(o*f*s-_*c*s+_*r*l-n*f*l-o*r*y+n*c*y)*M,e[3]=(d*c*s-o*u*s-d*r*l+n*u*l+o*r*p-n*c*p)*M,e[4]=v*M,e[5]=(h*f*s-m*u*s+m*r*p-t*f*p-h*r*y+t*u*y)*M,e[6]=(m*c*s-a*f*s-m*r*l+t*f*l+a*r*y-t*c*y)*M,e[7]=(a*u*s-h*c*s+h*r*l-t*u*l-a*r*p+t*c*p)*M,e[8]=S*M,e[9]=(m*d*s-h*_*s-m*n*p+t*_*p+h*n*y-t*d*y)*M,e[10]=(a*_*s-m*o*s+m*n*l-t*_*l-a*n*y+t*o*y)*M,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*p-t*o*p)*M,e[12]=R*M,e[13]=(h*_*r-m*d*r+m*n*u-t*_*u-h*n*f+t*d*f)*M,e[14]=(m*o*r-a*_*r-m*n*c+t*_*c+a*n*f-t*o*f)*M,e[15]=(a*d*r-h*o*r+h*n*c-t*d*c-a*n*u+t*o*u)*M,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,u=s*l,p=s*h,m=s*d,_=a*h,f=a*d,y=o*d,g=c*l,v=c*h,S=c*d,R=n.x,A=n.y,M=n.z;return r[0]=(1-(_+y))*R,r[1]=(p+S)*R,r[2]=(m-v)*R,r[3]=0,r[4]=(p-S)*A,r[5]=(1-(u+y))*A,r[6]=(f+g)*A,r[7]=0,r[8]=(m+v)*M,r[9]=(f-g)*M,r[10]=(1-(u+_))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=di.set(r[0],r[1],r[2]).length(),a=di.set(r[4],r[5],r[6]).length(),o=di.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],kt.copy(this);let c=1/s,l=1/a,h=1/o;return kt.elements[0]*=c,kt.elements[1]*=c,kt.elements[2]*=c,kt.elements[4]*=l,kt.elements[5]*=l,kt.elements[6]*=l,kt.elements[8]*=h,kt.elements[9]*=h,kt.elements[10]*=h,t.setFromRotationMatrix(kt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let c=this.elements,l=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),u=(n+r)/(n-r),p,m;if(o===Ci)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==ss)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(n-r),d=1/(a-s),u=(t+e)*l,p=(n+r)*h,m,_;if(o===Ci)m=(a+s)*d,_=-2*d;else{if(o!==ss)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*d,_=-1*d}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},di=new L,kt=new Ee,su=new L(0,0,0),au=new L(1,1,1),xn=new L,Cr=new L,Mt=new L,Zl=new Ee,Jl=new Kt,hs=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},ou=0,Kl=new L,pi=new Kt,on=new Ee,Pr=new L,Yi=new L,lu=new L,cu=new Kt,$l=new L(1,0,0),Ql=new L(0,1,0),ec=new L(0,0,1),hu={type:"added"},uu={type:"removed"},gt=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new hs,n=new Kt,r=new L(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ae}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.multiply(pi),this}rotateOnWorldAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.premultiply(pi),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(Ql,e)}rotateZ(e){return this.rotateOnAxis(ec,e)}translateOnAxis(e,t){return Kl.copy(e).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(Ql,e)}translateZ(e){return this.translateOnAxis(ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Yi,Pr,this.up):on.lookAt(Pr,Yi,this.up),this.quaternion.setFromRotationMatrix(on),r&&(on.extractRotation(r.matrixWorld),pi.setFromRotationMatrix(on),this.quaternion.premultiply(pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(hu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uu)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,e,lu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,cu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};gt.DEFAULT_UP=new L(0,1,0),gt.DEFAULT_MATRIX_AUTO_UPDATE=!0,gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=new L,ln=new L,fa=new L,cn=new L,fi=new L,mi=new L,tc=new L,ma=new L,ga=new L,va=new L,Lr=!1,jn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ht.subVectors(e,t),r.cross(Ht);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ht.subVectors(r,t),ln.subVectors(n,t),fa.subVectors(e,t);let a=Ht.dot(Ht),o=Ht.dot(ln),c=Ht.dot(fa),l=ln.dot(ln),h=ln.dot(fa),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,m=(a*h-o*c)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cn)!==null&&cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getUV(e,t,n,r,s,a,o,c){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),this.getInterpolation(e,t,n,r,s,a,o,c)}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,cn.x),c.addScaledVector(a,cn.y),c.addScaledVector(o,cn.z),c)}static isFrontFacing(e,t,n,r){return Ht.subVectors(n,t),ln.subVectors(e,t),Ht.cross(ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ht.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),.5*Ht.cross(ln).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;fi.subVectors(r,n),mi.subVectors(s,n),ma.subVectors(e,n);let c=fi.dot(ma),l=mi.dot(ma);if(c<=0&&l<=0)return t.copy(n);ga.subVectors(e,r);let h=fi.dot(ga),d=mi.dot(ga);if(h>=0&&d<=h)return t.copy(r);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(fi,a);va.subVectors(e,s);let p=fi.dot(va),m=mi.dot(va);if(m>=0&&p<=m)return t.copy(s);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(mi,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return tc.subVectors(s,r),o=(d-h)/(d-h+(p-m)),t.copy(r).addScaledVector(tc,o);let y=1/(f+_+u);return a=_*y,o=u*y,t.copy(n).addScaledVector(fi,a).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function _a(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Be.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Be.workingColorSpace){return this.r=e,this.g=t,this.b=n,Be.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Be.workingColorSpace){if(e=Qh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=_a(a,s,e+1/3),this.g=_a(a,s,e),this.b=_a(a,s,e-1/3)}return Be.toWorkingColorSpace(this,r),this}setStyle(e,t=qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qe){let n=Yc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qe){return Be.fromWorkingColorSpace(ht.copy(this),e),65536*Math.round(st(255*ht.r,0,255))+256*Math.round(st(255*ht.g,0,255))+Math.round(st(255*ht.b,0,255))}getHexString(e=qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Be.workingColorSpace){Be.fromWorkingColorSpace(ht.copy(this),t);let n=ht.r,r=ht.g,s=ht.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Be.workingColorSpace){return Be.fromWorkingColorSpace(ht.copy(this),t),e.r=ht.r,e.g=ht.g,e.b=ht.b,e}getStyle(e=qe){Be.fromWorkingColorSpace(ht.copy(this),e);let t=ht.r,n=ht.g,r=ht.b;return e!==qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Ir);let n=ra(Mn.h,Ir.h,t),r=ra(Mn.s,Ir.s,t),s=ra(Mn.l,Ir.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ht=new Re;Re.NAMES=Yc;var du=0,Kn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=1,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Na,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ua&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Li=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bp=pu();function pu(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(8388608&l)==0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Ye=new L,Dr=new he,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ye.fromBufferAttribute(this,t),Ye.applyMatrix3(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ye.fromBufferAttribute(this,t),Ye.applyMatrix4(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ye.fromBufferAttribute(this,t),Ye.applyNormalMatrix(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ye.fromBufferAttribute(this,t),Ye.transformDirection(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}};var ds=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ps=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var be=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}};var fu=0,At=new Ee,ya=new gt,gi=new L,bt=new Pt,Zi=new Pt,nt=new L,Je=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qc(e)?ps:ds)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ae().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return At.makeRotationFromQuaternion(e),this.applyMatrix4(At),this}rotateX(e){return At.makeRotationX(e),this.applyMatrix4(At),this}rotateY(e){return At.makeRotationY(e),this.applyMatrix4(At),this}rotateZ(e){return At.makeRotationZ(e),this.applyMatrix4(At),this}translate(e,t,n){return At.makeTranslation(e,t,n),this.applyMatrix4(At),this}scale(e,t,n){return At.makeScale(e,t,n),this.applyMatrix4(At),this}lookAt(e){return ya.lookAt(e),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new be(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];bt.setFromBufferAttribute(s),this.morphTargetsRelative?(nt.addVectors(this.boundingBox.min,bt.min),this.boundingBox.expandByPoint(nt),nt.addVectors(this.boundingBox.max,bt.max),this.boundingBox.expandByPoint(nt)):(this.boundingBox.expandByPoint(bt.min),this.boundingBox.expandByPoint(bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new L,1/0);if(e){let n=this.boundingSphere.center;if(bt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(nt.addVectors(bt.min,Zi.min),bt.expandByPoint(nt),nt.addVectors(bt.max,Zi.max),bt.expandByPoint(nt)):(bt.expandByPoint(Zi.min),bt.expandByPoint(Zi.max))}bt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)nt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(nt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)nt.fromBufferAttribute(o,l),c&&(gi.fromBufferAttribute(e,l),nt.add(gi)),r=Math.max(r,n.distanceToSquared(nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let N=0;N<o;N++)l[N]=new L,h[N]=new L;let d=new L,u=new L,p=new L,m=new he,_=new he,f=new he,y=new L,g=new L;function v(N,X,E){d.fromArray(r,3*N),u.fromArray(r,3*X),p.fromArray(r,3*E),m.fromArray(a,2*N),_.fromArray(a,2*X),f.fromArray(a,2*E),u.sub(d),p.sub(d),_.sub(m),f.sub(m);let F=1/(_.x*f.y-f.x*_.y);isFinite(F)&&(y.copy(u).multiplyScalar(f.y).addScaledVector(p,-_.y).multiplyScalar(F),g.copy(p).multiplyScalar(_.x).addScaledVector(u,-f.x).multiplyScalar(F),l[N].add(y),l[X].add(y),l[E].add(y),h[N].add(g),h[X].add(g),h[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let N=0,X=S.length;N<X;++N){let E=S[N],F=E.start;for(let j=F,ne=F+E.count;j<ne;j+=3)v(n[j+0],n[j+1],n[j+2])}let R=new L,A=new L,M=new L,O=new L;function T(N){M.fromArray(s,3*N),O.copy(M);let X=l[N];R.copy(X),R.sub(M.multiplyScalar(M.dot(X))).normalize(),A.crossVectors(O,X);let E=A.dot(h[N])<0?-1:1;c[4*N]=R.x,c[4*N+1]=R.y,c[4*N+2]=R.z,c[4*N+3]=E}for(let N=0,X=S.length;N<X;++N){let E=S[N],F=E.start;for(let j=F,ne=F+E.count;j<ne;j+=3)T(n[j+0]),T(n[j+1]),T(n[j+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new L,s=new L,a=new L,o=new L,c=new L,l=new L,h=new L,d=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nt.fromBufferAttribute(e,t),nt.normalize(),e.setXYZ(t,nt.x,nt.y,nt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let _=0,f=c.length;_<f;_++){p=o.isInterleavedBufferAttribute?c[_]*o.data.stride+o.offset:c[_]*h;for(let y=0;y<h;y++)u[m++]=l[p++]}return new Ct(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let u=e(l[h],n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nc=new Ee,kn=new Pi,Ur=new $t,ic=new L,vi=new L,_i=new L,yi=new L,xa=new L,Nr=new L,Or=new he,Fr=new he,Br=new he,rc=new L,sc=new L,ac=new L,zr=new L,kr=new L,Ze=class extends gt{constructor(e=new Je,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Nr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(xa.fromBufferAttribute(d,e),a?Nr.addScaledVector(xa,h):Nr.addScaledVector(xa.sub(t),h))}t.add(Nr)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),kn.copy(e.ray).recast(e.near),Ur.containsPoint(kn.origin)===!1&&(kn.intersectSphere(Ur,ic)===null||kn.origin.distanceToSquared(ic)>(e.far-e.near)**2))return;nc.copy(s).invert(),kn.copy(e.ray).applyMatrix4(nc),n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,kn)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let f=u[m],y=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)r=Hr(this,y,e,n,l,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)r=Hr(this,a,e,n,l,h,d,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let f=u[m],y=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)r=Hr(this,y,e,n,l,h,d,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);m<_;m+=3)r=Hr(this,a,e,n,l,h,d,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Hr(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,vi),i.getVertexPosition(c,_i),i.getVertexPosition(l,yi);let h=(function(d,u,p,m,_,f,y,g){let v;if(v=u.side===yt?m.intersectTriangle(y,f,_,!0,g):m.intersectTriangle(_,f,y,u.side===wn,g),v===null)return null;kr.copy(g),kr.applyMatrix4(d.matrixWorld);let S=p.ray.origin.distanceTo(kr);return S<p.near||S>p.far?null:{distance:S,point:kr.clone(),object:d}})(i,e,t,n,vi,_i,yi,zr);if(h){r&&(Or.fromBufferAttribute(r,o),Fr.fromBufferAttribute(r,c),Br.fromBufferAttribute(r,l),h.uv=jn.getInterpolation(zr,vi,_i,yi,Or,Fr,Br,new he)),s&&(Or.fromBufferAttribute(s,o),Fr.fromBufferAttribute(s,c),Br.fromBufferAttribute(s,l),h.uv1=jn.getInterpolation(zr,vi,_i,yi,Or,Fr,Br,new he),h.uv2=h.uv1),a&&(rc.fromBufferAttribute(a,o),sc.fromBufferAttribute(a,c),ac.fromBufferAttribute(a,l),h.normal=jn.getInterpolation(zr,vi,_i,yi,rc,sc,ac,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};jn.getNormal(vi,_i,yi,d.normal),h.face=d}return h}var Rn=class i extends Je{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;function m(_,f,y,g,v,S,R,A,M,O,T){let N=S/M,X=R/O,E=S/2,F=R/2,j=A/2,ne=M+1,oe=O+1,$=0,H=0,G=new L;for(let V=0;V<oe;V++){let P=V*X-F;for(let W=0;W<ne;W++){let x=W*N-E;G[_]=x*g,G[f]=P*v,G[y]=j,l.push(G.x,G.y,G.z),G[_]=0,G[f]=0,G[y]=A>0?1:-1,h.push(G.x,G.y,G.z),d.push(W/M),d.push(1-V/O),$+=1}}for(let V=0;V<O;V++)for(let P=0;P<M;P++){let W=u+P+ne*V,x=u+P+ne*(V+1),b=u+(P+1)+ne*(V+1),B=u+(P+1)+ne*V;c.push(W,x,B),c.push(x,b,B),H+=6}o.addGroup(p,H,T),p+=H,u+=$}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ft(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let r in n)e[r]=n[r]}return e}function Zc(i){return i.getRenderTarget()===null?i.outputColorSpace:Be.workingColorSpace}var mu={clone:Ii,merge:ft},mn=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ut=class extends sr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ka*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*$r*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ka*Math.atan(Math.tan(.5*$r*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*$r*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xi=-90,Wa=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ut(xi,1,e,t);r.layers=this.layers,this.add(r);let s=new ut(xi,1,e,t);s.layers=this.layers,this.add(s);let a=new ut(xi,1,e,t);a.layers=this.layers,this.add(a);let o=new ut(xi,1,e,t);o.layers=this.layers,this.add(o);let c=new ut(xi,1,e,t);c.layers=this.layers,this.add(c);let l=new ut(xi,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==ss)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fs=class extends Rt{constructor(e,t,n,r,s,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:wi,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&($i("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Jn?qe:Jt),this.texture=new fs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rn(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yt,blending:0});s.uniforms.tEquirect.value=t;let a=new Ze(r,s),o=t.minFilter;return t.minFilter===Qr&&(t.minFilter=Gt),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ma=new L,gu=new L,vu=new Ae,un=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ma.subVectors(n,t).cross(gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ma),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vu.getNormalMatrix(e),r=this.coplanarPoint(Ma).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hn=new $t,Gr=new L,Di=class{constructor(e=new un,t=new un,n=new un,r=new un,s=new un,a=new un){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],h=r[5],d=r[6],u=r[7],p=r[8],m=r[9],_=r[10],f=r[11],y=r[12],g=r[13],v=r[14],S=r[15];if(n[0].setComponents(c-s,u-l,f-p,S-y).normalize(),n[1].setComponents(c+s,u+l,f+p,S+y).normalize(),n[2].setComponents(c+a,u+h,f+m,S+g).normalize(),n[3].setComponents(c-a,u-h,f-m,S-g).normalize(),n[4].setComponents(c-o,u-d,f-_,S-v).normalize(),t===Ci)n[5].setComponents(c+o,u+d,f+_,S+v).normalize();else{if(t!==ss)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,_,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Gr.x=r.normal.x>0?e.max.x:e.min.x,Gr.y=r.normal.y>0?e.max.y:e.min.y,Gr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jc(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function _u(i,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),n.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let s=n.get(r);s&&(i.deleteBuffer(s.buffer),n.delete(r))},update:function(r,s){if(r.isGLBufferAttribute){let o=n.get(r);return void((!o||o.version<r.version)&&n.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let a=n.get(r);if(a===void 0)n.set(r,(function(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer(),p;if(i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=i.HALF_FLOAT}else p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);p=i.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}})(r,s));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,d=c._updateRange,u=c.updateRanges;if(i.bindBuffer(l,o),d.count===-1&&u.length===0&&i.bufferSubData(l,0,h),u.length!==0){for(let p=0,m=u.length;p<m;p++){let _=u[p];t?i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count):i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h.subarray(_.start,_.start+_.count))}c.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):i.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()})(a.buffer,r,s),a.version=r.version}}}}var Ui=class i extends Je{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,d=e/o,u=t/c,p=[],m=[],_=[],f=[];for(let y=0;y<h;y++){let g=y*u-a;for(let v=0;v<l;v++){let S=v*d-s;m.push(S,-g,0),_.push(0,0,1),f.push(v/o),f.push(1-y/c)}}for(let y=0;y<c;y++)for(let g=0;g<o;g++){let v=g+l*y,S=g+l*(y+1),R=g+1+l*(y+1),A=g+1+l*y;p.push(v,S,A),p.push(S,R,A)}this.setIndex(p),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Se={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},de={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Yt={basic:{uniforms:ft([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:ft([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Re(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:ft([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:ft([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:ft([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Re(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:ft([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:ft([de.points,de.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:ft([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:ft([de.common,de.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:ft([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:ft([de.sprite,de.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:ft([de.common,de.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:ft([de.lights,de.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Yt.physical={uniforms:ft([Yt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var Vr={r:0,b:0,g:0};function yu(i,e,t,n,r,s,a){let o=new Re(0),c,l,h=s===!0?0:1,d=null,u=0,p=null;function m(_,f){_.getRGB(Vr,Zc(i)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(_,f=1){o.set(_),h=f,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,m(o,h)},render:function(_,f){let y=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g===null?m(o,h):g&&g.isColor&&(m(g,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Is)?(l===void 0&&(l=new Ze(new Rn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Ii(Yt.backgroundCube.uniforms),vertexShader:Yt.backgroundCube.vertexShader,fragmentShader:Yt.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=Be.getTransfer(g.colorSpace)!==ke,d===g&&u===g.version&&p===i.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ze(new Ui(2,2),new mn({name:"BackgroundMaterial",uniforms:Ii(Yt.background.uniforms),vertexShader:Yt.background.vertexShader,fragmentShader:Yt.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Be.getTransfer(g.colorSpace)!==ke,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===i.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}}}function xu(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=p(null),l=c,h=!1;function d(R){return n.isWebGL2?i.bindVertexArray(R):s.bindVertexArrayOES(R)}function u(R){return n.isWebGL2?i.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function p(R){let A=[],M=[],O=[];for(let T=0;T<r;T++)A[T]=0,M[T]=0,O[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:M,attributeDivisors:O,object:R,attributes:{},index:null}}function m(){let R=l.newAttributes;for(let A=0,M=R.length;A<M;A++)R[A]=0}function _(R){f(R,0)}function f(R,A){let M=l.newAttributes,O=l.enabledAttributes,T=l.attributeDivisors;M[R]=1,O[R]===0&&(i.enableVertexAttribArray(R),O[R]=1),T[R]!==A&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,A),T[R]=A)}function y(){let R=l.newAttributes,A=l.enabledAttributes;for(let M=0,O=A.length;M<O;M++)A[M]!==R[M]&&(i.disableVertexAttribArray(M),A[M]=0)}function g(R,A,M,O,T,N,X){X===!0?i.vertexAttribIPointer(R,A,M,T,N):i.vertexAttribPointer(R,A,M,O,T,N)}function v(){S(),h=!0,l!==c&&(l=c,d(l.object))}function S(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(R,A,M,O,T){let N=!1;if(a){let X=(function(E,F,j){let ne=j.wireframe===!0,oe=o[E.id];oe===void 0&&(oe={},o[E.id]=oe);let $=oe[F.id];$===void 0&&($={},oe[F.id]=$);let H=$[ne];return H===void 0&&(H=p(n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()),$[ne]=H),H})(O,M,A);l!==X&&(l=X,d(l.object)),N=(function(E,F,j,ne){let oe=l.attributes,$=F.attributes,H=0,G=j.getAttributes();for(let V in G)if(G[V].location>=0){let P=oe[V],W=$[V];if(W===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),P===void 0||P.attribute!==W||W&&P.data!==W.data)return!0;H++}return l.attributesNum!==H||l.index!==ne})(R,O,M,T),N&&(function(E,F,j,ne){let oe={},$=F.attributes,H=0,G=j.getAttributes();for(let V in G)if(G[V].location>=0){let P=$[V];P===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(P=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(P=E.instanceColor));let W={};W.attribute=P,P&&P.data&&(W.data=P.data),oe[V]=W,H++}l.attributes=oe,l.attributesNum=H,l.index=ne})(R,O,M,T)}else{let X=A.wireframe===!0;l.geometry===O.id&&l.program===M.id&&l.wireframe===X||(l.geometry=O.id,l.program=M.id,l.wireframe=X,N=!0)}T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,(function(X,E,F,j){if(n.isWebGL2===!1&&(X.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let ne=j.attributes,oe=F.getAttributes(),$=E.defaultAttributeValues;for(let H in oe){let G=oe[H];if(G.location>=0){let V=ne[H];if(V===void 0&&(H==="instanceMatrix"&&X.instanceMatrix&&(V=X.instanceMatrix),H==="instanceColor"&&X.instanceColor&&(V=X.instanceColor)),V!==void 0){let P=V.normalized,W=V.itemSize,x=t.get(V);if(x===void 0)continue;let b=x.buffer,B=x.type,q=x.bytesPerElement,z=n.isWebGL2===!0&&(B===i.INT||B===i.UNSIGNED_INT||V.gpuType===zc);if(V.isInterleavedBufferAttribute){let Q=V.data,I=Q.stride,U=V.offset;if(Q.isInstancedInterleavedBuffer){for(let k=0;k<G.locationSize;k++)f(G.location+k,Q.meshPerAttribute);X.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let k=0;k<G.locationSize;k++)_(G.location+k);i.bindBuffer(i.ARRAY_BUFFER,b);for(let k=0;k<G.locationSize;k++)g(G.location+k,W/G.locationSize,B,P,I*q,(U+W/G.locationSize*k)*q,z)}else{if(V.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)f(G.location+Q,V.meshPerAttribute);X.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<G.locationSize;Q++)_(G.location+Q);i.bindBuffer(i.ARRAY_BUFFER,b);for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q,W/G.locationSize,B,P,W*q,W/G.locationSize*Q*q,z)}}else if($!==void 0){let P=$[H];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(G.location,P);break;case 3:i.vertexAttrib3fv(G.location,P);break;case 4:i.vertexAttrib4fv(G.location,P);break;default:i.vertexAttrib1fv(G.location,P)}}}}y()})(R,A,M,O),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))},reset:v,resetDefaultState:S,dispose:function(){v();for(let R in o){let A=o[R];for(let M in A){let O=A[M];for(let T in O)u(O[T].object),delete O[T];delete A[M]}delete o[R]}},releaseStatesOfGeometry:function(R){if(o[R.id]===void 0)return;let A=o[R.id];for(let M in A){let O=A[M];for(let T in O)u(O[T].object),delete O[T];delete A[M]}delete o[R.id]},releaseStatesOfProgram:function(R){for(let A in o){let M=o[A];if(M[R.id]===void 0)continue;let O=M[R.id];for(let T in O)u(O[T].object),delete O[T];delete M[R.id]}},initAttributes:m,enableAttribute:_,disableUnusedAttributes:y}}function Mu(i,e,t,n){let r=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){i.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(r)l=i,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](s,a,o,c),t.update(o,s,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(s,a,0,o,0,c);let h=0;for(let d=0;d<c;d++)h+=o[d];t.update(h,s,1)}}}function bu(i,e,t){let n;function r(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=s||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,v=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:g&&v,maxSamples:s?i.getParameter(i.MAX_SAMPLES):0}}function Su(i){let e=this,t=null,n=0,r=!1,s=!1,a=new un,o=new Ae,c={value:null,needsUpdate:!1};function l(h,d,u,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=c.value,p!==!0||_===null){let f=u+4*m,y=d.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<f)&&(_=new Float32Array(f));for(let g=0,v=u;g!==m;++g,v+=4)a.copy(h[g]).applyMatrix4(y,o),a.normal.toArray(_,v),_[v+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||r;return r=d,n=h.length,u},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=i.get(h);if(!r||p===null||p.length===0||s&&!_)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let y=s?0:n,g=4*y,v=f.clippingState||null;c.value=v,v=l(p,d,g,u);for(let S=0;S!==g;++S)v[S]=t[S];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}}}function Tu(i){let e=new WeakMap;function t(r,s){return s===Oa?r.mapping=wi:s===Fa&&(r.mapping=Ai),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Oa||s===Fa){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Xa(a.height/2);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ms=class extends sr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oc=[.125,.215,.35,.446,.526,.582],Ji=20,ba=new ms,lc=new Re,Sa=null,Ta=0,Ea=0,Gn=(1+Math.sqrt(5))/2,Mi=1/Gn,cc=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Gn,Mi),new L(0,Gn,-Mi),new L(Mi,0,Gn),new L(-Mi,0,Gn),new L(Gn,Mi,0),new L(-Gn,Mi,0)],gs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Sa=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sa,Ta,Ea),e.scissorTest=!1,Wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wi||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sa=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:rr,format:Zt,colorSpace:pn,depthBuffer:!1},r=hc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,d=a-4+1+oc.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);c.push(p);let m=1/p;u>a-4?m=oc[u-a+4-1]:u===0&&(m=0),l.push(m);let _=1/(p-2),f=-_,y=1+_,g=[f,f,y,f,y,y,f,f,y,y,f,y],v=6,S=6,R=3,A=2,M=1,O=new Float32Array(R*S*v),T=new Float32Array(A*S*v),N=new Float32Array(M*S*v);for(let E=0;E<v;E++){let F=E%3*2/3-1,j=E>2?0:-1,ne=[F,j,0,F+2/3,j,0,F+2/3,j+1,0,F,j,0,F+2/3,j+1,0,F,j+1,0];O.set(ne,R*S*E),T.set(g,A*S*E);let oe=[E,E,E,E,E,E];N.set(oe,M*S*E)}let X=new Je;X.setAttribute("position",new Ct(O,R)),X.setAttribute("uv",new Ct(T,A)),X.setAttribute("faceIndex",new Ct(N,M)),o.push(X),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Ji),h=new L(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,ba)}_sceneToCubeUV(e,t,n,r){let s=new ut(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(lc),c.toneMapping=Tn,c.autoClear=!1;let d=new Li({name:"PMREM.Background",side:yt,depthWrite:!1,depthTest:!1}),u=new Ze(new Rn,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(lc),p=!0);for(let _=0;_<6;_++){let f=_%3;f===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):f===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let y=this._cubeSize;Wr(r,f*y,_>2?y:0,y,y),c.setRenderTarget(r),p&&c.render(u,s),c.render(e,s)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===wi||e.mapping===Ai;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uc());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Wr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,ba)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cc[(r-1)%cc.length];this._blur(e,r-1,r,s,a)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ze(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,m=s/p,_=isFinite(s)?1+Math.floor(3*m):Ji;_>Ji&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],y=0;for(let S=0;S<Ji;++S){let R=S/m,A=Math.exp(-R*R/2);f.push(A),S===0?y+=A:S<_&&(y+=2*A)}for(let S=0;S<f.length;S++)f[S]=f[S]/y;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-n;let v=this._sizeLods[r];Wr(t,3*v*(r>g-4?r-g+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(h,ba)}};function hc(i,e,t){let n=new fn(i,e,t);return n.texture.mapping=Is,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function uc(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dc(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ko(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Eu(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Oa||s===Fa,o=s===wi||s===Ai;if(a||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let c=e.get(r);return t===null&&(t=new gs(i)),c=a?t.fromEquirectangular(r,c):t.fromCubemap(r,c),e.set(r,c),c.texture}if(e.has(r))return e.get(r).texture;{let c=r.image;if(a&&c&&c.height>0||o&&c&&(function(l){let h=0,d=6;for(let u=0;u<d;u++)l[u]!==void 0&&h++;return h===d})(c)){t===null&&(t=new gs(i));let l=a?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,l),r.addEventListener("dispose",n),l.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function wu(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Au(i,e,t,n){let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);for(let d in l.morphAttributes){let u=l.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}l.removeEventListener("dispose",a),delete r[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let _=h.array;u=h.version;for(let f=0,y=_.length;f<y;f+=3){let g=_[f+0],v=_[f+1],S=_[f+2];l.push(g,v,v,S,S,g)}}else{if(d===void 0)return;{let _=d.array;u=d.version;for(let f=0,y=_.length/3-1;f<y;f+=3){let g=f+0,v=f+1,S=f+2;l.push(g,v,v,S,S,g)}}}let p=new(qc(l)?ps:ds)(l,1);p.version=u;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",a),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)e.update(l[d],i.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let u=h[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Ru(i,e,t,n){let r=n.isWebGL2,s,a,o;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){i.drawElements(s,l,a,c*o),t.update(l,s,1)},this.renderInstances=function(c,l,h){if(h===0)return;let d,u;if(r)d=i,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](s,l,a,c*o,h),t.update(l,s,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(c[u]/o,l[u]);else{d.multiDrawElementsWEBGL(s,l,0,a,c,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,s,1)}}}function Cu(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Pu(i,e){return i[0]-e[0]}function Lu(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Iu(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,a=new ze,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=u!==void 0?u.length:0,m=s.get(l);if(m===void 0||m.count!==p){let F=function(){X.dispose(),s.delete(l),l.removeEventListener("dispose",F)};m!==void 0&&m.texture.dispose();let y=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,S=l.morphAttributes.position||[],R=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],M=0;y===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let O=l.attributes.position.count*M,T=1;O>e.maxTextureSize&&(T=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);let N=new Float32Array(O*T*4*p),X=new cs(N,O,T,p);X.type=Sn,X.needsUpdate=!0;let E=4*M;for(let j=0;j<p;j++){let ne=S[j],oe=R[j],$=A[j],H=O*T*4*j;for(let G=0;G<ne.count;G++){let V=G*E;y===!0&&(a.fromBufferAttribute(ne,G),N[H+V+0]=a.x,N[H+V+1]=a.y,N[H+V+2]=a.z,N[H+V+3]=0),g===!0&&(a.fromBufferAttribute(oe,G),N[H+V+4]=a.x,N[H+V+5]=a.y,N[H+V+6]=a.z,N[H+V+7]=0),v===!0&&(a.fromBufferAttribute($,G),N[H+V+8]=a.x,N[H+V+9]=a.y,N[H+V+10]=a.z,N[H+V+11]=$.itemSize===4?a.w:1)}}m={count:p,texture:X,size:new he(O,T)},s.set(l,m),l.addEventListener("dispose",F)}let _=0;for(let y=0;y<d.length;y++)_+=d[y];let f=l.morphTargetsRelative?1:1-_;h.getUniforms().setValue(i,"morphTargetBaseInfluence",f),h.getUniforms().setValue(i,"morphTargetInfluences",d),h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{let u=d===void 0?0:d.length,p=n[l.id];if(p===void 0||p.length!==u){p=[];for(let g=0;g<u;g++)p[g]=[g,0];n[l.id]=p}for(let g=0;g<u;g++){let v=p[g];v[0]=g,v[1]=d[g]}p.sort(Lu);for(let g=0;g<8;g++)g<u&&p[g][1]?(o[g][0]=p[g][0],o[g][1]=p[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(Pu);let m=l.morphAttributes.position,_=l.morphAttributes.normal,f=0;for(let g=0;g<8;g++){let v=o[g],S=v[0],R=v[1];S!==Number.MAX_SAFE_INTEGER&&R?(m&&l.getAttribute("morphTarget"+g)!==m[S]&&l.setAttribute("morphTarget"+g,m[S]),_&&l.getAttribute("morphNormal"+g)!==_[S]&&l.setAttribute("morphNormal"+g,_[S]),r[g]=R,f+=R):(m&&l.hasAttribute("morphTarget"+g)===!0&&l.deleteAttribute("morphTarget"+g),_&&l.hasAttribute("morphNormal"+g)===!0&&l.deleteAttribute("morphNormal"+g),r[g]=0)}let y=l.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}}}function Du(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var vs=class extends Rt{constructor(e,t,n,r,s,a,o,c,l,h){if((h=h!==void 0?h:Zn)!==Zn&&h!==Ri)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zn&&(n=bn),n===void 0&&h===Ri&&(n=Yn),super(null,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mt,this.minFilter=c!==void 0?c:mt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kc=new Rt,$c=new vs(1,1);$c.compareFunction=515;var Qc=new cs,eh=new Va,th=new fs,pc=[],fc=[],mc=new Float32Array(16),gc=new Float32Array(9),vc=new Float32Array(4);function Bi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=pc[r];if(s===void 0&&(s=new Float32Array(r),pc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Qe(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Us(i,e){let t=fc[e];t===void 0&&(t=new Int32Array(e),fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Uu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Nu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qe(t,e))return;i.uniform2fv(this.addr,e),et(t,e)}}function Ou(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qe(t,e))return;i.uniform3fv(this.addr,e),et(t,e)}}function Fu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qe(t,e))return;i.uniform4fv(this.addr,e),et(t,e)}}function Bu(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qe(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),et(t,e)}else{if(Qe(t,n))return;vc.set(n),i.uniformMatrix2fv(this.addr,!1,vc),et(t,n)}}function zu(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qe(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),et(t,e)}else{if(Qe(t,n))return;gc.set(n),i.uniformMatrix3fv(this.addr,!1,gc),et(t,n)}}function ku(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qe(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),et(t,e)}else{if(Qe(t,n))return;mc.set(n),i.uniformMatrix4fv(this.addr,!1,mc),et(t,n)}}function Hu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qe(t,e))return;i.uniform2iv(this.addr,e),et(t,e)}}function Vu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qe(t,e))return;i.uniform3iv(this.addr,e),et(t,e)}}function Wu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qe(t,e))return;i.uniform4iv(this.addr,e),et(t,e)}}function Xu(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ju(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qe(t,e))return;i.uniform2uiv(this.addr,e),et(t,e)}}function qu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qe(t,e))return;i.uniform3uiv(this.addr,e),et(t,e)}}function Yu(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qe(t,e))return;i.uniform4uiv(this.addr,e),et(t,e)}}function Zu(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?$c:Kc;t.setTexture2D(e||s,r)}function Ju(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||eh,r)}function Ku(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||th,r)}function $u(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Qc,r)}function Qu(i,e){i.uniform1fv(this.addr,e)}function ed(i,e){let t=Bi(e,this.size,2);i.uniform2fv(this.addr,t)}function td(i,e){let t=Bi(e,this.size,3);i.uniform3fv(this.addr,t)}function nd(i,e){let t=Bi(e,this.size,4);i.uniform4fv(this.addr,t)}function id(i,e){let t=Bi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rd(i,e){let t=Bi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sd(i,e){let t=Bi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ad(i,e){i.uniform1iv(this.addr,e)}function od(i,e){i.uniform2iv(this.addr,e)}function ld(i,e){i.uniform3iv(this.addr,e)}function cd(i,e){i.uniform4iv(this.addr,e)}function hd(i,e){i.uniform1uiv(this.addr,e)}function ud(i,e){i.uniform2uiv(this.addr,e)}function dd(i,e){i.uniform3uiv(this.addr,e)}function pd(i,e){i.uniform4uiv(this.addr,e)}function fd(i,e,t){let n=this.cache,r=e.length,s=Us(t,r);Qe(n,s)||(i.uniform1iv(this.addr,s),et(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Kc,s[a])}function md(i,e,t){let n=this.cache,r=e.length,s=Us(t,r);Qe(n,s)||(i.uniform1iv(this.addr,s),et(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||eh,s[a])}function gd(i,e,t){let n=this.cache,r=e.length,s=Us(t,r);Qe(n,s)||(i.uniform1iv(this.addr,s),et(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||th,s[a])}function vd(i,e,t){let n=this.cache,r=e.length,s=Us(t,r);Qe(n,s)||(i.uniform1iv(this.addr,s),et(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Qc,s[a])}var ja=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Uu;case 35664:return Nu;case 35665:return Ou;case 35666:return Fu;case 35674:return Bu;case 35675:return zu;case 35676:return ku;case 5124:case 35670:return Hu;case 35667:case 35671:return Gu;case 35668:case 35672:return Vu;case 35669:case 35673:return Wu;case 5125:return Xu;case 36294:return ju;case 36295:return qu;case 36296:return Yu;case 35678:case 36198:case 36298:case 36306:case 35682:return Zu;case 35679:case 36299:case 36307:return Ju;case 35680:case 36300:case 36308:case 36293:return Ku;case 36289:case 36303:case 36311:case 36292:return $u}})(t.type)}},qa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Qu;case 35664:return ed;case 35665:return td;case 35666:return nd;case 35674:return id;case 35675:return rd;case 35676:return sd;case 5124:case 35670:return ad;case 35667:case 35671:return od;case 35668:case 35672:return ld;case 35669:case 35673:return cd;case 5125:return hd;case 36294:return ud;case 36295:return dd;case 36296:return pd;case 35678:case 36198:case 36298:case 36306:case 35682:return fd;case 35679:case 36299:case 36307:return md;case 35680:case 36300:case 36308:case 36293:return gd;case 36289:case 36303:case 36311:case 36292:return vd}})(t.type)}},Ya=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},wa=/(\w+)(\])?(\[|\.)?/g;function _c(i,e){i.seq.push(e),i.map[e.id]=e}function _d(i,e,t){let n=i.name,r=n.length;for(wa.lastIndex=0;;){let s=wa.exec(n),a=wa.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){_c(t,l===void 0?new ja(o,i,e):new qa(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Ya(o),_c(t,h)),t=h}}}var Ei=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);_d(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function yc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yd=37297,xd=0;function xc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Md(i,e){let t=(function(n){let r=Be.getPrimaries(Be.workingColorSpace),s=Be.getPrimaries(n),a;switch(r===s?a="":r===rs&&s===is?a="LinearDisplayP3ToLinearSRGB":r===is&&s===rs&&(a="LinearSRGBToLinearDisplayP3"),n){case pn:case Ds:return[a,"LinearTransferOETF"];case qe:case zo:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function bd(i,e){let t;switch(e){case qh:t="Linear";break;case Yh:t="Reinhard";break;case Zh:t="OptimizedCineon";break;case Fo:t="ACESFilmic";break;case Kh:t="AgX";break;case Jh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function bi(i){return i!==""}function Mc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(i){return i.replace(Sd,Ed)}var Td=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ed(i,e){let t=Se[e];if(t===void 0){let n=Td.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Za(t)}var wd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(i){return i.replace(wd,Ad)}function Ad(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rd(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(E){let F="SHADOWMAP_TYPE_BASIC";return E.shadowMapType===Ls?F="SHADOWMAP_TYPE_PCF":E.shadowMapType===Oo?F="SHADOWMAP_TYPE_PCF_SOFT":E.shadowMapType===hn&&(F="SHADOWMAP_TYPE_VSM"),F})(t),l=(function(E){let F="ENVMAP_TYPE_CUBE";if(E.envMap)switch(E.envMapMode){case wi:case Ai:F="ENVMAP_TYPE_CUBE";break;case Is:F="ENVMAP_TYPE_CUBE_UV"}return F})(t),h=(function(E){let F="ENVMAP_MODE_REFLECTION";return E.envMap&&E.envMapMode===Ai&&(F="ENVMAP_MODE_REFRACTION"),F})(t),d=(function(E){let F="ENVMAP_BLENDING_NONE";if(E.envMap)switch(E.combine){case Fc:F="ENVMAP_BLENDING_MULTIPLY";break;case Xh:F="ENVMAP_BLENDING_MIX";break;case jh:F="ENVMAP_BLENDING_ADD"}return F})(t),u=(function(E){let F=E.envMapCubeUVHeight;if(F===null)return null;let j=Math.log2(F)-2,ne=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:ne,maxMip:j}})(t),p=t.isWebGL2?"":(function(E){return[E.extensionDerivatives||E.envMapCubeUVHeight||E.bumpMap||E.normalMapTangentSpace||E.clearcoatNormalMap||E.flatShading||E.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(E.extensionFragDepth||E.logarithmicDepthBuffer)&&E.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",E.extensionDrawBuffers&&E.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(E.extensionShaderTextureLOD||E.envMap||E.transmission)&&E.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(bi).join(`
`)})(t),m=(function(E){return[E.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(bi).join(`
`)})(t),_=(function(E){let F=[];for(let j in E){let ne=E[j];ne!==!1&&F.push("#define "+j+" "+ne)}return F.join(`
`)})(s),f=r.createProgram(),y,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bi).join(`
`),y.length>0&&(y+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bi).join(`
`),g.length>0&&(g+=`
`)):(y=[Tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bi).join(`
`),g=[p,Tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?Se.tonemapping_pars_fragment:"",t.toneMapping!==Tn?bd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Md("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bi).join(`
`)),a=Za(a),a=Mc(a,t),a=bc(a,t),o=Za(o),o=Mc(o,t),o=bc(o,t),a=Sc(a),o=Sc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=v+y+a,R=v+g+o,A=yc(r,r.VERTEX_SHADER,S),M=yc(r,r.FRAGMENT_SHADER,R);function O(E){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(f).trim(),j=r.getShaderInfoLog(A).trim(),ne=r.getShaderInfoLog(M).trim(),oe=!0,$=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,f,A,M);else{let H=xc(r,A,"vertex"),G=xc(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Program Info Log: `+F+`
`+H+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):j!==""&&ne!==""||($=!1);$&&(E.diagnostics={runnable:oe,programLog:F,vertexShader:{log:j,prefix:y},fragmentShader:{log:ne,prefix:g}})}r.deleteShader(A),r.deleteShader(M),T=new Ei(r,f),N=(function(F,j){let ne={},oe=F.getProgramParameter(j,F.ACTIVE_ATTRIBUTES);for(let $=0;$<oe;$++){let H=F.getActiveAttrib(j,$),G=H.name,V=1;H.type===F.FLOAT_MAT2&&(V=2),H.type===F.FLOAT_MAT3&&(V=3),H.type===F.FLOAT_MAT4&&(V=4),ne[G]={type:H.type,location:F.getAttribLocation(j,G),locationSize:V}}return ne})(r,f)}let T,N;r.attachShader(f,A),r.attachShader(f,M),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f),this.getUniforms=function(){return T===void 0&&O(this),T},this.getAttributes=function(){return N===void 0&&O(this),N};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=r.getProgramParameter(f,yd)),X},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xd++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=A,this.fragmentShader=M,this}var Cd=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ka(e),t.set(e,n)),n}},Ka=class{constructor(e){this.id=Cd++,this.code=e,this.usedTimes=0}};function Pd(i,e,t,n,r,s,a){let o=new us,c=new Ja,l=[],h=r.isWebGL2,d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,y,g,v,S){let R=v.fog,A=S.geometry,M=f.isMeshStandardMaterial?v.environment:null,O=(f.isMeshStandardMaterial?t:e).get(f.envMap||M),T=O&&O.mapping===Is?O.image.height:null,N=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let X=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,E=X!==void 0?X.length:0,F,j,ne,oe,$=0;if(A.morphAttributes.position!==void 0&&($=1),A.morphAttributes.normal!==void 0&&($=2),A.morphAttributes.color!==void 0&&($=3),N){let ot=Yt[N];F=ot.vertexShader,j=ot.fragmentShader}else F=f.vertexShader,j=f.fragmentShader,c.update(f),ne=c.getVertexShaderID(f),oe=c.getFragmentShaderID(f);let H=i.getRenderTarget(),G=S.isInstancedMesh===!0,V=S.isBatchedMesh===!0,P=!!f.map,W=!!f.matcap,x=!!O,b=!!f.aoMap,B=!!f.lightMap,q=!!f.bumpMap,z=!!f.normalMap,Q=!!f.displacementMap,I=!!f.emissiveMap,U=!!f.metalnessMap,k=!!f.roughnessMap,Y=f.anisotropy>0,K=f.clearcoat>0,w=f.iridescence>0,se=f.sheen>0,J=f.transmission>0,Z=Y&&!!f.anisotropyMap,ae=K&&!!f.clearcoatMap,ue=K&&!!f.clearcoatNormalMap,fe=K&&!!f.clearcoatRoughnessMap,me=w&&!!f.iridescenceMap,Me=w&&!!f.iridescenceThicknessMap,ge=se&&!!f.sheenColorMap,ve=se&&!!f.sheenRoughnessMap,Te=!!f.specularMap,tt=!!f.specularColorMap,_e=!!f.specularIntensityMap,Ue=J&&!!f.transmissionMap,Pe=J&&!!f.thicknessMap,vr=!!f.gradientMap,si=!!f.alphaMap,_r=f.alphaTest>0,Tt=!!f.alphaHash,xt=!!f.extensions,ai=!!A.attributes.uv1,te=!!A.attributes.uv2,yr=!!A.attributes.uv3,Gi=Tn;return f.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Gi=i.toneMapping)),{isWebGL2:h,shaderID:N,shaderType:f.type,shaderName:f.name,vertexShader:F,fragmentShader:j,defines:f.defines,customVertexShaderID:ne,customFragmentShaderID:oe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:V,instancing:G,instancingColor:G&&S.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pn,map:P,matcap:W,envMap:x,envMapMode:x&&O.mapping,envMapCubeUVHeight:T,aoMap:b,lightMap:B,bumpMap:q,normalMap:z,displacementMap:u&&Q,emissiveMap:I,normalMapObjectSpace:z&&f.normalMapType===1,normalMapTangentSpace:z&&f.normalMapType===0,metalnessMap:U,roughnessMap:k,anisotropy:Y,anisotropyMap:Z,clearcoat:K,clearcoatMap:ae,clearcoatNormalMap:ue,clearcoatRoughnessMap:fe,iridescence:w,iridescenceMap:me,iridescenceThicknessMap:Me,sheen:se,sheenColorMap:ge,sheenRoughnessMap:ve,specularMap:Te,specularColorMap:tt,specularIntensityMap:_e,transmission:J,transmissionMap:Ue,thicknessMap:Pe,gradientMap:vr,opaque:f.transparent===!1&&f.blending===1,alphaMap:si,alphaTest:_r,alphaHash:Tt,combine:f.combine,mapUv:P&&_(f.map.channel),aoMapUv:b&&_(f.aoMap.channel),lightMapUv:B&&_(f.lightMap.channel),bumpMapUv:q&&_(f.bumpMap.channel),normalMapUv:z&&_(f.normalMap.channel),displacementMapUv:Q&&_(f.displacementMap.channel),emissiveMapUv:I&&_(f.emissiveMap.channel),metalnessMapUv:U&&_(f.metalnessMap.channel),roughnessMapUv:k&&_(f.roughnessMap.channel),anisotropyMapUv:Z&&_(f.anisotropyMap.channel),clearcoatMapUv:ae&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(f.sheenRoughnessMap.channel),specularMapUv:Te&&_(f.specularMap.channel),specularColorMapUv:tt&&_(f.specularColorMap.channel),specularIntensityMapUv:_e&&_(f.specularIntensityMap.channel),transmissionMapUv:Ue&&_(f.transmissionMap.channel),thicknessMapUv:Pe&&_(f.thicknessMap.channel),alphaMapUv:si&&_(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(z||Y),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,vertexUv1s:ai,vertexUv2s:te,vertexUv3s:yr,pointsUvs:S.isPoints===!0&&!!A.attributes.uv&&(P||si),fog:!!R,useFog:f.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:S.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:$,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gi,useLegacyLights:i._useLegacyLights,decodeVideoTexture:P&&f.map.isVideoTexture===!0&&Be.getTransfer(f.map.colorSpace)===ke,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===yt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:xt&&f.extensions.derivatives===!0,extensionFragDepth:xt&&f.extensions.fragDepth===!0,extensionDrawBuffers:xt&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)y.push(g),y.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)})(y,f),(function(g,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),g.push(o.mask)})(y,f),y.push(i.outputColorSpace)),y.push(f.customProgramCacheKey),y.join()},getUniforms:function(f){let y=m[f.type],g;if(y){let v=Yt[y];g=mu.clone(v.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,y){let g;for(let v=0,S=l.length;v<S;v++){let R=l[v];if(R.cacheKey===y){g=R,++g.usedTimes;break}}return g===void 0&&(g=new Rd(i,y,f,s),l.push(g)),g},releaseProgram:function(f){if(--f.usedTimes==0){let y=l.indexOf(f);l[y]=l[l.length-1],l.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:l,dispose:function(){c.dispose()}}}function Ld(){let i=new WeakMap;return{get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ec(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wc(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,c,l,h,d){let u=i[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},i[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,c,l,h,d){let u=s(a,o,c,l,h,d);c.transmission>0?n.push(u):c.transparent===!0?r.push(u):t.push(u)},unshift:function(a,o,c,l,h,d){let u=s(a,o,c,l,h,d);c.transmission>0?n.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=i.length;a<o;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Id),n.length>1&&n.sort(o||Ec),r.length>1&&r.sort(o||Ec)}}}function Dd(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new wc,i.set(e,[r])):t>=n.length?(r=new wc,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function Ud(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Re};break;case"SpotLight":t={position:new L,direction:new L,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new L,halfWidth:new L,halfHeight:new L}}return i[e.id]=t,t}}}var Nd=0;function Od(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fd(i,e){let t=new Ud,n=(function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new L);let s=new L,a=new Ee,o=new Ee;return{setup:function(c,l){let h=0,d=0,u=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let p=0,m=0,_=0,f=0,y=0,g=0,v=0,S=0,R=0,A=0,M=0;c.sort(Od);let O=l===!0?Math.PI:1;for(let N=0,X=c.length;N<X;N++){let E=c[N],F=E.color,j=E.intensity,ne=E.distance,oe=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=F.r*j*O,d+=F.g*j*O,u+=F.b*j*O;else if(E.isLightProbe){for(let $=0;$<9;$++)r.probe[$].addScaledVector(E.sh.coefficients[$],j);M++}else if(E.isDirectionalLight){let $=t.get(E);if($.color.copy(E.color).multiplyScalar(E.intensity*O),E.castShadow){let H=E.shadow,G=n.get(E);G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,r.directionalShadow[p]=G,r.directionalShadowMap[p]=oe,r.directionalShadowMatrix[p]=E.shadow.matrix,g++}r.directional[p]=$,p++}else if(E.isSpotLight){let $=t.get(E);$.position.setFromMatrixPosition(E.matrixWorld),$.color.copy(F).multiplyScalar(j*O),$.distance=ne,$.coneCos=Math.cos(E.angle),$.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),$.decay=E.decay,r.spot[_]=$;let H=E.shadow;if(E.map&&(r.spotLightMap[R]=E.map,R++,H.updateMatrices(E),E.castShadow&&A++),r.spotLightMatrix[_]=H.matrix,E.castShadow){let G=n.get(E);G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,r.spotShadow[_]=G,r.spotShadowMap[_]=oe,S++}_++}else if(E.isRectAreaLight){let $=t.get(E);$.color.copy(F).multiplyScalar(j),$.halfWidth.set(.5*E.width,0,0),$.halfHeight.set(0,.5*E.height,0),r.rectArea[f]=$,f++}else if(E.isPointLight){let $=t.get(E);if($.color.copy(E.color).multiplyScalar(E.intensity*O),$.distance=E.distance,$.decay=E.decay,E.castShadow){let H=E.shadow,G=n.get(E);G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,r.pointShadow[m]=G,r.pointShadowMap[m]=oe,r.pointShadowMatrix[m]=E.shadow.matrix,v++}r.point[m]=$,m++}else if(E.isHemisphereLight){let $=t.get(E);$.skyColor.copy(E.color).multiplyScalar(j*O),$.groundColor.copy(E.groundColor).multiplyScalar(j*O),r.hemi[y]=$,y++}}f>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=de.LTC_FLOAT_1,r.rectAreaLTC2=de.LTC_FLOAT_2):(r.rectAreaLTC1=de.LTC_HALF_1,r.rectAreaLTC2=de.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=de.LTC_FLOAT_1,r.rectAreaLTC2=de.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=de.LTC_HALF_1,r.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let T=r.hash;T.directionalLength===p&&T.pointLength===m&&T.spotLength===_&&T.rectAreaLength===f&&T.hemiLength===y&&T.numDirectionalShadows===g&&T.numPointShadows===v&&T.numSpotShadows===S&&T.numSpotMaps===R&&T.numLightProbes===M||(r.directional.length=p,r.spot.length=_,r.rectArea.length=f,r.point.length=m,r.hemi.length=y,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.pointShadow.length=v,r.pointShadowMap.length=v,r.spotShadow.length=S,r.spotShadowMap.length=S,r.directionalShadowMatrix.length=g,r.pointShadowMatrix.length=v,r.spotLightMatrix.length=S+R-A,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=M,T.directionalLength=p,T.pointLength=m,T.spotLength=_,T.rectAreaLength=f,T.hemiLength=y,T.numDirectionalShadows=g,T.numPointShadows=v,T.numSpotShadows=S,T.numSpotMaps=R,T.numLightProbes=M,r.version=Nd++)},setupView:function(c,l){let h=0,d=0,u=0,p=0,m=0,_=l.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let g=c[f];if(g.isDirectionalLight){let v=r.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),h++}else if(g.isSpotLight){let v=r.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),u++}else if(g.isRectAreaLight){let v=r.rectArea[p];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(_),o.identity(),a.copy(g.matrixWorld),a.premultiply(_),o.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(g.isPointLight){let v=r.point[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(_),d++}else if(g.isHemisphereLight){let v=r.hemi[m];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(_),m++}}},state:r}}function Ac(i,e){let t=new Fd(i,e),n=[],r=[];return{init:function(){n.length=0,r.length=0},state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){r.push(s)}}}function Bd(i,e){let t=new WeakMap;return{get:function(n,r=0){let s=t.get(n),a;return s===void 0?(a=new Ac(i,e),t.set(n,[a])):r>=s.length?(a=new Ac(i,e),s.push(a)):a=s[r],a},dispose:function(){t=new WeakMap}}}var $a=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zd(i,e,t){let n=new Di,r=new he,s=new he,a=new ze,o=new $a({depthPacking:3201}),c=new Qa,l={},h=t.maxTextureSize,d={[wn]:yt,[yt]:wn,2:2},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let y=this.type;function g(A,M){let O=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(M,null,O,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(M,null,O,p,_,null)}function v(A,M,O,T){let N=null,X=O.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)N=X;else if(N=O.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let E=N.uuid,F=M.uuid,j=l[E];j===void 0&&(j={},l[E]=j);let ne=j[F];ne===void 0&&(ne=N.clone(),j[F]=ne,M.addEventListener("dispose",R)),N=ne}return N.visible=M.visible,N.wireframe=M.wireframe,N.side=T===hn?M.shadowSide!==null?M.shadowSide:M.side:M.shadowSide!==null?M.shadowSide:d[M.side],N.alphaMap=M.alphaMap,N.alphaTest=M.alphaTest,N.map=M.map,N.clipShadows=M.clipShadows,N.clippingPlanes=M.clippingPlanes,N.clipIntersection=M.clipIntersection,N.displacementMap=M.displacementMap,N.displacementScale=M.displacementScale,N.displacementBias=M.displacementBias,N.wireframeLinewidth=M.wireframeLinewidth,N.linewidth=M.linewidth,O.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(i.properties.get(N).light=O),N}function S(A,M,O,T,N){if(A.visible===!1)return;if(A.layers.test(M.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===hn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld);let E=e.update(A),F=A.material;if(Array.isArray(F)){let j=E.groups;for(let ne=0,oe=j.length;ne<oe;ne++){let $=j[ne],H=F[$.materialIndex];if(H&&H.visible){let G=v(A,H,T,N);A.onBeforeShadow(i,A,M,O,E,G,$),i.renderBufferDirect(O,null,E,G,A,$),A.onAfterShadow(i,A,M,O,E,G,$)}}}else if(F.visible){let j=v(A,F,T,N);A.onBeforeShadow(i,A,M,O,E,j,null),i.renderBufferDirect(O,null,E,j,A,null),A.onAfterShadow(i,A,M,O,E,j,null)}}let X=A.children;for(let E=0,F=X.length;E<F;E++)S(X[E],M,O,T,N)}function R(A){A.target.removeEventListener("dispose",R);for(let M in l){let O=l[M],T=A.target.uuid;T in O&&(O[T].dispose(),delete O[T])}}this.render=function(A,M,O){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let T=i.getRenderTarget(),N=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),E=i.state;E.setBlending(0),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let F=y!==hn&&this.type===hn,j=y===hn&&this.type!==hn;for(let ne=0,oe=A.length;ne<oe;ne++){let $=A[ne],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let G=H.getFrameExtents();if(r.multiply(G),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/G.x),r.x=s.x*G.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/G.y),r.y=s.y*G.y,H.mapSize.y=s.y)),H.map===null||F===!0||j===!0){let P=this.type!==hn?{minFilter:mt,magFilter:mt}:{};H.map!==null&&H.map.dispose(),H.map=new fn(r.x,r.y,P),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let V=H.getViewportCount();for(let P=0;P<V;P++){let W=H.getViewport(P);a.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),E.viewport(a),H.updateMatrices($,P),n=H.getFrustum(),S(M,O,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===hn&&g(H,O),H.needsUpdate=!1}y=this.type,f.needsUpdate=!1,i.setRenderTarget(T,N,X)}}function kd(i,e,t){let n=t.isWebGL2,r=new function(){let w=!1,se=new ze,J=null,Z=new ze(0,0,0,0);return{setMask:function(ae){J===ae||w||(i.colorMask(ae,ae,ae,ae),J=ae)},setLocked:function(ae){w=ae},setClear:function(ae,ue,fe,me,Me){Me===!0&&(ae*=me,ue*=me,fe*=me),se.set(ae,ue,fe,me),Z.equals(se)===!1&&(i.clearColor(ae,ue,fe,me),Z.copy(se))},reset:function(){w=!1,J=null,Z.set(-1,0,0,0)}}},s=new function(){let w=!1,se=null,J=null,Z=null;return{setTest:function(ae){ae?q(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(ae){se===ae||w||(i.depthMask(ae),se=ae)},setFunc:function(ae){if(J!==ae){switch(ae){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}J=ae}},setLocked:function(ae){w=ae},setClear:function(ae){Z!==ae&&(i.clearDepth(ae),Z=ae)},reset:function(){w=!1,se=null,J=null,Z=null}}},a=new function(){let w=!1,se=null,J=null,Z=null,ae=null,ue=null,fe=null,me=null,Me=null;return{setTest:function(ge){w||(ge?q(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(ge){se===ge||w||(i.stencilMask(ge),se=ge)},setFunc:function(ge,ve,Te){J===ge&&Z===ve&&ae===Te||(i.stencilFunc(ge,ve,Te),J=ge,Z=ve,ae=Te)},setOp:function(ge,ve,Te){ue===ge&&fe===ve&&me===Te||(i.stencilOp(ge,ve,Te),ue=ge,fe=ve,me=Te)},setLocked:function(ge){w=ge},setClear:function(ge){Me!==ge&&(i.clearStencil(ge),Me=ge)},reset:function(){w=!1,se=null,J=null,Z=null,ae=null,ue=null,fe=null,me=null,Me=null}}},o=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,u=[],p=null,m=!1,_=null,f=null,y=null,g=null,v=null,S=null,R=null,A=new Re(0,0,0),M=0,O=!1,T=null,N=null,X=null,E=null,F=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,oe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),ne=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),ne=oe>=2);let H=null,G={},V=i.getParameter(i.SCISSOR_BOX),P=i.getParameter(i.VIEWPORT),W=new ze().fromArray(V),x=new ze().fromArray(P);function b(w,se,J,Z){let ae=new Uint8Array(4),ue=i.createTexture();i.bindTexture(w,ue),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<J;fe++)!n||w!==i.TEXTURE_3D&&w!==i.TEXTURE_2D_ARRAY?i.texImage2D(se+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage3D(se,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ue}let B={};function q(w){l[w]!==!0&&(i.enable(w),l[w]=!0)}function z(w){l[w]!==!1&&(i.disable(w),l[w]=!1)}B[i.TEXTURE_2D]=b(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=b(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(B[i.TEXTURE_2D_ARRAY]=b(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=b(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),q(i.DEPTH_TEST),s.setFunc(3),k(!1),Y(1),q(i.CULL_FACE),U(0);let Q={[Vn]:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};if(n)Q[103]=i.MIN,Q[104]=i.MAX;else{let w=e.get("EXT_blend_minmax");w!==null&&(Q[103]=w.MIN_EXT,Q[104]=w.MAX_EXT)}let I={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,[Ua]:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,[Na]:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function U(w,se,J,Z,ae,ue,fe,me,Me,ge){if(w!==0){if(m===!1&&(q(i.BLEND),m=!0),w===5)ae=ae||se,ue=ue||J,fe=fe||Z,se===f&&ae===v||(i.blendEquationSeparate(Q[se],Q[ae]),f=se,v=ae),J===y&&Z===g&&ue===S&&fe===R||(i.blendFuncSeparate(I[J],I[Z],I[ue],I[fe]),y=J,g=Z,S=ue,R=fe),me.equals(A)!==!1&&Me===M||(i.blendColor(me.r,me.g,me.b,Me),A.copy(me),M=Me),_=w,O=!1;else if(w!==_||ge!==O){if(f===Vn&&v===Vn||(i.blendEquation(i.FUNC_ADD),f=Vn,v=Vn),ge)switch(w){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}y=null,g=null,S=null,R=null,A.set(0,0,0),M=0,_=w,O=ge}}else m===!0&&(z(i.BLEND),m=!1)}function k(w){T!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),T=w)}function Y(w){w!==0?(q(i.CULL_FACE),w!==N&&(w===1?i.cullFace(i.BACK):w===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),N=w}function K(w,se,J){w?(q(i.POLYGON_OFFSET_FILL),E===se&&F===J||(i.polygonOffset(se,J),E=se,F=J)):z(i.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:a},enable:q,disable:z,bindFramebuffer:function(w,se){return h[w]!==se&&(i.bindFramebuffer(w,se),h[w]=se,n&&(w===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),w===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se)),!0)},drawBuffers:function(w,se){let J=u,Z=!1;if(w)if(J=d.get(se),J===void 0&&(J=[],d.set(se,J)),w.isWebGLMultipleRenderTargets){let ae=w.texture;if(J.length!==ae.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,fe=ae.length;ue<fe;ue++)J[ue]=i.COLOR_ATTACHMENT0+ue;J.length=ae.length,Z=!0}}else J[0]!==i.COLOR_ATTACHMENT0&&(J[0]=i.COLOR_ATTACHMENT0,Z=!0);else J[0]!==i.BACK&&(J[0]=i.BACK,Z=!0);Z&&(t.isWebGL2?i.drawBuffers(J):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(J))},useProgram:function(w){return p!==w&&(i.useProgram(w),p=w,!0)},setBlending:U,setMaterial:function(w,se){w.side===2?z(i.CULL_FACE):q(i.CULL_FACE);let J=w.side===yt;se&&(J=!J),k(J),w.blending===1&&w.transparent===!1?U(0):U(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),s.setFunc(w.depthFunc),s.setTest(w.depthTest),s.setMask(w.depthWrite),r.setMask(w.colorWrite);let Z=w.stencilWrite;a.setTest(Z),Z&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),K(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:k,setCullFace:Y,setLineWidth:function(w){w!==X&&(ne&&i.lineWidth(w),X=w)},setPolygonOffset:K,setScissorTest:function(w){w?q(i.SCISSOR_TEST):z(i.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=i.TEXTURE0+j-1),H!==w&&(i.activeTexture(w),H=w)},bindTexture:function(w,se,J){J===void 0&&(J=H===null?i.TEXTURE0+j-1:H);let Z=G[J];Z===void 0&&(Z={type:void 0,texture:void 0},G[J]=Z),Z.type===w&&Z.texture===se||(H!==J&&(i.activeTexture(J),H=J),i.bindTexture(w,se||B[w]),Z.type=w,Z.texture=se)},unbindTexture:function(){let w=G[H];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,se){let J=c.get(se);J===void 0&&(J=new WeakMap,c.set(se,J));let Z=J.get(w);Z===void 0&&(Z=i.getUniformBlockIndex(se,w.name),J.set(w,Z))},uniformBlockBinding:function(w,se){let J=c.get(se).get(w);o.get(se)!==J&&(i.uniformBlockBinding(se,J,w.__bindingPointIndex),o.set(se,J))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){W.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),W.copy(w))},viewport:function(w){x.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),x.copy(w))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},H=null,G={},h={},d=new WeakMap,u=[],p=null,m=!1,_=null,f=null,y=null,g=null,v=null,S=null,R=null,A=new Re(0,0,0),M=0,O=!1,T=null,N=null,X=null,E=null,F=null,W.set(0,0,i.canvas.width,i.canvas.height),x.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}}}function Hd(i,e,t,n,r,s,a){let o=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(x,b){return p?new OffscreenCanvas(x,b):as("canvas")}function _(x,b,B,q){let z=1;if((x.width>q||x.height>q)&&(z=q/Math.max(x.width,x.height)),z<1||b===!0){if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap){let Q=b?Ha:Math.floor,I=Q(z*x.width),U=Q(z*x.height);d===void 0&&(d=m(I,U));let k=B?m(I,U):d;return k.width=I,k.height=U,k.getContext("2d").drawImage(x,0,0,I,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+x.width+"x"+x.height+") to ("+I+"x"+U+")."),k}return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+x.width+"x"+x.height+")."),x}return x}function f(x){return Wl(x.width)&&Wl(x.height)}function y(x,b){return x.generateMipmaps&&b&&x.minFilter!==mt&&x.minFilter!==Gt}function g(x){i.generateMipmap(x)}function v(x,b,B,q,z=!1){if(o===!1)return b;if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let Q=b;if(b===i.RED&&(B===i.FLOAT&&(Q=i.R32F),B===i.HALF_FLOAT&&(Q=i.R16F),B===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.R8UI),B===i.UNSIGNED_SHORT&&(Q=i.R16UI),B===i.UNSIGNED_INT&&(Q=i.R32UI),B===i.BYTE&&(Q=i.R8I),B===i.SHORT&&(Q=i.R16I),B===i.INT&&(Q=i.R32I)),b===i.RG&&(B===i.FLOAT&&(Q=i.RG32F),B===i.HALF_FLOAT&&(Q=i.RG16F),B===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RGBA){let I=z?ns:Be.getTransfer(q);B===i.FLOAT&&(Q=i.RGBA32F),B===i.HALF_FLOAT&&(Q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Q=I===ke?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return Q!==i.R16F&&Q!==i.R32F&&Q!==i.RG16F&&Q!==i.RG32F&&Q!==i.RGBA16F&&Q!==i.RGBA32F||e.get("EXT_color_buffer_float"),Q}function S(x,b,B){return y(x,B)===!0||x.isFramebufferTexture&&x.minFilter!==mt&&x.minFilter!==Gt?Math.log2(Math.max(b.width,b.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?b.mipmaps.length:1}function R(x){return x===mt||x===pl||x===Ks?i.NEAREST:i.LINEAR}function A(x){let b=x.target;b.removeEventListener("dispose",A),(function(B){let q=n.get(B);if(q.__webglInit===void 0)return;let z=B.source,Q=u.get(z);if(Q){let I=Q[q.__cacheKey];I.usedTimes--,I.usedTimes===0&&O(B),Object.keys(Q).length===0&&u.delete(z)}n.remove(B)})(b),b.isVideoTexture&&h.delete(b)}function M(x){let b=x.target;b.removeEventListener("dispose",M),(function(B){let q=B.texture,z=n.get(B),Q=n.get(q);if(Q.__webglTexture!==void 0&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(z.__webglFramebuffer[I]))for(let U=0;U<z.__webglFramebuffer[I].length;U++)i.deleteFramebuffer(z.__webglFramebuffer[I][U]);else i.deleteFramebuffer(z.__webglFramebuffer[I]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[I])}else{if(Array.isArray(z.__webglFramebuffer))for(let I=0;I<z.__webglFramebuffer.length;I++)i.deleteFramebuffer(z.__webglFramebuffer[I]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let I=0;I<z.__webglColorRenderbuffer.length;I++)z.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[I]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(B.isWebGLMultipleRenderTargets)for(let I=0,U=q.length;I<U;I++){let k=n.get(q[I]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(q[I])}n.remove(q),n.remove(B)})(b)}function O(x){let b=n.get(x);i.deleteTexture(b.__webglTexture);let B=x.source;delete u.get(B)[b.__cacheKey],a.memory.textures--}let T=0;function N(x,b){let B=n.get(x);if(x.isVideoTexture&&(function(q){let z=a.render.frame;h.get(q)!==z&&(h.set(q,z),q.update())})(x),x.isRenderTargetTexture===!1&&x.version>0&&B.__version!==x.version){let q=x.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(q.complete!==!1)return void oe(B,x,b);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}let X={[ir]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},E={[mt]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[Qr]:i.LINEAR_MIPMAP_LINEAR},F={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function j(x,b,B){if(B?(i.texParameteri(x,i.TEXTURE_WRAP_S,X[b.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,X[b.wrapT]),x!==i.TEXTURE_3D&&x!==i.TEXTURE_2D_ARRAY||i.texParameteri(x,i.TEXTURE_WRAP_R,X[b.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,E[b.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,E[b.minFilter])):(i.texParameteri(x,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(x,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),x!==i.TEXTURE_3D&&x!==i.TEXTURE_2D_ARRAY||i.texParameteri(x,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),b.wrapS===dn&&b.wrapT===dn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(x,i.TEXTURE_MAG_FILTER,R(b.magFilter)),i.texParameteri(x,i.TEXTURE_MIN_FILTER,R(b.minFilter)),b.minFilter!==mt&&b.minFilter!==Gt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,F[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let q=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===mt||b.minFilter!==Ks&&b.minFilter!==Qr||b.type===Sn&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===rr&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(x,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function ne(x,b){let B=!1;x.__webglInit===void 0&&(x.__webglInit=!0,b.addEventListener("dispose",A));let q=b.source,z=u.get(q);z===void 0&&(z={},u.set(q,z));let Q=(function(I){let U=[];return U.push(I.wrapS),U.push(I.wrapT),U.push(I.wrapR||0),U.push(I.magFilter),U.push(I.minFilter),U.push(I.anisotropy),U.push(I.internalFormat),U.push(I.format),U.push(I.type),U.push(I.generateMipmaps),U.push(I.premultiplyAlpha),U.push(I.flipY),U.push(I.unpackAlignment),U.push(I.colorSpace),U.join()})(b);if(Q!==x.__cacheKey){z[Q]===void 0&&(z[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),z[Q].usedTimes++;let I=z[x.__cacheKey];I!==void 0&&(z[x.__cacheKey].usedTimes--,I.usedTimes===0&&O(b)),x.__cacheKey=Q,x.__webglTexture=z[Q].texture}return B}function oe(x,b,B){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);let z=ne(x,b),Q=b.source;t.bindTexture(q,x.__webglTexture,i.TEXTURE0+B);let I=n.get(Q);if(Q.version!==I.__version||z===!0){t.activeTexture(i.TEXTURE0+B);let U=Be.getPrimaries(Be.workingColorSpace),k=b.colorSpace===Jt?null:Be.getPrimaries(b.colorSpace),Y=b.colorSpace===Jt||U===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let K=(function(ve){return!o&&(ve.wrapS!==dn||ve.wrapT!==dn||ve.minFilter!==mt&&ve.minFilter!==Gt)})(b)&&f(b.image)===!1,w=_(b.image,K,!1,r.maxTextureSize);w=W(b,w);let se=f(w)||o,J=s.convert(b.format,b.colorSpace),Z,ae=s.convert(b.type),ue=v(b.internalFormat,J,ae,b.colorSpace,b.isVideoTexture);j(q,b,se);let fe=b.mipmaps,me=o&&b.isVideoTexture!==!0&&ue!==Xc,Me=I.__version===void 0||z===!0,ge=S(b,w,se);if(b.isDepthTexture)ue=i.DEPTH_COMPONENT,o?ue=b.type===Sn?i.DEPTH_COMPONENT32F:b.type===bn?i.DEPTH_COMPONENT24:b.type===Yn?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT16:b.type===Sn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Zn&&ue===i.DEPTH_COMPONENT&&b.type!==Bo&&b.type!==bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=bn,ae=s.convert(b.type)),b.format===Ri&&ue===i.DEPTH_COMPONENT&&(ue=i.DEPTH_STENCIL,b.type!==Yn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Yn,ae=s.convert(b.type))),Me&&(me?t.texStorage2D(i.TEXTURE_2D,1,ue,w.width,w.height):t.texImage2D(i.TEXTURE_2D,0,ue,w.width,w.height,0,J,ae,null));else if(b.isDataTexture)if(fe.length>0&&se){me&&Me&&t.texStorage2D(i.TEXTURE_2D,ge,ue,fe[0].width,fe[0].height);for(let ve=0,Te=fe.length;ve<Te;ve++)Z=fe[ve],me?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Z.width,Z.height,J,ae,Z.data):t.texImage2D(i.TEXTURE_2D,ve,ue,Z.width,Z.height,0,J,ae,Z.data);b.generateMipmaps=!1}else me?(Me&&t.texStorage2D(i.TEXTURE_2D,ge,ue,w.width,w.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,ae,w.data)):t.texImage2D(i.TEXTURE_2D,0,ue,w.width,w.height,0,J,ae,w.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ue,fe[0].width,fe[0].height,w.depth);for(let ve=0,Te=fe.length;ve<Te;ve++)Z=fe[ve],b.format!==Zt?J!==null?me?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Z.width,Z.height,w.depth,J,Z.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,ue,Z.width,Z.height,w.depth,0,Z.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Z.width,Z.height,w.depth,J,ae,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,ue,Z.width,Z.height,w.depth,0,J,ae,Z.data)}else{me&&Me&&t.texStorage2D(i.TEXTURE_2D,ge,ue,fe[0].width,fe[0].height);for(let ve=0,Te=fe.length;ve<Te;ve++)Z=fe[ve],b.format!==Zt?J!==null?me?t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Z.width,Z.height,J,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,ue,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Z.width,Z.height,J,ae,Z.data):t.texImage2D(i.TEXTURE_2D,ve,ue,Z.width,Z.height,0,J,ae,Z.data)}else if(b.isDataArrayTexture)me?(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ue,w.width,w.height,w.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,J,ae,w.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,w.width,w.height,w.depth,0,J,ae,w.data);else if(b.isData3DTexture)me?(Me&&t.texStorage3D(i.TEXTURE_3D,ge,ue,w.width,w.height,w.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,J,ae,w.data)):t.texImage3D(i.TEXTURE_3D,0,ue,w.width,w.height,w.depth,0,J,ae,w.data);else if(b.isFramebufferTexture){if(Me)if(me)t.texStorage2D(i.TEXTURE_2D,ge,ue,w.width,w.height);else{let ve=w.width,Te=w.height;for(let tt=0;tt<ge;tt++)t.texImage2D(i.TEXTURE_2D,tt,ue,ve,Te,0,J,ae,null),ve>>=1,Te>>=1}}else if(fe.length>0&&se){me&&Me&&t.texStorage2D(i.TEXTURE_2D,ge,ue,fe[0].width,fe[0].height);for(let ve=0,Te=fe.length;ve<Te;ve++)Z=fe[ve],me?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,J,ae,Z):t.texImage2D(i.TEXTURE_2D,ve,ue,J,ae,Z);b.generateMipmaps=!1}else me?(Me&&t.texStorage2D(i.TEXTURE_2D,ge,ue,w.width,w.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,ae,w)):t.texImage2D(i.TEXTURE_2D,0,ue,J,ae,w);y(b,se)&&g(q),I.__version=Q.version,b.onUpdate&&b.onUpdate(b)}x.__version=b.version}function $(x,b,B,q,z,Q){let I=s.convert(B.format,B.colorSpace),U=s.convert(B.type),k=v(B.internalFormat,I,U,B.colorSpace);if(!n.get(b).__hasExternalTextures){let Y=Math.max(1,b.width>>Q),K=Math.max(1,b.height>>Q);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,Q,k,Y,K,b.depth,0,I,U,null):t.texImage2D(z,Q,k,Y,K,0,I,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,x),P(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,z,n.get(B).__webglTexture,0,V(b)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,z,n.get(B).__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(x,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,x),b.depthBuffer&&!b.stencilBuffer){let q=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||P(b)){let z=b.depthTexture;z&&z.isDepthTexture&&(z.type===Sn?q=i.DEPTH_COMPONENT32F:z.type===bn&&(q=i.DEPTH_COMPONENT24));let Q=V(b);P(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,q,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,q,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,x)}else if(b.depthBuffer&&b.stencilBuffer){let q=V(b);B&&P(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,i.DEPTH24_STENCIL8,b.width,b.height):P(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,x)}else{let q=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let z=0;z<q.length;z++){let Q=q[z],I=s.convert(Q.format,Q.colorSpace),U=s.convert(Q.type),k=v(Q.internalFormat,I,U,Q.colorSpace),Y=V(b);B&&P(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,k,b.width,b.height):P(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,k,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,k,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function G(x){let b=n.get(x),B=x.isWebGLCubeRenderTarget===!0;if(x.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");(function(q,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,q),!z.depthTexture||!z.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(z.depthTexture).__webglTexture&&z.depthTexture.image.width===z.width&&z.depthTexture.image.height===z.height||(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),N(z.depthTexture,0);let Q=n.get(z.depthTexture).__webglTexture,I=V(z);if(z.depthTexture.format===Zn)P(z)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else{if(z.depthTexture.format!==Ri)throw new Error("Unknown depthTexture format");P(z)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0)}})(b.__webglFramebuffer,x)}else if(B){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]=i.createRenderbuffer(),H(b.__webglDepthbuffer[q],x,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),H(b.__webglDepthbuffer,x,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function V(x){return Math.min(r.maxSamples,x.samples)}function P(x){let b=n.get(x);return o&&x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function W(x,b){let B=x.colorSpace,q=x.format,z=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||x.format===za||B!==pn&&B!==Jt&&(Be.getTransfer(B)===ke?o===!1?e.has("EXT_sRGB")===!0&&q===Zt?(x.format=za,x.minFilter=Gt,x.generateMipmaps=!1):b=os.sRGBToLinear(b):q===Zt&&z===qn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}this.allocateTextureUnit=function(){let x=T;return x>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+r.maxTextures),T+=1,x},this.resetTextureUnits=function(){T=0},this.setTexture2D=N,this.setTexture2DArray=function(x,b){let B=n.get(x);x.version>0&&B.__version!==x.version?oe(B,x,b):t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)},this.setTexture3D=function(x,b){let B=n.get(x);x.version>0&&B.__version!==x.version?oe(B,x,b):t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)},this.setTextureCube=function(x,b){let B=n.get(x);x.version>0&&B.__version!==x.version?(function(q,z,Q){if(z.image.length!==6)return;let I=ne(q,z),U=z.source;t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+Q);let k=n.get(U);if(U.version!==k.__version||I===!0){t.activeTexture(i.TEXTURE0+Q);let Y=Be.getPrimaries(Be.workingColorSpace),K=z.colorSpace===Jt?null:Be.getPrimaries(z.colorSpace),w=z.colorSpace===Jt||Y===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let se=z.isCompressedTexture||z.image[0].isCompressedTexture,J=z.image[0]&&z.image[0].isDataTexture,Z=[];for(let _e=0;_e<6;_e++)Z[_e]=se||J?J?z.image[_e].image:z.image[_e]:_(z.image[_e],!1,!0,r.maxCubemapSize),Z[_e]=W(z,Z[_e]);let ae=Z[0],ue=f(ae)||o,fe=s.convert(z.format,z.colorSpace),me=s.convert(z.type),Me=v(z.internalFormat,fe,me,z.colorSpace),ge=o&&z.isVideoTexture!==!0,ve=k.__version===void 0||I===!0,Te,tt=S(z,ae,ue);if(j(i.TEXTURE_CUBE_MAP,z,ue),se){ge&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Me,ae.width,ae.height);for(let _e=0;_e<6;_e++){Te=Z[_e].mipmaps;for(let Ue=0;Ue<Te.length;Ue++){let Pe=Te[Ue];z.format!==Zt?fe!==null?ge?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,0,0,Pe.width,Pe.height,fe,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,Me,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,0,0,Pe.width,Pe.height,fe,me,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,Me,Pe.width,Pe.height,0,fe,me,Pe.data)}}}else{Te=z.mipmaps,ge&&ve&&(Te.length>0&&tt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Me,Z[0].width,Z[0].height));for(let _e=0;_e<6;_e++)if(J){ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Z[_e].width,Z[_e].height,fe,me,Z[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Me,Z[_e].width,Z[_e].height,0,fe,me,Z[_e].data);for(let Ue=0;Ue<Te.length;Ue++){let Pe=Te[Ue].image[_e].image;ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,0,0,Pe.width,Pe.height,fe,me,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,Me,Pe.width,Pe.height,0,fe,me,Pe.data)}}else{ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,me,Z[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Me,fe,me,Z[_e]);for(let Ue=0;Ue<Te.length;Ue++){let Pe=Te[Ue];ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,0,0,fe,me,Pe.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,Me,fe,me,Pe.image[_e])}}}y(z,ue)&&g(i.TEXTURE_CUBE_MAP),k.__version=U.version,z.onUpdate&&z.onUpdate(z)}q.__version=z.version})(B,x,b):t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)},this.rebindTextures=function(x,b,B){let q=n.get(x);b!==void 0&&$(q.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&G(x)},this.setupRenderTarget=function(x){let b=x.texture,B=n.get(x),q=n.get(b);x.addEventListener("dispose",M),x.isWebGLMultipleRenderTargets!==!0&&(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,a.memory.textures++);let z=x.isWebGLCubeRenderTarget===!0,Q=x.isWebGLMultipleRenderTargets===!0,I=f(x)||o;if(z){B.__webglFramebuffer=[];for(let U=0;U<6;U++)if(o&&b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[U]=[];for(let k=0;k<b.mipmaps.length;k++)B.__webglFramebuffer[U][k]=i.createFramebuffer()}else B.__webglFramebuffer[U]=i.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let U=0;U<b.mipmaps.length;U++)B.__webglFramebuffer[U]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Q)if(r.drawBuffers){let U=x.texture;for(let k=0,Y=U.length;k<Y;k++){let K=n.get(U[k]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&x.samples>0&&P(x)===!1){let U=Q?b:[b];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let k=0;k<U.length;k++){let Y=U[k];B.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[k]);let K=s.convert(Y.format,Y.colorSpace),w=s.convert(Y.type),se=v(Y.internalFormat,K,w,Y.colorSpace,x.isXRRenderTarget===!0),J=V(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,B.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),H(B.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),j(i.TEXTURE_CUBE_MAP,b,I);for(let U=0;U<6;U++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)$(B.__webglFramebuffer[U][k],x,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,k);else $(B.__webglFramebuffer[U],x,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);y(b,I)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let U=x.texture;for(let k=0,Y=U.length;k<Y;k++){let K=U[k],w=n.get(K);t.bindTexture(i.TEXTURE_2D,w.__webglTexture),j(i.TEXTURE_2D,K,I),$(B.__webglFramebuffer,x,K,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,0),y(K,I)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(o?U=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(U,q.__webglTexture),j(U,b,I),o&&b.mipmaps&&b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)$(B.__webglFramebuffer[k],x,b,i.COLOR_ATTACHMENT0,U,k);else $(B.__webglFramebuffer,x,b,i.COLOR_ATTACHMENT0,U,0);y(b,I)&&g(U),t.unbindTexture()}x.depthBuffer&&G(x)},this.updateRenderTargetMipmap=function(x){let b=f(x)||o,B=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let q=0,z=B.length;q<z;q++){let Q=B[q];if(y(Q,b)){let I=x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,U=n.get(Q).__webglTexture;t.bindTexture(I,U),g(I),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(x){if(o&&x.samples>0&&P(x)===!1){let b=x.isWebGLMultipleRenderTargets?x.texture:[x.texture],B=x.width,q=x.height,z=i.COLOR_BUFFER_BIT,Q=[],I=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(x),k=x.isWebGLMultipleRenderTargets===!0;if(k)for(let Y=0;Y<b.length;Y++)t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let Y=0;Y<b.length;Y++){Q.push(i.COLOR_ATTACHMENT0+Y),x.depthBuffer&&Q.push(I);let K=U.__ignoreDepthValues!==void 0&&U.__ignoreDepthValues;if(K===!1&&(x.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),k&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[Y]),K===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[I]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])),k){let w=n.get(b[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,w,0)}i.blitFramebuffer(0,0,B,q,0,0,B,q,z,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let Y=0;Y<b.length;Y++){t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let K=n.get(b[Y]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,K,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=$,this.useMultisampledRTT=P}function Gd(i,e,t){let n=t.isWebGL2;return{convert:function(r,s=""){let a,o=Be.getTransfer(s);if(r===qn)return i.UNSIGNED_BYTE;if(r===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return i.BYTE;if(r===1011)return i.SHORT;if(r===Bo)return i.UNSIGNED_SHORT;if(r===zc)return i.INT;if(r===bn)return i.UNSIGNED_INT;if(r===Sn)return i.FLOAT;if(r===rr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===1021)return i.ALPHA;if(r===Zt)return i.RGBA;if(r===1024)return i.LUMINANCE;if(r===1025)return i.LUMINANCE_ALPHA;if(r===Zn)return i.DEPTH_COMPONENT;if(r===Ri)return i.DEPTH_STENCIL;if(r===za)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===1028)return i.RED;if(r===Gc)return i.RED_INTEGER;if(r===1030)return i.RG;if(r===Vc)return i.RG_INTEGER;if(r===Wc)return i.RGBA_INTEGER;if(r===$s||r===Qs||r===ea||r===ta)if(o===ke){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(r===$s)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(r===$s)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ea)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ta)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===fl||r===ml||r===gl||r===vl){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(r===fl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ml)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===vl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Xc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===_l||r===yl){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(r===_l)return o===ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===yl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(r===xl||r===Ml||r===bl||r===Sl||r===Tl||r===El||r===wl||r===Al||r===Rl||r===Cl||r===Pl||r===Ll||r===Il||r===Dl){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(r===xl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ml)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===bl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===El)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Al)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Cl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Pl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ll)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Il)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dl)return o===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===na||r===Ul||r===Nl){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(r===na)return o===ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ul)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Nl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===Ol||r===Fl||r===Bl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(r===na)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ol)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Bl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===Yn?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}}}var eo=class extends ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},He=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vd={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),y=this._getHandJoint(l,_);f!==null&&(y.matrix.fromArray(f.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=f.radius),y.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},to=class extends An{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,m=null,_=t.getContextAttributes(),f=null,y=null,g=[],v=[],S=new he,R=null,A=new ut;A.layers.enable(1),A.viewport=new ze;let M=new ut;M.layers.enable(2),M.viewport=new ze;let O=[A,M],T=new eo;T.layers.enable(1),T.layers.enable(2);let N=null,X=null;function E(V){let P=v.indexOf(V.inputSource);if(P===-1)return;let W=g[P];W!==void 0&&(W.update(V.inputSource,V.frame,l||a),W.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){r.removeEventListener("select",E),r.removeEventListener("selectstart",E),r.removeEventListener("selectend",E),r.removeEventListener("squeeze",E),r.removeEventListener("squeezestart",E),r.removeEventListener("squeezeend",E),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",j);for(let V=0;V<g.length;V++){let P=v[V];P!==null&&(v[V]=null,g[V].disconnect(P))}N=null,X=null,e.setRenderTarget(f),p=null,u=null,d=null,r=null,y=null,G.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}function j(V){for(let P=0;P<V.removed.length;P++){let W=V.removed[P],x=v.indexOf(W);x>=0&&(v[x]=null,g[x].disconnect(W))}for(let P=0;P<V.added.length;P++){let W=V.added[P],x=v.indexOf(W);if(x===-1){for(let B=0;B<g.length;B++){if(B>=v.length){v.push(W),x=B;break}if(v[B]===null){v[B]=W,x=B;break}}if(x===-1)break}let b=g[x];b&&b.connect(W)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let P=g[V];return P===void 0&&(P=new Qi,g[V]=P),P.getTargetRaySpace()},this.getControllerGrip=function(V){let P=g[V];return P===void 0&&(P=new Qi,g[V]=P),P.getGripSpace()},this.getHand=function(V){let P=g[V];return P===void 0&&(P=new Qi,g[V]=P),P.getHandSpace()},this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",E),r.addEventListener("selectstart",E),r.addEventListener("selectend",E),r.addEventListener("squeeze",E),r.addEventListener("squeezestart",E),r.addEventListener("squeezeend",E),r.addEventListener("end",F),r.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let P={antialias:r.renderState.layers!==void 0||_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,P),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new fn(p.framebufferWidth,p.framebufferHeight,{format:Zt,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let P=null,W=null,x=null;_.depth&&(x=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,P=_.stencil?Ri:Zn,W=_.stencil?Yn:bn);let b={colorFormat:t.RGBA8,depthFormat:x,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(b),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new fn(u.textureWidth,u.textureHeight,{format:Zt,type:qn,depthTexture:new vs(u.textureWidth,u.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),G.setContext(r),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let ne=new L,oe=new L;function $(V,P){P===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(P.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;T.near=M.near=A.near=V.near,T.far=M.far=A.far=V.far,N===T.near&&X===T.far||(r.updateRenderState({depthNear:T.near,depthFar:T.far}),N=T.near,X=T.far);let P=V.parent,W=T.cameras;$(T,P);for(let x=0;x<W.length;x++)$(W[x],P);W.length===2?(function(x,b,B){ne.setFromMatrixPosition(b.matrixWorld),oe.setFromMatrixPosition(B.matrixWorld);let q=ne.distanceTo(oe),z=b.projectionMatrix.elements,Q=B.projectionMatrix.elements,I=z[14]/(z[10]-1),U=z[14]/(z[10]+1),k=(z[9]+1)/z[5],Y=(z[9]-1)/z[5],K=(z[8]-1)/z[0],w=(Q[8]+1)/Q[0],se=I*K,J=I*w,Z=q/(-K+w),ae=Z*-K;b.matrixWorld.decompose(x.position,x.quaternion,x.scale),x.translateX(ae),x.translateZ(Z),x.matrixWorld.compose(x.position,x.quaternion,x.scale),x.matrixWorldInverse.copy(x.matrixWorld).invert();let ue=I+Z,fe=U+Z,me=se-ae,Me=J+(q-ae),ge=k*U/fe*ue,ve=Y*U/fe*ue;x.projectionMatrix.makePerspective(me,Me,ge,ve,ue,fe),x.projectionMatrixInverse.copy(x.projectionMatrix).invert()})(T,A,M):T.projectionMatrix.copy(A.projectionMatrix),(function(x,b,B){B===null?x.matrix.copy(b.matrixWorld):(x.matrix.copy(B.matrixWorld),x.matrix.invert(),x.matrix.multiply(b.matrixWorld)),x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(b.projectionMatrix),x.projectionMatrixInverse.copy(b.projectionMatrixInverse),x.isPerspectiveCamera&&(x.fov=2*ka*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1)})(V,T,P)},this.getCamera=function(){return T},this.getFoveation=function(){if(u!==null||p!==null)return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let H=null,G=new Jc;G.setAnimationLoop((function(V,P){if(h=P.getViewerPose(l||a),m=P,h!==null){let W=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let x=!1;W.length!==T.cameras.length&&(T.cameras.length=0,x=!0);for(let b=0;b<W.length;b++){let B=W[b],q=null;if(p!==null)q=p.getViewport(B);else{let Q=d.getViewSubImage(u,B);q=Q.viewport,b===0&&(e.setRenderTargetTextures(y,Q.colorTexture,u.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(y))}let z=O[b];z===void 0&&(z=new ut,z.layers.enable(b),z.viewport=new ze,O[b]=z),z.matrix.fromArray(B.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(B.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(q.x,q.y,q.width,q.height),b===0&&(T.matrix.copy(z.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),x===!0&&T.cameras.push(z)}}for(let W=0;W<g.length;W++){let x=v[W],b=g[W];x!==null&&b!==void 0&&b.update(x,P,l||a)}H&&H(V,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),m=null})),this.setAnimationLoop=function(V){H=V},this.dispose=function(){}}};function Wd(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===yt&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===yt&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap){r.lightMap.value=s.lightMap;let o=i._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,r.lightMapTransform)}s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Zc(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yt&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,s,c)):s.isMeshMatcapMaterial?(n(r,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Xd(i,e,t,n){let r={},s={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(d,u,p,m){let _=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let y=m[f];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return m[f]=_,!0}else if(y.equals(_)===!1)return y.copy(_),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(f){let y=f.uniforms,g=0,v=16;for(let R=0,A=y.length;R<A;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let O=0,T=M.length;O<T;O++){let N=M[O],X=Array.isArray(N.value)?N.value:[N.value];for(let E=0,F=X.length;E<F;E++){let j=l(X[E]),ne=g%v;ne!==0&&v-ne<j.boundary&&(g+=v-ne),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=g,g+=j.storage}}}let S=g%v;S>0&&(g+=v-S),f.__size=g,f.__cache={}})(d),p=(function(f){let y=(function(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=y;let g=i.createBuffer(),v=f.__size,S=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g})(d),r[d.id]=p,d.addEventListener("dispose",h));let m=u.program;n.updateUBOMapping(d,m);let _=e.render.frame;s[d.id]!==_&&((function(f){let y=r[f.id],g=f.uniforms,v=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,R=g.length;S<R;S++){let A=Array.isArray(g[S])?g[S]:[g[S]];for(let M=0,O=A.length;M<O;M++){let T=A[M];if(c(T,S,M,v)===!0){let N=T.__offset,X=Array.isArray(T.value)?T.value:[T.value],E=0;for(let F=0;F<X.length;F++){let j=X[F],ne=l(j);typeof j=="number"||typeof j=="boolean"?(T.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,N+E,T.__data)):j.isMatrix3?(T.__data[0]=j.elements[0],T.__data[1]=j.elements[1],T.__data[2]=j.elements[2],T.__data[3]=0,T.__data[4]=j.elements[3],T.__data[5]=j.elements[4],T.__data[6]=j.elements[5],T.__data[7]=0,T.__data[8]=j.elements[6],T.__data[9]=j.elements[7],T.__data[10]=j.elements[8],T.__data[11]=0):(j.toArray(T.__data,E),E+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(d),s[d.id]=_)},dispose:function(){for(let d in r)i.deleteBuffer(r[d]);a=[],r={},s={}}}}var ar=class{constructor(e={}){let{canvas:t=eu(),context:n=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),m=new Int32Array(4),_=null,f=null,y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this._useLegacyLights=!1,this.toneMapping=Tn,this.toneMappingExposure=1;let v=this,S=!1,R=0,A=0,M=null,O=-1,T=null,N=new ze,X=new ze,E=null,F=new Re(0),j=0,ne=t.width,oe=t.height,$=1,H=null,G=null,V=new ze(0,0,ne,oe),P=new ze(0,0,ne,oe),W=!1,x=new Di,b=!1,B=!1,q=null,z=new Ee,Q=new he,I=new L,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function k(){return M===null?$:1}let Y,K,w,se,J,Z,ae,ue,fe,me,Me,ge,ve,Te,tt,_e,Ue,Pe,vr,si,_r,Tt,xt,ai,te=n;function yr(D,ee){for(let ie=0;ie<D.length;ie++){let le=D[ie],re=t.getContext(le,ee);if(re!==null)return re}return null}try{let D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ko,!1),t.addEventListener("webglcontextrestored",$o,!1),t.addEventListener("webglcontextcreationerror",Qo,!1),te===null){let ee=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&ee.shift(),te=yr(ee,D),te===null)throw yr(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&te instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),te.getShaderPrecisionFormat===void 0&&(te.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}function Gi(){Y=new wu(te),K=new bu(te,Y,e),Y.init(K),Tt=new Gd(te,Y,K),w=new kd(te,Y,K),se=new Cu(te),J=new Ld,Z=new Hd(te,Y,w,J,K,Tt,se),ae=new Tu(v),ue=new Eu(v),fe=new _u(te,K),xt=new xu(te,Y,fe,K),me=new Au(te,fe,se,xt),Me=new Du(te,me,fe,se),vr=new Iu(te,K,Z),_e=new Su(J),ge=new Pd(v,ae,ue,Y,K,xt,_e),ve=new Wd(v,J),Te=new Dd,tt=new Bd(Y,K),Pe=new yu(v,ae,ue,w,Me,u,c),Ue=new zd(v,Me,K),ai=new Xd(te,se,K,w),si=new Mu(te,Y,se,K),_r=new Ru(te,Y,se,K),se.programs=ge.programs,v.capabilities=K,v.extensions=Y,v.properties=J,v.renderLists=Te,v.shadowMap=Ue,v.state=w,v.info=se}Gi();let ot=new to(v,te);function Ko(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function $o(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let D=se.autoReset,ee=Ue.enabled,ie=Ue.autoUpdate,le=Ue.needsUpdate,re=Ue.type;Gi(),se.autoReset=D,Ue.enabled=ee,Ue.autoUpdate=ie,Ue.needsUpdate=le,Ue.type=re}function Qo(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function el(D){let ee=D.target;ee.removeEventListener("dispose",el),(function(ie){(function(le){let re=J.get(le).programs;re!==void 0&&(re.forEach((function(pe){ge.releaseProgram(pe)})),le.isShaderMaterial&&ge.releaseShaderCache(le))})(ie),J.remove(ie)})(ee)}function tl(D,ee,ie){D.transparent===!0&&D.side===2&&D.forceSinglePass===!1?(D.side=yt,D.needsUpdate=!0,Mr(D,ee,ie),D.side=wn,D.needsUpdate=!0,Mr(D,ee,ie),D.side=2):Mr(D,ee,ie)}this.xr=ot,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let D=Y.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Y.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(D){D!==void 0&&($=D,this.setSize(ne,oe,!1))},this.getSize=function(D){return D.set(ne,oe)},this.setSize=function(D,ee,ie=!0){ot.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ne=D,oe=ee,t.width=Math.floor(D*$),t.height=Math.floor(ee*$),ie===!0&&(t.style.width=D+"px",t.style.height=ee+"px"),this.setViewport(0,0,D,ee))},this.getDrawingBufferSize=function(D){return D.set(ne*$,oe*$).floor()},this.setDrawingBufferSize=function(D,ee,ie){ne=D,oe=ee,$=ie,t.width=Math.floor(D*ie),t.height=Math.floor(ee*ie),this.setViewport(0,0,D,ee)},this.getCurrentViewport=function(D){return D.copy(N)},this.getViewport=function(D){return D.copy(V)},this.setViewport=function(D,ee,ie,le){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,ee,ie,le),w.viewport(N.copy(V).multiplyScalar($).floor())},this.getScissor=function(D){return D.copy(P)},this.setScissor=function(D,ee,ie,le){D.isVector4?P.set(D.x,D.y,D.z,D.w):P.set(D,ee,ie,le),w.scissor(X.copy(P).multiplyScalar($).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(D){w.setScissorTest(W=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){G=D},this.getClearColor=function(D){return D.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(D=!0,ee=!0,ie=!0){let le=0;if(D){let re=!1;if(M!==null){let pe=M.texture.format;re=pe===Wc||pe===Vc||pe===Gc}if(re){let pe=M.texture.type,ye=pe===qn||pe===bn||pe===Bo||pe===Yn||pe===kc||pe===Hc,xe=Pe.getClearColor(),we=Pe.getClearAlpha(),Ce=xe.r,Le=xe.g,Ie=xe.b;ye?(p[0]=Ce,p[1]=Le,p[2]=Ie,p[3]=we,te.clearBufferuiv(te.COLOR,0,p)):(m[0]=Ce,m[1]=Le,m[2]=Ie,m[3]=we,te.clearBufferiv(te.COLOR,0,m))}else le|=te.COLOR_BUFFER_BIT}ee&&(le|=te.DEPTH_BUFFER_BIT),ie&&(le|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ko,!1),t.removeEventListener("webglcontextrestored",$o,!1),t.removeEventListener("webglcontextcreationerror",Qo,!1),Te.dispose(),tt.dispose(),J.dispose(),ae.dispose(),ue.dispose(),Me.dispose(),xt.dispose(),ai.dispose(),ge.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",nl),ot.removeEventListener("sessionend",il),q&&(q.dispose(),q=null),Un.stop()},this.renderBufferDirect=function(D,ee,ie,le,re,pe){ee===null&&(ee=U);let ye=re.isMesh&&re.matrixWorld.determinant()<0,xe=(function($e,Et,vt,De,Ne){Et.isScene!==!0&&(Et=U),Z.resetTextureUnits();let Vi=Et.fog,qs=De.isMeshStandardMaterial?Et.environment:null,Oh=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:pn,br=(De.isMeshStandardMaterial?ue:ae).get(De.envMap||qs),Fh=De.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Bh=!!vt.attributes.tangent&&(!!De.normalMap||De.anisotropy>0),zh=!!vt.morphAttributes.position,kh=!!vt.morphAttributes.normal,Hh=!!vt.morphAttributes.color,cl=Tn;De.toneMapped&&(M!==null&&M.isXRRenderTarget!==!0||(cl=v.toneMapping));let hl=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Gh=hl!==void 0?hl.length:0,Oe=J.get(De),Vh=f.state.lights;if(b===!0&&(B===!0||$e!==T)){let wt=$e===T&&De.id===O;_e.setState(De,$e,wt)}let Ft=!1;De.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Vh.state.version||Oe.outputColorSpace!==Oh||Ne.isBatchedMesh&&Oe.batching===!1?Ft=!0:Ne.isBatchedMesh||Oe.batching!==!0?Ne.isInstancedMesh&&Oe.instancing===!1?Ft=!0:Ne.isInstancedMesh||Oe.instancing!==!0?Ne.isSkinnedMesh&&Oe.skinning===!1?Ft=!0:Ne.isSkinnedMesh||Oe.skinning!==!0?Ne.isInstancedMesh&&Oe.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&Oe.instancingColor===!1&&Ne.instanceColor!==null||Oe.envMap!==br||De.fog===!0&&Oe.fog!==Vi?Ft=!0:Oe.numClippingPlanes===void 0||Oe.numClippingPlanes===_e.numPlanes&&Oe.numIntersection===_e.numIntersection?(Oe.vertexAlphas!==Fh||Oe.vertexTangents!==Bh||Oe.morphTargets!==zh||Oe.morphNormals!==kh||Oe.morphColors!==Hh||Oe.toneMapping!==cl||K.isWebGL2===!0&&Oe.morphTargetsCount!==Gh)&&(Ft=!0):Ft=!0:Ft=!0:Ft=!0:Ft=!0:(Ft=!0,Oe.__version=De.version);let On=Oe.currentProgram;Ft===!0&&(On=Mr(De,Et,Ne));let ul=!1,Wi=!1,Ys=!1,lt=On.getUniforms(),Fn=Oe.uniforms;if(w.useProgram(On.program)&&(ul=!0,Wi=!0,Ys=!0),De.id!==O&&(O=De.id,Wi=!0),ul||T!==$e){lt.setValue(te,"projectionMatrix",$e.projectionMatrix),lt.setValue(te,"viewMatrix",$e.matrixWorldInverse);let wt=lt.map.cameraPosition;wt!==void 0&&wt.setValue(te,I.setFromMatrixPosition($e.matrixWorld)),K.logarithmicDepthBuffer&&lt.setValue(te,"logDepthBufFC",2/(Math.log($e.far+1)/Math.LN2)),(De.isMeshPhongMaterial||De.isMeshToonMaterial||De.isMeshLambertMaterial||De.isMeshBasicMaterial||De.isMeshStandardMaterial||De.isShaderMaterial)&&lt.setValue(te,"isOrthographic",$e.isOrthographicCamera===!0),T!==$e&&(T=$e,Wi=!0,Ys=!0)}if(Ne.isSkinnedMesh){lt.setOptional(te,Ne,"bindMatrix"),lt.setOptional(te,Ne,"bindMatrixInverse");let wt=Ne.skeleton;wt&&(K.floatVertexTextures?(wt.boneTexture===null&&wt.computeBoneTexture(),lt.setValue(te,"boneTexture",wt.boneTexture,Z)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ne.isBatchedMesh&&(lt.setOptional(te,Ne,"batchingTexture"),lt.setValue(te,"batchingTexture",Ne._matricesTexture,Z));let Zs=vt.morphAttributes;(Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0&&K.isWebGL2===!0)&&vr.update(Ne,vt,On),(Wi||Oe.receiveShadow!==Ne.receiveShadow)&&(Oe.receiveShadow=Ne.receiveShadow,lt.setValue(te,"receiveShadow",Ne.receiveShadow)),De.isMeshGouraudMaterial&&De.envMap!==null&&(Fn.envMap.value=br,Fn.flipEnvMap.value=br.isCubeTexture&&br.isRenderTargetTexture===!1?-1:1),Wi&&(lt.setValue(te,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&(Bt=Ys,(qt=Fn).ambientLightColor.needsUpdate=Bt,qt.lightProbe.needsUpdate=Bt,qt.directionalLights.needsUpdate=Bt,qt.directionalLightShadows.needsUpdate=Bt,qt.pointLights.needsUpdate=Bt,qt.pointLightShadows.needsUpdate=Bt,qt.spotLights.needsUpdate=Bt,qt.spotLightShadows.needsUpdate=Bt,qt.rectAreaLights.needsUpdate=Bt,qt.hemisphereLights.needsUpdate=Bt),Vi&&De.fog===!0&&ve.refreshFogUniforms(Fn,Vi),ve.refreshMaterialUniforms(Fn,De,$,oe,q),Ei.upload(te,ol(Oe),Fn,Z));var qt,Bt;if(De.isShaderMaterial&&De.uniformsNeedUpdate===!0&&(Ei.upload(te,ol(Oe),Fn,Z),De.uniformsNeedUpdate=!1),De.isSpriteMaterial&&lt.setValue(te,"center",Ne.center),lt.setValue(te,"modelViewMatrix",Ne.modelViewMatrix),lt.setValue(te,"normalMatrix",Ne.normalMatrix),lt.setValue(te,"modelMatrix",Ne.matrixWorld),De.isShaderMaterial||De.isRawShaderMaterial){let wt=De.uniformsGroups;for(let Js=0,Wh=wt.length;Js<Wh;Js++)if(K.isWebGL2){let dl=wt[Js];ai.update(dl,On),ai.bind(dl,On)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return On})(D,ee,ie,le,re);w.setMaterial(le,ye);let we=ie.index,Ce=1;if(le.wireframe===!0){if(we=me.getWireframeAttribute(ie),we===void 0)return;Ce=2}let Le=ie.drawRange,Ie=ie.attributes.position,We=Le.start*Ce,Ot=(Le.start+Le.count)*Ce;pe!==null&&(We=Math.max(We,pe.start*Ce),Ot=Math.min(Ot,(pe.start+pe.count)*Ce)),we!==null?(We=Math.max(We,0),Ot=Math.min(Ot,we.count)):Ie!=null&&(We=Math.max(We,0),Ot=Math.min(Ot,Ie.count));let rn=Ot-We;if(rn<0||rn===1/0)return;let Nn;xt.setup(re,le,xe,ie,we);let Xe=si;if(we!==null&&(Nn=fe.get(we),Xe=_r,Xe.setIndex(Nn)),re.isMesh)le.wireframe===!0?(w.setLineWidth(le.wireframeLinewidth*k()),Xe.setMode(te.LINES)):Xe.setMode(te.TRIANGLES);else if(re.isLine){let $e=le.linewidth;$e===void 0&&($e=1),w.setLineWidth($e*k()),re.isLineSegments?Xe.setMode(te.LINES):re.isLineLoop?Xe.setMode(te.LINE_LOOP):Xe.setMode(te.LINE_STRIP)}else re.isPoints?Xe.setMode(te.POINTS):re.isSprite&&Xe.setMode(te.TRIANGLES);if(re.isBatchedMesh)Xe.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else if(re.isInstancedMesh)Xe.renderInstances(We,rn,re.count);else if(ie.isInstancedBufferGeometry){let $e=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Et=Math.min(ie.instanceCount,$e);Xe.renderInstances(We,rn,Et)}else Xe.render(We,rn)},this.compile=function(D,ee,ie=null){ie===null&&(ie=D),f=tt.get(ie),f.init(),g.push(f),ie.traverseVisible((function(re){re.isLight&&re.layers.test(ee.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))})),D!==ie&&D.traverseVisible((function(re){re.isLight&&re.layers.test(ee.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))})),f.setupLights(v._useLegacyLights);let le=new Set;return D.traverse((function(re){let pe=re.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){let xe=pe[ye];tl(xe,ie,re),le.add(xe)}else tl(pe,ie,re),le.add(pe)})),g.pop(),f=null,le},this.compileAsync=function(D,ee,ie=null){let le=this.compile(D,ee,ie);return new Promise((re=>{function pe(){le.forEach((function(ye){J.get(ye).currentProgram.isReady()&&le.delete(ye)})),le.size!==0?setTimeout(pe,10):re(D)}Y.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)}))};let js=null;function nl(){Un.stop()}function il(){Un.start()}let Un=new Jc;function rl(D,ee,ie,le){if(D.visible===!1)return;if(D.layers.test(ee.layers)){if(D.isGroup)ie=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ee);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||x.intersectsSprite(D)){le&&I.setFromMatrixPosition(D.matrixWorld).applyMatrix4(z);let pe=Me.update(D),ye=D.material;ye.visible&&_.push(D,pe,ye,ie,I.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||x.intersectsObject(D))){let pe=Me.update(D),ye=D.material;if(le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),I.copy(D.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),I.copy(pe.boundingSphere.center)),I.applyMatrix4(D.matrixWorld).applyMatrix4(z)),Array.isArray(ye)){let xe=pe.groups;for(let we=0,Ce=xe.length;we<Ce;we++){let Le=xe[we],Ie=ye[Le.materialIndex];Ie&&Ie.visible&&_.push(D,pe,Ie,ie,I.z,Le)}}else ye.visible&&_.push(D,pe,ye,ie,I.z,null)}}let re=D.children;for(let pe=0,ye=re.length;pe<ye;pe++)rl(re[pe],ee,ie,le)}function sl(D,ee,ie,le){let re=D.opaque,pe=D.transmissive,ye=D.transparent;f.setupLightsView(ie),b===!0&&_e.setGlobalState(v.clippingPlanes,ie),pe.length>0&&(function(xe,we,Ce,Le){if((Ce.isScene===!0?Ce.overrideMaterial:null)!==null)return;let We=K.isWebGL2;q===null&&(q=new fn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")?rr:qn,minFilter:Qr,samples:We?4:0})),v.getDrawingBufferSize(Q),We?q.setSize(Q.x,Q.y):q.setSize(Ha(Q.x),Ha(Q.y));let Ot=v.getRenderTarget();v.setRenderTarget(q),v.getClearColor(F),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear();let rn=v.toneMapping;v.toneMapping=Tn,xr(xe,Ce,Le),Z.updateMultisampleRenderTarget(q),Z.updateRenderTargetMipmap(q);let Nn=!1;for(let Xe=0,$e=we.length;Xe<$e;Xe++){let Et=we[Xe],vt=Et.object,De=Et.geometry,Ne=Et.material,Vi=Et.group;if(Ne.side===2&&vt.layers.test(Le.layers)){let qs=Ne.side;Ne.side=yt,Ne.needsUpdate=!0,al(vt,Ce,Le,De,Ne,Vi),Ne.side=qs,Ne.needsUpdate=!0,Nn=!0}}Nn===!0&&(Z.updateMultisampleRenderTarget(q),Z.updateRenderTargetMipmap(q)),v.setRenderTarget(Ot),v.setClearColor(F,j),v.toneMapping=rn})(re,pe,ee,ie),le&&w.viewport(N.copy(le)),re.length>0&&xr(re,ee,ie),pe.length>0&&xr(pe,ee,ie),ye.length>0&&xr(ye,ee,ie),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function xr(D,ee,ie){let le=ee.isScene===!0?ee.overrideMaterial:null;for(let re=0,pe=D.length;re<pe;re++){let ye=D[re],xe=ye.object,we=ye.geometry,Ce=le===null?ye.material:le,Le=ye.group;xe.layers.test(ie.layers)&&al(xe,ee,ie,we,Ce,Le)}}function al(D,ee,ie,le,re,pe){D.onBeforeRender(v,ee,ie,le,re,pe),D.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),re.onBeforeRender(v,ee,ie,le,D,pe),re.transparent===!0&&re.side===2&&re.forceSinglePass===!1?(re.side=yt,re.needsUpdate=!0,v.renderBufferDirect(ie,ee,le,re,D,pe),re.side=wn,re.needsUpdate=!0,v.renderBufferDirect(ie,ee,le,re,D,pe),re.side=2):v.renderBufferDirect(ie,ee,le,re,D,pe),D.onAfterRender(v,ee,ie,le,re,pe)}function Mr(D,ee,ie){ee.isScene!==!0&&(ee=U);let le=J.get(D),re=f.state.lights,pe=f.state.shadowsArray,ye=re.state.version,xe=ge.getParameters(D,re.state,pe,ee,ie),we=ge.getProgramCacheKey(xe),Ce=le.programs;le.environment=D.isMeshStandardMaterial?ee.environment:null,le.fog=ee.fog,le.envMap=(D.isMeshStandardMaterial?ue:ae).get(D.envMap||le.environment),Ce===void 0&&(D.addEventListener("dispose",el),Ce=new Map,le.programs=Ce);let Le=Ce.get(we);if(Le!==void 0){if(le.currentProgram===Le&&le.lightsStateVersion===ye)return ll(D,xe),Le}else xe.uniforms=ge.getUniforms(D),D.onBuild(ie,xe,v),D.onBeforeCompile(xe,v),Le=ge.acquireProgram(xe,we),Ce.set(we,Le),le.uniforms=xe.uniforms;let Ie=le.uniforms;return(D.isShaderMaterial||D.isRawShaderMaterial)&&D.clipping!==!0||(Ie.clippingPlanes=_e.uniform),ll(D,xe),le.needsLights=(function(We){return We.isMeshLambertMaterial||We.isMeshToonMaterial||We.isMeshPhongMaterial||We.isMeshStandardMaterial||We.isShadowMaterial||We.isShaderMaterial&&We.lights===!0})(D),le.lightsStateVersion=ye,le.needsLights&&(Ie.ambientLightColor.value=re.state.ambient,Ie.lightProbe.value=re.state.probe,Ie.directionalLights.value=re.state.directional,Ie.directionalLightShadows.value=re.state.directionalShadow,Ie.spotLights.value=re.state.spot,Ie.spotLightShadows.value=re.state.spotShadow,Ie.rectAreaLights.value=re.state.rectArea,Ie.ltc_1.value=re.state.rectAreaLTC1,Ie.ltc_2.value=re.state.rectAreaLTC2,Ie.pointLights.value=re.state.point,Ie.pointLightShadows.value=re.state.pointShadow,Ie.hemisphereLights.value=re.state.hemi,Ie.directionalShadowMap.value=re.state.directionalShadowMap,Ie.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ie.spotShadowMap.value=re.state.spotShadowMap,Ie.spotLightMatrix.value=re.state.spotLightMatrix,Ie.spotLightMap.value=re.state.spotLightMap,Ie.pointShadowMap.value=re.state.pointShadowMap,Ie.pointShadowMatrix.value=re.state.pointShadowMatrix),le.currentProgram=Le,le.uniformsList=null,Le}function ol(D){if(D.uniformsList===null){let ee=D.currentProgram.getUniforms();D.uniformsList=Ei.seqWithValue(ee.seq,D.uniforms)}return D.uniformsList}function ll(D,ee){let ie=J.get(D);ie.outputColorSpace=ee.outputColorSpace,ie.batching=ee.batching,ie.instancing=ee.instancing,ie.instancingColor=ee.instancingColor,ie.skinning=ee.skinning,ie.morphTargets=ee.morphTargets,ie.morphNormals=ee.morphNormals,ie.morphColors=ee.morphColors,ie.morphTargetsCount=ee.morphTargetsCount,ie.numClippingPlanes=ee.numClippingPlanes,ie.numIntersection=ee.numClipIntersection,ie.vertexAlphas=ee.vertexAlphas,ie.vertexTangents=ee.vertexTangents,ie.toneMapping=ee.toneMapping}Un.setAnimationLoop((function(D){js&&js(D)})),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(D){js=D,ot.setAnimationLoop(D),D===null?Un.stop():Un.start()},ot.addEventListener("sessionstart",nl),ot.addEventListener("sessionend",il),this.render=function(D,ee){if(ee!==void 0&&ee.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(ee),ee=ot.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,ee,M),f=tt.get(D,g.length),f.init(),g.push(f),z.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),x.setFromProjectionMatrix(z),B=this.localClippingEnabled,b=_e.init(this.clippingPlanes,B),_=Te.get(D,y.length),_.init(),y.push(_),rl(D,ee,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(H,G),this.info.render.frame++,b===!0&&_e.beginShadows();let ie=f.state.shadowsArray;if(Ue.render(ie,D,ee),b===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),Pe.render(_,D),f.setupLights(v._useLegacyLights),ee.isArrayCamera){let le=ee.cameras;for(let re=0,pe=le.length;re<pe;re++){let ye=le[re];sl(_,D,ye,ye.viewport)}}else sl(_,D,ee);M!==null&&(Z.updateMultisampleRenderTarget(M),Z.updateRenderTargetMipmap(M)),D.isScene===!0&&D.onAfterRender(v,D,ee),xt.resetDefaultState(),O=-1,T=null,g.pop(),f=g.length>0?g[g.length-1]:null,y.pop(),_=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(D,ee,ie){J.get(D.texture).__webglTexture=ee,J.get(D.depthTexture).__webglTexture=ie;let le=J.get(D);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=ie===void 0,le.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(D,ee){let ie=J.get(D);ie.__webglFramebuffer=ee,ie.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(D,ee=0,ie=0){M=D,R=ee,A=ie;let le=!0,re=null,pe=!1,ye=!1;if(D){let xe=J.get(D);xe.__useDefaultFramebuffer!==void 0?(w.bindFramebuffer(te.FRAMEBUFFER,null),le=!1):xe.__webglFramebuffer===void 0?Z.setupRenderTarget(D):xe.__hasExternalTextures&&Z.rebindTextures(D,J.get(D.texture).__webglTexture,J.get(D.depthTexture).__webglTexture);let we=D.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);let Ce=J.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(re=Array.isArray(Ce[ee])?Ce[ee][ie]:Ce[ee],pe=!0):re=K.isWebGL2&&D.samples>0&&Z.useMultisampledRTT(D)===!1?J.get(D).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[ie]:Ce,N.copy(D.viewport),X.copy(D.scissor),E=D.scissorTest}else N.copy(V).multiplyScalar($).floor(),X.copy(P).multiplyScalar($).floor(),E=W;if(w.bindFramebuffer(te.FRAMEBUFFER,re)&&K.drawBuffers&&le&&w.drawBuffers(D,re),w.viewport(N),w.scissor(X),w.setScissorTest(E),pe){let xe=J.get(D.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe.__webglTexture,ie)}else if(ye){let xe=J.get(D.texture),we=ee||0;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,xe.__webglTexture,ie||0,we)}O=-1},this.readRenderTargetPixels=function(D,ee,ie,le,re,pe,ye){if(!D||!D.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=J.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ye!==void 0&&(xe=xe[ye]),xe){w.bindFramebuffer(te.FRAMEBUFFER,xe);try{let we=D.texture,Ce=we.format,Le=we.type;if(Ce!==Zt&&Tt.convert(Ce)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ie=Le===rr&&(Y.has("EXT_color_buffer_half_float")||K.isWebGL2&&Y.has("EXT_color_buffer_float"));if(!(Le===qn||Tt.convert(Le)===te.getParameter(te.IMPLEMENTATION_COLOR_READ_TYPE)||Le===Sn&&(K.isWebGL2||Y.has("OES_texture_float")||Y.has("WEBGL_color_buffer_float"))||Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ee>=0&&ee<=D.width-le&&ie>=0&&ie<=D.height-re&&te.readPixels(ee,ie,le,re,Tt.convert(Ce),Tt.convert(Le),pe)}finally{let we=M!==null?J.get(M).__webglFramebuffer:null;w.bindFramebuffer(te.FRAMEBUFFER,we)}}},this.copyFramebufferToTexture=function(D,ee,ie=0){let le=Math.pow(2,-ie),re=Math.floor(ee.image.width*le),pe=Math.floor(ee.image.height*le);Z.setTexture2D(ee,0),te.copyTexSubImage2D(te.TEXTURE_2D,ie,0,0,D.x,D.y,re,pe),w.unbindTexture()},this.copyTextureToTexture=function(D,ee,ie,le=0){let re=ee.image.width,pe=ee.image.height,ye=Tt.convert(ie.format),xe=Tt.convert(ie.type);Z.setTexture2D(ie,0),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,ie.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,ie.unpackAlignment),ee.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,le,D.x,D.y,re,pe,ye,xe,ee.image.data):ee.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,le,D.x,D.y,ee.mipmaps[0].width,ee.mipmaps[0].height,ye,ee.mipmaps[0].data):te.texSubImage2D(te.TEXTURE_2D,le,D.x,D.y,ye,xe,ee.image),le===0&&ie.generateMipmaps&&te.generateMipmap(te.TEXTURE_2D),w.unbindTexture()},this.copyTextureToTexture3D=function(D,ee,ie,le,re=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let pe=D.max.x-D.min.x+1,ye=D.max.y-D.min.y+1,xe=D.max.z-D.min.z+1,we=Tt.convert(le.format),Ce=Tt.convert(le.type),Le;if(le.isData3DTexture)Z.setTexture3D(le,0),Le=te.TEXTURE_3D;else{if(!le.isDataArrayTexture&&!le.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Z.setTexture2DArray(le,0),Le=te.TEXTURE_2D_ARRAY}te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,le.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,le.unpackAlignment);let Ie=te.getParameter(te.UNPACK_ROW_LENGTH),We=te.getParameter(te.UNPACK_IMAGE_HEIGHT),Ot=te.getParameter(te.UNPACK_SKIP_PIXELS),rn=te.getParameter(te.UNPACK_SKIP_ROWS),Nn=te.getParameter(te.UNPACK_SKIP_IMAGES),Xe=ie.isCompressedTexture?ie.mipmaps[re]:ie.image;te.pixelStorei(te.UNPACK_ROW_LENGTH,Xe.width),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Xe.height),te.pixelStorei(te.UNPACK_SKIP_PIXELS,D.min.x),te.pixelStorei(te.UNPACK_SKIP_ROWS,D.min.y),te.pixelStorei(te.UNPACK_SKIP_IMAGES,D.min.z),ie.isDataTexture||ie.isData3DTexture?te.texSubImage3D(Le,re,ee.x,ee.y,ee.z,pe,ye,xe,we,Ce,Xe.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),te.compressedTexSubImage3D(Le,re,ee.x,ee.y,ee.z,pe,ye,xe,we,Xe.data)):te.texSubImage3D(Le,re,ee.x,ee.y,ee.z,pe,ye,xe,we,Ce,Xe),te.pixelStorei(te.UNPACK_ROW_LENGTH,Ie),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,We),te.pixelStorei(te.UNPACK_SKIP_PIXELS,Ot),te.pixelStorei(te.UNPACK_SKIP_ROWS,rn),te.pixelStorei(te.UNPACK_SKIP_IMAGES,Nn),re===0&&le.generateMipmaps&&te.generateMipmap(Le),w.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?Z.setTextureCube(D,0):D.isData3DTexture?Z.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Z.setTexture2DArray(D,0):Z.setTexture2D(D,0),w.unbindTexture()},this.resetState=function(){R=0,A=0,M=null,w.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===zo?"display-p3":"srgb",t.unpackColorSpace=Be.workingColorSpace===Ds?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qe?Jn:jc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Jn?qe:pn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},no=class extends ar{};no.prototype.isWebGL1Renderer=!0;var _s=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Sp=new L;var Tp=new L,Ep=new L,wp=new L,Ap=new he,Rp=new he,Cp=new Ee,Pp=new L,Lp=new L,Ip=new L,Dp=new he,Up=new he,Np=new he;var Op=new L,Fp=new L;var Bp=new L,zp=new ze,kp=new ze,Hp=new L,Gp=new Ee,Vp=new L,Wp=new $t,Xp=new Ee,jp=new Pi;var qp=new Ee,Yp=new Ee;var Zp=new Ee,Jp=new Ee;var Kp=new Pt,$p=new Ee,Qp=new Ze,ef=new $t;var io=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,r=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];r.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var tf=new Ee,nf=new Ee,rf=new Ee,sf=new Ee,af=new Di,of=new Pt,lf=new $t,cf=new L,hf=new io,uf=new Ze;var df=new L,pf=new L,ff=new Ee,mf=new Pi,gf=new $t;var vf=new L,_f=new L;var yf=new Ee,xf=new Pi,Mf=new $t,bf=new L;var ys=class extends Rt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=n[r]-a,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new he:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,r=[],s=[],a=[],o=new L,c=new Ee;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new L)}s[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(st(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(st(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},or=class extends Lt{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new he,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ro=class extends or{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ho(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Xr=new L,Aa=new Ho,Ra=new Ho,Ca=new Ho,so=class extends Lt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=r[(l-1)%s]:(Xr.subVectors(r[0],r[1]).add(r[0]),o=Xr);let d=r[l%s],u=r[(l+1)%s];if(this.closed||l+2<s?c=r[(l+2)%s]:(Xr.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(c),p);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),Aa.initNonuniformCatmullRom(o.x,d.x,u.x,c.x,m,_,f),Ra.initNonuniformCatmullRom(o.y,d.y,u.y,c.y,m,_,f),Ca.initNonuniformCatmullRom(o.z,d.z,u.z,c.z,m,_,f)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(o.x,d.x,u.x,c.x,this.tension),Ra.initCatmullRom(o.y,d.y,u.y,c.y,this.tension),Ca.initCatmullRom(o.z,d.z,u.z,c.z,this.tension));return n.set(Aa.calc(h),Ra.calc(h),Ca.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rc(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function er(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function tr(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var xs=class extends Lt{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,r.x,s.x,a.x,o.x),tr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends Lt{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,r.x,s.x,a.x,o.x),tr(e,r.y,s.y,a.y,o.y),tr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ms=class extends Lt{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Lt{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Lt{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(er(e,r.x,s.x,a.x),er(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Lt{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(er(e,r.x,s.x,a.x),er(e,r.y,s.y,a.y),er(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Lt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(Rc(o,c.x,l.x,h.x,d.x),Rc(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},Es=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:so,CubicBezierCurve:xs,CubicBezierCurve3:ao,EllipseCurve:or,LineCurve:Ms,LineCurve3:oo,QuadraticBezierCurve:bs,QuadraticBezierCurve3:Ss,SplineCurve:Ts}),lo=class extends Lt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Es[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Es[r.type]().fromJSON(r))}return this}},lr=class extends lo{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ms(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new bs(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new xs(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ts(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new or(e,t,n,r,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ws=class i extends Je{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new L,u=new he,p=new L,m=new L,_=new L,f=0,y=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,y=e[g+1].y-e[g].y,p.x=1*y,p.y=-f,p.z=0*y,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:f=e[g+1].x-e[g].x,y=e[g+1].y-e[g].y,p.x=1*y,p.y=-f,p.z=0*y,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(m)}for(let g=0;g<=t;g++){let v=n+g*h*r,S=Math.sin(v),R=Math.cos(v);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*S,d.y=e[A].y,d.z=e[A].x*R,a.push(d.x,d.y,d.z),u.x=g/t,u.y=A/(e.length-1),o.push(u.x,u.y);let M=c[3*A+0]*S,O=c[3*A+1],T=c[3*A+0]*R;l.push(M,O,T)}}for(let g=0;g<t;g++)for(let v=0;v<e.length-1;v++){let S=v+g*e.length,R=S,A=S+e.length,M=S+e.length+1,O=S+1;s.push(R,A,O),s.push(M,O,A)}this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},co=class i extends ws{constructor(e=1,t=1,n=4,r=8){let s=new lr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ho=class i extends Je{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new L,h=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ni=class i extends Je{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],m=0,_=[],f=n/2,y=0;function g(v){let S=m,R=new he,A=new L,M=0,O=v===!0?e:t,T=v===!0?1:-1;for(let X=1;X<=r;X++)d.push(0,f*T,0),u.push(0,T,0),p.push(.5,.5),m++;let N=m;for(let X=0;X<=r;X++){let E=X/r*c+o,F=Math.cos(E),j=Math.sin(E);A.x=O*j,A.y=f*T,A.z=O*F,d.push(A.x,A.y,A.z),u.push(0,T,0),R.x=.5*F+.5,R.y=.5*j*T+.5,p.push(R.x,R.y),m++}for(let X=0;X<r;X++){let E=S+X,F=N+X;v===!0?h.push(F,F+1,E):h.push(F+1,F,E),M+=3}l.addGroup(y,M,v===!0?1:2),y+=M}(function(){let v=new L,S=new L,R=0,A=(t-e)/n;for(let M=0;M<=s;M++){let O=[],T=M/s,N=T*(t-e)+e;for(let X=0;X<=r;X++){let E=X/r,F=E*c+o,j=Math.sin(F),ne=Math.cos(F);S.x=N*j,S.y=-T*n+f,S.z=N*ne,d.push(S.x,S.y,S.z),v.set(j,A,ne).normalize(),u.push(v.x,v.y,v.z),p.push(E,1-T),O.push(m++)}_.push(O)}for(let M=0;M<r;M++)for(let O=0;O<s;O++){let T=_[O][M],N=_[O+1][M],X=_[O+1][M+1],E=_[O][M+1];h.push(T,N,E),h.push(N,X,E),R+=6}l.addGroup(y,R,0),y+=R})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uo=class i extends Ni{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class i extends Je{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(u,p,m,_){let f=_+1,y=[];for(let g=0;g<=f;g++){y[g]=[];let v=u.clone().lerp(m,g/f),S=p.clone().lerp(m,g/f),R=f-g;for(let A=0;A<=R;A++)y[g][A]=A===0&&g===f?v:v.clone().lerp(S,A/R)}for(let g=0;g<f;g++)for(let v=0;v<2*(f-g)-1;v++){let S=Math.floor(v/2);v%2==0?(c(y[g][S+1]),c(y[g+1][S]),c(y[g][S])):(c(y[g][S+1]),c(y[g+1][S+1]),c(y[g+1][S]))}}function c(u){s.push(u.x,u.y,u.z)}function l(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(u,p,m,_){_<0&&u.x===1&&(a[p]=u.x-1),m.x===0&&m.z===0&&(a[p]=_/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new L,m=new L,_=new L;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],m),l(t[f+2],_),o(p,m,_,u)})(r),(function(u){let p=new L;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(u),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(n),(function(){let u=new L;for(let m=0;m<s.length;m+=3){u.x=s[m+0],u.y=s[m+1],u.z=s[m+2];let _=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(_,1-f)}var p;(function(){let m=new L,_=new L,f=new L,y=new L,g=new he,v=new he,S=new he;for(let R=0,A=0;R<s.length;R+=9,A+=6){m.set(s[R+0],s[R+1],s[R+2]),_.set(s[R+3],s[R+4],s[R+5]),f.set(s[R+6],s[R+7],s[R+8]),g.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),y.copy(m).add(_).add(f).divideScalar(3);let M=d(y);h(g,A+0,m,M),h(v,A+2,_,M),h(S,A+4,f,M)}})(),(function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],f=a[m+2],y=a[m+4],g=Math.max(_,f,y),v=Math.min(_,f,y);g>.9&&v<.1&&(_<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),y<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},po=class i extends $n{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},jr=new L,qr=new L,Pa=new L,Yr=new jn,fo=class extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos($r*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:f,c:y}=Yr;if(_.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),y.fromBufferAttribute(o,l[2]),Yr.getNormal(Pa),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,d[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let v=(g+1)%3,S=d[g],R=d[v],A=Yr[h[g]],M=Yr[h[v]],O=`${S}_${R}`,T=`${R}_${S}`;T in u&&u[T]?(Pa.dot(u[T].normal)<=s&&(p.push(A.x,A.y,A.z),p.push(M.x,M.y,M.z)),u[T]=null):O in u||(u[O]={index0:l[g],index1:l[v],normal:Pa.clone()})}}for(let m in u)if(u[m]){let{index0:_,index1:f}=u[m];jr.fromBufferAttribute(o,_),qr.fromBufferAttribute(o,f),p.push(jr.x,jr.y,jr.z),p.push(qr.x,qr.y,qr.z)}this.setAttribute("position",new be(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},As=class extends lr{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new lr().fromJSON(r))}return this}},jd=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Cc(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,u,p;if(n&&(s=(function(m,_,f,y){let g=[],v,S,R,A,M;for(v=0,S=_.length;v<S;v++)R=_[v]*y,A=v<S-1?_[v+1]*y:m.length,M=Cc(m,R,A,y,!1),M===M.next&&(M.steiner=!0),g.push(ep(M));for(g.sort(Kd),v=0;v<g.length;v++)f=$d(g[v],f);return f})(i,e,s,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let m=t;m<r;m+=t)d=i[m],u=i[m+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return cr(s,a,t,o,c,p,0),a};function Cc(i,e,t,n,r){let s,a;if(r===(function(o,c,l,h){let d=0;for(let u=c,p=l-h;u<l;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Pc(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Pc(s,i[s],i[s+1],a);return a&&Ns(a,a.next)&&(ur(a),a=a.next),a}function Qn(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ns(n,n.next)&&je(n.prev,n,n.next)!==0)n=n.next;else{if(ur(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function cr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,d,u,p){let m=h;do m.z===0&&(m.z=mo(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(_){let f,y,g,v,S,R,A,M,O=1;do{for(y=_,_=null,S=null,R=0;y;){for(R++,g=y,A=0,f=0;f<O&&(A++,g=g.nextZ,g);f++);for(M=O;A>0||M>0&&g;)A!==0&&(M===0||!g||y.z<=g.z)?(v=y,y=y.nextZ,A--):(v=g,g=g.nextZ,M--),S?S.nextZ=v:_=v,v.prevZ=S,S=v;y=g}S.nextZ=null,O*=2}while(R>1)})(m)})(i,n,r,s);let o,c,l=i;for(;i.prev!==i.next;)if(o=i.prev,c=i.next,s?Yd(i,n,r,s):qd(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ur(i),i=c.next,l=c.next;else if((i=c)===l){a?a===1?cr(i=Zd(Qn(i),e,t),e,t,n,r,s,2):a===2&&Jd(i,e,t,n,r,s):cr(Qn(i),e,t,n,r,s,1);break}}function qd(i){let e=i.prev,t=i,n=i.next;if(je(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=r<s?r<a?r:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,u=r>s?r>a?r:a:s>a?s:a,p=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Si(r,o,s,c,a,l,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yd(i,e,t,n){let r=i.prev,s=i,a=i.next;if(je(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,d=s.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,_=o>c?o>l?o:l:c>l?c:l,f=h>d?h>u?h:u:d>u?d:u,y=mo(p,m,e,t,n),g=mo(_,f,e,t,n),v=i.prevZ,S=i.nextZ;for(;v&&v.z>=y&&S&&S.z<=g;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==r&&v!==a&&Si(o,h,c,d,l,u,v.x,v.y)&&je(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=p&&S.x<=_&&S.y>=m&&S.y<=f&&S!==r&&S!==a&&Si(o,h,c,d,l,u,S.x,S.y)&&je(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=y;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==r&&v!==a&&Si(o,h,c,d,l,u,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=g;){if(S.x>=p&&S.x<=_&&S.y>=m&&S.y<=f&&S!==r&&S!==a&&Si(o,h,c,d,l,u,S.x,S.y)&&je(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zd(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Ns(r,s)&&nh(r,n,n.next,s)&&hr(r,s)&&hr(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ur(n),ur(n.next),n=i=s),n=n.next}while(n!==i);return Qn(n)}function Jd(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tp(a,o)){let c=ih(a,o);return a=Qn(a,a.next),c=Qn(c,c.next),cr(a,e,t,n,r,s,0),void cr(c,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function Kd(i,e){return i.x-e.x}function $d(i,e){let t=(function(r,s){let a,o=s,c=-1/0,l=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,a=o.x<o.next.x?o:o.next,f===l))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,m,_=1/0;o=a;do l>=o.x&&o.x>=u&&l!==o.x&&Si(h<p?l:c,h,u,p,h<p?c:l,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(l-o.x),hr(o,r)&&(m<_||m===_&&(o.x>a.x||o.x===a.x&&Qd(a,o)))&&(a=o,_=m)),o=o.next;while(o!==d);return a})(i,e);if(!t)return e;let n=ih(t,i);return Qn(n,n.next),Qn(t,t.next)}function Qd(i,e){return je(i.prev,i,e.prev)<0&&je(e.next,i,i.next)<0}function mo(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function ep(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Si(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function tp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&nh(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(hr(i,e)&&hr(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(je(i.prev,i,e.prev)||je(i,e.prev,e))||Ns(i,e)&&je(i.prev,i,i.next)>0&&je(e.prev,e,e.next)>0)}function je(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ns(i,e){return i.x===e.x&&i.y===e.y}function nh(i,e,t,n){let r=Jr(je(i,e,t)),s=Jr(je(i,e,n)),a=Jr(je(t,n,i)),o=Jr(je(t,n,e));return r!==s&&a!==o||!(r!==0||!Zr(i,t,e))||!(s!==0||!Zr(i,n,e))||!(a!==0||!Zr(t,i,n))||!(o!==0||!Zr(t,e,n))}function Zr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jr(i){return i>0?1:i<0?-1:0}function hr(i,e){return je(i.prev,i,i.next)<0?je(i,e,i.next)>=0&&je(i,i.prev,e)>=0:je(i,e,i.prev)<0||je(i,i.next,e)<0}function ih(i,e){let t=new go(i.i,i.x,i.y),n=new go(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Pc(i,e,t,n){let r=new go(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function go(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var En=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Lc(e),Ic(n,e);let a=e.length;t.forEach(Lc);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Ic(n,t[c]);let o=jd(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Lc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ic(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vo=class i extends Je{constructor(e=new As([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:np,v,S,R,A,M,O=!1;y&&(v=y.getSpacedPoints(h),O=!0,u=!1,S=y.computeFrenetFrames(h,!1),R=new L,A=new L,M=new L),u||(f=0,p=0,m=0,_=0);let T=o.extractPoints(l),N=T.shape,X=T.holes;if(!En.isClockWise(N)){N=N.reverse();for(let I=0,U=X.length;I<U;I++){let k=X[I];En.isClockWise(k)&&(X[I]=k.reverse())}}let E=En.triangulateShape(N,X),F=N;for(let I=0,U=X.length;I<U;I++){let k=X[I];N=N.concat(k)}function j(I,U,k){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(U,k)}let ne=N.length,oe=E.length;function $(I,U,k){let Y,K,w,se=I.x-U.x,J=I.y-U.y,Z=k.x-I.x,ae=k.y-I.y,ue=se*se+J*J,fe=se*ae-J*Z;if(Math.abs(fe)>Number.EPSILON){let me=Math.sqrt(ue),Me=Math.sqrt(Z*Z+ae*ae),ge=U.x-J/me,ve=U.y+se/me,Te=((k.x-ae/Me-ge)*ae-(k.y+Z/Me-ve)*Z)/(se*ae-J*Z);Y=ge+se*Te-I.x,K=ve+J*Te-I.y;let tt=Y*Y+K*K;if(tt<=2)return new he(Y,K);w=Math.sqrt(tt/2)}else{let me=!1;se>Number.EPSILON?Z>Number.EPSILON&&(me=!0):se<-Number.EPSILON?Z<-Number.EPSILON&&(me=!0):Math.sign(J)===Math.sign(ae)&&(me=!0),me?(Y=-J,K=se,w=Math.sqrt(ue)):(Y=se,K=J,w=Math.sqrt(ue/2))}return new he(Y/w,K/w)}let H=[];for(let I=0,U=F.length,k=U-1,Y=I+1;I<U;I++,k++,Y++)k===U&&(k=0),Y===U&&(Y=0),H[I]=$(F[I],F[k],F[Y]);let G=[],V,P=H.concat();for(let I=0,U=X.length;I<U;I++){let k=X[I];V=[];for(let Y=0,K=k.length,w=K-1,se=Y+1;Y<K;Y++,w++,se++)w===K&&(w=0),se===K&&(se=0),V[Y]=$(k[Y],k[w],k[se]);G.push(V),P=P.concat(V)}for(let I=0;I<f;I++){let U=I/f,k=p*Math.cos(U*Math.PI/2),Y=m*Math.sin(U*Math.PI/2)+_;for(let K=0,w=F.length;K<w;K++){let se=j(F[K],H[K],Y);b(se.x,se.y,-k)}for(let K=0,w=X.length;K<w;K++){let se=X[K];V=G[K];for(let J=0,Z=se.length;J<Z;J++){let ae=j(se[J],V[J],Y);b(ae.x,ae.y,-k)}}}let W=m+_;for(let I=0;I<ne;I++){let U=u?j(N[I],P[I],W):N[I];O?(A.copy(S.normals[0]).multiplyScalar(U.x),R.copy(S.binormals[0]).multiplyScalar(U.y),M.copy(v[0]).add(A).add(R),b(M.x,M.y,M.z)):b(U.x,U.y,0)}for(let I=1;I<=h;I++)for(let U=0;U<ne;U++){let k=u?j(N[U],P[U],W):N[U];O?(A.copy(S.normals[I]).multiplyScalar(k.x),R.copy(S.binormals[I]).multiplyScalar(k.y),M.copy(v[I]).add(A).add(R),b(M.x,M.y,M.z)):b(k.x,k.y,d/h*I)}for(let I=f-1;I>=0;I--){let U=I/f,k=p*Math.cos(U*Math.PI/2),Y=m*Math.sin(U*Math.PI/2)+_;for(let K=0,w=F.length;K<w;K++){let se=j(F[K],H[K],Y);b(se.x,se.y,d+k)}for(let K=0,w=X.length;K<w;K++){let se=X[K];V=G[K];for(let J=0,Z=se.length;J<Z;J++){let ae=j(se[J],V[J],Y);O?b(ae.x,ae.y+v[h-1].y,v[h-1].x+k):b(ae.x,ae.y,d+k)}}}function x(I,U){let k=I.length;for(;--k>=0;){let Y=k,K=k-1;K<0&&(K=I.length-1);for(let w=0,se=h+2*f;w<se;w++){let J=ne*w,Z=ne*(w+1);q(U+Y+J,U+K+J,U+K+Z,U+Y+Z)}}}function b(I,U,k){c.push(I),c.push(U),c.push(k)}function B(I,U,k){z(I),z(U),z(k);let Y=r.length/3,K=g.generateTopUV(n,r,Y-3,Y-2,Y-1);Q(K[0]),Q(K[1]),Q(K[2])}function q(I,U,k,Y){z(I),z(U),z(Y),z(U),z(k),z(Y);let K=r.length/3,w=g.generateSideWallUV(n,r,K-6,K-3,K-2,K-1);Q(w[0]),Q(w[1]),Q(w[3]),Q(w[1]),Q(w[2]),Q(w[3])}function z(I){r.push(c[3*I+0]),r.push(c[3*I+1]),r.push(c[3*I+2])}function Q(I){s.push(I.x),s.push(I.y)}(function(){let I=r.length/3;if(u){let U=0,k=ne*U;for(let Y=0;Y<oe;Y++){let K=E[Y];B(K[2]+k,K[1]+k,K[0]+k)}U=h+2*f,k=ne*U;for(let Y=0;Y<oe;Y++){let K=E[Y];B(K[0]+k,K[1]+k,K[2]+k)}}else{for(let U=0;U<oe;U++){let k=E[U];B(k[2],k[1],k[0])}for(let U=0;U<oe;U++){let k=E[U];B(k[0]+ne*h,k[1]+ne*h,k[2]+ne*h)}}n.addGroup(I,r.length/3-I,0)})(),(function(){let I=r.length/3,U=0;x(F,U),U+=F.length;for(let k=0,Y=X.length;k<Y;k++){let K=X[k];x(K,U),U+=K.length}n.addGroup(I,r.length/3-I,1)})()}this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Es[r.type]().fromJSON(r)),new i(n,e.options)}},np={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*r],h=e[3*r+1];return[new he(s,a),new he(o,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*r],p=e[3*r+1],m=e[3*r+2],_=e[3*s],f=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-d),new he(u,1-m),new he(_,1-y)]:[new he(o,1-c),new he(h,1-d),new he(p,1-m),new he(f,1-y)]}},_o=class i extends $n{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},dr=class i extends $n{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yo=class i extends Je{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new L,m=new he;for(let _=0;_<=r;_++){for(let f=0;f<=n;f++){let y=s+f/n*a;p.x=d*Math.cos(y),p.y=d*Math.sin(y),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<r;_++){let f=_*(n+1);for(let y=0;y<n;y++){let g=y+f,v=g,S=g+n+1,R=g+n+2,A=g+1;o.push(v,S,A),o.push(S,R,A)}}this.setIndex(o),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xo=class i extends Je{constructor(e=new As([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;En.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,y=m.length;f<y;f++){let g=m[f];En.isClockWise(g)===!0&&(m[f]=g.reverse())}let _=En.triangulateShape(p,m);for(let f=0,y=m.length;f<y;f++){let g=m[f];p=p.concat(g)}for(let f=0,y=p.length;f<y;f++){let g=p[f];r.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let f=0,y=_.length;f<y;f++){let g=_[f],v=g[0]+d,S=g[1]+d,R=g[2]+d;n.push(v,S,R),c+=3}}this.setIndex(n),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},pr=class i extends Je{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new L,u=new L,p=[],m=[],_=[],f=[];for(let y=0;y<=n;y++){let g=[],v=y/n,S=0;y===0&&a===0?S=.5/t:y===n&&c===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){let A=R/t;d.x=-e*Math.cos(r+A*s)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(r+A*s)*Math.sin(a+v*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(A+S,1-v),g.push(l++)}h.push(g)}for(let y=0;y<n;y++)for(let g=0;g<t;g++){let v=h[y][g+1],S=h[y][g],R=h[y+1][g],A=h[y+1][g+1];(y!==0||a>0)&&p.push(v,S,A),(y!==n-1||c<Math.PI)&&p.push(S,R,A)}this.setIndex(p),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mo=class i extends $n{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fr=class i extends Je{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new L,d=new L,u=new L;for(let p=0;p<=n;p++)for(let m=0;m<=r;m++){let _=m/r*s,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(_),d.y=(e+t*Math.cos(f))*Math.sin(_),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=r;m++){let _=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,y=(r+1)*(p-1)+m,g=(r+1)*p+m;a.push(_,f,g),a.push(f,y,g)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},bo=class i extends Je{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],l=[],h=[],d=new L,u=new L,p=new L,m=new L,_=new L,f=new L,y=new L;for(let v=0;v<=n;++v){let S=v/n*s*Math.PI*2;g(S,s,a,e,p),g(S+.01,s,a,e,m),f.subVectors(m,p),y.addVectors(m,p),_.crossVectors(f,y),y.crossVectors(_,f),_.normalize(),y.normalize();for(let R=0;R<=r;++R){let A=R/r*Math.PI*2,M=-t*Math.cos(A),O=t*Math.sin(A);d.x=p.x+(M*y.x+O*_.x),d.y=p.y+(M*y.y+O*_.y),d.z=p.z+(M*y.z+O*_.z),c.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),l.push(u.x,u.y,u.z),h.push(v/n),h.push(R/r)}}for(let v=1;v<=n;v++)for(let S=1;S<=r;S++){let R=(r+1)*(v-1)+(S-1),A=(r+1)*v+(S-1),M=(r+1)*v+S,O=(r+1)*(v-1)+S;o.push(R,A,O),o.push(A,M,O)}function g(v,S,R,A,M){let O=Math.cos(v),T=Math.sin(v),N=R/S*v,X=Math.cos(N);M.x=A*(2+X)*.5*O,M.y=A*(2+X)*T*.5,M.z=A*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},So=class i extends Je{constructor(e=new Ss(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new he,h=new L,d=[],u=[],p=[],m=[];function _(f){h=e.getPointAt(f/t,h);let y=a.normals[f],g=a.binormals[f];for(let v=0;v<=r;v++){let S=v/r*Math.PI*2,R=Math.sin(S),A=-Math.cos(S);c.x=A*y.x+R*g.x,c.y=A*y.y+R*g.y,c.z=A*y.z+R*g.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let y=0;y<=r;y++)l.x=f/t,l.y=y/r,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let y=1;y<=r;y++){let g=(r+1)*(f-1)+(y-1),v=(r+1)*f+(y-1),S=(r+1)*f+y,R=(r+1)*(f-1)+y;m.push(g,v,R),m.push(v,S,R)}})()})(),this.setIndex(m),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Es[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},To=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new L,s=new L;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let _=0;_<3;_++){let f=o.getX(p+_),y=o.getX(p+(_+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,y),Dc(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Dc(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Dc(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Sf=Object.freeze({__proto__:null,BoxGeometry:Rn,CapsuleGeometry:co,CircleGeometry:ho,ConeGeometry:uo,CylinderGeometry:Ni,DodecahedronGeometry:po,EdgesGeometry:fo,ExtrudeGeometry:vo,IcosahedronGeometry:_o,LatheGeometry:ws,OctahedronGeometry:dr,PlaneGeometry:Ui,PolyhedronGeometry:$n,RingGeometry:yo,ShapeGeometry:xo,SphereGeometry:pr,TetrahedronGeometry:Mo,TorusGeometry:fr,TorusKnotGeometry:bo,TubeGeometry:So,WireframeGeometry:To});var It=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Kr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eo=class extends Oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:s=e,o=2*t-n;break;case Hl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=e,c=2*n-t;break;case Hl:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(r-t),_=m*m,f=_*m,y=-u*f+2*u*_-u*m,g=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*m+1,v=(-1-p)*f+(1.5+p)*_+.5*m,S=p*f-p*_;for(let R=0;R!==o;++R)s[R]=y*a[h+R]+g*a[l+R]+v*a[c+R]+S*a[d+R];return s}},wo=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}},Ao=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&ip(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ia,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Vt.prototype.TimeBufferType=Float32Array,Vt.prototype.ValueBufferType=Float32Array,Vt.prototype.DefaultInterpolation=ts;var Wn=class extends Vt{};Wn.prototype.ValueTypeName="bool",Wn.prototype.ValueBufferType=Array,Wn.prototype.DefaultInterpolation=es,Wn.prototype.InterpolantFactoryMethodLinear=void 0,Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Vt{};Ro.prototype.ValueTypeName="color";var Co=class extends Vt{};Co.prototype.ValueTypeName="number";var Po=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Kt.slerpFlat(s,0,a,l-o,a,l,c);return s}},nr=class extends Vt{InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion",nr.prototype.DefaultInterpolation=ts,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Vt{};Xn.prototype.ValueTypeName="string",Xn.prototype.ValueBufferType=Array,Xn.prototype.DefaultInterpolation=es,Xn.prototype.InterpolantFactoryMethodLinear=void 0,Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Vt{};Lo.prototype.ValueTypeName="vector";var Io=class{constructor(e,t,n){let r=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},rp=new Io,Do=class{constructor(e){this.manager=e!==void 0?e:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Rs=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},La=new Ee,Uc=new L,Nc=new L,Cs=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uc),Nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nc),t.updateMatrixWorld(),La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Oc=new Ee,Ki=new L,Ia=new L,Uo=class extends Cs{constructor(){super(new ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ki.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ki),Ia.copy(n.position),Ia.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ia),n.updateMatrixWorld(),r.makeTranslation(-Ki.x,-Ki.y,-Ki.z),Oc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc)}},Dt=class extends mr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Uo}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},No=class extends Cs{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new No}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Tf=new Ee,Ef=new Ee,wf=new Ee;var Af=new L,Rf=new Kt,Cf=new L,Pf=new L;var Lf=new L,If=new Kt,Df=new L,Uf=new L;var Go="\\[\\]\\.:\\/",sp=new RegExp("["+Go+"]","g"),Da="[^"+Go+"]",ap="[^"+Go.replace("\\.","")+"]",op=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Da)+/(WCOD+)?/.source.replace("WCOD",ap)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Da)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Da)+"$"),lp=["material","materials","bones","map"],Ge=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sp,"")}static parseTrackName(e){let t=op.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);lp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=class{constructor(i,e,t){let n=t||Ge.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray],Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nf=new Float32Array(1);var Of=new he;var Ff=new L,Bf=new L;var zf=new L;var kf=new L,Hf=new Ee,Gf=new Ee;var Vf=new L,Wf=new Re,Xf=new Re;var jf=new L,qf=new L,Yf=new L;var Zf=new L,Jf=new sr;var Kf=new Pt;var $f=new L;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Vo(i=1){let e=i>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Wt(i,e,t,{repeat:n=[1,1],wrap:r=!0,srgb:s=!0}={}){let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d");t(o,i,e);let c=new ys(a);return s&&(c.colorSpace=qe),r&&(c.wrapS=c.wrapT=ir,c.repeat.set(n[0],n[1])),c.anisotropy=8,c.needsUpdate=!0,c}function rh(i=[4,4]){return Wt(512,512,(e,t,n)=>{let r=Vo(7),s=8,a=n/s;for(let o=0;o<s;o++){let c=["#c9a97f","#c4a176","#cfb089","#bd9a70","#d1b28b"][Math.floor(r()*5)];e.fillStyle=c,e.fillRect(0,o*a,t,a);for(let h=0;h<18;h++){e.strokeStyle=`rgba(${90+r()*40},${60+r()*30},${35+r()*20},${.05+r()*.07})`,e.lineWidth=.8+r()*1.4;let d=o*a+5+r()*(a-10);e.beginPath(),e.moveTo(-10,d),e.bezierCurveTo(t*.3,d+(r()-.5)*7,t*.7,d+(r()-.5)*7,t+10,d+(r()-.5)*4),e.stroke()}e.fillStyle="rgba(74,52,34,.32)",e.fillRect(0,o*a,t,1.4);let l=2+Math.floor(r()*2);for(let h=0;h<l;h++){let d=(h+r()*.8)/l*t+o%2*40;e.fillRect(d%t,o*a,1.4,a)}e.fillStyle="rgba(255,244,222,.10)",e.fillRect(0,o*a+1.6,t,a*.16)}},{repeat:i})}function Os({cols:i=4,repeat:e=[1,1],base:t=["#d9d4ca","#d2cdc2","#dedad1"],grout:n="#a9a297",accent:r=null,seed:s=3}={}){return Wt(512,512,(a,o,c)=>{let l=Vo(s),h=o/i;a.fillStyle=n,a.fillRect(0,0,o,c);for(let d=0;d<i;d++)for(let u=0;u<i;u++)if(a.fillStyle=t[Math.floor(l()*t.length)],a.fillRect(u*h+3,d*h+3,h-6,h-6),a.fillStyle="rgba(255,255,255,.07)",a.fillRect(u*h+3,d*h+3,h-6,h*.16),r&&(u+d)%2===0){a.save(),a.translate(u*h+h/2,d*h+h/2),a.rotate(Math.PI/4),a.fillStyle=r;let p=h*.15;a.fillRect(-p,-p,p*2,p*2),a.restore()}},{repeat:e})}function Fs(i=[2,3]){return Os({cols:5,repeat:i,base:["#dbe7e9","#d2e0e3","#e4eef0","#cbdadd"],grout:"#b3c5c8",accent:"#a9c7c4",seed:11})}function sh(){return Wt(512,384,(i,e,t)=>{i.fillStyle="#e7dcc8",i.fillRect(0,0,e,t),i.strokeStyle="#b7715a",i.lineWidth=16,i.strokeRect(16,16,e-32,t-32),i.strokeStyle="#35525a",i.lineWidth=5,i.strokeRect(38,38,e-76,t-76);let n=e/2,r=t/2,s=(a,o,c,l,h)=>{i.beginPath(),i.moveTo(a,o-l),i.lineTo(a+c,o),i.lineTo(a,o+l),i.lineTo(a-c,o),i.closePath(),i.fillStyle=h,i.fill()};s(n,r,150,108,"#7c9d8a"),s(n,r,104,74,"#e7dcc8"),s(n,r,62,44,"#b7715a"),s(n-178,r,34,40,"#35525a"),s(n+178,r,34,40,"#35525a"),s(n,r-108,30,26,"#d8a75f"),s(n,r+108,30,26,"#d8a75f"),i.globalAlpha=.5;for(let a=8;a<e;a+=12)i.fillStyle="#f3ead8",i.fillRect(a,0,5,12),i.fillRect(a,t-12,5,12);i.globalAlpha=1},{wrap:!1})}function Pn(i=0){return Wt(512,512,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,i%2?"#7fb6dd":"#8ec4e6"),r.addColorStop(.55,"#cfe5ef"),r.addColorStop(.8,"#f6e7d2"),r.addColorStop(1,"#f2d3b4"),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle="rgba(255,240,205,.75)",e.beginPath(),e.arc(t*.7,n*.28,44,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,243,214,.28)",e.beginPath(),e.arc(t*.7,n*.28,100,0,Math.PI*2),e.fill();let s=(o,c,l)=>{e.fillStyle="rgba(255,255,255,.62)";for(let[h,d,u]of[[0,0,34],[36,-10,28],[66,4,26],[-32,6,24],[18,12,30]])e.beginPath(),e.arc(o+h*l,c+d*l,u*l,0,Math.PI*2),e.fill()};s(120,120,1),s(380,170,.72),e.fillStyle="#9bb8b4",e.beginPath(),e.moveTo(0,360),e.quadraticCurveTo(120,290,250,350),e.quadraticCurveTo(390,300,512,356),e.lineTo(512,512),e.lineTo(0,512),e.fill(),e.fillStyle="#7d9c9b",e.beginPath(),e.moveTo(0,400),e.quadraticCurveTo(160,345,330,396),e.quadraticCurveTo(440,365,512,396),e.lineTo(512,512),e.lineTo(0,512),e.fill();let a=Vo(21+i);for(let o=0;o<16;o++){let c=26+a()*38,l=40+a()*90,h=o*34-12+a()*10,d=n-l-34-a()*26;e.fillStyle=["#d8b99f","#c8a489","#e3cab0","#b9907a"][Math.floor(a()*4)],e.fillRect(h,d,c,l+80),e.fillStyle=a()>.4?"#a35f48":"#8a5443",e.beginPath(),e.moveTo(h-4,d),e.lineTo(h+c/2,d-18),e.lineTo(h+c+4,d),e.fill(),e.fillStyle="rgba(70,88,98,.55)";for(let u=0;u<2;u++)for(let p=0;p<2;p++)e.fillRect(h+7+u*(c*.42),d+14+p*24,c*.2,13)}for(let o=0;o<9;o++){let c=20+a()*(t-40),l=n-40-a()*46,h=22+a()*24;e.fillStyle=["#6d8f6d","#5c8062","#7d9c72"][Math.floor(a()*3)],e.beginPath(),e.arc(c,l,h,0,Math.PI*2),e.fill()}e.fillStyle="rgba(247,235,213,.35)",e.fillRect(0,n-34,t,34)},{wrap:!1})}function zi(i=0){return Wt(384,480,(e,t,n)=>{let r=["#efe3d1","#e7e0d2","#e9d5c8","#dfe6dd"][i%4];if(e.fillStyle=r,e.fillRect(0,0,t,n),i%4===0)e.fillStyle="#d1876b",e.beginPath(),e.arc(t*.58,n*.38,92,0,Math.PI*2),e.fill(),e.fillStyle="#5d7f73",e.beginPath(),e.moveTo(0,n),e.lineTo(0,n*.62),e.quadraticCurveTo(t*.36,n*.42,t*.62,n*.7),e.quadraticCurveTo(t*.82,n*.58,t,n*.74),e.lineTo(t,n),e.fill(),e.fillStyle="#213a45",e.beginPath(),e.arc(t*.26,n*.26,26,0,Math.PI*2),e.fill();else if(i%4===1)e.fillStyle="#3f5c58",e.fillRect(t*.16,n*.16,t*.68,n*.68),e.fillStyle="#e9d5b8",e.fillRect(t*.24,n*.24,t*.52,n*.52),e.fillStyle="#c9785c",e.beginPath(),e.arc(t*.5,n*.5,t*.17,0,Math.PI*2),e.fill(),e.fillStyle="#f5efe2",e.beginPath(),e.arc(t*.5,n*.5,t*.07,0,Math.PI*2),e.fill();else if(i%4===2){e.strokeStyle="#3f6354",e.lineCap="round";for(let s=0;s<5;s++){e.lineWidth=10,e.beginPath(),e.moveTo(t*.5,n*.9),e.quadraticCurveTo(t*(.2+s*.15),n*.55,t*(.14+s*.18),n*(.2+s%2*.12)),e.stroke(),e.fillStyle="#6e967c";for(let a=0;a<3;a++)e.beginPath(),e.ellipse(t*(.2+s*.15),n*(.42+a*.12),28,12,-.6+a*.5,0,Math.PI*2),e.fill()}e.fillStyle="#b56f57",e.fillRect(t*.34,n*.86,t*.32,n*.09)}else{e.fillStyle="#e9c07a",e.beginPath(),e.arc(t*.5,n*.42,108,0,Math.PI*2),e.fill(),e.fillStyle="#f3ead9";for(let s=0;s<5;s++)e.beginPath(),e.ellipse(t*(.3+s*.1),n*.78,44,30,s*.25-.5,0,Math.PI*2),e.fill();e.fillStyle="#6b8b83",e.fillRect(0,n*.84,t,n*.16)}e.fillStyle="rgba(30,40,42,.18)",e.fillRect(0,0,t,10)},{wrap:!1})}function gn(i,{w:e=512,h:t=160,bg:n="#1b2b36",fg:r="#f1e9dc",accent:s="#9ae3cb",border:a=null,font:o="700",family:c="DM Sans, Arial, sans-serif",radius:l=26,align:h="center"}={}){let d=Array.isArray(i)?i:[{text:i}];return Wt(e,t,u=>{u.clearRect(0,0,e,t),n&&(u.fillStyle=n,u.beginPath(),u.roundRect?u.roundRect(2,2,e-4,t-4,l):u.rect(2,2,e-4,t-4),u.fill()),a&&(u.strokeStyle=a,u.lineWidth=8,u.strokeRect(8,8,e-16,t-16));let p=d.length;d.forEach((m,_)=>{let f=m.size||Math.round(t*(p>1?.34:.48));u.font=`${m.weight||o} ${f}px ${m.family||c}`,u.fillStyle=m.color||r,u.textBaseline="middle",u.textAlign=m.align||h;let y=u.textAlign==="center"?e/2:u.textAlign==="right"?e-34:34,g=m.y!==void 0?m.y:t*((_+1)/(p+1))+(m.dy||0);m.maxWidth?u.fillText(m.text,y,g,m.maxWidth):u.fillText(m.text,y,g)}),s&&(u.fillStyle=s,u.fillRect(e*.5-26,t-18,52,4))},{wrap:!1,srgb:!0})}function ah(){return Wt(384,288,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#f2c48f"),n.addColorStop(.6,"#e9a678"),n.addColorStop(1,"#8b6e58"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#6e5643",i.fillRect(0,t*.7,e,t*.3),i.fillStyle="#4a6a5a",i.beginPath(),i.arc(e*.82,t*.68,64,0,Math.PI*2),i.fill();let r=(s,a,o,c,l,h)=>{i.fillStyle=c,i.beginPath(),i.moveTo(s-46*o,a+110*o),i.quadraticCurveTo(s-42*o,a+12*o,s,a+8*o),i.quadraticCurveTo(s+42*o,a+12*o,s+46*o,a+110*o),i.fill(),i.fillStyle=l,i.beginPath(),i.arc(s,a-24*o,30*o,0,Math.PI*2),i.fill(),i.fillStyle=h,i.beginPath(),i.arc(s,a-34*o,31*o,Math.PI,Math.PI*2),i.fill(),i.fillStyle="#3a2a22",i.beginPath(),i.arc(s-10*o,a-22*o,3.2*o,0,Math.PI*2),i.arc(s+10*o,a-22*o,3.2*o,0,Math.PI*2),i.fill(),i.strokeStyle="#8c4a3e",i.lineWidth=3*o,i.beginPath(),i.arc(s,a-12*o,9*o,.2,Math.PI-.2),i.stroke()};r(e*.24,t*.5,.95,"#3f6d68","#e8b58f","#2e2622"),r(e*.5,t*.42,1.12,"#b86d55","#efc09b","#31261f"),r(e*.76,t*.56,.84,"#d7b56d","#e5b18c","#2b2320"),i.fillStyle="rgba(255,244,224,.28)",i.fillRect(0,0,e,42)},{wrap:!1})}function Bs(){return Wt(512,288,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#22364d"),n.addColorStop(.45,"#c9795e"),n.addColorStop(.78,"#f2c28d"),n.addColorStop(1,"#6e7f76"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(255,235,196,.85)",i.beginPath(),i.arc(e*.68,t*.58,40,0,Math.PI*2),i.fill(),i.fillStyle="#20313c",i.beginPath(),i.moveTo(0,t),i.lineTo(0,t*.76),i.lineTo(e*.2,t*.68),i.lineTo(e*.36,t*.8),i.lineTo(e*.55,t*.72),i.lineTo(e*.78,t*.82),i.lineTo(e,t*.74),i.lineTo(e,t),i.fill(),i.fillStyle="rgba(246,240,225,.92)",i.fillRect(e*.2,t*.8,16,30),i.fillRect(e*.26,t*.77,22,40),i.fillRect(e*.82,t*.8,18,32),i.fillStyle="#f4e9d4",i.textAlign="center",i.font="700 34px Georgia, serif",i.fillText("THE SOUL OF KARMA",e/2,56),i.font="600 15px DM Sans, Arial",i.fillStyle="rgba(244,233,212,.82)",i.fillText("C H U Y \u1EBE N   V \u1EC0   N H \xC0",e/2,84),i.fillStyle="rgba(255,255,255,.045)";for(let r=0;r<t;r+=4)i.fillRect(0,r,e,1)},{wrap:!1})}function oh(){return Wt(512,240,(i,e,t)=>{i.fillStyle="#f4ead2",i.fillRect(0,0,e,t),i.fillStyle="#3f7f79",i.fillRect(0,0,e*.2,t),i.fillStyle="#9ae3cb",i.beginPath(),i.arc(e*.1,t*.24,26,0,Math.PI*2),i.fill(),i.fillStyle="#1c3a3b",i.font="800 21px DM Sans, Arial",i.textAlign="center",i.fillText("XE",e*.1,t*.66),i.fillText("QU\xCA",e*.1,t*.9),i.textAlign="left",i.fillStyle="#1b3436",i.font="800 42px DM Sans, Arial",i.fillText("V\xC9 XE KH\xC1CH",e*.25,70),i.font="600 22px DM Sans, Arial",i.fillStyle="#5f6f66",i.fillText("S\xC0I G\xD2N  \u2192  MI\u1EC0N T\xC2Y",e*.25,118),i.fillStyle="#b56d52",i.fillRect(e*.25,140,e*.68,3),i.fillStyle="#37514c",i.font="700 22px DM Sans, Arial",i.fillText("06:30  \xB7  GH\u1EBE 12A  \xB7  05:00",e*.25,180),i.font="600 15px DM Sans, Arial",i.fillStyle="#7b8a81",i.fillText("H\xE0nh l\xFD: va li + \u1EA3nh gia \u0111\xECnh. \u0110\u1EEBng \u0111\u1EBFn mu\u1ED9n!",e*.25,214),i.setLineDash([10,10]),i.strokeStyle="rgba(27,52,54,.35)",i.lineWidth=3,i.beginPath(),i.moveTo(e*.2,0),i.lineTo(e*.2,t),i.stroke()},{wrap:!1})}function lh(){return Wt(384,448,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#e6f2f3"),n.addColorStop(.5,"#bdd9de"),n.addColorStop(1,"#8fb4bd"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="rgba(255,255,255,.22)",i.lineWidth=2;for(let o=0;o<=e;o+=64)i.beginPath(),i.moveTo(o,0),i.lineTo(o,t),i.stroke();for(let o=0;o<=t;o+=64)i.beginPath(),i.moveTo(0,o),i.lineTo(e,o),i.stroke();let r=(o,c,l,h,d)=>{i.fillStyle=`rgba(255,248,230,${d})`,i.fillRect(o,c,l,h)};i.save(),i.translate(e*.58,t*.42),i.rotate(-.14),r(-96,-120,92,128,.5),r(10,-120,92,128,.42),r(-96,22,92,112,.34),r(10,22,92,112,.28),i.fillStyle="rgba(240,238,228,.75)",i.fillRect(-4,-124,10,262),i.fillRect(-100,-4,206,10),i.restore();let s=i.createLinearGradient(0,t*.15,e,t*.6);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.46,"rgba(255,255,255,.26)"),s.addColorStop(.52,"rgba(255,255,255,.1)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t);let a=i.createRadialGradient(e/2,t/2,t*.25,e/2,t/2,t*.72);a.addColorStop(0,"rgba(20,40,48,0)"),a.addColorStop(1,"rgba(20,40,48,.28)"),i.fillStyle=a,i.fillRect(0,0,e,t)},{wrap:!1})}function zs(i=6,e=30){return Wt(256,256,(t,n,r)=>{t.clearRect(0,0,n,r),t.fillStyle="rgba(0,0,0,0)",t.fillRect(0,0,n,r),t.fillStyle="#f3ecdd",t.beginPath(),t.arc(n/2,r/2,118,0,Math.PI*2),t.fill(),t.strokeStyle="#2c3e46",t.lineWidth=10,t.stroke(),t.fillStyle="#2c3e46";for(let o=0;o<12;o++){let c=o/12*Math.PI*2,l=o%3===0?86:94,h=106;t.lineWidth=o%3===0?7:4,t.beginPath(),t.moveTo(128+Math.sin(c)*l,128-Math.cos(c)*l),t.lineTo(128+Math.sin(c)*h,128-Math.cos(c)*h),t.stroke()}let s=(i%12+e/60)/12*Math.PI*2,a=e/60*Math.PI*2;t.lineCap="round",t.lineWidth=9,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.sin(s)*60,128-Math.cos(s)*60),t.stroke(),t.lineWidth=6,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.sin(a)*88,128-Math.cos(a)*88),t.stroke(),t.fillStyle="#c26f55",t.beginPath(),t.arc(128,128,9,0,Math.PI*2),t.fill()},{wrap:!1})}var ch=987654321,ks=()=>(ch=ch*16807%2147483647)/2147483647;function hh(i){let{scene:e,addBox:t,addCyl:n,addSphere:r,addPlane:s,std:a,basic:o,M:c,F:l,T:h,label:d,block:u,fbox:p,vcyl:m,makePlant:_}=i,f=s(3.15,2.35,l.rugMat,-7.65,.014,-2.72,{rx:-Math.PI/2,rz:.03,receive:!0}),y=-8.9,g=-6.3;p(y,g,-5,-4.04,.12,.42,l.sage),p(y,g,-5.03,-4.8,.42,.98,l.sageDark);for(let T=0;T<3;T++){let N=-8.45+T*.85;p(N-.39,N+.39,-4.87,-4.71,.56,.99,l.sage),p(N-.405,N+.405,-4.73,-4.05,.42,.58,l.sageLight)}p(y,y+.2,-5,-3.99,.42,.69,l.sageDark),p(g-.2,g,-5,-3.99,.42,.69,l.sageDark);for(let[T,N]of[[y+.12,-4.15],[g-.12,-4.15],[y+.12,-4.92],[g-.12,-4.92]])n(.03,.024,.12,c.woodDark,T,.06,N,{seg:8});t(.42,.42,.13,l.terra,-8.42,.79,-4.64,{rz:.18,cast:!1}),t(.4,.4,.13,l.mustard,-6.78,.78,-4.64,{rz:-.2,cast:!1}),t(.34,.34,.12,l.cream,-7.6,.75,-4.66,{rz:.05,cast:!1}),u(-8.95,-6.25,-5.05,-3.98,0,1),n(.6,.6,.05,c.woodLight,-7.65,.44,-2.65,{seg:28}),n(.42,.42,.028,c.woodDark,-7.65,.16,-2.65,{seg:24});for(let T of[.4,2.5,4.6])n(.025,.03,.42,c.woodDark,-7.65+Math.cos(T)*.44,.22,-2.65+Math.sin(T)*.44,{seg:8});t(.3,.045,.22,l.navy,-7.88,.49,-2.72,{ry:.3,cast:!1}),t(.26,.04,.2,l.terra,-7.86,.53,-2.73,{ry:.12,cast:!1}),t(.2,.036,.15,l.yellow,-7.85,.566,-2.74,{ry:.4,cast:!1}),n(.04,.035,.09,l.cream,-7.4,.51,-2.5,{seg:14}),n(.033,.033,.005,l.terraDark,-7.4,.557,-2.5,{seg:14,cast:!1}),n(.06,.08,.14,l.potWhite,-7.38,.535,-2.78,{seg:12}),r(.07,l.leaf2,-7.38,.63,-2.78,{sx:1.15,sy:.7,sz:1.1,cast:!1}),u(-8.27,-7.03,-3.27,-3.3+.64,0,.47),p(-8.9,-7.1,-.92,-.5,.1,.5,c.woodMid),p(-8.94,-7.06,-.96,-.48,.5,.55,c.woodLight);for(let T of[-8.46,-7.54])t(.78,.31,.022,c.woodDark,T,.31,-.486,{cast:!1}),r(.022,c.gold,T+.26,.31,-.47,{ws:10,hs:8,cast:!1});for(let T of[-8.82,-7.18])for(let N of[-.86,-.56])n(.028,.022,.1,c.woodDark,T,.05,N,{seg:8});u(-8.95,-7.05,-.97,-.47,0,.56),t(.46,.03,.2,c.black,-8.26,.565,-.68),t(.09,.16,.06,c.black,-8.26,.66,-.68),t(1.28,.74,.055,c.black,-8.26,1.09,-.68),s(1.17,.63,o({map:Bs(),toneMapped:!1}),-8.26,1.09,-.711,{ry:Math.PI}),p(-9.88,-9.84,-3.95,-2.15,0,2.2,c.woodDark,{cast:!1});for(let T of[-3.95,-2.19])p(-9.84,-9.5,T,T+.04,0,2.2,c.woodMid);for(let T of[.05,.5,.96,1.42,2.16])p(-9.84,-9.5,-3.95,-2.15,T,T+.045,c.woodMid);let v=[l.terra,l.mustard,l.sageDark,l.navy,l.cream,l.blue,l.pink,l.terraDark,l.sage];for(let T=0;T<4;T++){let N=[.095,.545,1.005,1.465][T],X=-3.87+T%2*.06,E=T===2?-2.95:-2.27;for(;X<E;){let F=.04+ks()*.045,j=.25+ks()*.18;t(.21,j,F,v[Math.floor(ks()*v.length)],-9.68,N+j/2,X+F/2,{cast:!1,receive:!1}),X+=F+.006+(ks()>.82?.05:0)}}t(.2,.05,.36,l.cream,-9.66,1.07,-2.72,{cast:!1}),t(.2,.045,.32,l.terra,-9.66,1.12,-2.74,{ry:.2,cast:!1}),n(.055,.07,.16,l.potWhite,-9.68,1.57,-2.5,{seg:12}),r(.075,l.leaf,-9.68,1.69,-2.5,{sx:1.2,sy:.75,sz:1.2,cast:!1}),u(-9.88,-9.44,-3.98,-2.12,0,2.2),n(.17,.19,.035,c.darkMetal,-9.42,.018,-4.48,{seg:20}),n(.018,.022,1.62,c.gold,-9.42,.83,-4.48,{seg:10}),n(.14,.25,.3,l.lampShade,-9.42,1.73,-4.48,{seg:18,cast:!1}),r(.07,l.bulb,-9.42,1.62,-4.48,{cast:!1}),u(-9.63,-9.21,-4.69,-4.27,0,1.9),_(-9.38,-1.02,1.08,l.pot),u(-9.64,-9.12,-1.28,-.76,0,1.2),t(.035,.78,.63,c.woodDark,-9.86,1.72,-1.62,{cast:!1}),s(.53,.66,o({map:zi(0),toneMapped:!1}),-9.838,1.72,-1.62,{ry:Math.PI/2}),p(-5.5,-2.9,-5.06,-4.49,.1,.88,l.cabinet),p(-5.5,-2.9,-5.06,-4.6,0,.1,l.sageDark),p(-5.54,-2.86,-5.08,-4.42,.88,.94,l.stone);for(let T=0;T<4;T++){let N=-5.46+T*.64,X=N+.6;t(.6,.66,.02,l.cabinetLight,(N+X)/2,.48,-4.48,{cast:!1}),r(.022,c.gold,X-.08,.76,-4.455,{ws:10,hs:8,cast:!1})}u(-5.56,-2.86,-5.08,-4.4,0,.95),t(.8,.015,.44,l.steel,-4.55,.947,-4.75,{cast:!1}),t(.68,.012,.33,l.darkGlass,-4.55,.954,-4.75,{cast:!1}),n(.022,.026,.3,c.chrome,-4.55,1.09,-4.98,{seg:10}),t(.035,.035,.24,c.chrome,-4.55,1.23,-4.87,{cast:!1}),n(.03,.03,.05,c.chrome,-4.55,1.08,-4.92,{seg:10,rx:Math.PI/2}),t(.72,.018,.46,l.darkGlass,-3.3,.952,-4.75);for(let[T,N,X]of[[-3.48,-4.87,.085],[-3.12,-4.87,.07],[-3.48,-4.64,.07],[-3.12,-4.64,.085]])n(X,X,.008,a("#394347",.4),T,.966,N,{seg:18,cast:!1});n(.125,.115,.14,l.steel,-3.48,1.04,-4.87,{seg:18}),n(.13,.13,.02,c.chrome,-3.48,1.12,-4.87,{seg:18}),r(.025,c.black,-3.48,1.145,-4.87,{ws:8,hs:6,cast:!1}),t(.2,.025,.045,c.black,-3.48-.13,1.07,-4.87,{cast:!1}),t(.2,.025,.045,c.black,-3.48+.13,1.07,-4.87,{cast:!1}),t(.96,.07,.52,l.steel,-3.3,1.86,-4.82),t(.3,.62,.26,l.steel,-3.3,2.52,-4.95,{cast:!1}),s(.78,.36,o({color:16774102,toneMapped:!1}),-3.3,1.822,-4.82,{rx:Math.PI/2}),p(-3.94,-2.94,-5.08,-4.74,1.5,2.3,l.cream);for(let T of[-3.43,-3.19])t(.22,.76,.02,l.linen,T,1.9,-4.73,{cast:!1});t(.44,.045,.26,c.woodLight,-5.3,1.66,-4.93),t(.44,.045,.26,c.woodLight,-5.3,2.02,-4.93);for(let[T,N,X,E]of[[-5.42,1.68,.2,l.potWhite],[-5.28,1.68,.26,l.terra],[-5.14,1.68,.16,l.mustard]])n(.05,.055,X,E,T,N+X/2,-4.93,{seg:12,cast:!1});n(.1,.07,.09,l.potWhite,-5.3,2.07,-4.93,{seg:14,cast:!1}),n(.07,.1,.06,l.blue,-5.3,2.145,-4.93,{seg:14,cast:!1}),p(-2.86,-2.14,-4.92,-4.2,0,1.92,l.cream),t(.71,.012,.01,l.charcoal,-2.5,1.27,-4.196,{cast:!1});for(let[T,N]of[[.88,.55],[1.56,.42]])n(.018,.018,N,c.chrome,-2.24,T,-4.185,{seg:8,cast:!1}),t(.035,.02,.06,c.chrome,-2.24,T+N/2,-4.2,{cast:!1}),t(.035,.02,.06,c.chrome,-2.24,T-N/2,-4.2,{cast:!1});t(.07,.09,.012,l.terra,-2.62,1.62,-4.19,{cast:!1,ry:.12}),t(.06,.07,.012,l.mustard,-2.5,1.48,-4.19,{cast:!1,ry:-.1}),s(.24,.2,o({map:gn([{text:"V\xC9 XE",size:54,weight:800},{text:"06:30 \xB7 12A",size:34,color:"#b45e45"}],{w:320,h:260,bg:"#f3ecd9",fg:"#27444a",accent:null,radius:8}),transparent:!0,toneMapped:!1}),-2.56,1.62,-4.195,{ry:0}),u(-2.89,-2.12,-4.95,-4.18,0,1.94),p(-5,-3.2,-3.58,-2.84,.06,.86,c.woodMid),p(-5.05,-3.15,-3.63,-2.79,.86,.94,l.stone);for(let T of[-4.55,-3.65])t(.78,.56,.02,l.sage,T,.47,-2.83,{cast:!1}),r(.022,c.gold,T+.27,.66,-2.815,{ws:10,hs:8,cast:!1});u(-5.08,-3.12,-3.66,-2.77,0,.96);for(let T of[-4.55,-3.65])n(.18,.18,.055,c.woodLight,T,.62,-2.48,{seg:20}),n(.03,.045,.58,c.woodDark,T,.3,-2.48,{seg:10}),n(.17,.19,.03,c.woodDark,T,.02,-2.48,{seg:18}),u(T-.2,T+.2,-2.68,-2.28,0,.68);for(let T of[-4.55,-3.65])n(.007,.007,.86,c.black,T,2.48,-3.2,{seg:6,cast:!1}),n(.07,.22,.22,l.sageDark,T,2,-3.2,{seg:18,cast:!1}),r(.06,l.bulb,T,1.91,-3.2,{cast:!1});n(.22,.14,.09,c.woodDark,-4.55,.99,-3.2,{seg:20});for(let[T,N,X,E,F]of[[-4.62,1.06,-3.24,l.sage,.075],[-4.48,1.05,-3.16,l.mustard,.07],[-4.54,1.05,-3.11,l.terra,.068],[-4.47,1.1,-3.25,l.sage,.062]])r(F,E,T,N,X,{ws:12,hs:10,cast:!1});t(.36,.03,.24,c.woodLight,-3.68,.955,-3.2,{ry:.18}),t(.24,.07,.12,l.mustard,-3.68,1,-3.2,{ry:.18,cast:!1});let S=-5.3,R=-4.5,A=-.73,M=-.03;p(S,R,A,M,.7,.75,c.woodLight);for(let T of[S+.06,R-.06])for(let N of[A+.06,M-.06])n(.028,.022,.7,c.woodDark,T,.35,N,{seg:8});u(S-.02,R+.02,-1.12,M+.02,0,.97);for(let T of[-5.08,-4.72]){t(.36,.045,.36,l.cream,T,.45,-.92,{cast:!0}),t(.36,.42,.04,c.woodLight,T,.7,-1.09);for(let[N,X]of[[-.15,-.15],[.15,-.15],[-.15,.14],[.15,.14]])n(.016,.02,.45,c.woodDark,T+N,.225,-.92+X,{seg:6,cast:!1})}n(.05,.065,.13,l.potWhite,-5.14,.815,-.52,{seg:12});for(let[T,N,X]of[[-5.16,-.5,l.terra],[-5.1,-.53,l.mustard],[-5.12,-.48,l.pink]])n(.008,.008,.16,l.leafDark,T,.95,N,{seg:5,cast:!1}),r(.035,X,T,1.04,N,{sx:1.2,sy:.8,sz:1.2,cast:!1});n(.038,.042,.09,l.sageDark,-5.1,.795,-.26,{seg:12,cast:!1}),n(.185,.185,.035,c.woodDark,-5,2.52,3.068,{seg:28,rx:Math.PI/2}),s(.33,.33,o({map:zs(6,30),transparent:!0,toneMapped:!1}),-5,2.52,3.045,{ry:Math.PI}),s(.95,.5,o({map:gn([{text:"WELCOME HOME",size:56,weight:800},{text:"3A \xB7 T\u1EA6NG 3",size:34,color:"#ffb48c"}],{w:640,h:320,bg:"#3b5554",fg:"#f2e7d4",accent:null,radius:18,border:"#2b423f"}),toneMapped:!1}),-5,.022,2.8,{rx:-Math.PI/2,rz:Math.PI}),n(.13,.15,.5,c.darkMetal,-5.82,.25,2.82,{seg:16}),n(.1,.1,.02,l.charcoal,-5.82,.505,2.82,{seg:16,cast:!1});for(let[T,N,X,E]of[[-5.85,2.78,l.terra,.1],[-5.78,2.86,l.navy,-.08]])n(.022,.034,.82,X,T,.72,N,{seg:8,rz:E,rx:.08}),t(.09,.035,.035,c.woodDark,T+E*.36,1.14,N,{rz:Math.PI/2+E,cast:!1});u(-5.98,-5.66,2.66,2.98,0,.55),t(.04,.09,.42,c.woodDark,-3.685,1.72,2.87,{cast:!1});for(let T of[2.72,2.87,3.02])n(.014,.014,.07,c.gold,-3.71,1.72,T,{seg:8,rz:Math.PI/2,cast:!1});t(.09,.7,.26,l.navy,-3.75,1.26,2.72,{cast:!1}),t(.11,.11,.32,l.navy,-3.75,1.63,2.72,{cast:!1}),t(.1,.48,.23,l.sage,-3.76,1.38,2.99,{cast:!1}),t(.11,.1,.29,l.sage,-3.76,1.63,2.99,{cast:!1}),t(.03,.2,.17,c.gold,-3.705,1.56,2.87,{cast:!1}),t(.3,.38,.025,c.woodDark,-4.08,1.64,3.07,{cast:!1}),s(.24,.31,o({map:zi(2),toneMapped:!1}),-4.08,1.64,3.054,{ry:Math.PI}),n(.17,.19,.06,c.trim,-5,2.86,2.05,{seg:22,cast:!1}),n(.13,.13,.02,l.glowWarm,-5,2.82,2.05,{seg:20,cast:!1}),p(-9.84,-7.88,1.34,2.86,.12,.34,c.woodMid),p(-9.82,-7.9,1.36,2.84,.34,.55,l.linen),p(-9.02,-7.86,1.32,2.88,.53,.64,l.duvet),p(-8.34,-7.86,1.31,2.89,.63,.665,l.terra);for(let T of[-9.76,-7.96])for(let N of[1.45,2.75])n(.032,.026,.12,c.woodDark,T,.06,N,{seg:8});for(let T of[1.73,2.47])t(.48,.16,.62,l.linen,-9.5,.64,T,{rz:-.1,cast:!1});t(.14,.4,.42,l.terra,-9.22,.72,2.1,{rz:-.3,cast:!1}),p(-9.88,-9.79,1.24,2.96,.2,1.16,l.sage),n(.02,.02,1.76,c.woodDark,-9.77,1.2,2.1,{seg:8,rx:Math.PI/2}),u(-9.86,-7.84,1.28,2.94,0,.92),p(-9.84,-9.4,.66,1.16,.08,.52,c.woodMid),t(.02,.3,.38,c.woodLight,-9.39,.32,.91,{cast:!1}),r(.022,c.gold,-9.375,.32,.91,{ws:10,hs:8,cast:!1});for(let[T,N]of[[-9.78,.72],[-9.46,.72],[-9.78,1.1],[-9.46,1.1]])n(.024,.02,.08,c.woodDark,T,.04,N,{seg:8});n(.055,.075,.2,l.sageDark,-9.64,.62,.94,{seg:14}),n(.018,.018,.12,c.gold,-9.64,.78,.94,{seg:8}),n(.1,.16,.22,l.lampShade,-9.64,.92,.94,{seg:18,cast:!1}),r(.05,l.bulb,-9.64,.88,.94,{cast:!1}),t(.13,.09,.08,l.charcoal,-9.5,.57,.74,{cast:!1}),t(.2,.035,.14,l.navy,-9.55,.54,1.06,{ry:.2,cast:!1}),u(-9.86,-9.36,.62,1.19,0,.62),p(-8.95,-6.9,-.34,.27,.06,2.34,l.cream),p(-8.98,-6.87,-.34,.31,2.34,2.4,c.woodMid),p(-8.98,-6.87,-.34,.31,0,.07,c.woodDark);for(let T=0;T<3;T++){let N=-8.61+T*.68;t(.65,2.18,.025,T===1?l.cream:l.linen,N,1.2,.286,{cast:!1}),t(.022,.34,.035,c.woodDark,N+(T===2?-.27:.27),1.2,.305,{cast:!1})}t(.55,.3,.34,l.sageDark,-7.6,2.56,.02,{cast:!1}),u(-8.98,-6.86,-.36,.33,0,2.4),s(1,1.65,l.rugMat,-7.12,.014,1.95,{rx:-Math.PI/2,rz:.02}),t(.035,.62,.46,c.woodDark,-6.455,1.66,.52,{cast:!1}),s(.4,.54,o({map:zi(1),toneMapped:!1}),-6.432,1.66,.52,{ry:Math.PI/2}),p(-7.7,-7.24,1.5,2.7,.36,.43,c.woodLight);for(let[T,N]of[[-7.65,1.56],[-7.29,1.56],[-7.65,2.64],[-7.29,2.64]])n(.022,.02,.36,c.woodDark,T,.18,N,{seg:8});u(-7.74,-7.22,1.48,2.72,0,.44);let O=new It({map:Fs([2.2,2.2]),roughness:.5});t(1.44,1.5,.02,O,-2.82,.75,1.02,{cast:!1}),t(1.44,1.5,.02,O,-2.82,.75,3.08,{cast:!1}),t(.02,1.5,2.08,O,-2.11,.75,2.05,{cast:!1}),t(.02,1.5,.4,O,-3.53,.75,1.15,{cast:!1}),t(.02,1.5,.44,O,-3.53,.75,2.87,{cast:!1}),p(-3.4,-2.55,2.66,3.07,.24,.8,c.woodMid),p(-3.43,-2.52,2.61,3.08,.8,.86,l.marble);for(let T of[-3.18,-2.76])t(.38,.34,.02,l.cream,T,.56,2.652,{cast:!1}),t(.14,.018,.03,c.gold,T,.65,2.636,{cast:!1});n(.22,.16,.13,c.ceramic,-2.98,.925,2.84,{seg:24}),n(.17,.17,.012,a("#9fb8bd",.25),-2.98,.994,2.84,{seg:20,cast:!1}),n(.022,.028,.24,c.chrome,-2.98,1.12,3,{seg:10}),t(.04,.04,.2,c.chrome,-2.98,1.245,2.9,{cast:!1}),n(.028,.028,.05,c.chrome,-2.98,1.12,2.96,{seg:10,rx:Math.PI/2}),n(.038,.042,.15,l.terra,-3.28,.945,2.88,{seg:12,cast:!1}),n(.012,.012,.07,l.charcoal,-3.28,1.05,2.88,{seg:8,cast:!1}),n(.045,.04,.11,l.potWhite,-2.63,.925,2.94,{seg:12,cast:!1}),n(.008,.008,.2,l.mint||l.blue,-2.64,1.08,2.94,{seg:6,rz:.18,cast:!1}),u(-3.45,-2.5,2.58,3.09,0,.99),t(.76,.92,.025,c.woodDark,-2.98,1.57,3.065,{cast:!1}),s(.66,.82,o({map:lh(),toneMapped:!1}),-2.98,1.57,3.048,{ry:Math.PI}),t(.5,.045,.06,c.trim,-2.98,2.11,3.04,{cast:!1}),s(.44,.03,o({color:16774104,toneMapped:!1}),-2.98,2.085,3.035,{rx:Math.PI/2}),p(-2.4,-2.12,2.08,2.54,.4,.82,c.ceramic),t(.32,.4,.24,c.ceramic,-2.58,.2,2.31),r(.26,c.ceramic,-2.6,.4,2.31,{sx:1.2,sy:.52,sz:.82,ws:16,hs:10}),r(.24,l.linen,-2.62,.45,2.31,{sx:1.14,sy:.16,sz:.8,ws:16,hs:8,cast:!1}),n(.03,.03,.012,c.chrome,-2.26,.828,2.31,{seg:12,cast:!1}),u(-2.82,-2.1,2.02,2.58,0,.86),p(-2.98,-2.1,1.01,1.9,.01,.06,c.ceramic),t(.02,1.95,1.36,c.glass,-2.97,1.04,1.56,{cast:!1}),t(.9,1.95,.02,c.glass,-2.54,1.04,1.89,{cast:!1});for(let[T,N]of[[-2.97,.88],[-2.97,2.24],[-2.97,1.9],[-2.1,1.9]])t(.04,2,.04,c.darkMetal,T,1.02,N,{cast:!1});return t(.04,.04,1.4,c.darkMetal,-2.97,2,1.56,{cast:!1}),t(.04,.04,1.4,c.darkMetal,-2.97,.1,1.56,{cast:!1}),t(.9,.04,.04,c.darkMetal,-2.54,2,1.9,{cast:!1}),t(.9,.04,.04,c.darkMetal,-2.54,.1,1.9,{cast:!1}),n(.014,.014,.22,c.chrome,-2.86,1.16,1.92,{seg:8,rz:Math.PI/2,cast:!1}),n(.022,.022,.3,c.chrome,-2.24,2.02,1.45,{seg:10,rz:Math.PI/2}),n(.1,.1,.03,c.chrome,-2.42,2,1.45,{seg:18}),n(.055,.055,.03,c.chrome,-2.13,1.2,1.45,{seg:14,rx:Math.PI/2}),t(.16,.025,.3,c.ceramic,-2.14,1.42,1.2,{cast:!1}),n(.035,.035,.14,l.terra,-2.13,1.5,1.14,{seg:12,cast:!1}),n(.032,.032,.12,l.sage,-2.13,1.49,1.26,{seg:12,cast:!1}),u(-3,-2.1,1,1.92,0,2.05),s(.56,.4,a("#e4d7c3",.98),-3.24,.032,2.4,{rx:-Math.PI/2}),s(.44,.28,l.sage,-3.24,.036,2.4,{rx:-Math.PI/2}),n(.16,.13,.4,a("#c9a878",.95),-3.33,.2,1.22,{seg:14}),r(.15,l.cream,-3.33,.43,1.22,{sx:1,sy:.45,sz:1,ws:14,hs:8}),u(-3.5,-3.16,1.05,1.39,0,.46),n(.17,.19,.055,c.trim,-2.82,2.86,2.05,{seg:22,cast:!1}),n(.13,.13,.02,l.bulb,-2.82,2.822,2.05,{seg:20,cast:!1}),{}}function uh(i){let{scene:e,addBox:t,addCyl:n,addSphere:r,addPlane:s,addCollider:a,std:o,basic:c,M:l,F:h,label:d,block:u,fbox:p,makePlant:m}=i,_=[];p(-7.35,-5.65,4.94,5.42,.38,.45,l.woodMid),p(-7.28,-5.72,4.97,5.39,.45,.52,h.sage),p(-7.34,-5.66,5.39,5.45,.45,.96,l.woodDark);for(let M of[-7.28,-5.72]){p(M-.04,M+.04,4.96,5.4,.52,.68,l.woodDark);for(let O of[5,5.37])n(.028,.024,.38,l.woodDark,M,.19,O,{seg:8})}for(let M=0;M<5;M++)t(.06,.44,.035,l.woodMid,-7.12+M*.29,.75,5.415,{cast:!1});t(.42,.36,.14,h.terra,-6.82,.7,5.22,{rz:.1,cast:!1}),t(.38,.34,.14,h.cream,-6.24,.69,5.22,{rz:-.12,cast:!1}),u(-7.4,-5.6,4.9,5.48,0,.96),m(-9.3,3.74,1.1,h.pot),u(-9.58,-9.02,3.46,3.98,0,1.1),m(1.72,3.62,.72,h.potWhite),u(1.52,1.92,3.42,3.82,0,.8),m(9.42,5.08,.82,h.pot),u(9.2,9.64,4.86,5.3,0,.9),t(.96,.66,.045,l.woodDark,-2.55,1.62,3.335,{cast:!1}),d([{text:"B\u1EA2NG TIN T\u1ED4 D\xC2N PH\u1ED0",size:46,weight:800,color:"#2e3c3a"},{text:"Th\u1EE9 Ba: \u0111\u1ED5 r\xE1c \xB7 06:30 taxi qu\xEA",size:34,color:"#4c4034"},{text:"Gi\u1EEF y\xEAn l\u1EB7ng sau 22 gi\u1EDD",size:30,color:"#7a5b48"}],.88,.58,e,-2.55,1.62,3.36,0,{w:720,h:440,bg:"#d8bd93",fg:"#2e3c3a",accent:"#b45e45",radius:14}),t(.6,.76,.035,l.woodDark,7.62,1.64,3.335,{cast:!1}),s(.52,.68,c({map:zi(3),toneMapped:!1}),7.62,1.64,3.357);for(let M of[-5.5,0,5.5])n(.2,.22,.06,l.trim,M,2.86,4.4,{seg:22,cast:!1}),n(.15,.15,.02,h.bulb,M,2.82,4.4,{seg:20,cast:!1});for(let M of[-3.1,3.1])t(.1,.22,.03,l.darkMetal,M,1.98,5.465,{cast:!1}),n(.075,.11,.14,h.lampShade,M,2.02,5.39,{seg:14,cast:!1}),r(.05,h.bulb,M,2.02,5.36,{cast:!1});function f(M,O,T){t(.12,.16,.045,l.darkMetal,M,O,T+.022,{cast:!1}),t(.035,.035,.16,l.darkMetal,M,O+.04,T+.1,{cast:!1}),r(.085,c({color:16769714,toneMapped:!1}),M,O,T+.19,{ws:12,hs:9,cast:!1}),r(.14,c({color:16767392,transparent:!0,opacity:.2,depthWrite:!1,toneMapped:!1}),M,O,T+.19,{ws:12,hs:9,cast:!1})}f(-6.05,2.1,3.31),d("3A \xB7 NH\xC0 M\xCCNH",.56,.17,e,-5,2.44,3.316,0,{w:640,h:190,bg:"#21353f",fg:"#f3ead9",accent:"#9ae3cb",radius:22}),d("H\xC0NG X\xD3M \xB7 3B",.5,.16,e,-.92,1.66,3.322,0,{w:560,h:180,bg:"#22313a",fg:"#dfe7e1",accent:"#9ae3cb",radius:20}),d("H\xC0NG X\xD3M \xB7 3C",.5,.16,e,7.34,1.66,3.322,0,{w:560,h:180,bg:"#22313a",fg:"#dfe7e1",accent:"#ffb48c",radius:20});for(let[M,O,T]of[[-5,"3A \xB7 NH\xC0 M\xCCNH","#3b5554"],[.6,"3B","#4f6a5b"],[6.2,"3C","#465a68"]])s(.95,.5,c({map:gn([{text:O,size:O.length>3?62:96,weight:800}],{w:640,h:330,bg:T,fg:"#f2e7d4",accent:null,radius:22,border:"rgba(0,0,0,.2)"}),toneMapped:!1}),M,.022,3.74,{rx:-Math.PI/2});t(.075,2.22,.36,l.trim,-5.6,1.1,3.2,{cast:!1}),t(.075,2.22,.36,l.trim,-4.4,1.1,3.2,{cast:!1}),t(1.28,.09,.36,l.trim,-5,2.175,3.2,{cast:!1}),t(1.2,.022,.32,l.woodDark,-5,.011,3.2,{cast:!1});let y=new He;y.position.set(-4.47,0,3.2),e.add(y),t(1.06,2.05,.05,l.door,-.53,1.065,0,{parent:y});for(let M of[-.79,-.27])for(let[O,T]of[[1.52,.72],[.57,.56]])t(.38,T,.06,l.doorPanel,M,O,0,{parent:y,cast:!1});for(let M of[1,-1])t(.04,.2,.012,l.gold,-.95,1.03,M*.031,{parent:y,cast:!1}),t(.13,.028,.028,l.gold,-.9,1.03,M*.062,{parent:y,cast:!1}),r(.03,l.gold,-.955,1.03,M*.05,{parent:y,ws:10,hs:8,cast:!1});d("3A",.15,.1,y,-.53,1.62,.029,0,{w:512,h:340,bg:"#243842",fg:"#f3ead9",accent:null,radius:44}),d("3A",.15,.1,y,-.53,1.62,-.029,Math.PI,{w:512,h:340,bg:"#243842",fg:"#f3ead9",accent:null,radius:44});let g=a({minX:-5.56,maxX:-4.44,minZ:3.06,maxZ:3.34,minY:0,maxY:2.12,blocksSight:!0,owner:"door"});function v(M,O,T,N){t(.075,2.22,.36,l.trim,O-.6,1.1,3.2,{cast:!1}),t(.075,2.22,.36,l.trim,O+.6,1.1,3.2,{cast:!1}),t(1.28,.09,.36,l.trim,O,2.175,3.2,{cast:!1});let X=new He;X.position.set(O+.47,0,3.2),e.add(X),t(1,2.05,.055,T,-.5,1.065,0,{parent:X});for(let E of[-.74,-.26])for(let[F,j]of[[1.52,.72],[.57,.56]])t(.36,j,.065,T,E,F,0,{parent:X,cast:!1});for(let E of[1,-1])r(.045,l.gold,-.9,1.03,E*.065,{parent:X,ws:10,hs:8,cast:!1}),t(.05,.02,.08,l.gold,-.9,1.03,E*.095,{parent:X,cast:!1});d(N,.15,.1,X,-.5,1.62,.032,0,{w:512,h:340,bg:"#243842",fg:"#f3ead9",accent:null,radius:44}),a({minX:O-.56,maxX:O+.56,minZ:3.09,maxZ:3.31,minY:0,maxY:2.12,blocksSight:!0,owner:M}),_.push({id:M,pivot:X,shake:0})}v("door3b",.6,l.doorGreen,"3B"),v("door3c",6.2,l.doorBlue,"3C"),t(.07,2.2,.1,l.trim,9.86,1.1,3.86,{cast:!1}),t(.07,2.2,.1,l.trim,9.86,1.1,4.88,{cast:!1}),t(.07,.1,1.12,l.trim,9.86,2.16,4.37,{cast:!1}),t(.055,2.08,.9,o("#576d6e",.5,{metalness:.35}),9.84,1.05,4.37),t(.012,.5,.64,l.darkMetal,9.808,1.52,4.37,{cast:!1}),t(.012,.5,.64,l.darkMetal,9.808,.58,4.37,{cast:!1}),t(.014,.34,.4,c({color:13624550,toneMapped:!1}),9.8,1.54,4.37,{cast:!1}),t(.03,.34,.035,l.darkMetal,9.795,1.54,4.37,{cast:!1}),t(.03,.035,.4,l.darkMetal,9.795,1.54,4.37,{cast:!1}),n(.02,.02,.16,l.chrome,9.79,1.02,4,{seg:10,rx:Math.PI/2,cast:!1}),t(.05,.03,.16,l.chrome,9.765,1.02,3.94,{cast:!1}),d("\u2193 T\u1EA6NG 2",.44,.13,e,9.805,1.24,4.37,-Math.PI/2,{w:360,h:120,bg:"#22343c",fg:"#ffcf9f",accent:null,radius:18}),d("EXIT \xB7 C\u1EA6U THANG",.86,.24,e,9.85,2.42,4.37,-Math.PI/2,{w:560,h:160,bg:"#1f6b53",fg:"#f4fff7",accent:null,radius:18,border:"#2e8a6d"});let S={};function R(M,O){let T=c({color:10150859,toneMapped:!1}),N=new Ze(new dr(.07,0),T);N.position.set(0,O,0),M.add(N);let X=new Ze(new fr(.125,.012,6,26),c({color:15138806,transparent:!0,opacity:.8,toneMapped:!1}));return X.rotation.x=Math.PI/2,X.position.set(0,O,0),M.add(X),{marker:N,ring:X,baseY:O}}{let M=new He;M.position.set(-7.05,0,.72),M.rotation.y=-.24,e.add(M),t(.46,.64,.27,o("#d3896b",.72),0,.4,0,{parent:M});for(let N of[.25,.42,.59])t(.44,.018,.285,o("#b46c51",.75),0,N,0,{parent:M,cast:!1});for(let N of[-.13,.13])t(.05,.655,.285,h.cream,N,.4,0,{parent:M,cast:!1});for(let[N,X]of[[-.16,.07],[.16,.07],[-.16,-.07],[.16,-.07]])n(.035,.035,.035,l.black,N,.035,X,{parent:M,seg:10,rz:Math.PI/2,cast:!1});for(let N of[-.1,.1])n(.012,.012,.36,l.chrome,N,.88,-.1,{parent:M,seg:7,cast:!1});t(.28,.05,.055,l.black,0,1.07,-.1,{parent:M}),n(.055,.055,.01,h.cream,.1,.56,.137,{parent:M,seg:14,rx:Math.PI/2,cast:!1}),n(.04,.04,.01,h.mustard,-.08,.44,.137,{parent:M,seg:12,rx:Math.PI/2,cast:!1});let O=R(M,1.3),T=a({minX:-7.34,maxX:-6.76,minZ:.48,maxZ:.96,minY:0,maxY:.78,owner:"bag",blocksSight:!1});S.bag={id:"bag",name:"Va li v\u1EC1 qu\xEA",where:"ph\xF2ng ng\u1EE7",detail:"Chi\u1EBFc va li \u0111\xE3 s\u1EB5n s\xE0ng \u2014 mang theo v\u1EC1 qu\xEA th\xF4i.",prompt:"Nh\u1EB7t va li v\u1EC1 qu\xEA",pos:new L(-7.05,.5,.72),group:M,collider:T,collected:!1,phase:.2,...O}}{let M=new He;M.position.set(-4.78,.756,-.38),e.add(M),t(.25,.006,.12,o("#d9cfb7",.8),0,0,0,{parent:M,ry:.42,cast:!1}),s(.235,.11,c({map:oh(),toneMapped:!1}),0,.009,0,{parent:M,rx:-Math.PI/2,rz:.42});let O=R(M,.24);S.ticket={id:"ticket",name:"V\xE9 xe kh\xE1ch",where:"b\xE0n \u0103n",detail:"V\xE9 xe qu\xEA 06:30 \u2014 kh\xF4ng th\u1EC3 qu\xEAn.",prompt:"L\u1EA5y v\xE9 xe kh\xE1ch",pos:new L(-4.78,.84,-.38),group:M,collider:null,collected:!1,phase:1.7,...O}}{let M=new He;M.position.set(-7.42,.55,-.72),M.rotation.y=Math.PI,e.add(M),t(.32,.25,.03,l.woodDark,0,.125,0,{parent:M}),s(.26,.2,c({map:ah(),toneMapped:!1}),0,.125,.017,{parent:M}),t(.26,.02,.1,l.woodDark,0,.01,-.06,{parent:M,rx:-.5,cast:!1});let O=R(M,.43);S.photo={id:"photo",name:"\u1EA2nh gia \u0111\xECnh",where:"k\u1EC7 TV",detail:"T\u1EA5m \u1EA3nh gia \u0111\xECnh \u2014 \u0111i \u0111\xE2u c\u0169ng ph\u1EA3i mang theo.",prompt:"L\u1EA5y \u1EA3nh gia \u0111\xECnh",pos:new L(-7.42,.74,-.72),group:M,collider:null,collected:!1,phase:3.1,...O}}function A(M,O){for(let T in S){let N=S[T];if(N.collected)continue;N.marker.rotation.y+=M*1.8,N.marker.position.y=N.baseY+Math.sin(O*2.3+N.phase)*.055,N.ring.position.y=N.marker.position.y;let X=1+Math.sin(O*2.3+N.phase)*.07;N.ring.scale.set(X,X,X)}for(let T of _)T.shake>0&&(T.shake=Math.max(0,T.shake-M),T.pivot.rotation.y=Math.sin(T.shake*52)*.015*(T.shake/.38))}return{items:S,doorPivot:y,doorCollider:g,lockedDoors:_,update:A}}function dh(i){let{scene:e,addBox:t,addCyl:n,addSphere:r,addPlane:s,addCollider:a,std:o,basic:c,M:l,T:h}=i,d={sage:o("#7f9f8b",.93),sageLight:o("#93b09d",.93),sageDark:o("#5d7f6f",.93),cream:o("#eee5d5",.9),linen:o("#f3eee4",.95),duvet:o("#e9e0d1",.97),terra:o("#c97a5e",.9),terraDark:o("#a85f47",.9),mustard:o("#d9a85a",.9),navy:o("#2f4b5b",.9),charcoal:o("#3a3f42",.86),stone:o("#e6e2da",.5),cabinet:o("#5f7f73",.86),cabinetLight:o("#6f9082",.86),steel:o("#b6c0c3",.32,{metalness:.7}),darkGlass:o("#1c2226",.25),leaf:o("#4f7a5c",.9),leaf2:o("#6f9779",.9),leafDark:o("#3d6450",.9),pot:o("#c68163",.9),potWhite:o("#e8e1d4",.86),soil:o("#4b3a2d",.98),lampShade:o("#fff1d2",.85,{emissive:16762234,emissiveIntensity:1.25}),bulb:c({color:16773318,toneMapped:!1}),marble:o("#eeebe5",.4),pink:o("#e8b7a5",.9),blue:o("#88a6b8",.9),yellow:o("#d8b25f",.9)};d.rugMat=new It({map:h.rug,roughness:.98});let u=(S,R,A,M,O,T,N,X,E={})=>s(R,A,c({map:gn(S,E),transparent:!0,toneMapped:!1}),O,T,N,{parent:M,ry:X}),p=(S,R,A,M,O,T,N=null)=>a({minX:S,maxX:R,minZ:A,maxZ:M,minY:O,maxY:T,owner:N,blocksSight:!1}),m=(S,R,A,M,O,T,N,X={})=>t(R-S,T-O,M-A,N,(S+R)/2,(O+T)/2,(A+M)/2,X),_=(S,R,A,M,O,T,N={})=>n(A,A,O-M,T,S,(M+O)/2,R,{seg:N.seg||14,...N});function f(S,R,A=1,M=d.pot,O=1){let T=new He;T.position.set(S,0,R),T.scale.setScalar(A),e.add(T),n(.24,.18,.42,M,0,.21,0,{parent:T,seg:14}),n(.25,.25,.05,M,0,.435,0,{parent:T,seg:14}),n(.205,.205,.025,d.soil,0,.455,0,{parent:T,seg:14,cast:!1});let N=8;for(let X=0;X<N;X++){let E=X/N*Math.PI*2+X%2*.35,F=(.28+X%3*.2+X%2*.12)*O,j=.34+X%3*.1,ne=X%3===0?d.leafDark:X%2?d.leaf:d.leaf2,oe=r(1,ne,Math.cos(E)*j,.62+F,Math.sin(E)*j,{parent:T,sx:.17,sy:.035,sz:.4,ry:Math.PI/2-E,rx:-.32-X%3*.14,ws:9,hs:6});oe.castShadow=!1,n(.016,.02,F+.2,d.leafDark,Math.cos(E)*.07,.5+(F+.2)/2,Math.sin(E)*.07,{parent:T,seg:6,rz:-Math.cos(E)*.32,rx:Math.sin(E)*.32,cast:!1})}return T}let y={...i,F:d,label:u,block:p,fbox:m,vcyl:_,makePlant:f},g=hh(y),v=uh(y);return{items:v.items,door:v.door,doorPivot:v.doorPivot,doorCollider:v.doorCollider,lockedDoors:v.lockedDoors,update:v.update,kitchen:g}}function ph(i){let{scene:e,addBox:t,addCyl:n,addSphere:r,addPlane:s,addCollider:a,std:o,basic:c,M:l,labelPlane:h}=i,d=-3.35,u=-6.7,p=o("#d4d0c8",.96),m=o("#eee9df",.93),_=o("#526c69",.9),f=o("#79583f",.88),y=o("#b89051",.45,{metalness:.45}),g=o("#293337",.68),v=o("#52795c",.92),S=o("#778c88",1),R=(I,U,k,Y,K,w=2.9,se=p,J=!0)=>{t(U-I,w,Y-k,se,(I+U)/2,K+w/2,(k+Y)/2,{cast:!1}),J&&a({minX:I,maxX:U,minZ:k,maxZ:Y,minY:K,maxY:K+w,blocksSight:!0})},A=(I,U,k,Y=20.2,K=11.1,w=l.foyerFloor)=>t(Y,.12,K,w,I,k-.06,U,{cast:!1,receive:!0}),M=(I,U,k,Y=16770237)=>{n(.15,.2,.07,y,I,k+2.56,U,{cast:!1});let K=new Dt(Y,5.5,7,1.8);K.position.set(I,k+2.38,U),e.add(K)},O=(I,U,k,Y,K=1.7,w=0,se=.34)=>h(I,K,se,U,k,Y,w,{bg:"#35494a",fg:"#f4ead4",border:"#bf9b62"}),T=[Pn(0),Pn(1),Pn(2)],N=(I,U,k,Y,K,w,se=0)=>{let J=w==="+z"?0:w==="-z"?Math.PI:w==="+x"?Math.PI/2:-Math.PI/2,Z=new He;Z.position.set(I,U,k),Z.rotation.y=J,e.add(Z),s(Y,K,c({map:T[se%3],toneMapped:!1}),0,0,.012,{parent:Z}),s(Y,K,c({color:16777215,transparent:!0,opacity:.07,depthWrite:!1}),0,0,.02,{parent:Z});let ae=m,ue=.075;return t(Y+ue*2,ue,.09,ae,0,K/2+ue/2,.035,{parent:Z,cast:!1}),t(Y+ue*2,ue,.09,ae,0,-K/2-ue/2,.035,{parent:Z,cast:!1}),t(ue,K,.09,ae,-Y/2-ue/2,0,.035,{parent:Z,cast:!1}),t(ue,K,.09,ae,Y/2+ue/2,0,.035,{parent:Z,cast:!1}),t(.045,K,.055,ae,0,0,.04,{parent:Z,cast:!1}),t(Y,.04,.055,ae,0,K*.12,.04,{parent:Z,cast:!1}),t(Y+ue*2+.14,.055,.2,ae,0,-K/2-ue-.02,.085,{parent:Z,cast:!1}),Z},X=(I,U,k,Y="#5f7f79")=>t(.92,.025,.5,o(Y,.96),I,k+.016,U,{cast:!1}),E=(I,U,k,Y=1)=>{n(.26*Y,.2*Y,.42*Y,o("#b2765c",.9),I,k+.21*Y,U,{cast:!1}),n(.045*Y,.06*Y,.66*Y,v,I,k+.7*Y,U,{cast:!1});for(let K=0;K<5;K++)r(.24*Y,v,I+Math.sin(K*1.25)*.2*Y,k+(.98+K%2*.12)*Y,U+Math.cos(K*1.25)*.2*Y,{sx:.72,sy:.5,sz:.72,ws:8,hs:6,cast:!1})};A(0,.2,d,20.2,11.1,l.corridorFloor),t(20.2,.12,11.1,l.ceiling,0,d+2.98,.2,{cast:!1,receive:!1}),R(-10.1,10.1,-5.3,-5.06,d,2.9,p),R(-10.1,-9.86,-5.3,5.72,d,2.9,p),R(9.86,10.1,-5.3,5.72,d,2.9,p),R(-10.1,10.1,5.48,5.72,d,2.9,p),R(-10.1,10.1,3.08,3.32,d,2.9,m);for(let[I,U]of[[-9.86,8.42],[9.44,9.86]])R(I,U,3.08,3.32,d,2.9,m);R(-9.86,9.86,5.44,5.7,d,1,_,!1),R(-9.86,-9.79,3.32,5.48,d,1,_,!1),R(9.79,9.86,3.32,5.48,d,1,_,!1),["2A","2B","2C"].forEach((I,U)=>{let k=[-5.05,.65,6.2][U];t(1.08,2.18,.08,f,k,d+1.09,3.18,{cast:!1}),t(.08,2.28,.12,m,k-.59,d+1.14,3.16,{cast:!1}),t(.08,2.28,.12,m,k+.59,d+1.14,3.16,{cast:!1}),t(1.16,.1,.16,m,k,d+2.23,3.16,{cast:!1}),n(.045,.045,.045,y,k+.36,d+1.02,3.1,{ry:Math.PI/2,cast:!1}),h(I,.5,.22,k,d+1.76,3.235,0,{bg:"#22343c",fg:"#f4ead4",border:"#bf9b62",radius:12}),X(k,3.58,d,U%2?"#5f7f79":"#7d5f4b")}),N(-5.6,d+1.74,5.455,2.35,1.42,"-z",0),N(.4,d+1.74,5.455,2.35,1.42,"-z",1),N(6,d+1.74,5.455,1.55,1.42,"-z",2),A(9.08,4.37,d+.006,1.55,2.1,l.foyerFloor),O("T\u1EA6NG 2  \xB7  C\u0102N H\u1ED8",-2.2,d+1.98,3.35,1.5,0,.3),O("\u2193  T\u1EA6NG 1",8.93,d+2.62,3.35,1.35,0,.28),M(-5.8,4.35,d),M(1.2,4.35,d),M(7.9,4.35,d),t(1.1,.82,.06,o("#9b7957",.8),-1.55,d+1.75,5.3,{cast:!1}),t(.94,.66,.025,o("#8f9c88",.8),-1.55,d+1.75,5.25,{cast:!1}),t(1.35,.86,.05,o("#7c5c41",.82),3.1,d+1.62,5.3,{cast:!1}),t(1.2,.72,.025,o("#e3d6bd",.94),3.1,d+1.62,5.26,{cast:!1});for(let[I,U,k,Y]of[[-.3,.2,.34,"#d98e6a"],[.08,.12,.3,"#9ae3cb"],[.4,-.18,.36,"#e8d8a8"]])t(k,k*.72,.012,o(Y,.94),3.1+I,d+1.62+U,5.24,{cast:!1});t(1.55,.13,.48,f,4.05,d+.48,4.82,{cast:!1}),t(.12,.44,.44,g,3.42,d+.22,4.82,{cast:!1}),t(.12,.44,.44,g,4.68,d+.22,4.82,{cast:!1}),a({minX:3.36,maxX:4.74,minZ:4.6,maxZ:5.06,minY:d,maxY:d+.6,blocksSight:!1}),E(-9.25,4.95,d,1.05),E(7.45,5.05,d,.9),n(.095,.095,.42,o("#c4453a",.45),7.35,d+1.05,3.38,{seg:12,cast:!1}),n(.035,.045,.12,g,7.35,d+1.32,3.38,{seg:10,cast:!1}),t(.14,.2,.03,m,-5.85,d+1.2,3.35,{cast:!1}),A(0,.2,u,20.2,11.1,l.foyerFloor),t(20.2,.1,9,S,0,u-.08,10.65,{cast:!1,receive:!0}),t(3,.06,9.4,l.corridorFloor,0,u-.01,10.45,{cast:!1}),t(20.2,.14,11.1,l.ceiling,0,u+2.98,.2,{cast:!1,receive:!1}),R(-10.1,10.1,-5.3,-5.06,u,2.9,p),R(-10.1,-9.86,-5.3,5.72,u,2.9,p),R(9.86,10.1,-5.3,5.72,u,2.9,p),R(-10.1,-1.05,5.48,5.72,u,2.9,m),R(1.05,10.1,5.48,5.72,u,2.9,m),R(-1.05,1.05,5.48,5.72,u+2.18,.72,m,!1),R(-10.08,-7.18,-1.15,-.92,u,2.9,p),R(-7.18,-7,-5.05,-1.15,u,2.9,p),R(7,7.18,-5.05,-1.15,u,2.9,p),R(7.18,10.08,-1.15,-.92,u,2.9,p);let F=new He;F.position.set(-.925,u,5.55),e.add(F),t(1.85,2.18,.14,f,.925,1.09,0,{parent:F,cast:!1}),t(.7,1.45,.04,o("#83a4a0",.24,{transparent:!0,opacity:.5}),.925,1.49,-.1,{parent:F,cast:!1}),t(.12,.12,.07,y,1.645,1.05,-.12,{parent:F,cast:!1});let j=a({minX:-.98,maxX:.98,minZ:5.46,maxZ:5.64,minY:u,maxY:u+2.2,blocksSight:!0,owner:"frontdoor"});for(let I=0;I<8;I++){let U=-8.65+I%4*.68,k=u+1.75-Math.floor(I/4)*.58;t(.58,.48,.18,I%2?_:f,U,k,-1,{cast:!1}),t(.06,.06,.025,y,U+.16,k,-.89,{cast:!1})}t(2.7,.92,.86,f,0,u+.5,-2.5,{cast:!1}),t(2.82,.12,.94,m,0,u+1.02,-2.5,{cast:!1}),t(.62,.42,.04,g,0,u+1.45,-2.95,{cast:!1}),t(.55,.31,.03,o("#8ab5a8",.4,{emissive:1326131,emissiveIntensity:.35}),0,u+1.45,-2.91,{cast:!1}),[["1A",-5.1],["1B",5.1]].forEach(([I,U])=>{t(1.12,2.2,.09,f,U,u+1.1,-5.015,{cast:!1}),t(1.26,.12,.16,m,U,u+2.26,-5,{cast:!1}),t(.1,2.3,.16,m,U-.62,u+1.15,-5,{cast:!1}),t(.1,2.3,.16,m,U+.62,u+1.15,-5,{cast:!1}),n(.045,.045,.05,y,U+.38,u+1.03,-4.94,{ry:Math.PI/2,cast:!1}),h(I,.5,.22,U,u+1.78,-4.93,0,{bg:"#22343c",fg:"#f4ead4",border:"#bf9b62",radius:12}),X(U,-4.55,u,"#6b5646")}),t(1.5,1.1,.05,o("#7c5c41",.82),-2.4,u+1.7,-5.02,{cast:!1}),t(1.36,.96,.025,o("#e8dfcc",.94),-2.4,u+1.7,-4.98,{cast:!1});for(let I=0;I<4;I++)t(1.12,.025,.012,o("#596f70",.9),-2.4,u+2.03-I*.21,-4.965,{cast:!1}),t(.2,.07,.014,o(I===0?"#c47a5c":"#9ab8ad",.9),-2.82,u+2.03-I*.21,-4.96,{cast:!1});t(.16,.26,.05,g,1.62,u+1.45,5.42,{cast:!1}),t(.1,.1,.02,o("#9ae3cb",.4,{emissive:1923659,emissiveIntensity:.8}),1.62,u+1.51,5.39,{cast:!1}),t(1.3,.1,.46,f,3,u+.52,5.18,{cast:!1}),t(.12,.5,.42,g,2.4,u+.25,5.18,{cast:!1}),t(.12,.5,.42,g,3.6,u+.25,5.18,{cast:!1}),t(.42,.3,.34,o("#b98d62",.9),2.75,u+.72,5.16,{cast:!1}),t(.34,.24,.3,o("#d3c3a2",.9),3.25,u+.69,5.16,{cast:!1}),a({minX:2.34,maxX:3.66,minZ:4.94,maxZ:5.42,minY:u,maxY:u+.62,blocksSight:!1}),X(0,5.12,u,"#3f6a68"),t(.46,.12,1.72,f,-9.58,u+.5,.9,{cast:!1}),t(.12,.46,.12,g,-9.58,u+.23,.14,{cast:!1}),t(.12,.46,.12,g,-9.58,u+.23,1.66,{cast:!1}),t(.46,.08,1.72,_,-9.58,u+.6,.9,{cast:!1}),t(.4,.06,.95,f,7.42,u+.06,1.3,{cast:!1});for(let[I,U]of[[-8.1,3.8],[8.1,3.8],[-8.2,-4.3],[8.2,-4.3]]){n(.34,.28,.48,o("#b2765c",.9),I,u+.24,U,{cast:!1}),n(.055,.08,.85,v,I,u+.88,U,{cast:!1});for(let k=0;k<5;k++)r(.3,v,I+Math.sin(k*1.25)*.27,u+1.25+k%2*.16,U+Math.cos(k*1.25)*.25,{sx:.7,sy:.48,sz:.7,ws:8,hs:6,cast:!1})}t(3.9,.035,3,o("#6d574a",.94),-4.2,u+.03,1.5,{cast:!1}),t(2.25,.5,.48,f,-4.2,u+.29,.3,{cast:!1}),t(2.33,.08,.54,g,-4.2,u+.58,.3,{cast:!1}),t(1.74,1,.09,g,-4.2,u+1.42,.35,{cast:!1}),s(1.58,.86,c({map:Bs(),toneMapped:!1}),-4.2,u+1.42,.405,{ry:0}),a({minX:-5.4,maxX:-3,minZ:.02,maxZ:.72,minY:u,maxY:u+1.96,blocksSight:!1}),t(2.7,.4,.92,_,-4.2,u+.3,2.55,{cast:!1}),t(2.66,.18,.78,o("#6a8a84",.92),-4.2,u+.58,2.5,{cast:!1}),t(2.7,.9,.22,_,-4.2,u+.7,3.02,{cast:!1});for(let I of[-5.57,-2.83])t(.22,.66,.94,_,I,u+.5,2.55,{cast:!1});for(let[I,U]of[[-4.95,"#c98f6d"],[-3.45,"#d9c39c"]])t(.48,.38,.14,o(U,.92),I,u+.79,2.86,{rx:-.14,cast:!1});a({minX:-5.7,maxX:-2.7,minZ:2.34,maxZ:3.16,minY:u,maxY:u+1.18,blocksSight:!1}),t(1.35,.09,.68,f,-4.2,u+.42,1.52,{cast:!1});for(let[I,U]of[[-4.78,1.26],[-3.62,1.26],[-4.78,1.78],[-3.62,1.78]])n(.03,.025,.42,g,I,u+.21,U,{seg:8,cast:!1});n(.12,.14,.07,o("#c97a58",.8),-4.52,u+.5,1.52,{seg:14,cast:!1}),n(.07,.1,.14,v,-4.52,u+.6,1.52,{seg:10,cast:!1}),a({minX:-4.9,maxX:-3.5,minZ:1.16,maxZ:1.88,minY:u,maxY:u+.7,blocksSight:!1}),n(.36,.36,.07,g,0,u+2.51,5.43,{rx:Math.PI/2,seg:28,cast:!1}),s(.66,.66,c({map:zs(6,30),transparent:!0,toneMapped:!1}),0,u+2.51,5.385,{ry:Math.PI}),t(2.2,.14,.52,f,-4,u+.52,3.9,{cast:!1}),t(.13,.5,.45,g,-4.9,u+.25,3.9,{cast:!1}),t(.13,.5,.45,g,-3.1,u+.25,3.9,{cast:!1}),O("S\u1EA2NH CHUNG  \xB7  L\u1ED0I RA",-4.6,u+2.28,5.44,2.3,Math.PI),O("QU\u1EA6Y B\u1EA2O V\u1EC6",0,u+2.05,-2,1.55),M(-5.2,1.2,u),M(0,1.2,u),M(5.2,1.2,u),M(8.1,4.3,u);let ne=10,oe=2,$=9.34,H=.78,G=8.9,V=(d-u)/ne;for(let I=0;I<ne;I++){let U=d-(I+1)*V,k=3.34+(I+.5)*(oe/ne);t(H,.07,oe/ne+.02,f,$,U-.035,k,{cast:!1}),t(H,V,.03,o("#8a6a50",.9),$,U-.035-V/2,k-oe/ne/2,{cast:!1}),t(H-.08,.02,.14,o("#b48a63",.9),$,U+.005,k,{cast:!1})}let P=Math.atan2(d-u,oe),W=Math.hypot(oe,d-u);for(let I of[.03,.34,.66,.97]){let U=3.34+I*oe,k=d-I*(d-u);t(.055,.95,.055,g,G,k+.47,U,{cast:!1}),t(.03,.03,.62,g,G,k+.3,U,{cast:!1})}t(.075,.075,W,f,G,(d+u)/2+1,3.34+oe/2,{rx:P,cast:!1}),N(9.85,d+1.62,4.3,1.3,1.3,"-x",1),N(9.85,u+1.62,4.3,1.3,1.3,"-x",2),h("\u2191 T\u1EA6NG 2",1.1,.3,9.845,u+2.3,4.3,-Math.PI/2,{bg:"#35494a",fg:"#f4ead4",border:"#bf9b62"}),t(5.8,.12,1.96,g,0,u-.01,14.36,{cast:!1});let x=o("#e4b84f",.42);t(3.1,.56,1.42,x,0,u+.66,14.3,{cast:!1}),t(1.92,.58,1.26,x,0,u+1.16,14.3,{cast:!1}),t(1.72,.08,1.12,x,0,u+1.48,14.3,{cast:!1});let b=o("#a8c3c0",.2,{transparent:!0,opacity:.58});t(1.7,.4,.05,b,0,u+1.2,13.65,{cast:!1,rx:-.22}),t(1.7,.4,.05,b,0,u+1.2,14.95,{cast:!1,rx:.22});for(let I of[-.97,.97])t(.05,.38,.92,b,I,u+1.2,14.3,{cast:!1});for(let I of[-1.02,1.02])for(let U of[13.74,14.86])n(.33,.33,.2,g,I,u+.33,U,{rx:Math.PI/2,seg:18,cast:!1}),n(.16,.16,.22,o("#9aa6a8",.45,{metalness:.4}),I,u+.33,U,{rx:Math.PI/2,seg:12,cast:!1});for(let I of[-1.08,1.08])t(.44,.15,.06,o("#fff4d2",.3,{emissive:16771240,emissiveIntensity:1.2}),I,u+.72,13.58,{cast:!1}),t(.42,.13,.06,o("#d65a45",.4,{emissive:9315352,emissiveIntensity:.6}),I,u+.72,15.02,{cast:!1});t(2.9,.12,.12,o("#2b3438",.6),0,u+.4,13.57,{cast:!1}),t(.64,.2,.26,o("#f5e8c8",.36,{emissive:16770989,emissiveIntensity:.7}),0,u+1.63,14.3,{cast:!1}),h("TAXI",.56,.14,0,u+1.63,14.165,Math.PI,{bg:"#22323b",fg:"#ffe5a6",accent:null,radius:10});let B=o("#d7a47c",.82),q=o("#3f5d63",.86),z=o("#2b3338",.9);for(let I of[-2.28,-2.1])n(.072,.085,.8,z,I,u+.4,14,{seg:10,cast:!1});n(.2,.24,.64,q,-2.19,u+1.08,14,{seg:12,cast:!1}),n(.055,.065,.56,q,-2.45,u+1.05,14,{rz:-.16,seg:9,cast:!1}),n(.055,.065,.54,q,-1.92,u+1.34,14,{rz:1.1,seg:9,cast:!1}),r(.045,B,-1.7,u+1.58,14,{ws:10,hs:8,cast:!1}),r(.135,B,-2.19,u+1.55,14,{ws:12,hs:10,cast:!1}),n(.15,.15,.06,g,-2.19,u+1.67,14,{seg:14,cast:!1}),t(.2,.03,.18,g,-2.19,u+1.64,13.87,{cast:!1}),h("T\xC0I X\u1EBE",.8,.2,-2.19,u+2.05,13.99,Math.PI,{bg:"#22343c",fg:"#f4ead4",border:"#bf9b62",radius:14});let Q=new Dt(16765546,8,8,1.8);Q.position.set(0,u+2.1,14.1),e.add(Q),t(3.8,.16,2,f,0,u+2.65,6,{cast:!1});for(let I of[-1.75,1.75])t(.12,2.62,.12,f,I,u+1.31,6,{cast:!1});for(let I of[-4.7,4.7]){n(.065,.09,2.8,g,I,u+1.4,10.6,{cast:!1}),r(.2,o("#fff0c6",.35,{emissive:16767363,emissiveIntensity:1.8}),I,u+2.82,10.6,{cast:!1});let U=new Dt(16767386,3.4,5,1.9);U.position.set(I,u+2.55,10.6),e.add(U)}return{floors:{2:d,1:u},taxi:{x:0,z:14.3,y:u},frontDoor:{x:0,z:5.55,y:u},frontDoorPivot:F,frontDoorCollider:j}}function fh(i,e){let{scene:t,addBox:n,addCyl:r,addSphere:s,addPlane:a,addCollider:o,std:c,labelPlane:l}=i,h=e.floors[1],d=e.floors[2],u=0,p=3.08,m=p+.22,_=m-h,f=c("#c9d1d0",.9),y=c("#9ea9a8",.92),g=c("#b9b8b0",.95),v=c("#ece9e0",.86),S=c("#f3f1ea",.62),R=c("#3a4448",.55,{metalness:.35}),A=c("#7d5a40",.86),M=c("#4f7c58",.94),O=c("#6d9a6d",.94),T=c("#5b6469",.96),N=[c("#eadfcb",.96),c("#88b4b0",.94),c("#efc3a2",.95),c("#cfd8e6",.95)],X=(P=16766346)=>c("#ffe2a8",.3,{emissive:P,emissiveIntensity:1.1}),E=c("#243744",.18,{roughness:.2,metalness:.25,emissive:661024,emissiveIntensity:.3}),F=c("#ffd894",.3,{emissive:16758364,emissiveIntensity:.85}),j=(P,W,x,b,B,q,z=!1,Q=!1)=>{let I=q==="+z"?0:q==="-z"?Math.PI:q==="+x"?Math.PI/2:-Math.PI/2,U=new He;U.position.set(P,W,x),U.rotation.y=I,t.add(U),a(b,B,z?F:E,0,0,.012,{parent:U}),n(b,.045,.03,S,0,0,.03,{parent:U,cast:!1}),n(.045,B,.03,S,0,0,.03,{parent:U,cast:!1});let k=.085;if(n(b+k*2,k,.1,S,0,B/2+k/2,.045,{parent:U,cast:!1}),n(b+k*2,k,.1,S,0,-B/2-k/2,.045,{parent:U,cast:!1}),n(k,B,.1,S,-b/2-k/2,0,.045,{parent:U,cast:!1}),n(k,B,.1,S,b/2+k/2,0,.045,{parent:U,cast:!1}),n(b+.3,.07,.22,g,0,-B/2-k-.035,.1,{parent:U,cast:!1}),Q){n(b*.82,.2,.24,A,0,-B/2-k-.18,.16,{parent:U,cast:!1});for(let Y of[-.3,0,.3])s(b*.14,Y===0?O:M,Y*b*.72,-B/2-k-.04,.17,{parent:U,sx:1.1,sy:.8,sz:.85,ws:8,hs:6,cast:!1})}};n(9.2,2.9,.08,f,-5.6,h+1.45,5.76,{cast:!1}),n(9.2,2.9,.08,f,5.6,h+1.45,5.76,{cast:!1}),n(20.4,m-(h+2.9),.08,f,0,(h+2.9+m)/2,5.76,{cast:!1}),n(20.4,_,.08,f,0,h+_/2,-5.36,{cast:!1}),n(.08,_,11.2,f,-10.16,h+_/2,.2,{cast:!1}),n(.08,_,11.2,f,10.16,h+_/2,.2,{cast:!1});for(let P of[-10.16,10.16])for(let W of[-5.36,5.76])n(.3,_+.1,.3,y,P,h+_/2,W,{cast:!1});for(let P of[d-.16,u-.16,m-.1]){let W=P>3?.36:.22;n(20.62,.16,W,g,0,P,5.78,{cast:!1}),n(20.62,.16,W,g,0,P,-5.38,{cast:!1}),n(W,.16,11.42,g,-10.18,P,.2,{cast:!1}),n(W,.16,11.42,g,10.18,P,.2,{cast:!1})}n(20.9,.2,11.8,g,0,p+.1,.2,{cast:!1}),[-7.6,-4.55,4.55,7.6].forEach((P,W)=>j(P,h+1.74,5.805,1.5,1.3,"+z",W===1,W===0||W===3)),[-7.45,-4.45,-1.5,1.5,4.45,7.45].forEach((P,W)=>{j(P,d+1.74,5.805,1.4,1.34,"+z",W===2,W===0||W===4),j(P,u+1.74,5.805,1.4,1.34,"+z",(W+1)%3===0,W===5)});for(let P of[h+1.74,d+1.74,u+1.74])for(let W of[-2.4,.2,2.8])j(-10.205,P,W,1.3,1.28,"-x",W>0&&P>d,W===.2),j(10.205,P,W,1.3,1.28,"+x",W<0&&P>u,!1);for(let P of[-6.3,-1.2,3.9,8.2])for(let W of[h+1.74,d+1.74,u+1.74])j(P,W,-5.405,1.35,1.3,"-z",P===3.9&&W>d,!1);for(let P of[-9.95,9.95])r(.055,.055,_-.2,R,P,h+(_-.2)/2,5.86,{seg:8,cast:!1});for(let[P,W]of[[-5.75,d-.75],[2.75,u-.75],[5.75,h+.42]])n(.86,.56,.3,c("#d9d9d2",.7),P,W,5.95,{cast:!1}),n(.68,.3,.02,R,P,W,6.11,{cast:!1}),n(.9,.05,.34,R,P,W-.32,5.95,{cast:!1});n(20.76,.22,11.6,g,0,p+.11,.2,{cast:!1,receive:!0});for(let P of[-4.2,-2,.2,2.4,4.6])n(20.2,.012,.05,y,0,m+.006,P,{cast:!1});n(20.76,.95,.22,f,0,m+.475,-5.5,{cast:!1}),n(20.76,.95,.22,f,0,m+.475,5.9,{cast:!1}),n(.22,.95,11.18,f,-10.27,m+.475,.2,{cast:!1}),n(.22,.95,11.18,f,10.27,m+.475,.2,{cast:!1}),n(20.9,.09,.34,v,0,m+.995,-5.5,{cast:!1}),n(20.9,.09,.34,v,0,m+.995,5.9,{cast:!1}),n(.34,.09,11.3,v,-10.27,m+.995,.2,{cast:!1}),n(.34,.09,11.3,v,10.27,m+.995,.2,{cast:!1}),n(2.15,2.25,2.6,g,9,m+1.125,4.15,{cast:!1}),n(2.4,.14,2.85,y,9,m+2.32,4.15,{cast:!1}),n(.08,2,.96,c("#4f7d79",.62),7.9,m+1,4.15,{cast:!1}),r(.045,.045,.08,R,7.84,m+1.02,4.5,{rx:Math.PI/2,cast:!1}),n(1.7,.12,.5,g,7.65,m+.06,4.15,{cast:!1}),l("L\u1ED0I L\xCAN S\xC2N TH\u01AF\u1EE2NG",1.35,.24,7.915,m+2.12,4.15,-Math.PI/2,{bg:"#35494a",fg:"#f4ead4",border:"#bf9b62",radius:14}),l("S\xC2N TH\u01AF\u1EE2NG \xB7 T\u1EA6NG 4",2.2,.32,-6.4,m+.52,6.025,0,{bg:"#35494a",fg:"#f4ead4",border:"#bf9b62"});for(let[P,W]of[[-8.25,-4.05],[-7.05,-4.05],[-8.25,-2.85],[-7.05,-2.85]])n(.08,.72,.08,R,P,m+.36,W,{cast:!1});n(1.62,.1,1.62,R,-7.65,m+.76,-3.45,{cast:!1}),r(.72,.72,1.42,c("#9fb1b4",.42,{metalness:.35}),-7.65,m+1.52,-3.45,{seg:20,cast:!1}),r(.77,.77,.07,R,-7.65,m+1.05,-3.45,{seg:20,cast:!1}),r(.77,.77,.07,R,-7.65,m+1.72,-3.45,{seg:20,cast:!1}),r(.74,.24,.32,R,-7.65,m+2.39,-3.45,{seg:20,cast:!1}),r(.05,.05,1,R,-7.05,m+.4,-3.45,{rx:0,cast:!1}),n(.05,.05,.9,R,-7.65,m+.25,-3.45,{cast:!1});for(let P of[-4.35,-1.1])r(.045,.055,2.05,R,-1.5,m+1.025,P,{seg:8,cast:!1}),n(1.7,.05,.05,R,-1.5,m+1.98,P,{cast:!1});for(let P of[-2.2,-1.5,-.8])n(.016,.016,3.25,S,P,m+1.965,-2.725,{cast:!1});[["#eadfcb",-2.2,-3.55,.72,1.08],["#88b4b0",-2.2,-2.15,.62,.86],["#efc3a2",-.8,-3.2,.68,.96],["#cfd8e6",-.8,-1.9,.6,.8],["#eadfcb",-1.5,-2.65,.66,1]].forEach(([P,W,x,b,B])=>{let q=N.findIndex(z=>"#"+z.color.getHexString()===P);n(b,B,.025,N[q>=0?q:0],W,m+1.93-B/2,x,{cast:!1})}),r(.03,.05,2.7,R,5.6,m+1.35,-4.35,{seg:8,cast:!1});for(let[P,W]of[[m+2.42,1.25],[m+2.12,.95],[m+1.82,.65]])n(W,.035,.035,R,5.6,P,-4.35,{cast:!1});n(.5,.12,.5,g,5.6,m+.07,-4.35,{cast:!1});for(let[P,W,x]of[[-5.2,1.55,1.9],[-4.2,-.9,1.3]])n(x+.16,.2,1.24,y,P,m+.1,W,{cast:!1}),n(x,.06,1.08,c("#8fb7bd",.22,{transparent:!0,opacity:.62}),P,m+.22,W,{cast:!1}),n(.05,.07,1.08,S,P,m+.22,W,{cast:!1});for(let[P,W,x]of[[1.3,5.42,0],[2.5,5.42,0],[-6.35,5.42,0]])n(.86,.6,.34,c("#dad9d1",.72),P,m+.44,W,{ry:x,cast:!1}),n(.66,.34,.02,R,P,m+.44,W+.18,{cast:!1}),n(.92,.06,.38,R,P,m+.11,W,{cast:!1}),r(.22,.22,.02,c("#7e8a8c",.5),P,m+.44,W+.195,{rx:Math.PI/2,seg:16,cast:!1});for(let[P,W,x]of[[-6.6,5.35,3],[4.9,5.35,3],[6.4,-5.05,2.6]]){n(x,.42,.42,A,P,m+.21,W,{cast:!1}),n(x-.12,.06,.3,c("#403a30",.98),P,m+.43,W,{cast:!1});for(let b=0;b<7;b++){let B=(b/6-.5)*(x-.4);s(.24,b%2?O:M,P+B,m+.56+b%3*.04,W+(b%2?.05:-.04),{sx:1.05,sy:.72,sz:.8,ws:8,hs:6,cast:!1})}}n(.7,.42,.7,A,-2.9,m+.21,2.2,{cast:!1}),n(.8,.05,.8,v,-2.9,m+.445,2.2,{cast:!1});for(let[P,W,x]of[[-3.85,2.2,Math.PI/2],[-1.95,2.2,-Math.PI/2],[-2.9,3.2,Math.PI]]){n(.5,.06,.48,c("#4c7f8f",.7),P,m+.44,W,{ry:x,cast:!1}),n(.5,.5,.06,c("#4c7f8f",.7),P+Math.sin(x)*.22,m+.68,W+Math.cos(x)*.22,{ry:x,cast:!1});for(let[b,B]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])n(.05,.42,.05,R,P+b,m+.21,W+B,{cast:!1})}let $=new Dt(16767400,4.5,10,1.8);$.position.set(-4.6,m+2,1),t.add($);for(let P of[-1.1,1.1])n(.12,2.24,.2,S,P,h+1.12,5.77,{cast:!1});n(2.32,.12,.2,S,0,h+2.24,5.77,{cast:!1}),n(2,.05,.5,g,0,h-.005,5.98,{cast:!1}),n(1.3,.025,.58,c("#4c7572",.96),0,h+.035,6.32,{cast:!1}),l("S\u1ED0 3A",.72,.32,1.48,h+1.82,5.81,0,{bg:"#273d49",fg:"#f4ead4",border:"#bf9b62"}),l("NH\xC0 3A \xB7 T\u1ED4 D\xC2N PH\u1ED0 4",1.9,.28,-2.75,h+1.86,5.81,0,{bg:"#273d49",fg:"#f4ead4",border:"#bf9b62",radius:16});for(let P of[-1.5,1.5])n(.14,.24,.12,R,P,h+2.12,5.86,{cast:!1}),s(.1,X(),P,h+2.12,5.94,{ws:10,hs:8,cast:!1});let H=new Dt(16766880,6,9,1.8);H.position.set(0,h+2.15,6.5),t.add(H);for(let P of[-1.42,1.42]){r(.3,.24,.46,c("#a96c54",.9),P,h+.23,6.55,{seg:12,cast:!1}),r(.05,.07,.5,c("#4f7656",.9),P,h+.68,6.55,{seg:8,cast:!1});for(let W=0;W<4;W++)s(.27,W%2?O:M,P+Math.sin(W*1.6)*.17,h+1+W%2*.14,6.55+Math.cos(W*1.6)*.17,{sx:.9,sy:.78,sz:.9,ws:8,hs:6,cast:!1});o({minX:P-.3,maxX:P+.3,minZ:6.25,maxZ:6.85,minY:h,maxY:h+1.2,blocksSight:!1})}let G=10.35;for(let[P,W]of[[-10.15,-2.05],[2.05,10.15]])n(W-P,1.15,.26,f,(P+W)/2,h+.575,G,{cast:!1}),n(W-P+.12,.09,.38,v,(P+W)/2,h+1.19,G,{cast:!1}),o({minX:P,maxX:W,minZ:G-.18,maxZ:G+.18,minY:h,maxY:h+1.3,blocksSight:!1});for(let P of[-2.05,2.05])n(.5,1.86,.5,v,P,h+.93,G,{cast:!1}),n(.64,.12,.64,g,P,h+1.9,G,{cast:!1}),s(.16,X(16768926),P,h+2.12,G,{ws:12,hs:8,cast:!1}),r(.05,.05,.14,R,P,h+2,G,{seg:8,cast:!1}),o({minX:P-.28,maxX:P+.28,minZ:G-.28,maxZ:G+.28,minY:h,maxY:h+2.1,blocksSight:!1});for(let P of[-1,1]){let W=P*1.78,x=-P*.32,b=.95,B=Math.atan2(-b,x);for(let q=0;q<6;q++){let z=.14+q*.27;n(.045,1.28,.045,R,W+x*z,h+.72,G+b*z,{cast:!1})}for(let q of[h+.14,h+1.3])n(1.5,.05,.05,R,W+x*.75,q,G+b*.75,{ry:B,cast:!1})}let V=new Dt(16766350,4.2,9,1.8);V.position.set(0,h+2.15,10.4),t.add(V);for(let[P,W,x,b]of[[-6.3,8.3,4.6,2.8],[6.4,8.5,4.4,2.8],[-7.6,6.6,2.4,1.2]])n(x,.03,b,c("#6f8a6c",.97),P,h-.012,W,{cast:!1,receive:!0});for(let[P,W,x]of[[-6.4,8.4,1.05],[6.6,8.6,.95],[-8.6,6.9,.8]]){n(.62,.1,.62,c("#58705b",.95),P,h+.02,W,{cast:!1}),r(.13*x,.2*x,2.35*x,c("#6f5744",.92),P,h+1.18*x,W,{seg:10,cast:!1}),r(.05*x,.08*x,.8*x,c("#6f5744",.92),P+.28*x,h+1.95*x,W-.1,{rz:-.55,seg:8,cast:!1});for(let b=0;b<6;b++){let B=b*1.05;s((.85+b%2*.18)*x,b%2?O:M,P+Math.sin(B)*.62*x,h+(2.45+b%3*.28)*x,W+Math.cos(B)*.58*x,{sx:.95,sy:.78,sz:.95,ws:10,hs:8,cast:!1})}o({minX:P-.2,maxX:P+.2,minZ:W-.2,maxZ:W+.2,minY:h,maxY:h+2.2,blocksSight:!1})}for(let[P,W]of[[-1.68,7.7],[1.68,7.7],[-1.68,9.5],[1.68,9.5]])r(.055,.075,.58,R,P,h+.29,W,{seg:10,cast:!1}),s(.1,X(),P,h+.64,W,{ws:10,hs:8,cast:!1});n(20.2,.06,3.9,T,0,h-.038,13.05,{cast:!1,receive:!0});for(let P=-9;P<=9;P+=2.25)n(1.1,.012,.14,c("#e9e2cf",.9),P,h-.004,11.85,{cast:!1});for(let[P,W]of[[-10.15,-2.25],[2.25,10.15]])n(W-P,.16,.26,g,(P+W)/2,h+.02,11.05,{cast:!1});return r(.05,.065,2.5,R,-4.9,h+1.25,11.4,{seg:10,cast:!1}),n(.62,.72,.07,c("#4c7572",.7),-4.9,h+2.36,11.4,{cast:!1}),l("B\u1EBEN XE",.52,.2,-4.9,h+2.5,11.36,Math.PI,{bg:"#1f333c",fg:"#f4ead4",border:"#bf9b62",radius:10}),l("\u0110I\u1EC2M \u0110\xD3N TAXI",.5,.16,-4.9,h+2.2,11.36,Math.PI,{bg:"#1f333c",fg:"#ffe5a6",border:null,radius:8}),{roofY:m,gateZ:G}}var mh=1.62,gh=.26,at=2.9,Qt={x:-4.9,z:1.02,yaw:Math.PI-.055};function vh(i,e,{mobile:t=!1}={}){let n=[],r=H=>{let G={enabled:!0,blocksSight:!1,owner:null,...H};return n.push(G),G},s=(H,G=.88,V={})=>new It({color:H,roughness:G,metalness:0,...V}),a=H=>new Li(H),o={wood:rh([4.2,4.3]),foyerTiles:Os({cols:2,repeat:[1.35,1],base:["#d6d1c8","#cdc8bd","#dcd8cf"],grout:"#a49d92",seed:5}),corridorTiles:Os({cols:4,repeat:[9,1.1],base:["#ddd5c6","#d4cbbc","#e3dbcd","#d8cfc0"],grout:"#a69c8b",accent:"rgba(180,113,88,.5)",seed:9}),bathTiles:Fs([1.9,2.6]),rug:sh(),sky1:Pn(0),sky2:Pn(1),sky3:Pn(2)};[o.wood,o.foyerTiles,o.corridorTiles,o.bathTiles].forEach(H=>{H.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy())});let c={wall:s("#d2d0cb",.95),wallOuter:s("#dbd7cf",.95),wallBed:s("#d9d5cd",.95),ceiling:s("#f4f0e8",1,{roughness:1}),trim:s("#f5f2ec",.72),door:s("#f7f4ee",.52),doorPanel:s("#eae6dd",.6),doorGreen:s("#7e9988",.6),doorBlue:s("#8495a3",.6),wainscot:s("#50696b",.86),woodDark:s("#6a4a34",.78),woodMid:s("#9c6e48",.8),woodLight:s("#c49b6f",.82),gold:s("#c9a25c",.34,{metalness:.65}),chrome:s("#c5ced2",.28,{metalness:.7}),darkMetal:s("#2d3a3f",.55,{metalness:.4}),white:s("#f2efe9",.7),black:s("#202426",.72),ceramic:s("#f7f6f2",.25),glass:s("#cfe7e8",.08,{transparent:!0,opacity:.24,depthWrite:!1}),woodFloor:new It({map:o.wood,roughness:.82}),foyerFloor:new It({map:o.foyerTiles,roughness:.78}),corridorFloor:new It({map:o.corridorTiles,roughness:.74}),bathFloor:new It({map:o.bathTiles,roughness:.6}),slug:s("#4b5a60",.95)};function l(H,G,V,P,W,x,b,B={}){let q=new Ze(new Rn(H,G,V),P);return q.position.set(W,x,b),q.rotation.set(B.rx||0,B.ry||0,B.rz||0),q.castShadow=B.cast!==void 0?B.cast:!0,q.receiveShadow=B.receive!==void 0?B.receive:!0,(B.parent||i).add(q),q}function h(H,G,V,P,W,x,b,B={}){let q=new Ze(new Ni(H,G,V,B.seg||16,1,!!B.open),P);return q.position.set(W,x,b),q.rotation.set(B.rx||0,B.ry||0,B.rz||0),q.castShadow=B.cast!==void 0?B.cast:!0,q.receiveShadow=B.receive!==void 0?B.receive:!0,(B.parent||i).add(q),q}function d(H,G,V,P,W,x={}){let b=new Ze(new pr(H,x.ws||16,x.hs||12,x.phiStart||0,x.phiLength||Math.PI*2,x.thetaStart||0,x.thetaLength===void 0?Math.PI:x.thetaLength),G);return b.position.set(V,P,W),b.rotation.set(x.rx||0,x.ry||0,x.rz||0),b.scale.set(x.sx||1,x.sy||1,x.sz||1),b.castShadow=x.cast!==void 0?x.cast:!0,b.receiveShadow=x.receive!==void 0?x.receive:!1,(x.parent||i).add(b),b}function u(H,G,V,P,W,x,b={}){let B=new Ze(new Ui(H,G),V);return B.position.set(P,W,x),B.rotation.set(b.rx||0,b.ry||0,b.rz||0),B.castShadow=!!b.cast,B.receiveShadow=!!b.receive,(b.parent||i).add(B),B}function p(H,G,V,P,W,x,b,B={}){let q=l(G-H,P-V,x-W,b,(H+G)/2,(V+P)/2,(W+x)/2,{cast:!1,receive:!0,...B.mesh});return B.collide!==!1&&r({minX:H,maxX:G,minZ:W,maxZ:x,minY:V,maxY:P,blocksSight:B.sight!==!1,owner:B.owner||null,enabled:B.enabled!==!1}),q}function m(H,G,V,P,W,x,b,B={}){let q=a({map:gn(H,B),transparent:!0,toneMapped:!1});return u(G,V,q,P,W,x,{ry:b})}l(20.7,.32,11.5,c.slug,0,-.18,.2,{cast:!1,receive:!1}),l(7.9,.04,8.43,c.woodFloor,-5.95,-.02,-.885,{cast:!1,receive:!0}),l(19.8,.04,2.44,c.corridorFloor,0,-.02,4.295,{cast:!1,receive:!0}),l(2.88,.026,2.16,c.foyerFloor,-4.98,-.003,2.03,{cast:!1,receive:!0}),l(1.44,.03,2.08,c.bathFloor,-2.82,.002,2.05,{cast:!1,receive:!0}),l(20.24,.14,11.04,c.ceiling,0,at+.07,.2,{cast:!1,receive:!1}),p(-10.12,10.12,0,at,-5.32,-5.08,c.wallOuter),p(-10.12,-9.88,0,at,-5.32,5.72,c.wallOuter),p(9.88,10.12,0,at,-5.32,5.72,c.wallOuter),p(-10.12,10.12,0,at,5.48,5.72,c.wallOuter);for(let[H,G]of[[-9.88,-5.56],[-4.44,.04],[1.16,5.64],[6.76,9.88]])p(H,G,0,at,3.09,3.31,c.wall);for(let[H,G]of[[-5.56,-4.44],[.04,1.16],[5.64,6.76]])p(H,G,2.12,at,3.09,3.31,c.wall,{collide:!1,sight:!1});p(-2.1,-1.9,0,at,-5.08,3.09,c.wall),p(3.3,3.5,0,at,-5.08,3.09,c.wall),p(-9.88,-6.36,0,at,-.46,-.34,c.wallBed),p(-6.42,-6.3,0,at,-.34,1.35,c.wallBed),p(-6.42,-6.3,0,at,2.75,3.09,c.wallBed),p(-6.42,-6.3,2.15,at,1.35,2.75,c.wallBed,{collide:!1,sight:!1}),p(-3.66,-3.54,0,at,.95,1.35,c.wall),p(-3.66,-3.54,0,at,2.65,3.09,c.wall),p(-3.66,-3.54,2.15,at,1.35,2.65,c.wall,{collide:!1,sight:!1}),p(-3.66,-2.1,0,at,.89,1.01,c.wall);for(let[H,G,V]of[[-6.36,1.35,2.75],[-3.6,1.35,2.65]])l(.16,2.2,.07,c.trim,H,1.1,G-.035,{cast:!1}),l(.16,2.2,.07,c.trim,H,1.1,V+.035,{cast:!1}),l(.16,.08,V-G+.14,c.trim,H,2.19,(G+V)/2,{cast:!1});let _=(H,G,V,P)=>l(G-H,.09,P-V,c.trim,(H+G)/2,.045,(V+P)/2,{cast:!1,receive:!0});_(-9.88,-2.1,-5.08,-5.055),_(-9.88,-9.855,-5.08,.9),_(-2.125,-2.1,-5.08,.89),_(-9.88,-6.42,-.315,-.29),_(-6.445,-6.42,-.46,1.35),_(-6.445,-6.42,2.75,3.09),_(-6.3,-6.275,.95,1.35),_(-6.3,-6.275,2.65,3.09),_(-3.575,-3.55,.95,1.35),_(-3.575,-3.55,2.65,3.09),_(-6.42,-5.62,3.065,3.09),_(-4.38,-3.54,3.065,3.09);let f=(H,G,V,P)=>l(G-H,1,P-V,c.wainscot,(H+G)/2,.5,(V+P)/2,{cast:!1,receive:!0}),y=(H,G,V,P)=>l(G-H,.07,P-V,c.woodDark,(H+G)/2,1.035,(V+P)/2,{cast:!1,receive:!0});for(let[H,G]of[[-9.88,-5.69],[-4.31,-.06],[1.26,5.54],[6.86,9.88]])f(H,G,3.305,3.33),y(H-.02,G+.02,3.295,3.355);f(-9.88,9.88,5.455,5.48),y(-9.88,9.88,5.435,5.495),f(-9.88,-9.855,3.31,5.48),y(-9.895,-9.83,3.31,5.48),f(9.855,9.88,3.31,5.48),y(9.83,9.895,3.31,5.48),_(-9.88,-5.69,3.31,3.318),_(-4.31,-.06,3.31,3.318),_(1.26,5.54,3.31,3.318),_(6.86,9.88,3.31,3.318);function g(H,G,V,P,W,x,b,B={}){let q=x==="+z"?0:x==="-z"?Math.PI:x==="+x"?Math.PI/2:-Math.PI/2,z=new He;z.position.set(H,G,V),z.rotation.y=q,i.add(z);let Q=a({map:b,toneMapped:!1});u(P,W,Q,0,0,.012,{parent:z});let I=a({color:16777215,transparent:!0,opacity:.08,depthWrite:!1});u(P,W,I,0,0,.02,{parent:z});let U=B.frameMat||c.trim,k=.075,Y=.09;if(l(P+k*2,k,Y,U,0,W/2+k/2,.03,{parent:z,cast:!1}),l(P+k*2,k,Y,U,0,-W/2-k/2,.03,{parent:z,cast:!1}),l(k,W,Y,U,-P/2-k/2,0,.03,{parent:z,cast:!1}),l(k,W,Y,U,P/2+k/2,0,.03,{parent:z,cast:!1}),l(.045,W,.05,U,0,0,.035,{parent:z,cast:!1}),l(P,.04,.05,U,0,W*.12,.035,{parent:z,cast:!1}),l(P+k*2+.12,.055,.2,U,0,-W/2-k-.02,.08,{parent:z,cast:!1}),B.curtains){let K=s(B.curtainColor||"#e7dac4",.95),w=.34;l(w,W+.35,.05,K,-P/2-.1,.02,.1,{parent:z,cast:!1}),l(w,W+.35,.05,K,P/2+.1,.02,.1,{parent:z,cast:!1}),l(P+.9,.035,.035,c.darkMetal,0,W/2+.14,.1,{parent:z,cast:!1})}return z}g(-6.2,1.72,5.47,2.6,1.45,"-z",o.sky1),g(0,1.72,5.47,2.6,1.45,"-z",o.sky2),g(6.2,1.72,5.47,2.6,1.45,"-z",o.sky3),g(-9.87,1.74,4.4,1.35,1.35,"+x",o.sky2,{frameMat:c.trim}),g(-7.6,1.68,-5.065,1.95,1.35,"+z",o.sky1,{curtains:!0,curtainColor:"#eadcc6"}),g(-4.5,1.66,-5.065,1.05,1.15,"+z",o.sky3,{curtains:!1}),g(-8.35,1.68,3.075,1.25,1.3,"-z",o.sky2,{curtains:!0,curtainColor:"#d9c6ad"}),g(-9.87,1.68,.32,1,1.3,"+x",o.sky1,{frameMat:c.trim}),i.add(new Rs(15134975,10127476,1.25));let v=new Ps(16773340,2.1);v.position.set(8,12,7),v.target.position.set(-2,0,.5),v.castShadow=!0;let S=t?1024:2048;v.shadow.mapSize.set(S,S),v.shadow.camera.left=-15,v.shadow.camera.right=15,v.shadow.camera.top=14,v.shadow.camera.bottom=-14,v.shadow.camera.near=1,v.shadow.camera.far=42,v.shadow.bias=-5e-4,v.shadow.normalBias=.035,i.add(v,v.target);let R=[];function A(H,G,V,P,W,x){let b=new Dt(H,G,V,1.9);return b.position.set(P,W,x),i.add(b),R.push(b),b}A(16766888,16,8.5,-7.7,2.42,-2.7),A(16764828,12,6.5,-4.08,2.04,-3.2),A(16769984,8,5,-5,2.55,2),A(16766636,10,6.5,-8.1,2.45,1.5),A(15267071,7,4.5,-2.85,2.45,2.15),A(16773340,9,8,-4.8,2.55,4.45),A(16773340,9,8,4.9,2.55,4.45);let M={scene:i,renderer:e,mobile:t,colliders:n,addCollider:r,addBox:l,addCyl:h,addSphere:d,addPlane:u,wall:p,labelPlane:m,std:s,basic:a,M:c,T:o},O=dh(M),T=new Set([v,v.target,...i.children.filter(H=>H.isHemisphereLight)]),N=i.children.filter(H=>!T.has(H)),X=new Set(N),E=ph(M);E.exterior=fh(M,E);let F={3:new He,2:new He,1:new He,shared:new He};F[3].name="floor3",F[2].name="floor2",F[1].name="floor1",F.shared.name="lowerShared",i.add(F[3],F[2],F[1],F.shared);let j=i.children.filter(H=>!T.has(H)&&!X.has(H)&&!Object.values(F).includes(H));N.forEach(H=>F[3].add(H)),i.updateMatrixWorld(!0);let ne=new Pt,oe=new L;for(let H of j){let G;if(H.isLight){let V=H.getWorldPosition(new L).y;G=V<=-3.55?F[1]:V>=-3.42?F[2]:F.shared}else if(ne.setFromObject(H),ne.isEmpty())G=F.shared;else{ne.getSize(oe);let V=ne.max.x>8&&ne.max.z>3&&ne.min.z<5.8&&ne.min.y<-2.8;oe.x>3.2||oe.z>3.2||V?G=F.shared:ne.max.y<=-3.55?G=F[1]:ne.min.y>=-3.42?G=F[2]:G=F.shared}G.add(H)}function $(H){F[3].visible=H===3,F.shared.visible=H!==3,F[2].visible=H===2,F[1].visible=H===1}return $(3),{colliders:n,props:O,lowerFloors:E,T:o,M:c,lights:R,sun:v,floorGroups:F,setFloorVisibility:$}}var _h={3:{xMin:-10.45,xMax:10.45,zMin:-5.55,zMax:5.85},2:{xMin:-10.45,xMax:10.45,zMin:-5.55,zMax:5.85},1:{xMin:-10.45,xMax:10.45,zMin:-5.55,zMax:15.75}},Xt="#9ae3cb",it="#ffb48c",Ve="rgba(224,237,232,.82)";function Wo(i,e,t,n={}){let{player:r=null,doorOpen:s=!1,intro:a=!1,floor:o=3,frontDoorOpen:c=!1,escapeStarted:l=!1,escapeOutcome:h=null}=n,d=a?3:Number(o)||3,u=_h[d]||_h[3],p=Math.min(e/(u.xMax-u.xMin),t/(u.zMax-u.zMin)),m=(e-(u.xMax-u.xMin)*p)/2,_=(t-(u.zMax-u.zMin)*p)/2,f=E=>m+(E-u.xMin)*p,y=E=>_+(E-u.zMin)*p;i.clearRect(0,0,e,t),i.fillStyle="#0f2029",i.fillRect(0,0,e,t),i.save(),i.strokeStyle="rgba(154,227,203,.055)",i.lineWidth=1;for(let E=-10;E<=10;E+=2)i.beginPath(),i.moveTo(f(E),y(u.zMin+.12)),i.lineTo(f(E),y(u.zMax-.12)),i.stroke();for(let E=Math.ceil(u.zMin);E<=u.zMax;E+=2)i.beginPath(),i.moveTo(f(u.xMin+.12),y(E)),i.lineTo(f(u.xMax-.12),y(E)),i.stroke();i.restore();let g=(E,F,j,ne,oe,$=null,H=1)=>{i.beginPath(),i.rect(f(E),y(F),(j-E)*p,(ne-F)*p),oe&&(i.fillStyle=oe,i.fill()),$&&(i.strokeStyle=$,i.lineWidth=H,i.stroke())},v=(E,F,j,ne,oe,$=2,H=null)=>{i.save(),H&&i.setLineDash(H),i.strokeStyle=oe,i.lineWidth=$,i.lineCap="round",i.beginPath(),i.moveTo(f(E),y(F)),i.lineTo(f(j),y(ne)),i.stroke(),i.restore()},S=(E,F,j,ne=10,oe="rgba(226,239,233,.82)",$=700,H="center")=>{i.save(),i.font=`${$} ${Math.round(ne*(a?1.1:1))}px "DM Sans", Arial, sans-serif`,i.fillStyle=oe,i.textAlign=H,i.textBaseline="middle",i.fillText(E,f(F),y(j)),i.restore()},R=(E,F,j,ne=9)=>{let oe=f(E),$=y(F);i.save(),i.beginPath(),i.arc(oe,$,ne,0,Math.PI*2),i.fillStyle="rgba(15,32,41,.86)",i.fill(),i.strokeStyle=j,i.lineWidth=2,i.stroke(),i.beginPath(),i.arc(oe,$,3.6,0,Math.PI*2),i.fillStyle=j,i.fill(),i.restore()},A=(E,F,{dash:j=[5,5],lw:ne=2.2,arrow:oe=!0}={})=>{if(E.length&&(i.save(),i.strokeStyle=F,i.lineWidth=ne,i.lineCap="round",i.lineJoin="round",j&&i.setLineDash(j),i.beginPath(),E.forEach(([$,H],G)=>G?i.lineTo(f($),y(H)):i.moveTo(f($),y(H))),i.stroke(),i.restore(),oe&&E.length>1)){let[$,H]=E[E.length-2],[G,V]=E[E.length-1],P=f($),W=y(H),x=f(G),b=y(V),B=Math.atan2(b-W,x-P);i.save(),i.translate(x,b),i.rotate(B),i.fillStyle=F,i.beginPath(),i.moveTo(0,0),i.lineTo(-9,-4.6),i.lineTo(-9,4.6),i.closePath(),i.fill(),i.restore()}},M=(E,F,j=.34)=>{i.beginPath(),i.arc(f(E),y(F),j*p,0,Math.PI*2),i.fillStyle="rgba(82,121,92,.5)",i.fill(),i.strokeStyle="rgba(154,227,203,.25)",i.lineWidth=1,i.stroke()},O=(E,F,j,ne)=>{for(let oe=0;oe<=ne;oe++){let $=E+(F-E)*(oe/ne);v($,j-.24,$,j+.24,"rgba(210,228,222,.32)",1.2)}};if(d===3?(()=>{g(-10.12,-5.32,10.12,5.72,"#0c1c24","rgba(154,227,203,.22)",1.5),g(-9.88,-5.08,-2.1,3.09,"#25424b"),g(-9.88,-.34,-6.42,3.09,"#2e4650"),g(-6.36,.95,-3.6,3.09,"#32515a"),g(-3.54,1.01,-2.1,3.09,"#264653"),g(-1.9,-5.08,3.3,3.09,"#192f38"),g(3.5,-5.08,9.88,3.09,"#192f38"),g(-9.88,3.31,9.88,5.48,"#213a41"),g(-9.88,3.31,9.88,3.95,"rgba(154,227,203,.045)"),g(8.42,3.35,9.84,5.44,"#2b4a52","rgba(154,227,203,.35)",1.1),i.save(),i.beginPath(),i.rect(f(-1.9),y(-5.08),(3.3+1.9)*p,8.17*p),i.rect(f(3.5),y(-5.08),(9.88-3.5)*p,8.17*p),i.clip(),i.strokeStyle="rgba(255,255,255,.045)",i.lineWidth=1;for(let j=-40;j<60;j+=7)i.beginPath(),i.moveTo(f(-1.9)+j*6,y(-5.08)),i.lineTo(f(-1.9)+j*6-120,y(3.09)),i.stroke();i.restore();let E="rgba(210,228,222,.2)",F="rgba(210,228,222,.35)";g(-8.9,-4.95,-6.3,-3.95,E,F,1),g(-8.25,-2.95,-7.15,-2.35,E,F,1),g(-8.9,-.92,-7.1,-.5,E,F,1),g(-9.88,-3.9,-9.45,-2.1,E,F,1),g(-5.5,-5.08,-2.15,-4.44,E,F,1),g(-5,-3.58,-3.2,-2.82,E,F,1),g(-4.95,-.73,-3.75,.03,E,F,1),g(-9.84,1.3,-7.84,2.9,"rgba(255,180,140,.19)","rgba(255,180,140,.45)",1),g(-8.95,-.34,-6.9,.26,E,F,1),g(-3.42,2.63,-2.53,3.09,E,F,1),g(-2.65,2.05,-2.16,2.55,E,F,1),g(-2.95,1.01,-2.16,1.89,"rgba(154,227,203,.14)","rgba(154,227,203,.35)",1),v(-9.88,-.4,-6.36,-.4,Ve,2),v(-6.36,-.4,-6.36,1.35,Ve,2),v(-6.36,2.75,-6.36,3.09,Ve,2),v(-3.6,.95,-3.6,1.35,Ve,2),v(-3.6,2.65,-3.6,3.09,Ve,2),v(-3.66,.95,-2.1,.95,Ve,2),v(-2,-5.08,-2,3.09,Ve,2.4),v(3.4,-5.08,3.4,3.09,Ve,2.4);for(let[j,ne]of[[-9.88,-5.56],[-4.44,.04],[1.16,5.64],[6.76,9.88]])v(j,3.2,ne,3.2,Ve,2.4);i.strokeStyle="rgba(230,243,237,.9)",i.lineWidth=2.6,i.strokeRect(f(-10),y(-5.2),20*p,10.8*p),s?(i.save(),i.strokeStyle="rgba(154,227,203,.42)",i.lineWidth=1.5,i.setLineDash([4,4]),i.beginPath(),i.arc(f(-4.44),y(3.2),.98*p,Math.PI*.5,Math.PI*.98),i.stroke(),i.restore(),v(-4.44,3.2,-4.44+.28,3.2+.94,Xt,4),i.fillStyle="rgba(154,227,203,.16)",i.fillRect(f(-5.56),y(3.09),1.12*p,.44*p)):v(-5.56,3.2,-4.44,3.2,it,4.5);for(let j of[.6,6.2])v(j-.56,3.2,j+.56,3.2,"#7c8d8f",3.5),i.fillStyle=it,i.beginPath(),i.arc(f(j+.36),y(3.2),2.2,0,Math.PI*2),i.fill();v(9.88,4,9.88,4.72,"#7c8d8f",3.5),O(8.4,9.78,3.62,4),S("NH\xC0 M\xCCNH \xB7 3A",-5.75,-1.55,14.5,"rgba(236,246,240,.94)",800),S("KH\xC1CH",-8,-1.8,11,"rgba(215,230,225,.68)",700),S("B\u1EBEP \xB7 \u0102N",-4.15,-1.85,11,"rgba(215,230,225,.68)",700),S("NG\u1EE6",-8.2,.72,11,"rgba(255,214,190,.82)",700),S("T\u1EAEM",-2.82,1.32,10,"rgba(225,240,240,.82)",700),S("3B",.68,-1.2,14,"rgba(200,216,214,.46)",800),S("3C",6.65,-1.2,14,"rgba(200,216,214,.46)",800),S("KH\xD3A",.68,-.35,9.5,"rgba(200,216,214,.4)",700),S("KH\xD3A",6.65,-.35,9.5,"rgba(200,216,214,.4)",700),S("H\xC0NH LANG T\u1EA6NG 3",-2.6,4.78,12.5,"rgba(226,241,236,.86)",700),S("\u2193 T2",9.12,4.82,11.5,it,800),S("C\u1EECA 3A",-5,2.62,10.5,s?Xt:it,800),a&&S("\u25B2 B\u1EA0N B\u1EAET \u0110\u1EA6U \u1EDE \u0110\xC2Y",-5,1.9,9.5,"rgba(255,213,187,.85)",700),l&&(A([[-5,3.2],[-5,4.3],[8.62,4.3]],Xt,{lw:2.4}),R(9.12,4.37,h==="timeout"?it:Xt))})():d===2?(()=>{g(-10.12,-5.32,10.12,5.72,"#0c1c24","rgba(154,227,203,.22)",1.5),g(-9.88,-5.08,9.88,3.08,"#172b34"),g(-9.88,3.32,9.88,5.48,"#213a41"),g(-9.88,3.32,9.88,3.95,"rgba(154,227,203,.045)"),i.save(),i.beginPath(),i.rect(f(-9.88),y(-5.08),19.76*p,8.16*p),i.clip(),i.strokeStyle="rgba(255,255,255,.04)",i.lineWidth=1;for(let E=-40;E<60;E+=7)i.beginPath(),i.moveTo(f(-9.88)+E*6,y(-5.08)),i.lineTo(f(-9.88)+E*6-120,y(3.08)),i.stroke();i.restore(),g(8.34,3.36,9.82,5.44,"#2b4a52","rgba(154,227,203,.45)",1.2),O(8.4,9.78,3.66,5),v(-10,-5.2,10,-5.2,Ve,2.6),v(-10,-5.2,-10,5.6,Ve,2.6),v(10,-5.2,10,5.6,Ve,2.6),v(-10,5.6,10,5.6,Ve,2.6),v(-9.88,3.2,8.42,3.2,Ve,2.4),v(9.44,3.2,9.88,3.2,Ve,2.4);for(let E of[-5.05,.65,6.2])v(E-.56,3.2,E+.56,3.2,"#7c8d8f",3.5),i.fillStyle=it,i.beginPath(),i.arc(f(E+.36),y(3.2),2.3,0,Math.PI*2),i.fill();S("H\xC0NH LANG CHUNG \xB7 T\u1EA6NG 2",-2.6,4.42,13,"rgba(236,246,240,.92)",800),S("C\u0102N H\u1ED8 KH\xC1C \xB7 C\u1EECA KH\xD3A",0,-1.05,12,"rgba(200,216,214,.46)",700),S("2A",-5.05,2.56,10,"rgba(200,216,214,.45)",700),S("2B",.65,2.56,10,"rgba(200,216,214,.45)",700),S("2C",6.2,2.56,10,"rgba(200,216,214,.45)",700),S("C\u1EA6U THANG CHUNG",8.96,5.12,8.8,"rgba(226,241,236,.68)",700),S("XU\u1ED0NG T\u1EA6NG 1",8.16,3.94,11.5,it,800,"right"),l?(A([[-4.2,4.42],[8.28,3.94],[8.65,4.28]],h==="timeout"?it:Xt,{lw:2.4,dash:[5,5]}),R(8.95,4.37,h==="timeout"?it:Xt)):R(8.95,4.37,it,7)})():(()=>{g(-10.1,5.72,10.1,15.35,"rgba(47,72,78,.5)","rgba(154,227,203,.16)",1),g(-1.5,5.72,1.5,15.18,"#223f47"),v(-1.5,5.9,-1.5,15.15,"rgba(154,227,203,.28)",1.4),v(1.5,5.9,1.5,15.15,"rgba(154,227,203,.28)",1.4);for(let F of[-1.75,1.75])i.fillStyle="rgba(255,228,189,.75)",i.beginPath(),i.arc(f(F),y(6),2.4,0,Math.PI*2),i.fill();g(-10.12,-5.32,10.12,5.72,"#0c1c24","rgba(154,227,203,.22)",1.5),g(-9.88,-5.08,9.88,5.48,"#25424b"),v(-7.09,-5.05,-7.09,-1.04,Ve,2.2),v(-9.88,-1.04,-7.09,-1.04,Ve,2.2),v(7.09,-5.05,7.09,-1.04,Ve,2.2),v(7.09,-1.04,9.88,-1.04,Ve,2.2),g(-1.35,-2.93,1.35,-2.07,"rgba(210,228,222,.2)","rgba(210,228,222,.42)",1),g(-8.7,-1.16,-2.9,-.84,"rgba(210,228,222,.14)","rgba(210,228,222,.3)",1);for(let[F,j]of[[-8.1,3.8],[8.1,3.8],[-8.2,-4.3],[8.2,-4.3]])M(F,j,.42);g(8.34,3.36,9.82,5.44,"#203b43","rgba(154,227,203,.22)",1),O(8.4,9.78,3.66,5),S("\u2191 T2",9.1,4.86,9,"rgba(200,216,214,.5)",700),v(-10,-5.2,10,-5.2,Ve,2.6),v(-10,-5.2,-10,5.6,Ve,2.6),v(10,-5.2,10,5.6,Ve,2.6),v(-10,5.6,-1.05,5.6,Ve,2.6),v(1.05,5.6,10,5.6,Ve,2.6),c?(i.save(),i.strokeStyle="rgba(154,227,203,.42)",i.lineWidth=1.5,i.setLineDash([4,4]),i.beginPath(),i.arc(f(-.925),y(5.55),1.85*p,0,Math.PI*.5),i.stroke(),i.restore(),v(-.925,5.55,-.925-.04,5.55+1.82,Xt,4),i.fillStyle="rgba(154,227,203,.14)",i.fillRect(f(-.98),y(5.48),1.96*p,.24*p)):(v(-.925,5.55,.925,5.55,it,4.5),R(0,5.55,it,8));let E=h==="success"?Xt:h==="timeout"?it:Xt;l&&(i.save(),i.strokeStyle=h==="timeout"?"rgba(255,180,140,.55)":"rgba(154,227,203,.55)",i.lineWidth=1.4,i.setLineDash([4,4]),i.beginPath(),i.rect(f(-1.9),y(13.3),3.8*p,2*p),i.stroke(),i.restore()),g(-1.58,13.61,1.58,14.99,"#d9ae4f","#ffe4a3",1.5),g(-.98,13.72,.98,14.32,"rgba(168,195,192,.62)","rgba(255,255,255,.42)",1);for(let F of[-.98,.98])i.fillStyle="#1d2629",i.beginPath(),i.arc(f(F),y(14.3),2.6,0,Math.PI*2),i.fill();if(S("TAXI",0,14.62,10.5,"#263236",800),S("\u0110I\u1EC2M THO\xC1T",0,15.24,8.4,it,800),S("S\u1EA2NH CHUNG \xB7 T\u1EA6NG 1",-2.8,1.25,13,"rgba(236,246,240,.94)",800),S("QU\u1EA6Y B\u1EA2O V\u1EC6",0,-3.45,9.6,"rgba(215,230,225,.66)",700),S("C\u1EECA CH\xCDNH",-1.3,5.28,10.5,c?Xt:it,800,"right"),l&&S("L\xCAN TAXI",0,12.86,11,E,800),l){let F=h==="timeout"?it:Xt;A([[8.95,4.55],[8.95,4.95],[0,4.95],[0,5.45]],F,{lw:2.3}),c?A([[0,5.9],[0,13.1]],F,{lw:2.3}):A([[0,5.9],[0,13.1]],"rgba(255,180,140,.5)",{lw:2,dash:[3,6]}),R(0,14.3,F,10)}else c||R(0,5.55,it,8)})(),r){let E=f(r.x),F=y(r.z),j=-Math.sin(r.yaw),ne=-Math.cos(r.yaw),oe=Math.atan2(ne,j),$=a?52:d===1?34:46,H=i.createRadialGradient(E,F,3,E,F,$);H.addColorStop(0,"rgba(255,180,140,.5)"),H.addColorStop(1,"rgba(255,180,140,0)"),i.fillStyle=H,i.beginPath(),i.moveTo(E,F),i.arc(E,F,$,oe-.55,oe+.55),i.closePath(),i.fill(),i.save(),i.translate(E,F),i.rotate(oe+Math.PI/2),i.fillStyle=it,i.strokeStyle="#fff5ec",i.lineWidth=1.6;let G=d===1?.82:1;i.beginPath(),i.moveTo(0,-9*G),i.lineTo(6.5*G,7*G),i.lineTo(0,4*G),i.lineTo(-6.5*G,7*G),i.closePath(),i.fill(),i.stroke(),i.restore()}}var Fe=i=>document.querySelector(i),en=(i,e,t)=>Math.max(e,Math.min(t,i)),Ut=["bag","ticket","photo"],Dn=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window&&navigator.maxTouchPoints>0,ce={canvas:Fe("#game"),floor:Fe("#floor-label"),list:Fe("#item-list"),missionStep:Fe("#mission-step"),stepIcon:Fe("#step-icon"),toast:Fe("#toast"),prompt:Fe("#prompt"),promptKey:Fe("#prompt-key"),promptText:Fe("#prompt-text"),hint:Fe("#look-hint"),screen:Fe("#screen"),pause:Fe("#pause-screen"),map:Fe("#map-card"),mapToggle:Fe("#map-toggle"),mapClose:Fe("#map-close"),minimap:Fe("#minimap"),introPlan:Fe("#intro-plan"),startBtn:Fe("#start-btn"),pauseBtn:Fe("#pause-btn"),resumeBtn:Fe("#resume-btn"),restartBtn:Fe("#restart-btn"),escapeTimer:Fe("#escape-timer"),result:Fe("#result-screen"),resultEyebrow:Fe("#result-eyebrow"),resultTitle:Fe("#result-title"),resultMessage:Fe("#result-message"),resultRestartBtn:Fe("#result-restart-btn"),pauseMapBtn:Fe("#pause-map-btn"),soundBtn:Fe("#sound-toggle"),useBtn:Fe("#touch-use"),joy:Fe("#joystick"),knob:Fe("#joy-knob"),bubbles:[...document.querySelectorAll(".bubble")]},Nt=new ar({canvas:ce.canvas,antialias:!Dn,powerPreference:"high-performance"});Nt.outputColorSpace=qe;Nt.toneMapping=Fo;Nt.toneMappingExposure=1.14;Nt.shadowMap.enabled=!0;Nt.shadowMap.type=Dn?Ls:Oo;var Vs=new _s;Vs.background=new Re(10274013);var ei=new ut(69,16/9,.05,70);ei.rotation.order="YXZ";var Hs=vh(Vs,Nt,{mobile:Dn}),{colliders:Gs,props:rt,lowerFloors:nn}=Hs;Nt.shadowMap.autoUpdate=!1;var ti=()=>{Nt.shadowMap.needsUpdate=!0};ti();function jo(i){typeof Hs.setFloorVisibility=="function"&&Hs.setFloorVisibility(i),ti()}function Mh(i){let e=document.getElementById("boot-error");if(e){if(i){let t=e.querySelector("[data-boot-detail]");t&&(t.textContent=i)}e.classList.add("show"),e.setAttribute("aria-hidden","false")}}window.addEventListener("error",i=>{!window.__karma&&i&&i.message&&Mh(`Chi ti\u1EBFt: ${i.message}`)});ce.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),Mh("WebGL t\u1EA1m m\u1EA5t k\u1EBFt n\u1ED1i v\u1EDBi card \u0111\u1ED3 h\u1ECDa. H\xE3y b\u1EA5m \u201CT\u1EA3i l\u1EA1i\u201D \u0111\u1EC3 v\xE0o l\u1EA1i nh\xE0 3D.")});function qo(){let i=window.innerWidth,e=window.innerHeight;Nt.setPixelRatio(Math.min(window.devicePixelRatio||1,Dn?1.25:1.6)),Nt.setSize(i,e,!1),ei.aspect=i/e,ei.updateProjectionMatrix()}qo();window.addEventListener("resize",qo);window.addEventListener("orientationchange",()=>setTimeout(qo,120));var tn=null,Ln=!0;function jt(i,e=.12,t="sine",n=.05,r=0){if(Ln||!tn)return;let s=tn.currentTime+r,a=tn.createOscillator(),o=tn.createGain();a.type=t,a.frequency.value=i,o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(n,s+.015),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o),o.connect(tn.destination),a.start(s),a.stop(s+e+.04)}function ni(i,e=.09,t="triangle",n=.05){i.forEach((r,s)=>jt(r,.18,t,n,s*e))}function bh(){if(Ln=!Ln,!Ln){if(!tn){let i=window.AudioContext||window.webkitAudioContext;i&&(tn=new i)}tn&&tn.state==="suspended"&&tn.resume()}ce.soundBtn.classList.toggle("on",!Ln),ce.soundBtn.classList.toggle("off",Ln),ce.soundBtn.setAttribute("aria-pressed",String(!Ln)),Ln||jt(660,.1,"triangle",.05)}var C={started:!1,paused:!1,mapOpen:!1,x:Qt.x,z:Qt.z,yaw:Qt.yaw,pitch:-.03,bob:0,bobAmp:0,doorOpen:!1,doorT:0,collected:{bag:!1,ticket:!1,photo:!1},completed:!1,prompt:null,toastUntil:0,hintUntil:0,playTime:0,zone:"home",wasLocked:!1,suppressPause:!1,hallGreeted:!1,floor:3,escapeStarted:!1,escapeRemaining:300,escapeTimedOut:!1,escapeOutcome:null,ended:!1,frontDoorOpen:!1,frontDoorT:0},dt=new Set,St={x:0,y:0,id:null},ri=new Map,Ke={active:!1,id:null,x:0,y:0};ce.list.innerHTML=Ut.map(i=>`<div class="item-row" data-item="${i}"><span class="item-dot"></span><span>${rt.items[i].name}${rt.items[i].where?` <small>\xB7 ${rt.items[i].where}</small>`:""}</span></div>`).join("");var cp=new Map(Ut.map(i=>[i,ce.list.querySelector(`[data-item="${i}"]`)]));function pt(i,e=2800){ce.toast.textContent=i,ce.toast.classList.add("show"),C.toastUntil=performance.now()+e}function ii(){let i=0;for(let s of Ut){let a=C.collected[s];a&&i++;let o=cp.get(s);o.classList.toggle("done",a),o.querySelector(".item-dot").textContent=a?"\u2713":""}let e=i===Ut.length,t,n,r=!1;if(C.escapeOutcome==="success")t="Tho\xE1t th\xE0nh c\xF4ng \u2014 b\u1EA1n \u0111\xE3 l\xEAn taxi v\u1EC1 qu\xEA.",n="\u2713",r=!0;else if(C.escapeOutcome==="timeout")t="H\u1EBFt gi\u1EDD tr\u01B0\u1EDBc khi l\xEAn taxi. Ch\u01A1i l\u1EA1i t\u1EEB t\u1EA7ng 3.",n="\u2715";else if(e&&C.doorOpen)t=C.floor===3?"S\u1EB5n s\xE0ng tho\xE1t: c\u1EA7u thang xu\u1ED1ng t\u1EA7ng 2 \u1EDF cu\u1ED1i h\xE0nh lang.":"C\u1EEDa 3A \u0111\xE3 m\u1EDF \u2014 ti\u1EBFp t\u1EE5c theo tuy\u1EBFn tho\xE1t xu\u1ED1ng t\u1EA7ng 2, t\u1EA7ng 1 v\xE0 taxi.",n="\u2713",r=!0;else if(e)t="\u0110\u1EE7 \u0111\u1ED3 r\u1ED3i \u2014 m\u1EDF c\u1EEDa 3A (nh\u1EA5n E) \u0111\u1EC3 ra h\xE0nh lang v\xE0 b\u1EAFt \u0111\u1EA7u 5 ph\xFAt.",n="\u2302";else{let s=Ut.filter(a=>!C.collected[a]).map(a=>`${rt.items[a].name.toLowerCase()} (${rt.items[a].where||"trong nh\xE0"})`);t=`C\xF2n thi\u1EBFu ${s.length} m\xF3n: ${s.join(", ")}. Gom \u0111\u1EE7 r\u1ED3i m\u1EDF c\u1EEDa 3A.`,n="\u2302"}ce.missionStep.textContent=t,ce.stepIcon.textContent=n,ce.missionStep.parentElement.classList.toggle("done",r)}function Sh(){let i="home",e="T\u1EA6NG 3 \xB7 NH\xC0 M\xCCNH";C.floor===3?(i=C.z>3.25?"hall":"home",e=i==="hall"?"T\u1EA6NG 3 \xB7 H\xC0NH LANG":"T\u1EA6NG 3 \xB7 NH\xC0 M\xCCNH"):C.floor===2?(i="floor2",e="T\u1EA6NG 2 \xB7 H\xC0NH LANG CHUNG"):(i=C.z>5.8?"street":"floor1",e=i==="street"?"T\u1EA6NG 1 \xB7 RA \u0110\u01AF\u1EDCNG TAXI":"T\u1EA6NG 1 \xB7 S\u1EA2NH CHUNG"),i!==C.zone&&(C.zone=i,ce.floor.textContent=e);for(let t of ce.bubbles)t.classList.toggle("active",Number(t.dataset.floor)===C.floor);i==="hall"&&!C.hallGreeted&&(C.hallGreeted=!0,pt("B\u1EA1n \u0111\xE3 ra h\xE0nh lang t\u1EA7ng 3. C\u1EEDa 3B, 3C \u0111ang kh\xF3a \u2014 c\u1EA7u thang \u1EDF cu\u1ED1i d\xE3y.",3600))}function Ws(){let i=ce.minimap,e=i.getContext("2d");Wo(e,i.width,i.height,{player:{x:C.x,z:C.z,yaw:C.yaw},doorOpen:C.doorT>.4,floor:C.floor,frontDoorOpen:C.frontDoorOpen,escapeStarted:C.escapeStarted,escapeOutcome:C.escapeOutcome}),i.setAttribute("aria-label",`S\u01A1 \u0111\u1ED3 t\u1EA7ng ${C.floor} v\xE0 tuy\u1EBFn tho\xE1t`)}function hp(){let i=ce.introPlan;i&&Wo(i.getContext("2d"),i.width,i.height,{intro:!0,player:{x:Qt.x,z:Qt.z,yaw:Qt.yaw}})}function ki(i){if(!C.started||C.ended)return;let e=i!==void 0?i:!C.mapOpen;e!==C.mapOpen&&(C.mapOpen=e,ce.map.classList.toggle("hidden",!e),ce.mapToggle.classList.toggle("on",e),ce.mapToggle.setAttribute("aria-expanded",String(e)),e?(Ws(),C.prompt=null,ce.prompt.classList.remove("show"),dt.clear(),Zo(),document.pointerLockElement===ce.canvas&&(C.suppressPause=!0,document.exitPointerLock())):C.paused||gr(),jt(e?620:440,.06,"sine",.03))}function Th(){return C.floor===3?0:C.floor===2?nn.floors[2]:nn.floors[1]}function Eh(i){if(i.minY===void 0||i.maxY===void 0)return!0;let e=Th();return!(e+.15<i.minY||e-.15>i.maxY)}function yh(i,e){let t=gh;for(let n=0;n<Gs.length;n++){let r=Gs[n];if(!r.enabled||!Eh(r)||i+t<r.minX||i-t>r.maxX||e+t<r.minZ||e-t>r.maxZ)continue;let s=en(i,r.minX,r.maxX),a=en(e,r.minZ,r.maxZ),o=i-s,c=e-a;if(o*o+c*c<t*t)return!0}return!1}function up(i,e){let t=C.x+i;yh(t,C.z)||(C.x=t);let n=C.z+e;yh(C.x,n)||(C.z=n),C.floor===3?(C.x=en(C.x,-9.7,9.7),C.z=en(C.z,-4.95,5.32)):(C.x=en(C.x,-9.7,9.7),C.z=C.floor===2?en(C.z,-5.05,5.45):en(C.z,-5.05,15.6))}function dp(i){let e=0,t=0;(dt.has("KeyW")||dt.has("ArrowUp"))&&(e+=1),(dt.has("KeyS")||dt.has("ArrowDown"))&&(e-=1),(dt.has("KeyD")||dt.has("ArrowRight"))&&(t+=1),(dt.has("KeyA")||dt.has("ArrowLeft"))&&(t-=1),e+=St.y,t+=St.x;let n=Math.hypot(e,t);n>1&&(e/=n,t/=n);let r=Math.hypot(e,t)>.06,s=dt.has("ShiftLeft")||dt.has("ShiftRight");if(r){let a=s?4.15:2.55,o=-Math.sin(C.yaw),c=-Math.cos(C.yaw),l=Math.cos(C.yaw),h=-Math.sin(C.yaw);up((o*e+l*t)*a*i,(c*e+h*t)*a*i),C.bob+=i*(s?11.5:8.2)*Math.min(1,Math.hypot(e,t))}C.bobAmp+=((r?1:0)-C.bobAmp)*Math.min(1,i*9)}function pp(i,e,t,n,r){let s=0,a=1,o=[t-i,n-e],c=[i,e],l=[r.minX,r.minZ],h=[r.maxX,r.maxZ];for(let d=0;d<2;d++)if(Math.abs(o[d])<1e-6){if(c[d]<l[d]||c[d]>h[d])return!1}else{let u=(l[d]-c[d])/o[d],p=(h[d]-c[d])/o[d];if(u>p){let m=u;u=p,p=m}if(s=Math.max(s,u),a=Math.min(a,p),s>a)return!1}return!0}function fp(i,e,t){for(let n=0;n<Gs.length;n++){let r=Gs[n];if(!(!r.enabled||r.blocksSight===!1||!Eh(r))&&!(t&&r.owner===t)&&pp(C.x,C.z,i,e,r))return!1}return!0}var wh={door3b:{x:.6,z:3.2,label:"C\u1EEDa 3B"},door3c:{x:6.2,z:3.2,label:"C\u1EEDa 3C"}};function Ah(){return Ut.every(i=>C.collected[i])}function mp(){let i=-Math.sin(C.yaw),e=-Math.cos(C.yaw),t=[],n=a=>t.push(a);if(C.floor===3){for(let a of Ut){let o=rt.items[a];o.collected||C.collected[a]||n({kind:"item",id:a,x:o.pos.x,z:o.pos.z,r:1.62,dotMin:.42,label:o.prompt,skip:a})}if(!C.doorOpen){let a=Ah();n({kind:"door",x:-5,z:3.16,r:2,dotMin:.14,label:a?"M\u1EDF c\u1EEDa 3A ra h\xE0nh lang":`C\u1EEDa 3A \xB7 c\xF2n thi\u1EBFu ${Ut.filter(o=>!C.collected[o]).length} m\xF3n`,skip:"door"})}for(let a of["door3b","door3c"]){let o=wh[a];n({kind:"locked",id:a,x:o.x,z:o.z,r:1.9,dotMin:.2,label:`Ki\u1EC3m tra ${o.label}`,skip:a})}}C.floor===3?n({kind:"stair",x:9.62,z:4.37,r:1.85,dotMin:.2,label:"C\u1EA7u thang xu\u1ED1ng t\u1EA7ng 2",skip:null}):C.floor===2?n({kind:"stair-down",x:8.95,z:4.37,r:1.85,dotMin:.2,label:"\u0110i xu\u1ED1ng t\u1EA7ng 1",skip:null}):(C.frontDoorOpen||n({kind:"front-door",x:nn.frontDoor.x,z:nn.frontDoor.z,r:2,dotMin:.2,label:"Ra kh\u1ECFi c\u1EEDa ch\xEDnh",skip:"frontdoor"}),n({kind:"taxi",x:nn.taxi.x,z:nn.taxi.z,r:2.1,dotMin:.2,label:"L\xEAn taxi",skip:null}));let r=null,s=1/0;for(let a of t){let o=a.x-C.x,c=a.z-C.z,l=Math.hypot(o,c);if(l>a.r)continue;let h=(o*i+c*e)/(l||1);if(l>.75&&h<a.dotMin||!fp(a.x,a.z,a.skip))continue;let d=l-h*.5;d<s&&(s=d,r=a)}return r}function Hi(){let i=C.started&&!C.paused&&!C.ended&&!C.mapOpen?mp():null,e=(i&&i.label)!==(C.prompt&&C.prompt.label);C.prompt=i,i?(e&&(ce.promptText.textContent=i.label),ce.promptKey.textContent="E",ce.prompt.classList.add("show")):ce.prompt.classList.remove("show")}function Rh(){Ut.every(e=>C.collected[e])&&C.doorOpen&&!C.completed&&(C.completed=!0,pt("\u0110\xE3 gom \u0111\u1EE7 \u0111\u1ED3 v\xE0 m\u1EDF c\u1EEDa 3A. T\u1EA7ng 3 ho\xE0n t\u1EA5t \u2014 \u0111i t\u1EDBi c\u1EA7u thang t\u1EA7ng 2.",4800),ni([523,659,784,1047],.11,"triangle",.055))}function gp(i){let e=rt.items[i];!e||e.collected||C.collected[i]||(e.collected=!0,e.group.visible=!1,e.collider&&(e.collider.enabled=!1),C.collected[i]=!0,ti(),pt(`${e.name} \u2014 ${e.detail}`,3200),ni([660,880],.08,"triangle",.05),ii(),Rh())}function vp(){if(!(C.ended||C.doorOpen)){if(!Ah()){let i=Ut.filter(t=>!C.collected[t]),e=i.map(t=>`${rt.items[t].name.toLowerCase()} (${rt.items[t].where||"trong nh\xE0"})`).join(", ");pt(`C\u1EEDa 3A \u0111ang kh\xF3a \u2014 c\xF2n thi\u1EBFu ${i.length} m\xF3n: ${e}.`,4200),jt(140,.08,"square",.028,0);return}C.doorOpen=!0,C.escapeStarted=!0,C.escapeRemaining=300,ti(),C.escapeTimedOut=!1,C.escapeOutcome=null,Xs(),ce.escapeTimer?.classList.remove("hidden"),pt("C\u1EEDa 3A \u0111\xE3 m\u1EDF \u2014 n\u0103m ph\xFAt b\u1EAFt \u0111\u1EA7u. Ch\u1EA1y xu\u1ED1ng c\u1EA7u thang t\u1EA7ng 2!",3600),jt(190,.28,"sawtooth",.028,0),jt(130,.4,"sine",.045,.14),ii(),Rh()}}function _p(){C.ended||C.frontDoorOpen||(C.frontDoorOpen=!0,pt("C\u1EEDa ch\xEDnh \u0111\xE3 m\u1EDF. H\xE3y \u0111i th\u1EB3ng ra \u0111\u01B0\u1EDDng, t\u1EDBi taxi ph\xEDa nam.",3e3),jt(190,.24,"sawtooth",.025,0),jt(140,.32,"sine",.04,.12),Hi())}function Ch(i){let e=Math.max(0,Math.ceil(i)),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Xs(){if(!ce.escapeTimer)return;let i=ce.escapeTimer.querySelector("b");i&&(i.textContent=Ch(C.escapeRemaining)),ce.escapeTimer.classList.toggle("urgent",C.escapeStarted&&!C.ended&&C.escapeRemaining<=60)}function Ph(i){let e=i==="success";C.ended=!0,C.escapeOutcome=i,C.paused=!1,C.prompt=null,dt.clear(),Ke.active=!1,Ke.id=null,ri.clear(),Zo(),ce.prompt.classList.remove("show"),ce.toast.classList.remove("show"),C.toastUntil=0,C.mapOpen=!1,ce.map.classList.add("hidden"),ce.mapToggle.classList.remove("on"),ce.mapToggle.setAttribute("aria-expanded","false"),document.body.classList.remove("paused","intro"),document.body.classList.add("playing"),ce.pause.classList.remove("show"),ce.pause.setAttribute("aria-hidden","true"),document.pointerLockElement===ce.canvas&&(C.suppressPause=!0,document.exitPointerLock()),ce.result&&(ce.result.classList.remove("success","fail"),ce.result.classList.add("show",e?"success":"fail"),ce.result.setAttribute("aria-hidden","false")),ce.resultEyebrow&&(ce.resultEyebrow.innerHTML=e?"<span>\u2726</span> THO\xC1T TH\xC0NH C\xD4NG":"<span>\u25F7</span> H\u1EBET GI\u1EDC"),ce.resultTitle&&(ce.resultTitle.textContent=e?"K\u1ECBp l\xEAn taxi.":"Tr\u1EC5 m\u1EA5t r\u1ED3i."),ce.resultMessage&&(ce.resultMessage.innerHTML=e?`B\u1EA1n \u0111\xE3 r\u1EDDi ng\xF4i nh\xE0 v\xE0 l\xEAn taxi v\u1EDBi <b>${Ch(C.escapeRemaining)}</b> c\xF2n l\u1EA1i. H\xE0nh tr\xECnh v\u1EC1 qu\xEA b\u1EAFt \u0111\u1EA7u.`:"\u0110\u1ED3ng h\u1ED3 \u0111\xE3 v\u1EC1 <b>00:00</b> tr\u01B0\u1EDBc khi b\u1EA1n k\u1ECBp l\xEAn taxi. H\xE3y ch\u01A1i l\u1EA1i t\u1EEB t\u1EA7ng 3 v\xE0 th\u1EED tuy\u1EBFn tho\xE1t nhanh h\u01A1n."),Xs(),ii(),e?ni([523,659,784,1047],.11,"triangle",.055):ni([220,174,130],.16,"square",.04)}function yp(){!C.escapeStarted||C.escapeTimedOut||C.ended||(C.completed=!0,C.escapeRemaining=Math.max(0,C.escapeRemaining),Ph("success"))}function xp(){!C.escapeStarted||C.escapeTimedOut||C.ended||(C.escapeTimedOut=!0,C.escapeRemaining=0,Ph("timeout"))}function Yo(){if(!C.started||C.paused||C.ended||C.mapOpen)return;Hi();let i=C.prompt;if(i){if(i.kind==="item")gp(i.id);else if(i.kind==="door")vp();else if(i.kind==="locked"){let e=wh[i.id],t=rt.lockedDoors.find(n=>n.id===i.id);t&&(t.shake=.38),pt(`${e.label} \u0111ang kh\xF3a. Ch\u1EC9 c\xF3 c\u1EEDa 3A nh\xE0 m\xECnh m\u1EDF \u0111\u01B0\u1EE3c.`,2600),jt(140,.07,"square",.03,0),jt(110,.08,"square",.03,.1)}else if(i.kind==="stair"){if(!C.doorOpen||!Ut.every(e=>C.collected[e])){pt("Ch\u1EC9 xu\u1ED1ng c\u1EA7u thang sau khi gom \u0111\u1EE7 \u0111\u1ED3 v\xE0 m\u1EDF c\u1EEDa 3A.",2800);return}C.floor=2,C.x=8.95,C.z=4.37,C.yaw=Math.PI,jo(2),pt("T\u1EA7ng 2 \xB7 s\xE2n thang chung. H\xE3y \u0111i xu\u1ED1ng c\u1EA7u thang ph\xEDa \u0111\xF4ng.",3200),ni([392,523],.09,"triangle",.04),ii()}else i.kind==="stair-down"?(C.floor=1,C.x=8.95,C.z=4.37,C.yaw=Math.PI,jo(1),pt("T\u1EA7ng 1 \xB7 s\u1EA3nh chung. Ra c\u1EEDa ch\xEDnh r\u1ED3i \u0111i t\u1EDBi taxi.",3200),ni([392,523],.09,"triangle",.04),ii()):i.kind==="front-door"?_p():i.kind==="taxi"&&(!C.escapeStarted||!C.frontDoorOpen?pt("H\xE3y m\u1EDF c\u1EEDa ch\xEDnh v\xE0 ra kh\u1ECFi s\u1EA3nh tr\u01B0\u1EDBc khi l\xEAn taxi.",2600):yp());C.ended||Hi()}}function Mp(i){if(C.doorOpen&&C.doorT<1){C.doorT=Math.min(1,C.doorT+i*1.5);let e=C.doorT,t=1-Math.pow(1-e,3);rt.doorPivot.rotation.y=-1.62*t,e>.16&&(rt.doorCollider.enabled=!1),ti()}if(C.frontDoorOpen&&C.frontDoorT<1){C.frontDoorT=Math.min(1,C.frontDoorT+i*1.8);let e=C.frontDoorT,t=1-Math.pow(1-e,3);nn.frontDoorPivot.rotation.y=-1.62*t,e>.16&&(nn.frontDoorCollider.enabled=!1),ti()}}function gr(){if(!Dn&&document.pointerLockElement!==ce.canvas)try{let i=ce.canvas.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}}function Zo(){St.id=null,St.x=0,St.y=0,ce.knob.style.transform="translate(0px, 0px)"}function In(i){!C.started||C.ended||C.paused===i||(C.paused=i,document.body.classList.toggle("paused",i),document.body.classList.toggle("playing",!i),ce.pause.classList.toggle("show",i),ce.pause.setAttribute("aria-hidden",String(!i)),dt.clear(),Ke.active=!1,Zo(),ri.clear(),i?(C.prompt=null,ce.prompt.classList.remove("show"),document.pointerLockElement===ce.canvas&&document.exitPointerLock(),C.wasLocked=!1,Ws()):(C.wasLocked=!1,gr()))}function Jo(){for(let i of Ut){let e=rt.items[i];e.collected=!1,e.group.visible=!0,e.collider&&(e.collider.enabled=!0),C.collected[i]=!1}for(let i of rt.lockedDoors)i.shake=0,i.pivot.rotation.y=0;C.doorOpen=!1,C.doorT=0,rt.doorPivot.rotation.y=0,rt.doorCollider.enabled=!0,C.frontDoorOpen=!1,C.frontDoorT=0,nn.frontDoorPivot.rotation.y=0,nn.frontDoorCollider.enabled=!0,C.x=Qt.x,C.z=Qt.z,C.yaw=Qt.yaw,C.pitch=-.03,C.bob=0,C.bobAmp=0,C.prompt=null,C.completed=!1,C.playTime=0,C.floor=3,C.zone="hall",jo(3),C.hallGreeted=!1,C.escapeStarted=!1,C.escapeRemaining=300,C.escapeTimedOut=!1,C.escapeOutcome=null,C.ended=!1,C.mapOpen=!1,ce.map.classList.add("hidden"),ce.mapToggle.classList.remove("on"),ce.mapToggle.setAttribute("aria-expanded","false"),dt.clear(),Ke.active=!1,Ke.id=null,ri.clear(),C.paused=!1,ce.escapeTimer?.classList.remove("urgent"),Xs(),ce.escapeTimer?.classList.add("hidden"),ce.prompt.classList.remove("show"),ce.result&&(ce.result.classList.remove("show","success","fail"),ce.result.setAttribute("aria-hidden","true")),document.body.classList.remove("paused"),Sh(),ii(),ti()}function Lh(){if(C.started)return;Jo(),C.started=!0,C.paused=!1,document.body.classList.remove("intro"),document.body.classList.add("playing"),ce.screen.classList.remove("visible"),ce.pause.classList.remove("show"),ce.pause.setAttribute("aria-hidden","true");let i=performance.now();Dn||(ce.hint.classList.add("show"),C.hintUntil=i+5200),ni([392,523,659],.09,"triangle",.045),gr(),ii(),Hi()}function Ih(){Jo(),C.started=!0,C.paused=!1,document.body.classList.remove("paused","intro"),document.body.classList.add("playing"),ce.screen.classList.remove("visible"),ce.pause.classList.remove("show"),ce.pause.setAttribute("aria-hidden","true"),gr(),Hi(),pt("B\u1EAFt \u0111\u1EA7u l\u1EA1i t\u1EA7ng 3 \xB7 nh\xE0 m\xECnh.",2200)}ce.startBtn.addEventListener("click",Lh);ce.pauseBtn.addEventListener("click",()=>In(!C.paused));ce.resumeBtn.addEventListener("click",()=>In(!1));ce.restartBtn.addEventListener("click",Ih);ce.resultRestartBtn.addEventListener("click",Ih);ce.pauseMapBtn.addEventListener("click",()=>ki());ce.mapToggle.addEventListener("click",()=>ki());ce.mapClose.addEventListener("click",()=>ki(!1));ce.soundBtn.addEventListener("click",bh);ce.prompt.addEventListener("click",i=>{i.preventDefault(),Yo()});ce.useBtn.addEventListener("click",i=>{i.preventDefault(),Yo()});ce.bubbles.forEach(i=>i.addEventListener("click",()=>{let e=i.dataset.floor;e==="3"?pt("B\u1EA1n \u0111ang \u0111\u1EE9ng \u1EDF t\u1EA7ng 3 \xB7 nh\xE0 m\xECnh.",2200):pt(e==="4"?"T\u1EA7ng 4 \xB7 s\xE2n th\u01B0\u1EE3ng l\xE0 c\u1EA3nh n\u1EC1n ngo\xE0i l\u1ED9 tr\xECnh tho\xE1t hi\u1EC7n t\u1EA1i.":e==="2"?"T\u1EA7ng 2 \xB7 h\xE0nh lang chung. \u0110i \u0111\u1EBFn c\u1EA7u thang ph\xEDa \u0111\xF4ng.":"T\u1EA7ng 1 \xB7 s\u1EA3nh chung, c\u1EEDa ch\xEDnh v\xE0 taxi.",2400),jt(520,.05,"sine",.025)}));window.addEventListener("keydown",i=>{let e=i.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&i.preventDefault(),e==="KeyM"){C.started&&!C.ended&&ki();return}if(e==="KeyP"){C.started&&!C.ended&&In(!C.paused);return}if(e==="Escape"){if(C.mapOpen){ki(!1);return}if(C.started&&!C.ended&&!C.paused){In(!0);return}return}if(!C.started){(e==="Enter"||e==="Space")&&Lh();return}if(!(C.paused||C.ended)){if(e==="KeyE"&&!i.repeat){Yo();return}dt.add(e)}});window.addEventListener("keyup",i=>dt.delete(i.code));window.addEventListener("blur",()=>{C.started&&!C.ended&&!C.paused&&In(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&C.started&&!C.ended&&!C.paused&&In(!0)});document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===ce.canvas)C.wasLocked=!0,C.hintUntil=0,ce.hint.classList.remove("show");else{let e=C.wasLocked;if(C.wasLocked=!1,C.suppressPause){C.suppressPause=!1;return}e&&C.started&&!C.ended&&!C.paused&&In(!0)}});document.addEventListener("pointerlockerror",()=>{C.wasLocked=!1});document.addEventListener("mousemove",i=>{if(!(!C.started||C.paused||C.ended||C.mapOpen)){if(document.pointerLockElement===ce.canvas)C.yaw-=(i.movementX||0)*.0022,C.pitch=en(C.pitch-(i.movementY||0)*.0021,-1.15,1.15);else if(Ke.active){let e=i.clientX-Ke.x,t=i.clientY-Ke.y;Ke.x=i.clientX,Ke.y=i.clientY,C.yaw-=e*.0032,C.pitch=en(C.pitch-t*.0028,-1.15,1.15)}}});ce.canvas.addEventListener("pointerdown",i=>{if(!(!C.started||C.paused||C.ended||C.mapOpen)){if(i.pointerType==="touch"){ri.set(i.pointerId,{x:i.clientX,y:i.clientY});try{ce.canvas.setPointerCapture(i.pointerId)}catch{}return}i.button===0&&(Ke.active=!0,Ke.id=i.pointerId,Ke.x=i.clientX,Ke.y=i.clientY)}});window.addEventListener("pointerup",i=>{ri.delete(i.pointerId),Ke.id===i.pointerId&&(Ke.active=!1,Ke.id=null)});window.addEventListener("pointercancel",i=>{ri.delete(i.pointerId),Ke.id===i.pointerId&&(Ke.active=!1,Ke.id=null)});ce.canvas.addEventListener("pointermove",i=>{if(i.pointerType!=="touch"||!C.started||C.paused||C.ended)return;let e=ri.get(i.pointerId);if(!e)return;let t=i.clientX-e.x,n=i.clientY-e.y;e.x=i.clientX,e.y=i.clientY,C.yaw-=t*.005,C.pitch=en(C.pitch-n*.004,-1.1,1.1)});ce.canvas.addEventListener("click",()=>{!C.started||C.paused||C.ended||C.mapOpen||Dn||gr()});function Dh(i){let e=ce.joy.getBoundingClientRect(),t=e.left+e.width/2,n=e.top+e.height/2,r=e.width*.32,s=i.clientX-t,a=i.clientY-n,o=Math.hypot(s,a);o>r&&(s=s/o*r,a=a/o*r),ce.knob.style.transform=`translate(${s}px, ${a}px)`,St.x=s/r,St.y=-a/r}ce.joy.addEventListener("pointerdown",i=>{if(i.preventDefault(),!(!C.started||C.paused||C.ended||C.mapOpen)){St.id=i.pointerId;try{ce.joy.setPointerCapture(i.pointerId)}catch{}Dh(i)}});ce.joy.addEventListener("pointermove",i=>{St.id===i.pointerId&&(i.preventDefault(),Dh(i))});var Uh=i=>{St.id===i.pointerId&&(St.id=null,St.x=0,St.y=0,ce.knob.style.transform="translate(0px, 0px)")};ce.joy.addEventListener("pointerup",Uh);ce.joy.addEventListener("pointercancel",Uh);window.addEventListener("touchstart",()=>{document.body.classList.contains("touch-mode")||document.body.classList.add("touch-mode")},{passive:!0,once:!0});Dn&&document.body.classList.add("touch-mode");document.body.classList.add("intro");Jo();C.started=!1;C.zone="hall";hp();Ws();var xh=performance.now();function Nh(i){requestAnimationFrame(Nh);let e=Math.max(0,(i-xh)/1e3),t=Math.min(.05,e);xh=i,C.started&&!C.paused&&!C.ended&&C.toastUntil&&i>C.toastUntil&&(ce.toast.classList.remove("show"),C.toastUntil=0),C.started&&!C.paused&&!C.ended&&!C.mapOpen&&(C.playTime+=t,C.escapeStarted&&!C.escapeTimedOut&&(C.escapeRemaining=Math.max(0,C.escapeRemaining-Math.min(.5,e)),Xs(),C.escapeRemaining<=0&&xp()),dp(t),Mp(t),Sh(),rt.update(t,C.playTime),Hi(),C.hintUntil&&i>C.hintUntil&&(ce.hint.classList.remove("show"),C.hintUntil=0)),ei.position.set(C.x,Th()+mh+Math.sin(C.bob*2)*.016*C.bobAmp,C.z),ei.rotation.set(C.pitch,C.yaw,0),C.mapOpen&&Ws(),Nt.render(Vs,ei)}requestAnimationFrame(Nh);window.__karma={state:C,scene:Vs,camera:ei,world:Hs,props:rt,toggleMap:ki,setPaused:In,toggleSound:bh,renderer:Nt};var Xo=document.getElementById("boot-error");Xo&&(Xo.classList.remove("show"),Xo.setAttribute("aria-hidden","true"));})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
