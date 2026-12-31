var bh=()=>{};var xh=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Rb=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],l=n[t++],d=((i&7)<<18|(s&63)<<12|(a&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(d>>10)),e[r++]=String.fromCharCode(56320+(d&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Eh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,l=a?n[i+1]:0,d=i+2<n.length,u=d?n[i+2]:0,m=s>>2,f=(s&3)<<4|l>>4,x=(l&15)<<2|u>>6,A=u&63;d||(A=64,a||(x=64)),r.push(t[m],t[f],t[x],t[A])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(xh(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Rb(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;let u=i<n.length?t[n.charAt(i)]:64;++i;let f=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||l==null||u==null||f==null)throw new Sa;let x=s<<2|l>>4;if(r.push(x),u!==64){let A=l<<4&240|u>>2;if(r.push(A),f!==64){let S=u<<6&192|f;r.push(S)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Sa=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Nb=function(n){let e=xh(n);return Eh.encodeByteArray(e,!0)},Jr=function(n){return Nb(n).replace(/\./g,"")},cs=function(n){try{return Eh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function wh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Ob=()=>wh().__FIREBASE_DEFAULTS__,Vb=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Lb=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&cs(n[1]);return e&&JSON.parse(e)},ds=()=>{try{return bh()||Ob()||Vb()||Lb()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ka=n=>{var e,t;return(t=(e=ds())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},_h=n=>{let e=ka(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Da=()=>{var n;return(n=ds())===null||n===void 0?void 0:n.config},Pa=n=>{var e;return(e=ds())===null||e===void 0?void 0:e[`_${n}`]};var ls=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function qt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function us(n){return(await fetch(n,{credentials:"include"})).ok}function Ih(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Jr(JSON.stringify(t)),Jr(JSON.stringify(a)),""].join(".")}var Qr={};function $b(){let n={prod:[],emulator:[]};for(let e of Object.keys(Qr))Qr[e]?n.emulator.push(e):n.prod.push(e);return n}function Mb(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var vh=!1;function hs(n,e){if(typeof window>"u"||typeof document>"u"||!qt(window.location.host)||Qr[n]===e||Qr[n]||vh)return;Qr[n]=e;function t(x){return`__firebase__banner__${x}`}let r="__firebase__banner",s=$b().prod.length>0;function a(){let x=document.getElementById(r);x&&x.remove()}function l(x){x.style.display="flex",x.style.background="#7faaf0",x.style.position="fixed",x.style.bottom="5px",x.style.left="5px",x.style.padding=".5em",x.style.borderRadius="5px",x.style.alignItems="center"}function d(x,A){x.setAttribute("width","24"),x.setAttribute("id",A),x.setAttribute("height","24"),x.setAttribute("viewBox","0 0 24 24"),x.setAttribute("fill","none"),x.style.marginLeft="-6px"}function u(){let x=document.createElement("span");return x.style.cursor="pointer",x.style.marginLeft="16px",x.style.fontSize="24px",x.innerHTML=" &times;",x.onclick=()=>{vh=!0,a()},x}function m(x,A){x.setAttribute("id",A),x.innerText="Learn more",x.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",x.setAttribute("target","__blank"),x.style.paddingLeft="5px",x.style.textDecoration="underline"}function f(){let x=Mb(r),A=t("text"),S=document.getElementById(A)||document.createElement("span"),T=t("learnmore"),k=document.getElementById(T)||document.createElement("a"),D=t("preprendIcon"),R=document.getElementById(D)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(x.created){let O=x.element;l(O),m(k,T);let L=u();d(R,D),O.append(R,S,k,L),document.body.appendChild(O)}s?(S.innerText="Preview backend disconnected.",R.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(R.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,S.innerText="Preview backend running in this workspace."),S.setAttribute("id",A)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}function Ce(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Fh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ce())}function Bb(){var n;let e=(n=ds())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Ah(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Th(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Sh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ch(){let n=Ce();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function kh(){return!Bb()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Ra(){try{return typeof indexedDB=="object"}catch{return!1}}function Dh(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var Ub="FirebaseError",Xe=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Ub,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ft.prototype.create)}},Ft=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?jb(s,r):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new Xe(i,l,r)}};function jb(n,e){return n.replace(qb,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var qb=/\{\$([^}]+)}/g;function Ph(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function ht(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(yh(s)&&yh(a)){if(!ht(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function yh(n){return n!==null&&typeof n=="object"}function Xn(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Zn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function er(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Rh(n,e){let t=new Ca(n,e);return t.subscribe.bind(t)}var Ca=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");zb(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Ta),i.error===void 0&&(i.error=Ta),i.complete===void 0&&(i.complete=Ta);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function zb(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ta(){}var Z_=14400*1e3;function fe(n){return n&&n._delegate?n._delegate:n}var rt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var vn="[DEFAULT]";var Na=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new ls;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Wb(e))try{this.getOrInitializeService({instanceIdentifier:vn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=vn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=vn){return this.instances.has(e)}getOptions(e=vn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let l=this.normalizeInstanceIdentifier(s);r===l&&a.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);let a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Gb(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=vn){return this.component?this.component.multipleInstances?e:vn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Gb(n){return n===vn?void 0:n}function Wb(n){return n.instantiationMode==="EAGER"}var ps=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Na(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var Kb=[],te;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(te||(te={}));var Hb={debug:te.DEBUG,verbose:te.VERBOSE,info:te.INFO,warn:te.WARN,error:te.ERROR,silent:te.SILENT},Yb=te.INFO,Qb={[te.DEBUG]:"log",[te.VERBOSE]:"log",[te.INFO]:"info",[te.WARN]:"warn",[te.ERROR]:"error"},Jb=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=Qb[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},zt=class{constructor(e){this.name=e,this._logLevel=Yb,this._logHandler=Jb,this._userLogHandler=null,Kb.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in te))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Hb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,te.DEBUG,...e),this._logHandler(this,te.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,te.VERBOSE,...e),this._logHandler(this,te.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,te.INFO,...e),this._logHandler(this,te.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,te.WARN,...e),this._logHandler(this,te.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,te.ERROR,...e),this._logHandler(this,te.ERROR,...e)}};var Xb=(n,e)=>e.some(t=>n instanceof t),Nh,Oh;function Zb(){return Nh||(Nh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ev(){return Oh||(Oh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Vh=new WeakMap,Va=new WeakMap,Lh=new WeakMap,Oa=new WeakMap,$a=new WeakMap;function tv(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(pt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Vh.set(t,n)}).catch(()=>{}),$a.set(e,n),e}function nv(n){if(Va.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Va.set(n,e)}var La={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Va.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Lh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return pt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function $h(n){La=n(La)}function rv(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(fs(this),e,...t);return Lh.set(r,e.sort?e.sort():[e]),pt(r)}:ev().includes(n)?function(...e){return n.apply(fs(this),e),pt(Vh.get(this))}:function(...e){return pt(n.apply(fs(this),e))}}function iv(n){return typeof n=="function"?rv(n):(n instanceof IDBTransaction&&nv(n),Xb(n,Zb())?new Proxy(n,La):n)}function pt(n){if(n instanceof IDBRequest)return tv(n);if(Oa.has(n))return Oa.get(n);let e=iv(n);return e!==n&&(Oa.set(n,e),$a.set(e,n)),e}var fs=n=>$a.get(n);function Bh(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),l=pt(a);return r&&a.addEventListener("upgradeneeded",d=>{r(pt(a.result),d.oldVersion,d.newVersion,pt(a.transaction),d)}),t&&a.addEventListener("blocked",d=>t(d.oldVersion,d.newVersion,d)),l.then(d=>{s&&d.addEventListener("close",()=>s()),i&&d.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),l}var sv=["get","getKey","getAll","getAllKeys","count"],ov=["put","add","delete","clear"],Ma=new Map;function Mh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ma.get(e))return Ma.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=ov.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||sv.includes(t)))return;let s=async function(a,...l){let d=this.transaction(a,i?"readwrite":"readonly"),u=d.store;return r&&(u=u.index(l.shift())),(await Promise.all([u[t](...l),i&&d.done]))[0]};return Ma.set(e,s),s}$h(n=>({...n,get:(e,t,r)=>Mh(e,t)||n.get(e,t,r),has:(e,t)=>!!Mh(e,t)||n.has(e,t)}));var Ua=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(av(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function av(n){let e=n.getComponent();return e?.type==="VERSION"}var ja="@firebase/app",Uh="0.13.2";var At=new zt("@firebase/app"),lv="@firebase/app-compat",cv="@firebase/analytics-compat",dv="@firebase/analytics",uv="@firebase/app-check-compat",hv="@firebase/app-check",pv="@firebase/auth",fv="@firebase/auth-compat",mv="@firebase/database",gv="@firebase/data-connect",bv="@firebase/database-compat",vv="@firebase/functions",yv="@firebase/functions-compat",xv="@firebase/installations",Ev="@firebase/installations-compat",wv="@firebase/messaging",_v="@firebase/messaging-compat",Iv="@firebase/performance",Fv="@firebase/performance-compat",Av="@firebase/remote-config",Tv="@firebase/remote-config-compat",Sv="@firebase/storage",Cv="@firebase/storage-compat",kv="@firebase/firestore",Dv="@firebase/ai",Pv="@firebase/firestore-compat",Rv="firebase",Nv="11.10.0";var qa="[DEFAULT]",Ov={[ja]:"fire-core",[lv]:"fire-core-compat",[dv]:"fire-analytics",[cv]:"fire-analytics-compat",[hv]:"fire-app-check",[uv]:"fire-app-check-compat",[pv]:"fire-auth",[fv]:"fire-auth-compat",[mv]:"fire-rtdb",[gv]:"fire-data-connect",[bv]:"fire-rtdb-compat",[vv]:"fire-fn",[yv]:"fire-fn-compat",[xv]:"fire-iid",[Ev]:"fire-iid-compat",[wv]:"fire-fcm",[_v]:"fire-fcm-compat",[Iv]:"fire-perf",[Fv]:"fire-perf-compat",[Av]:"fire-rc",[Tv]:"fire-rc-compat",[Sv]:"fire-gcs",[Cv]:"fire-gcs-compat",[kv]:"fire-fst",[Pv]:"fire-fst-compat",[Dv]:"fire-vertex","fire-js":"fire-js",[Rv]:"fire-js-all"};var ms=new Map,Vv=new Map,za=new Map;function jh(n,e){try{n.container.addComponent(e)}catch(t){At.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Wt(n){let e=n.name;if(za.has(e))return At.debug(`There were multiple attempts to register component ${e}.`),!1;za.set(e,n);for(let t of ms.values())jh(t,n);for(let t of Vv.values())jh(t,n);return!0}function Zr(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ze(n){return n==null?!1:n.settings!==void 0}var Lv={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Gt=new Ft("app","Firebase",Lv);var Ga=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new rt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Gt.create("app-deleted",{appName:this._name})}};var Kt=Nv;function Ha(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:qa,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw Gt.create("bad-app-name",{appName:String(i)});if(t||(t=Da()),!t)throw Gt.create("no-options");let s=ms.get(i);if(s){if(ht(t,s.options)&&ht(r,s.config))return s;throw Gt.create("duplicate-app",{appName:i})}let a=new ps(i);for(let d of za.values())a.addComponent(d);let l=new Ga(t,r,a);return ms.set(i,l),l}function gs(n=qa){let e=ms.get(n);if(!e&&n===qa&&Da())return Ha();if(!e)throw Gt.create("no-app",{appName:n});return e}function lt(n,e,t){var r;let i=(r=Ov[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){let l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&l.push("and"),a&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),At.warn(l.join(" "));return}Wt(new rt(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var $v="firebase-heartbeat-database",Mv=1,Xr="firebase-heartbeat-store",Ba=null;function Wh(){return Ba||(Ba=Bh($v,Mv,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Xr)}catch(t){console.warn(t)}}}}).catch(n=>{throw Gt.create("idb-open",{originalErrorMessage:n.message})})),Ba}async function Bv(n){try{let t=(await Wh()).transaction(Xr),r=await t.objectStore(Xr).get(Kh(n));return await t.done,r}catch(e){if(e instanceof Xe)At.warn(e.message);else{let t=Gt.create("idb-get",{originalErrorMessage:e?.message});At.warn(t.message)}}}async function qh(n,e){try{let r=(await Wh()).transaction(Xr,"readwrite");await r.objectStore(Xr).put(e,Kh(n)),await r.done}catch(t){if(t instanceof Xe)At.warn(t.message);else{let r=Gt.create("idb-set",{originalErrorMessage:t?.message});At.warn(r.message)}}}function Kh(n){return`${n.name}!${n.options.appId}`}var Uv=1024,jv=30,Wa=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ka(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=zh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>jv){let a=zv(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){At.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=zh(),{heartbeatsToSend:r,unsentEntries:i}=qv(this._heartbeatsCache.heartbeats),s=Jr(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return At.warn(t),""}}};function zh(){return new Date().toISOString().substring(0,10)}function qv(n,e=Uv){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Gh(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Gh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Ka=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ra()?Dh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Bv(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return qh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return qh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Gh(n){return Jr(JSON.stringify({version:2,heartbeats:n})).length}function zv(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}function Gv(n){Wt(new rt("platform-logger",e=>new Ua(e),"PRIVATE")),Wt(new rt("heartbeat",e=>new Wa(e),"PRIVATE")),lt(ja,Uh,n),lt(ja,Uh,"esm2017"),lt("fire-js","")}Gv("");function bs(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function hp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var pp=hp,fp=new Ft("auth","Firebase",hp());var Is=new zt("@firebase/auth");function Wv(n,...e){Is.logLevel<=te.WARN&&Is.warn(`Auth (${Kt}): ${n}`,...e)}function ys(n,...e){Is.logLevel<=te.ERROR&&Is.error(`Auth (${Kt}): ${n}`,...e)}function ct(n,...e){throw yl(n,...e)}function mt(n,...e){return yl(n,...e)}function mp(n,e,t){let r=Object.assign(Object.assign({},pp()),{[e]:t});return new Ft("auth","Firebase",r).create(e,{appName:n.name})}function Qt(n){return mp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function yl(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return fp.create(n,...e)}function z(n,e,...t){if(!n)throw yl(e,...t)}function ft(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ys(e),new Error(e)}function St(n,e){n||ft(e)}function el(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Kv(){return Hh()==="http:"||Hh()==="https:"}function Hh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function Hv(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Kv()||Th()||"connection"in navigator)?navigator.onLine:!0}function Yv(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var yn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,St(t>e,"Short delay should be less than long delay!"),this.isMobile=Fh()||Sh()}get(){return Hv()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function xl(n,e){St(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var Fs=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ft("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ft("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ft("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var Qv={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var Jv=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Xv=new yn(3e4,6e4);function ke(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Ue(n,e,t,r,i={}){return gp(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let l=Xn(Object.assign({key:n.config.apiKey},a)).slice(1),d=await n._getAdditionalHeaders();d["Content-Type"]="application/json",n.languageCode&&(d["X-Firebase-Locale"]=n.languageCode);let u=Object.assign({method:e,headers:d},s);return Ah()||(u.referrerPolicy="no-referrer"),n.emulatorConfig&&qt(n.emulatorConfig.host)&&(u.credentials="include"),Fs.fetch()(await bp(n,n.config.apiHost,t,l),u)})}async function gp(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},Qv),e);try{let i=new tl(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw ti(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let l=s.ok?a.errorMessage:a.error.message,[d,u]=l.split(" : ");if(d==="FEDERATED_USER_ID_ALREADY_LINKED")throw ti(n,"credential-already-in-use",a);if(d==="EMAIL_EXISTS")throw ti(n,"email-already-in-use",a);if(d==="USER_DISABLED")throw ti(n,"user-disabled",a);let m=r[d]||d.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw mp(n,m,u);ct(n,m)}}catch(i){if(i instanceof Xe)throw i;ct(n,"network-request-failed",{message:String(i)})}}async function Fn(n,e,t,r,i={}){let s=await Ue(n,e,t,r,i);return"mfaPendingCredential"in s&&ct(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function bp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?xl(n.config,i):`${n.config.apiScheme}://${i}`;return Jv.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function Zv(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var tl=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(mt(this.auth,"network-request-failed")),Xv.get())})}};function ti(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=mt(n,e,r);return i.customData._tokenResponse=t,i}function Yh(n){return n!==void 0&&n.enterprise!==void 0}var As=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Zv(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function vp(n,e){return Ue(n,"GET","/v2/recaptchaConfig",ke(n,e))}async function ey(n,e){return Ue(n,"POST","/v1/accounts:delete",e)}async function Ts(n,e){return Ue(n,"POST","/v1/accounts:lookup",e)}function ni(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function yp(n,e=!1){let t=fe(n),r=await t.getIdToken(e),i=El(r);z(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:ni(Ya(i.auth_time)),issuedAtTime:ni(Ya(i.iat)),expirationTime:ni(Ya(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Ya(n){return Number(n)*1e3}function El(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ys("JWT malformed, contained fewer than 3 sections"),null;try{let i=cs(t);return i?JSON.parse(i):(ys("Failed to decode base64 JWT payload"),null)}catch(i){return ys("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Qh(n){let e=El(n);return z(e,"internal-error"),z(typeof e.exp<"u","internal-error"),z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function oi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Xe&&ty(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function ty({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var nl=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var ai=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ni(this.lastLoginAt),this.creationTime=ni(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Ss(n){var e;let t=n.auth,r=await n.getIdToken(),i=await oi(n,Ts(t,{idToken:r}));z(i?.users.length,t,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Ep(s.providerUserInfo):[],l=ny(n.providerData,a),d=n.isAnonymous,u=!(n.email&&s.passwordHash)&&!l?.length,m=d?u:!1,f={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new ai(s.createdAt,s.lastLoginAt),isAnonymous:m};Object.assign(n,f)}async function xp(n){let e=fe(n);await Ss(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function ny(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Ep(n){return n.map(e=>{var{providerId:t}=e,r=bs(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function ry(n,e){let t=await gp(n,{},async()=>{let r=Xn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await bp(n,i,"/v1/token",`key=${s}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";let d={method:"POST",headers:l,body:r};return n.emulatorConfig&&qt(n.emulatorConfig.host)&&(d.credentials="include"),Fs.fetch()(a,d)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function iy(n,e){return Ue(n,"POST","/v2/accounts:revokeToken",ke(n,e))}var ri=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){z(e.idToken,"internal-error"),z(typeof e.idToken<"u","internal-error"),z(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Qh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){z(e.length!==0,"internal-error");let t=Qh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await ry(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(z(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(z(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(z(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return ft("not implemented")}};function Ht(n,e){z(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Yt=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=bs(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new nl(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new ai(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await oi(this,this.stsTokenManager.getToken(this.auth,e));return z(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return yp(this,e)}reload(){return xp(this)}_assign(e){this!==e&&(z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Ss(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ze(this.auth.app))return Promise.reject(Qt(this.auth));let e=await this.getIdToken();return await oi(this,ey(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,l,d,u,m;let f=(r=t.displayName)!==null&&r!==void 0?r:void 0,x=(i=t.email)!==null&&i!==void 0?i:void 0,A=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,S=(a=t.photoURL)!==null&&a!==void 0?a:void 0,T=(l=t.tenantId)!==null&&l!==void 0?l:void 0,k=(d=t._redirectEventId)!==null&&d!==void 0?d:void 0,D=(u=t.createdAt)!==null&&u!==void 0?u:void 0,R=(m=t.lastLoginAt)!==null&&m!==void 0?m:void 0,{uid:O,emailVerified:L,isAnonymous:Y,providerData:Q,stsTokenManager:w}=t;z(O&&w,e,"internal-error");let y=ri.fromJSON(this.name,w);z(typeof O=="string",e,"internal-error"),Ht(f,e.name),Ht(x,e.name),z(typeof L=="boolean",e,"internal-error"),z(typeof Y=="boolean",e,"internal-error"),Ht(A,e.name),Ht(S,e.name),Ht(T,e.name),Ht(k,e.name),Ht(D,e.name),Ht(R,e.name);let b=new n({uid:O,auth:e,email:x,emailVerified:L,displayName:f,isAnonymous:Y,photoURL:S,phoneNumber:A,tenantId:T,stsTokenManager:y,createdAt:D,lastLoginAt:R});return Q&&Array.isArray(Q)&&(b.providerData=Q.map(_=>Object.assign({},_))),k&&(b._redirectEventId=k),b}static async _fromIdTokenResponse(e,t,r=!1){let i=new ri;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Ss(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];z(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Ep(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,l=new ri;l.updateFromIdToken(r);let d=new n({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new ai(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(d,u),d}};var Jh=new Map;function Tt(n){St(n instanceof Function,"Expected a class definition");let e=Jh.get(n);return e?(St(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Jh.set(n,e),e)}var Cs=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Cs.type="NONE";var rl=Cs;function xs(n,e,t){return`firebase:${n}:${e}:${t}`}var ks=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=xs(this.userKey,i.apiKey,s),this.fullPersistenceKey=xs("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Ts(this.auth,{idToken:e}).catch(()=>{});return t?Yt._fromGetAccountInfoResponse(this.auth,t,e):null}return Yt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Tt(rl),e,r);let i=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u),s=i[0]||Tt(rl),a=xs(r,e.config.apiKey,e.name),l=null;for(let u of t)try{let m=await u._get(a);if(m){let f;if(typeof m=="string"){let x=await Ts(e,{idToken:m}).catch(()=>{});if(!x)break;f=await Yt._fromGetAccountInfoResponse(e,x,m)}else f=Yt._fromJSON(e,m);u!==s&&(l=f),s=u;break}}catch{}let d=i.filter(u=>u._shouldAllowMigration);return!s._shouldAllowMigration||!d.length?new n(s,e,r):(s=d[0],l&&await s._set(a,l.toJSON()),await Promise.all(t.map(async u=>{if(u!==s)try{await u._remove(a)}catch{}})),new n(s,e,r))}};function Xh(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Fp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(wp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Tp(e))return"Blackberry";if(Sp(e))return"Webos";if(_p(e))return"Safari";if((e.includes("chrome/")||Ip(e))&&!e.includes("edge/"))return"Chrome";if(Ap(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function wp(n=Ce()){return/firefox\//i.test(n)}function _p(n=Ce()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Ip(n=Ce()){return/crios\//i.test(n)}function Fp(n=Ce()){return/iemobile/i.test(n)}function Ap(n=Ce()){return/android/i.test(n)}function Tp(n=Ce()){return/blackberry/i.test(n)}function Sp(n=Ce()){return/webos/i.test(n)}function wl(n=Ce()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function sy(n=Ce()){var e;return wl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function oy(){return Ch()&&document.documentMode===10}function Cp(n=Ce()){return wl(n)||Ap(n)||Sp(n)||Tp(n)||/windows phone/i.test(n)||Fp(n)}function kp(n,e=[]){let t;switch(n){case"Browser":t=Xh(Ce());break;case"Worker":t=`${Xh(Ce())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Kt}/${r}`}var il=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,l)=>{try{let d=e(s);a(d)}catch(d){l(d)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};async function ay(n,e={}){return Ue(n,"GET","/v2/passwordPolicy",ke(n,e))}var ly=6,sl=class{constructor(e){var t,r,i,s;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:ly,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,l;let d={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,d),this.validatePasswordCharacterOptions(e,d),d.isValid&&(d.isValid=(t=d.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),d.isValid&&(d.isValid=(r=d.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),d.isValid&&(d.isValid=(i=d.containsLowercaseLetter)!==null&&i!==void 0?i:!0),d.isValid&&(d.isValid=(s=d.containsUppercaseLetter)!==null&&s!==void 0?s:!0),d.isValid&&(d.isValid=(a=d.containsNumericCharacter)!==null&&a!==void 0?a:!0),d.isValid&&(d.isValid=(l=d.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),d}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var ol=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ds(this),this.idTokenSubscription=new Ds(this),this.beforeStateQueue=new il(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=fp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Tt(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await ks.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Ts(this,{idToken:e}),r=await Yt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ze(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=i?._redirectEventId,d=await this.tryRedirectSignIn(e);(!a||a===l)&&d?.user&&(i=d.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Ss(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Yv()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ze(this.app))return Promise.reject(Qt(this));let t=e?fe(e):null;return t&&z(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ze(this.app)?Promise.reject(Qt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ze(this.app)?Promise.reject(Qt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Tt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await ay(this),t=new sl(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ft("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await iy(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Tt(e)||this._popupRedirectResolver;z(t,this,"argument-error"),this.redirectPersistenceManager=await ks.create(this,[Tt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,l=this._isInitialized?Promise.resolve():this._initializationPromise;if(z(l,this,"internal-error"),l.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let d=e.addObserver(t,r,i);return()=>{a=!0,d()}}else{let d=e.addObserver(t);return()=>{a=!0,d()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=kp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Ze(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&Wv(`Error while retrieving App Check token: ${t.error}`),t?.token}};function Jt(n){return fe(n)}var Ds=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Rh(t=>this.observer=t)}get next(){return z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Ys={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function cy(n){Ys=n}function Dp(n){return Ys.loadJS(n)}function dy(){return Ys.recaptchaEnterpriseScript}function uy(){return Ys.gapiScript}function Pp(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var al=class{constructor(){this.enterprise=new ll}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},ll=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var hy="recaptcha-enterprise",ii="NO_RECAPTCHA",Ps=class{constructor(e){this.type=hy,this.auth=Jt(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,l)=>{vp(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(d=>{if(d.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{let u=new As(d);return s.tenantId==null?s._agentRecaptchaConfig=u:s._tenantRecaptchaConfigs[s.tenantId]=u,a(u.siteKey)}}).catch(d=>{l(d)})})}function i(s,a,l){let d=window.grecaptcha;Yh(d)?d.enterprise.ready(()=>{d.enterprise.execute(s,{action:e}).then(u=>{a(u)}).catch(()=>{a(ii)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new al().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(l=>{if(!t&&Yh(window.grecaptcha))i(l,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let d=dy();d.length!==0&&(d+=l),Dp(d).then(()=>{i(l,s,a)}).catch(u=>{a(u)})}}).catch(l=>{a(l)})})}};async function ei(n,e,t,r=!1,i=!1){let s=new Ps(n),a;if(i)a=ii;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){let d=l.phoneEnrollmentInfo.phoneNumber,u=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:d,recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){let d=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:a}):Object.assign(l,{captchaResponse:a}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function si(n,e,t,r,i){var s,a;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let l=await ei(n,e,t,t==="getOobCode");return r(n,l)}else return r(n,e).catch(async l=>{if(l.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let d=await ei(n,e,t,t==="getOobCode");return r(n,d)}else return Promise.reject(l)});else if(i==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let l=await ei(n,e,t);return r(n,l).catch(async d=>{var u;if(((u=n._getRecaptchaConfig())===null||u===void 0?void 0:u.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(d.code==="auth/missing-recaptcha-token"||d.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let m=await ei(n,e,t,!1,!0);return r(n,m)}return Promise.reject(d)})}else{let l=await ei(n,e,t,!1,!0);return r(n,l)}else return Promise.reject(i+" provider is not supported.")}async function py(n){let e=Jt(n),t=await vp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new As(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Ps(e).verify()}function Rp(n,e){let t=Zr(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(ht(s,e??{}))return i;ct(i,"already-initialized")}return t.initialize({options:e})}function fy(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Tt);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function Np(n,e,t){let r=Jt(n);z(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!t?.disableWarnings,s=Op(e),{host:a,port:l}=my(e),d=l===null?"":`:${l}`,u={url:`${s}//${a}${d}/`},m=Object.freeze({host:a,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){z(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),z(ht(u,r.config.emulator)&&ht(m,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=u,r.emulatorConfig=m,r.settings.appVerificationDisabledForTesting=!0,qt(a)?(us(`${s}//${a}${d}`),hs("Auth",!0)):i||gy()}function Op(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function my(n){let e=Op(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:Zh(r.substr(s.length+1))}}else{let[s,a]=r.split(":");return{host:s,port:Zh(a)}}}function Zh(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function gy(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var xn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return ft("not implemented")}_getIdTokenResponse(e){return ft("not implemented")}_linkToIdToken(e,t){return ft("not implemented")}_getReauthenticationResolver(e){return ft("not implemented")}};async function by(n,e){return Ue(n,"POST","/v1/accounts:signUp",e)}async function vy(n,e){return Fn(n,"POST","/v1/accounts:signInWithPassword",ke(n,e))}async function yy(n,e){return Fn(n,"POST","/v1/accounts:signInWithEmailLink",ke(n,e))}async function xy(n,e){return Fn(n,"POST","/v1/accounts:signInWithEmailLink",ke(n,e))}var li=class n extends xn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return si(e,t,"signInWithPassword",vy,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return yy(e,{email:this._email,oobCode:this._password});default:ct(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return si(e,r,"signUpPassword",by,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return xy(e,{idToken:t,email:this._email,oobCode:this._password});default:ct(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function tr(n,e){return Fn(n,"POST","/v1/accounts:signInWithIdp",ke(n,e))}var Ey="http://localhost",En=class n extends xn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):ct("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=bs(t,["providerId","signInMethod"]);if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return tr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,tr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,tr(e,t)}buildRequest(){let e={requestUri:Ey,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Xn(t)}return e}};async function ep(n,e){return Ue(n,"POST","/v1/accounts:sendVerificationCode",ke(n,e))}async function wy(n,e){return Fn(n,"POST","/v1/accounts:signInWithPhoneNumber",ke(n,e))}async function _y(n,e){let t=await Fn(n,"POST","/v1/accounts:signInWithPhoneNumber",ke(n,e));if(t.temporaryProof)throw ti(n,"account-exists-with-different-credential",t);return t}var Iy={USER_NOT_FOUND:"user-not-found"};async function Fy(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return Fn(n,"POST","/v1/accounts:signInWithPhoneNumber",ke(n,t),Iy)}var ci=class n extends xn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return wy(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return _y(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return Fy(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function Ay(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Ty(n){let e=Zn(er(n)).link,t=e?Zn(er(e)).deep_link_id:null,r=Zn(er(n)).deep_link_id;return(r?Zn(er(r)).link:null)||r||t||e||n}var Rs=class n{constructor(e){var t,r,i,s,a,l;let d=Zn(er(e)),u=(t=d.apiKey)!==null&&t!==void 0?t:null,m=(r=d.oobCode)!==null&&r!==void 0?r:null,f=Ay((i=d.mode)!==null&&i!==void 0?i:null);z(u&&m&&f,"argument-error"),this.apiKey=u,this.operation=f,this.code=m,this.continueUrl=(s=d.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=d.lang)!==null&&a!==void 0?a:null,this.tenantId=(l=d.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){let t=Ty(e);try{return new n(t)}catch{return null}}};var wn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return li._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Rs.parseLink(t);return z(r,"argument-error"),li._fromEmailAndCode(e,r.code,r.tenantId)}};wn.PROVIDER_ID="password";wn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";wn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Ns=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var _n=class extends Ns{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var di=class n extends _n{constructor(){super("facebook.com")}static credential(e){return En._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};di.FACEBOOK_SIGN_IN_METHOD="facebook.com";di.PROVIDER_ID="facebook.com";var ui=class n extends _n{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return En._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};ui.GOOGLE_SIGN_IN_METHOD="google.com";ui.PROVIDER_ID="google.com";var hi=class n extends _n{constructor(){super("github.com")}static credential(e){return En._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};hi.GITHUB_SIGN_IN_METHOD="github.com";hi.PROVIDER_ID="github.com";var pi=class n extends _n{constructor(){super("twitter.com")}static credential(e,t){return En._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};pi.TWITTER_SIGN_IN_METHOD="twitter.com";pi.PROVIDER_ID="twitter.com";var fi=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await Yt._fromIdTokenResponse(e,r,i),a=tp(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=tp(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function tp(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var cl=class n extends Xe{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Vp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?cl._fromErrorAndOperation(n,s,e,r):s})}async function Sy(n,e,t=!1){let r=await oi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return fi._forOperation(n,"link",r)}async function Cy(n,e,t=!1){let{auth:r}=n;if(Ze(r.app))return Promise.reject(Qt(r));let i="reauthenticate";try{let s=await oi(n,Vp(r,i,e,n),t);z(s.idToken,r,"internal-error");let a=El(s.idToken);z(a,r,"internal-error");let{sub:l}=a;return z(n.uid===l,r,"user-mismatch"),fi._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&ct(r,"user-mismatch"),s}}async function Lp(n,e,t=!1){if(Ze(n.app))return Promise.reject(Qt(n));let r="signIn",i=await Vp(n,r,e),s=await fi._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function $p(n,e){return Lp(Jt(n),e)}async function ky(n){let e=Jt(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function _l(n,e,t){return Ze(n.app)?Promise.reject(Qt(n)):$p(fe(n),wn.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&ky(n),r})}function Mp(n,e,t,r){return fe(n).onIdTokenChanged(e,t,r)}function Bp(n,e,t){return fe(n).beforeAuthStateChanged(e,t)}function Il(n,e,t,r){return fe(n).onAuthStateChanged(e,t,r)}function Qs(n){return fe(n).signOut()}function np(n,e){return Ue(n,"POST","/v2/accounts/mfaEnrollment:start",ke(n,e))}function Dy(n,e){return Ue(n,"POST","/v2/accounts/mfaEnrollment:finalize",ke(n,e))}function Py(n,e){return Ue(n,"POST","/v2/accounts/mfaEnrollment:start",ke(n,e))}function Ry(n,e){return Ue(n,"POST","/v2/accounts/mfaEnrollment:finalize",ke(n,e))}var Os="__sak";var Vs=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Os,"1"),this.storage.removeItem(Os),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var Ny=1e3,Oy=10,Ls=class extends Vs{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Cp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,l,d)=>{this.notifyListeners(a,d)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);oy()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Oy):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},Ny)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ls.type="LOCAL";var Up=Ls;var Vy=1e3;function Qa(n){var e,t;let r=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${r}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Ja(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var dl=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Ja(e);if(window.cookieStore){let r=await window.cookieStore.get(t);return r?.value}return Qa(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Ja(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Ja(e);if(window.cookieStore){let l=(u=>{let m=u.changed.find(x=>x.name===r);m&&t(m.value),u.deleted.find(x=>x.name===r)&&t(null)}),d=()=>window.cookieStore.removeEventListener("change",l);return this.listenerUnsubscribes.set(t,d),window.cookieStore.addEventListener("change",l)}let i=Qa(r),s=setInterval(()=>{let l=Qa(r);l!==i&&(t(l),i=l)},Vy),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};dl.type="COOKIE";var $s=class extends Vs{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};$s.type="SESSION";var Fl=$s;function Ly(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Ms=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let l=Array.from(a).map(async u=>u(t.origin,s)),d=await Ly(l);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:d})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Ms.receivers=[];function Al(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var ul=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((l,d)=>{let u=Al("",20);i.port1.start();let m=setTimeout(()=>{d(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(f){let x=f;if(x.data.eventId===u)switch(x.data.status){case"ack":clearTimeout(m),s=setTimeout(()=>{d(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(x.data.response);break;default:clearTimeout(m),clearTimeout(s),d(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function gt(){return window}function $y(n){gt().location.href=n}function jp(){return typeof gt().WorkerGlobalScope<"u"&&typeof gt().importScripts=="function"}async function My(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function By(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Uy(){return jp()?self:null}var qp="firebaseLocalStorageDb",jy=1,Bs="firebaseLocalStorage",zp="fbase_key",In=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Js(n,e){return n.transaction([Bs],e?"readwrite":"readonly").objectStore(Bs)}function qy(){let n=indexedDB.deleteDatabase(qp);return new In(n).toPromise()}function hl(){let n=indexedDB.open(qp,jy);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Bs,{keyPath:zp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Bs)?e(r):(r.close(),await qy(),e(await hl()))})})}async function rp(n,e,t){let r=Js(n,!0).put({[zp]:e,value:t});return new In(r).toPromise()}async function zy(n,e){let t=Js(n,!1).get(e),r=await new In(t).toPromise();return r===void 0?null:r.value}function ip(n,e){let t=Js(n,!0).delete(e);return new In(t).toPromise()}var Gy=800,Wy=3,Us=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await hl(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>Wy)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return jp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ms._getInstance(Uy()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await My(),!this.activeServiceWorker)return;this.sender=new ul(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||By()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await hl();return await rp(e,Os,"1"),await ip(e,Os),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>rp(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>zy(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>ip(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Js(i,!1).getAll();return new In(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Gy)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Us.type="LOCAL";var Gp=Us;function sp(n,e){return Ue(n,"POST","/v2/accounts/mfaSignIn:start",ke(n,e))}function Ky(n,e){return Ue(n,"POST","/v2/accounts/mfaSignIn:finalize",ke(n,e))}function Hy(n,e){return Ue(n,"POST","/v2/accounts/mfaSignIn:finalize",ke(n,e))}var I0=Pp("rcb"),F0=new yn(3e4,6e4);var Es="recaptcha";async function Yy(n,e,t){var r;if(!n._getRecaptchaConfig())try{await py(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){z(s.type==="enroll",n,"internal-error");let a={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await si(n,a,"mfaSmsEnrollment",async(m,f)=>{if(f.phoneEnrollmentInfo.captchaResponse===ii){z(t?.type===Es,m,"argument-error");let x=await Xa(m,f,t);return np(m,x)}return np(m,f)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneSessionInfo.sessionInfo}else{z(s.type==="signin",n,"internal-error");let a=((r=i.multiFactorHint)===null||r===void 0?void 0:r.uid)||i.multiFactorUid;z(a,n,"missing-multi-factor-info");let l={mfaPendingCredential:s.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await si(n,l,"mfaSmsSignIn",async(f,x)=>{if(x.phoneSignInInfo.captchaResponse===ii){z(t?.type===Es,f,"argument-error");let A=await Xa(f,x,t);return sp(f,A)}return sp(f,x)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await si(n,s,"sendVerificationCode",async(u,m)=>{if(m.captchaResponse===ii){z(t?.type===Es,u,"argument-error");let f=await Xa(u,m,t);return ep(u,f)}return ep(u,m)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Xa(n,e,t){z(t.type===Es,n,"argument-error");let r=await t.verify();z(typeof r=="string",n,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,l=i.phoneEnrollmentInfo.clientType,d=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:l,recaptchaVersion:d}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,l=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:l}}),i}else return Object.assign(i,{recaptchaToken:r}),i}var mi=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Jt(e)}verifyPhoneNumber(e,t){return Yy(this.auth,e,fe(t))}static credential(e,t){return ci._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?ci._fromTokenResponse(t,r):null}};mi.PROVIDER_ID="phone";mi.PHONE_SIGN_IN_METHOD="phone";function Qy(n,e){return e?Tt(e):(z(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var gi=class extends xn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return tr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return tr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return tr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Jy(n){return Lp(n.auth,new gi(n),n.bypassAuthState)}function Xy(n){let{auth:e,user:t}=n;return z(t,e,"internal-error"),Cy(t,new gi(n),n.bypassAuthState)}async function Zy(n){let{auth:e,user:t}=n;return z(t,e,"internal-error"),Sy(t,new gi(n),n.bypassAuthState)}var js=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:l}=e;if(a){this.reject(a);return}let d={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(d))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Jy;case"linkViaPopup":case"linkViaRedirect":return Zy;case"reauthViaPopup":case"reauthViaRedirect":return Xy;default:ct(this.auth,"internal-error")}}resolve(e){St(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){St(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var ex=new yn(2e3,1e4);var pl=class n extends js{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return z(e,this.auth,"internal-error"),e}async onExecution(){St(this.filter.length===1,"Popup operations only handle one event");let e=Al();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(mt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(mt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(mt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,ex.get())};e()}};pl.currentPopupAction=null;var tx="pendingRedirect",ws=new Map,fl=class extends js{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=ws.get(this.auth._key());if(!e){try{let r=await nx(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}ws.set(this.auth._key(),e)}return this.bypassAuthState||ws.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function nx(n,e){let t=sx(e),r=ix(n);if(!await r._isAvailable())return!1;let i=await r._get(t)==="true";return await r._remove(t),i}function rx(n,e){ws.set(n._key(),e)}function ix(n){return Tt(n._redirectPersistence)}function sx(n){return xs(tx,n.config.apiKey,n.name)}async function ox(n,e,t=!1){if(Ze(n.app))return Promise.reject(Qt(n));let r=Jt(n),i=Qy(r,e),a=await new fl(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}var ax=600*1e3,ml=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!lx(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Wp(e)){let i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(mt(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=ax&&this.cachedEventUids.clear(),this.cachedEventUids.has(op(e))}saveEventToCache(e){this.cachedEventUids.add(op(e)),this.lastProcessedEventTime=Date.now()}};function op(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Wp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function lx(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Wp(n);default:return!1}}async function cx(n,e={}){return Ue(n,"GET","/v1/projects",e)}var dx=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,ux=/^https?/;async function hx(n){if(n.config.emulator)return;let{authorizedDomains:e}=await cx(n);for(let t of e)try{if(px(t))return}catch{}ct(n,"unauthorized-domain")}function px(n){let e=el(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!ux.test(t))return!1;if(dx.test(n))return r===n;let i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}var fx=new yn(3e4,6e4);function ap(){let n=gt().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function mx(n){return new Promise((e,t)=>{var r,i,s;function a(){ap(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ap(),t(mt(n,"network-request-failed"))},timeout:fx.get()})}if(!((i=(r=gt().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=gt().gapi)===null||s===void 0)&&s.load)a();else{let l=Pp("iframefcb");return gt()[l]=()=>{gapi.load?a():t(mt(n,"network-request-failed"))},Dp(`${uy()}?onload=${l}`).catch(d=>t(d))}}).catch(e=>{throw _s=null,e})}var _s=null;function gx(n){return _s=_s||mx(n),_s}var bx=new yn(5e3,15e3),vx="__/auth/iframe",yx="emulator/auth/iframe",xx={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Ex=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function wx(n){let e=n.config;z(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?xl(e,yx):`https://${n.config.authDomain}/${vx}`,r={apiKey:e.apiKey,appName:n.name,v:Kt},i=Ex.get(n.config.apiHost);i&&(r.eid=i);let s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${Xn(r).slice(1)}`}async function _x(n){let e=await gx(n),t=gt().gapi;return z(t,n,"internal-error"),e.open({where:document.body,url:wx(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:xx,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});let a=mt(n,"network-request-failed"),l=gt().setTimeout(()=>{s(a)},bx.get());function d(){gt().clearTimeout(l),i(r)}r.ping(d).then(d,()=>{s(a)})}))}var Ix={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Fx=500,Ax=600,Tx="_blank",Sx="http://localhost",qs=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function Cx(n,e,t,r=Fx,i=Ax){let s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString(),l="",d=Object.assign(Object.assign({},Ix),{width:r.toString(),height:i.toString(),top:s,left:a}),u=Ce().toLowerCase();t&&(l=Ip(u)?Tx:t),wp(u)&&(e=e||Sx,d.scrollbars="yes");let m=Object.entries(d).reduce((x,[A,S])=>`${x}${A}=${S},`,"");if(sy(u)&&l!=="_self")return kx(e||"",l),new qs(null);let f=window.open(e||"",l,m);z(f,n,"popup-blocked");try{f.focus()}catch{}return new qs(f)}function kx(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}var Dx="__/auth/handler",Px="emulator/auth/handler",Rx=encodeURIComponent("fac");async function lp(n,e,t,r,i,s){z(n.config.authDomain,n,"auth-domain-config-required"),z(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Kt,eventId:i};if(e instanceof Ns){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Ph(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[m,f]of Object.entries(s||{}))a[m]=f}if(e instanceof _n){let m=e.getScopes().filter(f=>f!=="");m.length>0&&(a.scopes=m.join(","))}n.tenantId&&(a.tid=n.tenantId);let l=a;for(let m of Object.keys(l))l[m]===void 0&&delete l[m];let d=await n._getAppCheckToken(),u=d?`#${Rx}=${encodeURIComponent(d)}`:"";return`${Nx(n)}?${Xn(l).slice(1)}${u}`}function Nx({config:n}){return n.emulator?xl(n,Px):`https://${n.authDomain}/${Dx}`}var Za="webStorageSupport",gl=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Fl,this._completeRedirectFn=ox,this._overrideRedirectResult=rx}async _openPopup(e,t,r,i){var s;St((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");let a=await lp(e,t,r,el(),i);return Cx(e,a,Al())}async _openRedirect(e,t,r,i){await this._originValidation(e);let s=await lp(e,t,r,el(),i);return $y(s),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(St(s,"If manager is not set, promise should be"),s)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await _x(e),r=new ml(e);return t.register("authEvent",i=>(z(i?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Za,{type:Za},i=>{var s;let a=(s=i?.[0])===null||s===void 0?void 0:s[Za];a!==void 0&&t(!!a),ct(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=hx(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Cp()||_p()||wl()}},Kp=gl,zs=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return ft("unexpected MultiFactorSessionType")}}},bl=class n extends zs{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return Dy(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Ky(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Gs=class{constructor(){}static assertion(e){return bl._fromCredential(e)}};Gs.FACTOR_ID="phone";var Ws=class{static assertionForEnrollment(e,t){return Ks._fromSecret(e,t)}static assertionForSignIn(e,t){return Ks._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;z(typeof((t=r.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await Py(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return Hs._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};Ws.FACTOR_ID="totp";var Ks=class n extends zs{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return z(typeof this.secret<"u",e,"argument-error"),Ry(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){z(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return Hy(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Hs=class n{constructor(e,t,r,i,s,a,l){this.sessionInfo=a,this.auth=l,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(vs(e)||vs(t))&&(i=!0),i&&(vs(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),vs(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function vs(n){return typeof n>"u"||n?.length===0}var cp="@firebase/auth",dp="1.10.8";var vl=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Ox(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Vx(n){Wt(new rt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=r.options;z(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let d={apiKey:a,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:kp(n)},u=new ol(r,i,s,d);return fy(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Wt(new rt("auth-internal",e=>{let t=Jt(e.getProvider("auth").getImmediate());return(r=>new vl(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),lt(cp,dp,Ox(n)),lt(cp,dp,"esm2017")}var Lx=300,$x=Pa("authIdTokenMaxAge")||Lx,up=null,Mx=n=>async e=>{let t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>$x)return;let i=t?.token;up!==i&&(up=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Tl(n=gs()){let e=Zr(n,"auth");if(e.isInitialized())return e.getImmediate();let t=Rp(n,{popupRedirectResolver:Kp,persistence:[Gp,Up,Fl]}),r=Pa("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){let s=new URL(r,location.origin);if(location.origin===s.origin){let a=Mx(s.toString());Bp(t,a,()=>a(t.currentUser)),Mp(t,l=>a(l))}}let i=ka("auth");return i&&Np(t,`http://${i}`),t}function Bx(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}cy({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=mt("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",Bx().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Vx("Browser");var Hp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Yp={};var Ct,Sl;(function(){var n;function e(w,y){function b(){}b.prototype=y.prototype,w.D=y.prototype,w.prototype=new b,w.prototype.constructor=w,w.C=function(_,I,F){for(var E=Array(arguments.length-2),Ee=2;Ee<arguments.length;Ee++)E[Ee-2]=arguments[Ee];return y.prototype[I].apply(_,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(w,y,b){b||(b=0);var _=Array(16);if(typeof y=="string")for(var I=0;16>I;++I)_[I]=y.charCodeAt(b++)|y.charCodeAt(b++)<<8|y.charCodeAt(b++)<<16|y.charCodeAt(b++)<<24;else for(I=0;16>I;++I)_[I]=y[b++]|y[b++]<<8|y[b++]<<16|y[b++]<<24;y=w.g[0],b=w.g[1],I=w.g[2];var F=w.g[3],E=y+(F^b&(I^F))+_[0]+3614090360&4294967295;y=b+(E<<7&4294967295|E>>>25),E=F+(I^y&(b^I))+_[1]+3905402710&4294967295,F=y+(E<<12&4294967295|E>>>20),E=I+(b^F&(y^b))+_[2]+606105819&4294967295,I=F+(E<<17&4294967295|E>>>15),E=b+(y^I&(F^y))+_[3]+3250441966&4294967295,b=I+(E<<22&4294967295|E>>>10),E=y+(F^b&(I^F))+_[4]+4118548399&4294967295,y=b+(E<<7&4294967295|E>>>25),E=F+(I^y&(b^I))+_[5]+1200080426&4294967295,F=y+(E<<12&4294967295|E>>>20),E=I+(b^F&(y^b))+_[6]+2821735955&4294967295,I=F+(E<<17&4294967295|E>>>15),E=b+(y^I&(F^y))+_[7]+4249261313&4294967295,b=I+(E<<22&4294967295|E>>>10),E=y+(F^b&(I^F))+_[8]+1770035416&4294967295,y=b+(E<<7&4294967295|E>>>25),E=F+(I^y&(b^I))+_[9]+2336552879&4294967295,F=y+(E<<12&4294967295|E>>>20),E=I+(b^F&(y^b))+_[10]+4294925233&4294967295,I=F+(E<<17&4294967295|E>>>15),E=b+(y^I&(F^y))+_[11]+2304563134&4294967295,b=I+(E<<22&4294967295|E>>>10),E=y+(F^b&(I^F))+_[12]+1804603682&4294967295,y=b+(E<<7&4294967295|E>>>25),E=F+(I^y&(b^I))+_[13]+4254626195&4294967295,F=y+(E<<12&4294967295|E>>>20),E=I+(b^F&(y^b))+_[14]+2792965006&4294967295,I=F+(E<<17&4294967295|E>>>15),E=b+(y^I&(F^y))+_[15]+1236535329&4294967295,b=I+(E<<22&4294967295|E>>>10),E=y+(I^F&(b^I))+_[1]+4129170786&4294967295,y=b+(E<<5&4294967295|E>>>27),E=F+(b^I&(y^b))+_[6]+3225465664&4294967295,F=y+(E<<9&4294967295|E>>>23),E=I+(y^b&(F^y))+_[11]+643717713&4294967295,I=F+(E<<14&4294967295|E>>>18),E=b+(F^y&(I^F))+_[0]+3921069994&4294967295,b=I+(E<<20&4294967295|E>>>12),E=y+(I^F&(b^I))+_[5]+3593408605&4294967295,y=b+(E<<5&4294967295|E>>>27),E=F+(b^I&(y^b))+_[10]+38016083&4294967295,F=y+(E<<9&4294967295|E>>>23),E=I+(y^b&(F^y))+_[15]+3634488961&4294967295,I=F+(E<<14&4294967295|E>>>18),E=b+(F^y&(I^F))+_[4]+3889429448&4294967295,b=I+(E<<20&4294967295|E>>>12),E=y+(I^F&(b^I))+_[9]+568446438&4294967295,y=b+(E<<5&4294967295|E>>>27),E=F+(b^I&(y^b))+_[14]+3275163606&4294967295,F=y+(E<<9&4294967295|E>>>23),E=I+(y^b&(F^y))+_[3]+4107603335&4294967295,I=F+(E<<14&4294967295|E>>>18),E=b+(F^y&(I^F))+_[8]+1163531501&4294967295,b=I+(E<<20&4294967295|E>>>12),E=y+(I^F&(b^I))+_[13]+2850285829&4294967295,y=b+(E<<5&4294967295|E>>>27),E=F+(b^I&(y^b))+_[2]+4243563512&4294967295,F=y+(E<<9&4294967295|E>>>23),E=I+(y^b&(F^y))+_[7]+1735328473&4294967295,I=F+(E<<14&4294967295|E>>>18),E=b+(F^y&(I^F))+_[12]+2368359562&4294967295,b=I+(E<<20&4294967295|E>>>12),E=y+(b^I^F)+_[5]+4294588738&4294967295,y=b+(E<<4&4294967295|E>>>28),E=F+(y^b^I)+_[8]+2272392833&4294967295,F=y+(E<<11&4294967295|E>>>21),E=I+(F^y^b)+_[11]+1839030562&4294967295,I=F+(E<<16&4294967295|E>>>16),E=b+(I^F^y)+_[14]+4259657740&4294967295,b=I+(E<<23&4294967295|E>>>9),E=y+(b^I^F)+_[1]+2763975236&4294967295,y=b+(E<<4&4294967295|E>>>28),E=F+(y^b^I)+_[4]+1272893353&4294967295,F=y+(E<<11&4294967295|E>>>21),E=I+(F^y^b)+_[7]+4139469664&4294967295,I=F+(E<<16&4294967295|E>>>16),E=b+(I^F^y)+_[10]+3200236656&4294967295,b=I+(E<<23&4294967295|E>>>9),E=y+(b^I^F)+_[13]+681279174&4294967295,y=b+(E<<4&4294967295|E>>>28),E=F+(y^b^I)+_[0]+3936430074&4294967295,F=y+(E<<11&4294967295|E>>>21),E=I+(F^y^b)+_[3]+3572445317&4294967295,I=F+(E<<16&4294967295|E>>>16),E=b+(I^F^y)+_[6]+76029189&4294967295,b=I+(E<<23&4294967295|E>>>9),E=y+(b^I^F)+_[9]+3654602809&4294967295,y=b+(E<<4&4294967295|E>>>28),E=F+(y^b^I)+_[12]+3873151461&4294967295,F=y+(E<<11&4294967295|E>>>21),E=I+(F^y^b)+_[15]+530742520&4294967295,I=F+(E<<16&4294967295|E>>>16),E=b+(I^F^y)+_[2]+3299628645&4294967295,b=I+(E<<23&4294967295|E>>>9),E=y+(I^(b|~F))+_[0]+4096336452&4294967295,y=b+(E<<6&4294967295|E>>>26),E=F+(b^(y|~I))+_[7]+1126891415&4294967295,F=y+(E<<10&4294967295|E>>>22),E=I+(y^(F|~b))+_[14]+2878612391&4294967295,I=F+(E<<15&4294967295|E>>>17),E=b+(F^(I|~y))+_[5]+4237533241&4294967295,b=I+(E<<21&4294967295|E>>>11),E=y+(I^(b|~F))+_[12]+1700485571&4294967295,y=b+(E<<6&4294967295|E>>>26),E=F+(b^(y|~I))+_[3]+2399980690&4294967295,F=y+(E<<10&4294967295|E>>>22),E=I+(y^(F|~b))+_[10]+4293915773&4294967295,I=F+(E<<15&4294967295|E>>>17),E=b+(F^(I|~y))+_[1]+2240044497&4294967295,b=I+(E<<21&4294967295|E>>>11),E=y+(I^(b|~F))+_[8]+1873313359&4294967295,y=b+(E<<6&4294967295|E>>>26),E=F+(b^(y|~I))+_[15]+4264355552&4294967295,F=y+(E<<10&4294967295|E>>>22),E=I+(y^(F|~b))+_[6]+2734768916&4294967295,I=F+(E<<15&4294967295|E>>>17),E=b+(F^(I|~y))+_[13]+1309151649&4294967295,b=I+(E<<21&4294967295|E>>>11),E=y+(I^(b|~F))+_[4]+4149444226&4294967295,y=b+(E<<6&4294967295|E>>>26),E=F+(b^(y|~I))+_[11]+3174756917&4294967295,F=y+(E<<10&4294967295|E>>>22),E=I+(y^(F|~b))+_[2]+718787259&4294967295,I=F+(E<<15&4294967295|E>>>17),E=b+(F^(I|~y))+_[9]+3951481745&4294967295,w.g[0]=w.g[0]+y&4294967295,w.g[1]=w.g[1]+(I+(E<<21&4294967295|E>>>11))&4294967295,w.g[2]=w.g[2]+I&4294967295,w.g[3]=w.g[3]+F&4294967295}r.prototype.u=function(w,y){y===void 0&&(y=w.length);for(var b=y-this.blockSize,_=this.B,I=this.h,F=0;F<y;){if(I==0)for(;F<=b;)i(this,w,F),F+=this.blockSize;if(typeof w=="string"){for(;F<y;)if(_[I++]=w.charCodeAt(F++),I==this.blockSize){i(this,_),I=0;break}}else for(;F<y;)if(_[I++]=w[F++],I==this.blockSize){i(this,_),I=0;break}}this.h=I,this.o+=y},r.prototype.v=function(){var w=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);w[0]=128;for(var y=1;y<w.length-8;++y)w[y]=0;var b=8*this.o;for(y=w.length-8;y<w.length;++y)w[y]=b&255,b/=256;for(this.u(w),w=Array(16),y=b=0;4>y;++y)for(var _=0;32>_;_+=8)w[b++]=this.g[y]>>>_&255;return w};function s(w,y){var b=l;return Object.prototype.hasOwnProperty.call(b,w)?b[w]:b[w]=y(w)}function a(w,y){this.h=y;for(var b=[],_=!0,I=w.length-1;0<=I;I--){var F=w[I]|0;_&&F==y||(b[I]=F,_=!1)}this.g=b}var l={};function d(w){return-128<=w&&128>w?s(w,function(y){return new a([y|0],0>y?-1:0)}):new a([w|0],0>w?-1:0)}function u(w){if(isNaN(w)||!isFinite(w))return f;if(0>w)return k(u(-w));for(var y=[],b=1,_=0;w>=b;_++)y[_]=w/b|0,b*=4294967296;return new a(y,0)}function m(w,y){if(w.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(w.charAt(0)=="-")return k(m(w.substring(1),y));if(0<=w.indexOf("-"))throw Error('number format error: interior "-" character');for(var b=u(Math.pow(y,8)),_=f,I=0;I<w.length;I+=8){var F=Math.min(8,w.length-I),E=parseInt(w.substring(I,I+F),y);8>F?(F=u(Math.pow(y,F)),_=_.j(F).add(u(E))):(_=_.j(b),_=_.add(u(E)))}return _}var f=d(0),x=d(1),A=d(16777216);n=a.prototype,n.m=function(){if(T(this))return-k(this).m();for(var w=0,y=1,b=0;b<this.g.length;b++){var _=this.i(b);w+=(0<=_?_:4294967296+_)*y,y*=4294967296}return w},n.toString=function(w){if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(S(this))return"0";if(T(this))return"-"+k(this).toString(w);for(var y=u(Math.pow(w,6)),b=this,_="";;){var I=L(b,y).g;b=D(b,I.j(y));var F=((0<b.g.length?b.g[0]:b.h)>>>0).toString(w);if(b=I,S(b))return F+_;for(;6>F.length;)F="0"+F;_=F+_}},n.i=function(w){return 0>w?0:w<this.g.length?this.g[w]:this.h};function S(w){if(w.h!=0)return!1;for(var y=0;y<w.g.length;y++)if(w.g[y]!=0)return!1;return!0}function T(w){return w.h==-1}n.l=function(w){return w=D(this,w),T(w)?-1:S(w)?0:1};function k(w){for(var y=w.g.length,b=[],_=0;_<y;_++)b[_]=~w.g[_];return new a(b,~w.h).add(x)}n.abs=function(){return T(this)?k(this):this},n.add=function(w){for(var y=Math.max(this.g.length,w.g.length),b=[],_=0,I=0;I<=y;I++){var F=_+(this.i(I)&65535)+(w.i(I)&65535),E=(F>>>16)+(this.i(I)>>>16)+(w.i(I)>>>16);_=E>>>16,F&=65535,E&=65535,b[I]=E<<16|F}return new a(b,b[b.length-1]&-2147483648?-1:0)};function D(w,y){return w.add(k(y))}n.j=function(w){if(S(this)||S(w))return f;if(T(this))return T(w)?k(this).j(k(w)):k(k(this).j(w));if(T(w))return k(this.j(k(w)));if(0>this.l(A)&&0>w.l(A))return u(this.m()*w.m());for(var y=this.g.length+w.g.length,b=[],_=0;_<2*y;_++)b[_]=0;for(_=0;_<this.g.length;_++)for(var I=0;I<w.g.length;I++){var F=this.i(_)>>>16,E=this.i(_)&65535,Ee=w.i(I)>>>16,Le=w.i(I)&65535;b[2*_+2*I]+=E*Le,R(b,2*_+2*I),b[2*_+2*I+1]+=F*Le,R(b,2*_+2*I+1),b[2*_+2*I+1]+=E*Ee,R(b,2*_+2*I+1),b[2*_+2*I+2]+=F*Ee,R(b,2*_+2*I+2)}for(_=0;_<y;_++)b[_]=b[2*_+1]<<16|b[2*_];for(_=y;_<2*y;_++)b[_]=0;return new a(b,0)};function R(w,y){for(;(w[y]&65535)!=w[y];)w[y+1]+=w[y]>>>16,w[y]&=65535,y++}function O(w,y){this.g=w,this.h=y}function L(w,y){if(S(y))throw Error("division by zero");if(S(w))return new O(f,f);if(T(w))return y=L(k(w),y),new O(k(y.g),k(y.h));if(T(y))return y=L(w,k(y)),new O(k(y.g),y.h);if(30<w.g.length){if(T(w)||T(y))throw Error("slowDivide_ only works with positive integers.");for(var b=x,_=y;0>=_.l(w);)b=Y(b),_=Y(_);var I=Q(b,1),F=Q(_,1);for(_=Q(_,2),b=Q(b,2);!S(_);){var E=F.add(_);0>=E.l(w)&&(I=I.add(b),F=E),_=Q(_,1),b=Q(b,1)}return y=D(w,I.j(y)),new O(I,y)}for(I=f;0<=w.l(y);){for(b=Math.max(1,Math.floor(w.m()/y.m())),_=Math.ceil(Math.log(b)/Math.LN2),_=48>=_?1:Math.pow(2,_-48),F=u(b),E=F.j(y);T(E)||0<E.l(w);)b-=_,F=u(b),E=F.j(y);S(F)&&(F=x),I=I.add(F),w=D(w,E)}return new O(I,w)}n.A=function(w){return L(this,w).h},n.and=function(w){for(var y=Math.max(this.g.length,w.g.length),b=[],_=0;_<y;_++)b[_]=this.i(_)&w.i(_);return new a(b,this.h&w.h)},n.or=function(w){for(var y=Math.max(this.g.length,w.g.length),b=[],_=0;_<y;_++)b[_]=this.i(_)|w.i(_);return new a(b,this.h|w.h)},n.xor=function(w){for(var y=Math.max(this.g.length,w.g.length),b=[],_=0;_<y;_++)b[_]=this.i(_)^w.i(_);return new a(b,this.h^w.h)};function Y(w){for(var y=w.g.length+1,b=[],_=0;_<y;_++)b[_]=w.i(_)<<1|w.i(_-1)>>>31;return new a(b,w.h)}function Q(w,y){var b=y>>5;y%=32;for(var _=w.g.length-b,I=[],F=0;F<_;F++)I[F]=0<y?w.i(F+b)>>>y|w.i(F+b+1)<<32-y:w.i(F+b);return new a(I,w.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Sl=Yp.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=u,a.fromString=m,Ct=Yp.Integer=a}).apply(typeof Hp<"u"?Hp:typeof self<"u"?self:typeof window<"u"?window:{});var Xs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},kt={};var Cl,Ux,nr,kl,bi,Zs,Dl,Pl,Rl;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,c,h){return o==Array.prototype||o==Object.prototype||(o[c]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Xs=="object"&&Xs];for(var c=0;c<o.length;++c){var h=o[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var r=t(this);function i(o,c){if(c)e:{var h=r;o=o.split(".");for(var g=0;g<o.length-1;g++){var C=o[g];if(!(C in h))break e;h=h[C]}o=o[o.length-1],g=h[o],c=c(g),c!=g&&c!=null&&e(h,o,{configurable:!0,writable:!0,value:c})}}function s(o,c){o instanceof String&&(o+="");var h=0,g=!1,C={next:function(){if(!g&&h<o.length){var N=h++;return{value:c(N,o[N]),done:!1}}return g=!0,{done:!0,value:void 0}}};return C[Symbol.iterator]=function(){return C},C}i("Array.prototype.values",function(o){return o||function(){return s(this,function(c,h){return h})}});var a=a||{},l=this||self;function d(o){var c=typeof o;return c=c!="object"?c:o?Array.isArray(o)?"array":c:"null",c=="array"||c=="object"&&typeof o.length=="number"}function u(o){var c=typeof o;return c=="object"&&o!=null||c=="function"}function m(o,c,h){return o.call.apply(o.bind,arguments)}function f(o,c,h){if(!o)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var C=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(C,g),o.apply(c,C)}}return function(){return o.apply(c,arguments)}}function x(o,c,h){return x=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?m:f,x.apply(null,arguments)}function A(o,c){var h=Array.prototype.slice.call(arguments,1);return function(){var g=h.slice();return g.push.apply(g,arguments),o.apply(this,g)}}function S(o,c){function h(){}h.prototype=c.prototype,o.aa=c.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(g,C,N){for(var B=Array(arguments.length-2),he=2;he<arguments.length;he++)B[he-2]=arguments[he];return c.prototype[C].apply(g,B)}}function T(o){let c=o.length;if(0<c){let h=Array(c);for(let g=0;g<c;g++)h[g]=o[g];return h}return[]}function k(o,c){for(let h=1;h<arguments.length;h++){let g=arguments[h];if(d(g)){let C=o.length||0,N=g.length||0;o.length=C+N;for(let B=0;B<N;B++)o[C+B]=g[B]}else o.push(g)}}class D{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function R(o){return/^[\s\xa0]*$/.test(o)}function O(){var o=l.navigator;return o&&(o=o.userAgent)?o:""}function L(o){return L[" "](o),o}L[" "]=function(){};var Y=O().indexOf("Gecko")!=-1&&!(O().toLowerCase().indexOf("webkit")!=-1&&O().indexOf("Edge")==-1)&&!(O().indexOf("Trident")!=-1||O().indexOf("MSIE")!=-1)&&O().indexOf("Edge")==-1;function Q(o,c,h){for(let g in o)c.call(h,o[g],g,o)}function w(o,c){for(let h in o)c.call(void 0,o[h],h,o)}function y(o){let c={};for(let h in o)c[h]=o[h];return c}let b="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _(o,c){let h,g;for(let C=1;C<arguments.length;C++){g=arguments[C];for(h in g)o[h]=g[h];for(let N=0;N<b.length;N++)h=b[N],Object.prototype.hasOwnProperty.call(g,h)&&(o[h]=g[h])}}function I(o){var c=1;o=o.split(":");let h=[];for(;0<c&&o.length;)h.push(o.shift()),c--;return o.length&&h.push(o.join(":")),h}function F(o){l.setTimeout(()=>{throw o},0)}function E(){var o=Te;let c=null;return o.g&&(c=o.g,o.g=o.g.next,o.g||(o.h=null),c.next=null),c}class Ee{constructor(){this.h=this.g=null}add(c,h){let g=Le.get();g.set(c,h),this.h?this.h.next=g:this.g=g,this.h=g}}var Le=new D(()=>new wt,o=>o.reset());class wt{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let P,de=!1,Te=new Ee,Re=()=>{let o=l.Promise.resolve(void 0);P=()=>{o.then(Ye)}};var Ye=()=>{for(var o;o=E();){try{o.h.call(o.g)}catch(h){F(h)}var c=Le;c.j(o),100>c.h&&(c.h++,o.next=c.g,c.g=o)}de=!1};function Se(){this.s=this.s,this.C=this.C}Se.prototype.s=!1,Se.prototype.ma=function(){this.s||(this.s=!0,this.N())},Se.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function xe(o,c){this.type=o,this.g=this.target=c,this.defaultPrevented=!1}xe.prototype.h=function(){this.defaultPrevented=!0};var oe=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var o=!1,c=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let h=()=>{};l.addEventListener("test",h,c),l.removeEventListener("test",h,c)}catch{}return o})();function Qe(o,c){if(xe.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,g=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=c,c=o.relatedTarget){if(Y){e:{try{L(c.nodeName);var C=!0;break e}catch{}C=!1}C||(c=null)}}else h=="mouseover"?c=o.fromElement:h=="mouseout"&&(c=o.toElement);this.relatedTarget=c,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:nb[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&Qe.aa.h.call(this)}}S(Qe,xe);var nb={2:"touch",3:"pen",4:"mouse"};Qe.prototype.h=function(){Qe.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Or="closure_listenable_"+(1e6*Math.random()|0),rb=0;function ib(o,c,h,g,C){this.listener=o,this.proxy=null,this.src=c,this.type=h,this.capture=!!g,this.ha=C,this.key=++rb,this.da=this.fa=!1}function Gi(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Wi(o){this.src=o,this.g={},this.h=0}Wi.prototype.add=function(o,c,h,g,C){var N=o.toString();o=this.g[N],o||(o=this.g[N]=[],this.h++);var B=ia(o,c,g,C);return-1<B?(c=o[B],h||(c.fa=!1)):(c=new ib(c,this.src,N,!!g,C),c.fa=h,o.push(c)),c};function ra(o,c){var h=c.type;if(h in o.g){var g=o.g[h],C=Array.prototype.indexOf.call(g,c,void 0),N;(N=0<=C)&&Array.prototype.splice.call(g,C,1),N&&(Gi(c),o.g[h].length==0&&(delete o.g[h],o.h--))}}function ia(o,c,h,g){for(var C=0;C<o.length;++C){var N=o[C];if(!N.da&&N.listener==c&&N.capture==!!h&&N.ha==g)return C}return-1}var sa="closure_lm_"+(1e6*Math.random()|0),oa={};function bu(o,c,h,g,C){if(g&&g.once)return yu(o,c,h,g,C);if(Array.isArray(c)){for(var N=0;N<c.length;N++)bu(o,c[N],h,g,C);return null}return h=da(h),o&&o[Or]?o.K(c,h,u(g)?!!g.capture:!!g,C):vu(o,c,h,!1,g,C)}function vu(o,c,h,g,C,N){if(!c)throw Error("Invalid event type");var B=u(C)?!!C.capture:!!C,he=la(o);if(he||(o[sa]=he=new Wi(o)),h=he.add(c,h,g,B,N),h.proxy)return h;if(g=sb(),h.proxy=g,g.src=o,g.listener=h,o.addEventListener)oe||(C=B),C===void 0&&(C=!1),o.addEventListener(c.toString(),g,C);else if(o.attachEvent)o.attachEvent(Eu(c.toString()),g);else if(o.addListener&&o.removeListener)o.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return h}function sb(){function o(h){return c.call(o.src,o.listener,h)}let c=ob;return o}function yu(o,c,h,g,C){if(Array.isArray(c)){for(var N=0;N<c.length;N++)yu(o,c[N],h,g,C);return null}return h=da(h),o&&o[Or]?o.L(c,h,u(g)?!!g.capture:!!g,C):vu(o,c,h,!0,g,C)}function xu(o,c,h,g,C){if(Array.isArray(c))for(var N=0;N<c.length;N++)xu(o,c[N],h,g,C);else g=u(g)?!!g.capture:!!g,h=da(h),o&&o[Or]?(o=o.i,c=String(c).toString(),c in o.g&&(N=o.g[c],h=ia(N,h,g,C),-1<h&&(Gi(N[h]),Array.prototype.splice.call(N,h,1),N.length==0&&(delete o.g[c],o.h--)))):o&&(o=la(o))&&(c=o.g[c.toString()],o=-1,c&&(o=ia(c,h,g,C)),(h=-1<o?c[o]:null)&&aa(h))}function aa(o){if(typeof o!="number"&&o&&!o.da){var c=o.src;if(c&&c[Or])ra(c.i,o);else{var h=o.type,g=o.proxy;c.removeEventListener?c.removeEventListener(h,g,o.capture):c.detachEvent?c.detachEvent(Eu(h),g):c.addListener&&c.removeListener&&c.removeListener(g),(h=la(c))?(ra(h,o),h.h==0&&(h.src=null,c[sa]=null)):Gi(o)}}}function Eu(o){return o in oa?oa[o]:oa[o]="on"+o}function ob(o,c){if(o.da)o=!0;else{c=new Qe(c,this);var h=o.listener,g=o.ha||o.src;o.fa&&aa(o),o=h.call(g,c)}return o}function la(o){return o=o[sa],o instanceof Wi?o:null}var ca="__closure_events_fn_"+(1e9*Math.random()>>>0);function da(o){return typeof o=="function"?o:(o[ca]||(o[ca]=function(c){return o.handleEvent(c)}),o[ca])}function $e(){Se.call(this),this.i=new Wi(this),this.M=this,this.F=null}S($e,Se),$e.prototype[Or]=!0,$e.prototype.removeEventListener=function(o,c,h,g){xu(this,o,c,h,g)};function Ge(o,c){var h,g=o.F;if(g)for(h=[];g;g=g.F)h.push(g);if(o=o.M,g=c.type||c,typeof c=="string")c=new xe(c,o);else if(c instanceof xe)c.target=c.target||o;else{var C=c;c=new xe(g,o),_(c,C)}if(C=!0,h)for(var N=h.length-1;0<=N;N--){var B=c.g=h[N];C=Ki(B,g,!0,c)&&C}if(B=c.g=o,C=Ki(B,g,!0,c)&&C,C=Ki(B,g,!1,c)&&C,h)for(N=0;N<h.length;N++)B=c.g=h[N],C=Ki(B,g,!1,c)&&C}$e.prototype.N=function(){if($e.aa.N.call(this),this.i){var o=this.i,c;for(c in o.g){for(var h=o.g[c],g=0;g<h.length;g++)Gi(h[g]);delete o.g[c],o.h--}}this.F=null},$e.prototype.K=function(o,c,h,g){return this.i.add(String(o),c,!1,h,g)},$e.prototype.L=function(o,c,h,g){return this.i.add(String(o),c,!0,h,g)};function Ki(o,c,h,g){if(c=o.i.g[String(c)],!c)return!0;c=c.concat();for(var C=!0,N=0;N<c.length;++N){var B=c[N];if(B&&!B.da&&B.capture==h){var he=B.listener,Ne=B.ha||B.src;B.fa&&ra(o.i,B),C=he.call(Ne,g)!==!1&&C}}return C&&!g.defaultPrevented}function wu(o,c,h){if(typeof o=="function")h&&(o=x(o,h));else if(o&&typeof o.handleEvent=="function")o=x(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(o,c||0)}function _u(o){o.g=wu(()=>{o.g=null,o.i&&(o.i=!1,_u(o))},o.l);let c=o.h;o.h=null,o.m.apply(null,c)}class ab extends Se{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:_u(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Vr(o){Se.call(this),this.h=o,this.g={}}S(Vr,Se);var Iu=[];function Fu(o){Q(o.g,function(c,h){this.g.hasOwnProperty(h)&&aa(c)},o),o.g={}}Vr.prototype.N=function(){Vr.aa.N.call(this),Fu(this)},Vr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ua=l.JSON.stringify,lb=l.JSON.parse,cb=class{stringify(o){return l.JSON.stringify(o,void 0)}parse(o){return l.JSON.parse(o,void 0)}};function ha(){}ha.prototype.h=null;function Au(o){return o.h||(o.h=o.i())}function Tu(){}var Lr={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function pa(){xe.call(this,"d")}S(pa,xe);function fa(){xe.call(this,"c")}S(fa,xe);var fn={},Su=null;function Hi(){return Su=Su||new $e}fn.La="serverreachability";function Cu(o){xe.call(this,fn.La,o)}S(Cu,xe);function $r(o){let c=Hi();Ge(c,new Cu(c))}fn.STAT_EVENT="statevent";function ku(o,c){xe.call(this,fn.STAT_EVENT,o),this.stat=c}S(ku,xe);function We(o){let c=Hi();Ge(c,new ku(c,o))}fn.Ma="timingevent";function Du(o,c){xe.call(this,fn.Ma,o),this.size=c}S(Du,xe);function Mr(o,c){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){o()},c)}function Br(){this.g=!0}Br.prototype.xa=function(){this.g=!1};function db(o,c,h,g,C,N){o.info(function(){if(o.g)if(N)for(var B="",he=N.split("&"),Ne=0;Ne<he.length;Ne++){var ae=he[Ne].split("=");if(1<ae.length){var Me=ae[0];ae=ae[1];var Be=Me.split("_");B=2<=Be.length&&Be[1]=="type"?B+(Me+"="+ae+"&"):B+(Me+"=redacted&")}}else B=null;else B=N;return"XMLHTTP REQ ("+g+") [attempt "+C+"]: "+c+`
`+h+`
`+B})}function ub(o,c,h,g,C,N,B){o.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+C+"]: "+c+`
`+h+`
`+N+" "+B})}function Hn(o,c,h,g){o.info(function(){return"XMLHTTP TEXT ("+c+"): "+pb(o,h)+(g?" "+g:"")})}function hb(o,c){o.info(function(){return"TIMEOUT: "+c})}Br.prototype.info=function(){};function pb(o,c){if(!o.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var g=h[o];if(!(2>g.length)){var C=g[1];if(Array.isArray(C)&&!(1>C.length)){var N=C[0];if(N!="noop"&&N!="stop"&&N!="close")for(var B=1;B<C.length;B++)C[B]=""}}}}return ua(h)}catch{return c}}var Yi={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Pu={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ma;function Qi(){}S(Qi,ha),Qi.prototype.g=function(){return new XMLHttpRequest},Qi.prototype.i=function(){return{}},ma=new Qi;function Bt(o,c,h,g){this.j=o,this.i=c,this.l=h,this.R=g||1,this.U=new Vr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Ru}function Ru(){this.i=null,this.g="",this.h=!1}var Nu={},ga={};function ba(o,c,h){o.L=1,o.v=es(_t(c)),o.m=h,o.P=!0,Ou(o,null)}function Ou(o,c){o.F=Date.now(),Ji(o),o.A=_t(o.v);var h=o.A,g=o.R;Array.isArray(g)||(g=[String(g)]),Yu(h.i,"t",g),o.C=0,h=o.j.J,o.h=new Ru,o.g=ph(o.j,h?c:null,!o.m),0<o.O&&(o.M=new ab(x(o.Y,o,o.g),o.O)),c=o.U,h=o.g,g=o.ca;var C="readystatechange";Array.isArray(C)||(C&&(Iu[0]=C.toString()),C=Iu);for(var N=0;N<C.length;N++){var B=bu(h,C[N],g||c.handleEvent,!1,c.h||c);if(!B)break;c.g[B.key]=B}c=o.H?y(o.H):{},o.m?(o.u||(o.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,c)):(o.u="GET",o.g.ea(o.A,o.u,null,c)),$r(),db(o.i,o.u,o.A,o.l,o.R,o.m)}Bt.prototype.ca=function(o){o=o.target;let c=this.M;c&&It(o)==3?c.j():this.Y(o)},Bt.prototype.Y=function(o){try{if(o==this.g)e:{let Be=It(this.g);var c=this.g.Ba();let Jn=this.g.Z();if(!(3>Be)&&(Be!=3||this.g&&(this.h.h||this.g.oa()||nh(this.g)))){this.J||Be!=4||c==7||(c==8||0>=Jn?$r(3):$r(2)),va(this);var h=this.g.Z();this.X=h;t:if(Vu(this)){var g=nh(this.g);o="";var C=g.length,N=It(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){mn(this),Ur(this);var B="";break t}this.h.i=new l.TextDecoder}for(c=0;c<C;c++)this.h.h=!0,o+=this.h.i.decode(g[c],{stream:!(N&&c==C-1)});g.length=0,this.h.g+=o,this.C=0,B=this.h.g}else B=this.g.oa();if(this.o=h==200,ub(this.i,this.u,this.A,this.l,this.R,Be,h),this.o){if(this.T&&!this.K){t:{if(this.g){var he,Ne=this.g;if((he=Ne.g?Ne.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!R(he)){var ae=he;break t}}ae=null}if(h=ae)Hn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,ya(this,h);else{this.o=!1,this.s=3,We(12),mn(this),Ur(this);break e}}if(this.P){h=!0;let at;for(;!this.J&&this.C<B.length;)if(at=fb(this,B),at==ga){Be==4&&(this.s=4,We(14),h=!1),Hn(this.i,this.l,null,"[Incomplete Response]");break}else if(at==Nu){this.s=4,We(15),Hn(this.i,this.l,B,"[Invalid Chunk]"),h=!1;break}else Hn(this.i,this.l,at,null),ya(this,at);if(Vu(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Be!=4||B.length!=0||this.h.h||(this.s=1,We(16),h=!1),this.o=this.o&&h,!h)Hn(this.i,this.l,B,"[Invalid Chunked Response]"),mn(this),Ur(this);else if(0<B.length&&!this.W){this.W=!0;var Me=this.j;Me.g==this&&Me.ba&&!Me.M&&(Me.j.info("Great, no buffering proxy detected. Bytes received: "+B.length),Fa(Me),Me.M=!0,We(11))}}else Hn(this.i,this.l,B,null),ya(this,B);Be==4&&mn(this),this.o&&!this.J&&(Be==4?ch(this.j,this):(this.o=!1,Ji(this)))}else Db(this.g),h==400&&0<B.indexOf("Unknown SID")?(this.s=3,We(12)):(this.s=0,We(13)),mn(this),Ur(this)}}}catch{}finally{}};function Vu(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function fb(o,c){var h=o.C,g=c.indexOf(`
`,h);return g==-1?ga:(h=Number(c.substring(h,g)),isNaN(h)?Nu:(g+=1,g+h>c.length?ga:(c=c.slice(g,g+h),o.C=g+h,c)))}Bt.prototype.cancel=function(){this.J=!0,mn(this)};function Ji(o){o.S=Date.now()+o.I,Lu(o,o.I)}function Lu(o,c){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Mr(x(o.ba,o),c)}function va(o){o.B&&(l.clearTimeout(o.B),o.B=null)}Bt.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(hb(this.i,this.A),this.L!=2&&($r(),We(17)),mn(this),this.s=2,Ur(this)):Lu(this,this.S-o)};function Ur(o){o.j.G==0||o.J||ch(o.j,o)}function mn(o){va(o);var c=o.M;c&&typeof c.ma=="function"&&c.ma(),o.M=null,Fu(o.U),o.g&&(c=o.g,o.g=null,c.abort(),c.ma())}function ya(o,c){try{var h=o.j;if(h.G!=0&&(h.g==o||xa(h.h,o))){if(!o.K&&xa(h.h,o)&&h.G==3){try{var g=h.Da.g.parse(c)}catch{g=null}if(Array.isArray(g)&&g.length==3){var C=g;if(C[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)ss(h),rs(h);else break e;Ia(h),We(18)}}else h.za=C[1],0<h.za-h.T&&37500>C[2]&&h.F&&h.v==0&&!h.C&&(h.C=Mr(x(h.Za,h),6e3));if(1>=Bu(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else bn(h,11)}else if((o.K||h.g==o)&&ss(h),!R(c))for(C=h.Da.g.parse(c),c=0;c<C.length;c++){let ae=C[c];if(h.T=ae[0],ae=ae[1],h.G==2)if(ae[0]=="c"){h.K=ae[1],h.ia=ae[2];let Me=ae[3];Me!=null&&(h.la=Me,h.j.info("VER="+h.la));let Be=ae[4];Be!=null&&(h.Aa=Be,h.j.info("SVER="+h.Aa));let Jn=ae[5];Jn!=null&&typeof Jn=="number"&&0<Jn&&(g=1.5*Jn,h.L=g,h.j.info("backChannelRequestTimeoutMs_="+g)),g=h;let at=o.g;if(at){let as=at.g?at.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(as){var N=g.h;N.g||as.indexOf("spdy")==-1&&as.indexOf("quic")==-1&&as.indexOf("h2")==-1||(N.j=N.l,N.g=new Set,N.h&&(Ea(N,N.h),N.h=null))}if(g.D){let Aa=at.g?at.g.getResponseHeader("X-HTTP-Session-Id"):null;Aa&&(g.ya=Aa,pe(g.I,g.D,Aa))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),g=h;var B=o;if(g.qa=hh(g,g.J?g.ia:null,g.W),B.K){Uu(g.h,B);var he=B,Ne=g.L;Ne&&(he.I=Ne),he.B&&(va(he),Ji(he)),g.g=B}else ah(g);0<h.i.length&&is(h)}else ae[0]!="stop"&&ae[0]!="close"||bn(h,7);else h.G==3&&(ae[0]=="stop"||ae[0]=="close"?ae[0]=="stop"?bn(h,7):_a(h):ae[0]!="noop"&&h.l&&h.l.ta(ae),h.v=0)}}$r(4)}catch{}}var mb=class{constructor(o,c){this.g=o,this.map=c}};function $u(o){this.l=o||10,l.PerformanceNavigationTiming?(o=l.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Mu(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Bu(o){return o.h?1:o.g?o.g.size:0}function xa(o,c){return o.h?o.h==c:o.g?o.g.has(c):!1}function Ea(o,c){o.g?o.g.add(c):o.h=c}function Uu(o,c){o.h&&o.h==c?o.h=null:o.g&&o.g.has(c)&&o.g.delete(c)}$u.prototype.cancel=function(){if(this.i=ju(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function ju(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let c=o.i;for(let h of o.g.values())c=c.concat(h.D);return c}return T(o.i)}function gb(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(d(o)){for(var c=[],h=o.length,g=0;g<h;g++)c.push(o[g]);return c}c=[],h=0;for(g in o)c[h++]=o[g];return c}function bb(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(d(o)||typeof o=="string"){var c=[];o=o.length;for(var h=0;h<o;h++)c.push(h);return c}c=[],h=0;for(let g in o)c[h++]=g;return c}}}function qu(o,c){if(o.forEach&&typeof o.forEach=="function")o.forEach(c,void 0);else if(d(o)||typeof o=="string")Array.prototype.forEach.call(o,c,void 0);else for(var h=bb(o),g=gb(o),C=g.length,N=0;N<C;N++)c.call(void 0,g[N],h&&h[N],o)}var zu=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function vb(o,c){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var g=o[h].indexOf("="),C=null;if(0<=g){var N=o[h].substring(0,g);C=o[h].substring(g+1)}else N=o[h];c(N,C?decodeURIComponent(C.replace(/\+/g," ")):"")}}}function gn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof gn){this.h=o.h,Xi(this,o.j),this.o=o.o,this.g=o.g,Zi(this,o.s),this.l=o.l;var c=o.i,h=new zr;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),Gu(this,h),this.m=o.m}else o&&(c=String(o).match(zu))?(this.h=!1,Xi(this,c[1]||"",!0),this.o=jr(c[2]||""),this.g=jr(c[3]||"",!0),Zi(this,c[4]),this.l=jr(c[5]||"",!0),Gu(this,c[6]||"",!0),this.m=jr(c[7]||"")):(this.h=!1,this.i=new zr(null,this.h))}gn.prototype.toString=function(){var o=[],c=this.j;c&&o.push(qr(c,Wu,!0),":");var h=this.g;return(h||c=="file")&&(o.push("//"),(c=this.o)&&o.push(qr(c,Wu,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(qr(h,h.charAt(0)=="/"?Eb:xb,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",qr(h,_b)),o.join("")};function _t(o){return new gn(o)}function Xi(o,c,h){o.j=h?jr(c,!0):c,o.j&&(o.j=o.j.replace(/:$/,""))}function Zi(o,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);o.s=c}else o.s=null}function Gu(o,c,h){c instanceof zr?(o.i=c,Ib(o.i,o.h)):(h||(c=qr(c,wb)),o.i=new zr(c,o.h))}function pe(o,c,h){o.i.set(c,h)}function es(o){return pe(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function jr(o,c){return o?c?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function qr(o,c,h){return typeof o=="string"?(o=encodeURI(o).replace(c,yb),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function yb(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Wu=/[#\/\?@]/g,xb=/[#\?:]/g,Eb=/[#\?]/g,wb=/[#\?@]/g,_b=/#/g;function zr(o,c){this.h=this.g=null,this.i=o||null,this.j=!!c}function Ut(o){o.g||(o.g=new Map,o.h=0,o.i&&vb(o.i,function(c,h){o.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}n=zr.prototype,n.add=function(o,c){Ut(this),this.i=null,o=Yn(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(c),this.h+=1,this};function Ku(o,c){Ut(o),c=Yn(o,c),o.g.has(c)&&(o.i=null,o.h-=o.g.get(c).length,o.g.delete(c))}function Hu(o,c){return Ut(o),c=Yn(o,c),o.g.has(c)}n.forEach=function(o,c){Ut(this),this.g.forEach(function(h,g){h.forEach(function(C){o.call(c,C,g,this)},this)},this)},n.na=function(){Ut(this);let o=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let g=0;g<c.length;g++){let C=o[g];for(let N=0;N<C.length;N++)h.push(c[g])}return h},n.V=function(o){Ut(this);let c=[];if(typeof o=="string")Hu(this,o)&&(c=c.concat(this.g.get(Yn(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)c=c.concat(o[h])}return c},n.set=function(o,c){return Ut(this),this.i=null,o=Yn(this,o),Hu(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[c]),this.h+=1,this},n.get=function(o,c){return o?(o=this.V(o),0<o.length?String(o[0]):c):c};function Yu(o,c,h){Ku(o,c),0<h.length&&(o.i=null,o.g.set(Yn(o,c),T(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var g=c[h];let N=encodeURIComponent(String(g)),B=this.V(g);for(g=0;g<B.length;g++){var C=N;B[g]!==""&&(C+="="+encodeURIComponent(String(B[g]))),o.push(C)}}return this.i=o.join("&")};function Yn(o,c){return c=String(c),o.j&&(c=c.toLowerCase()),c}function Ib(o,c){c&&!o.j&&(Ut(o),o.i=null,o.g.forEach(function(h,g){var C=g.toLowerCase();g!=C&&(Ku(this,g),Yu(this,C,h))},o)),o.j=c}function Fb(o,c){let h=new Br;if(l.Image){let g=new Image;g.onload=A(jt,h,"TestLoadImage: loaded",!0,c,g),g.onerror=A(jt,h,"TestLoadImage: error",!1,c,g),g.onabort=A(jt,h,"TestLoadImage: abort",!1,c,g),g.ontimeout=A(jt,h,"TestLoadImage: timeout",!1,c,g),l.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=o}else c(!1)}function Ab(o,c){let h=new Br,g=new AbortController,C=setTimeout(()=>{g.abort(),jt(h,"TestPingServer: timeout",!1,c)},1e4);fetch(o,{signal:g.signal}).then(N=>{clearTimeout(C),N.ok?jt(h,"TestPingServer: ok",!0,c):jt(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(C),jt(h,"TestPingServer: error",!1,c)})}function jt(o,c,h,g,C){try{C&&(C.onload=null,C.onerror=null,C.onabort=null,C.ontimeout=null),g(h)}catch{}}function Tb(){this.g=new cb}function Sb(o,c,h){let g=h||"";try{qu(o,function(C,N){let B=C;u(C)&&(B=ua(C)),c.push(g+N+"="+encodeURIComponent(B))})}catch(C){throw c.push(g+"type="+encodeURIComponent("_badmap")),C}}function Gr(o){this.l=o.Ub||null,this.j=o.eb||!1}S(Gr,ha),Gr.prototype.g=function(){return new ts(this.l,this.j)},Gr.prototype.i=(function(o){return function(){return o}})({});function ts(o,c){$e.call(this),this.D=o,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}S(ts,$e),n=ts.prototype,n.open=function(o,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=c,this.readyState=1,Kr(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(c.body=o),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Wr(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Kr(this)),this.g&&(this.readyState=3,Kr(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Qu(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Qu(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var c=o.value?o.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!o.done}))&&(this.response=this.responseText+=c)}o.done?Wr(this):Kr(this),this.readyState==3&&Qu(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Wr(this))},n.Qa=function(o){this.g&&(this.response=o,Wr(this))},n.ga=function(){this.g&&Wr(this)};function Wr(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Kr(o)}n.setRequestHeader=function(o,c){this.u.append(o,c)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=c.next();return o.join(`\r
`)};function Kr(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(ts.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Ju(o){let c="";return Q(o,function(h,g){c+=g,c+=":",c+=h,c+=`\r
`}),c}function wa(o,c,h){e:{for(g in h){var g=!1;break e}g=!0}g||(h=Ju(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):pe(o,c,h))}function be(o){$e.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}S(be,$e);var Cb=/^https?$/i,kb=["POST","PUT"];n=be.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,c,h,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);c=c?c.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ma.g(),this.v=this.o?Au(this.o):Au(ma),this.g.onreadystatechange=x(this.Ea,this);try{this.B=!0,this.g.open(c,String(o),!0),this.B=!1}catch(N){Xu(this,N);return}if(o=h||"",h=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var C in g)h.set(C,g[C]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let N of g.keys())h.set(N,g.get(N));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(h.keys()).find(N=>N.toLowerCase()=="content-type"),C=l.FormData&&o instanceof l.FormData,!(0<=Array.prototype.indexOf.call(kb,c,void 0))||g||C||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[N,B]of h)this.g.setRequestHeader(N,B);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{th(this),this.u=!0,this.g.send(o),this.u=!1}catch(N){Xu(this,N)}};function Xu(o,c){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=c,o.m=5,Zu(o),ns(o)}function Zu(o){o.A||(o.A=!0,Ge(o,"complete"),Ge(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Ge(this,"complete"),Ge(this,"abort"),ns(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ns(this,!0)),be.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?eh(this):this.bb())},n.bb=function(){eh(this)};function eh(o){if(o.h&&typeof a<"u"&&(!o.v[1]||It(o)!=4||o.Z()!=2)){if(o.u&&It(o)==4)wu(o.Ea,0,o);else if(Ge(o,"readystatechange"),It(o)==4){o.h=!1;try{let B=o.Z();e:switch(B){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var h;if(!(h=c)){var g;if(g=B===0){var C=String(o.D).match(zu)[1]||null;!C&&l.self&&l.self.location&&(C=l.self.location.protocol.slice(0,-1)),g=!Cb.test(C?C.toLowerCase():"")}h=g}if(h)Ge(o,"complete"),Ge(o,"success");else{o.m=6;try{var N=2<It(o)?o.g.statusText:""}catch{N=""}o.l=N+" ["+o.Z()+"]",Zu(o)}}finally{ns(o)}}}}function ns(o,c){if(o.g){th(o);let h=o.g,g=o.v[0]?()=>{}:null;o.g=null,o.v=null,c||Ge(o,"ready");try{h.onreadystatechange=g}catch{}}}function th(o){o.I&&(l.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function It(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<It(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var c=this.g.responseText;return o&&c.indexOf(o)==0&&(c=c.substring(o.length)),lb(c)}};function nh(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Db(o){let c={};o=(o.g&&2<=It(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<o.length;g++){if(R(o[g]))continue;var h=I(o[g]);let C=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let N=c[C]||[];c[C]=N,N.push(h)}w(c,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Hr(o,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||c}function rh(o){this.Aa=0,this.i=[],this.j=new Br,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Hr("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Hr("baseRetryDelayMs",5e3,o),this.cb=Hr("retryDelaySeedMs",1e4,o),this.Wa=Hr("forwardChannelMaxRetries",2,o),this.wa=Hr("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new $u(o&&o.concurrentRequestLimit),this.Da=new Tb,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=rh.prototype,n.la=8,n.G=1,n.connect=function(o,c,h,g){We(0),this.W=o,this.H=c||{},h&&g!==void 0&&(this.H.OSID=h,this.H.OAID=g),this.F=this.X,this.I=hh(this,null,this.W),is(this)};function _a(o){if(ih(o),o.G==3){var c=o.U++,h=_t(o.I);if(pe(h,"SID",o.K),pe(h,"RID",c),pe(h,"TYPE","terminate"),Yr(o,h),c=new Bt(o,o.j,c),c.L=2,c.v=es(_t(h)),h=!1,l.navigator&&l.navigator.sendBeacon)try{h=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&l.Image&&(new Image().src=c.v,h=!0),h||(c.g=ph(c.j,null),c.g.ea(c.v)),c.F=Date.now(),Ji(c)}uh(o)}function rs(o){o.g&&(Fa(o),o.g.cancel(),o.g=null)}function ih(o){rs(o),o.u&&(l.clearTimeout(o.u),o.u=null),ss(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&l.clearTimeout(o.s),o.s=null)}function is(o){if(!Mu(o.h)&&!o.s){o.s=!0;var c=o.Ga;P||Re(),de||(P(),de=!0),Te.add(c,o),o.B=0}}function Pb(o,c){return Bu(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=c.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Mr(x(o.Ga,o,c),dh(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let C=new Bt(this,this.j,o),N=this.o;if(this.S&&(N?(N=y(N),_(N,this.S)):N=this.S),this.m!==null||this.O||(C.H=N,N=null),this.P)e:{for(var c=0,h=0;h<this.i.length;h++){t:{var g=this.i[h];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(c+=g,4096<c){c=h;break e}if(c===4096||h===this.i.length-1){c=h+1;break e}}c=1e3}else c=1e3;c=oh(this,C,c),h=_t(this.I),pe(h,"RID",o),pe(h,"CVER",22),this.D&&pe(h,"X-HTTP-Session-Id",this.D),Yr(this,h),N&&(this.O?c="headers="+encodeURIComponent(String(Ju(N)))+"&"+c:this.m&&wa(h,this.m,N)),Ea(this.h,C),this.Ua&&pe(h,"TYPE","init"),this.P?(pe(h,"$req",c),pe(h,"SID","null"),C.T=!0,ba(C,h,null)):ba(C,h,c),this.G=2}}else this.G==3&&(o?sh(this,o):this.i.length==0||Mu(this.h)||sh(this))};function sh(o,c){var h;c?h=c.l:h=o.U++;let g=_t(o.I);pe(g,"SID",o.K),pe(g,"RID",h),pe(g,"AID",o.T),Yr(o,g),o.m&&o.o&&wa(g,o.m,o.o),h=new Bt(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),c&&(o.i=c.D.concat(o.i)),c=oh(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),Ea(o.h,h),ba(h,g,c)}function Yr(o,c){o.H&&Q(o.H,function(h,g){pe(c,g,h)}),o.l&&qu({},function(h,g){pe(c,g,h)})}function oh(o,c,h){h=Math.min(o.i.length,h);var g=o.l?x(o.l.Na,o.l,o):null;e:{var C=o.i;let N=-1;for(;;){let B=["count="+h];N==-1?0<h?(N=C[0].g,B.push("ofs="+N)):N=0:B.push("ofs="+N);let he=!0;for(let Ne=0;Ne<h;Ne++){let ae=C[Ne].g,Me=C[Ne].map;if(ae-=N,0>ae)N=Math.max(0,C[Ne].g-100),he=!1;else try{Sb(Me,B,"req"+ae+"_")}catch{g&&g(Me)}}if(he){g=B.join("&");break e}}}return o=o.i.splice(0,h),c.D=o,g}function ah(o){if(!o.g&&!o.u){o.Y=1;var c=o.Fa;P||Re(),de||(P(),de=!0),Te.add(c,o),o.v=0}}function Ia(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Mr(x(o.Fa,o),dh(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,lh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Mr(x(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,We(10),rs(this),lh(this))};function Fa(o){o.A!=null&&(l.clearTimeout(o.A),o.A=null)}function lh(o){o.g=new Bt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var c=_t(o.qa);pe(c,"RID","rpc"),pe(c,"SID",o.K),pe(c,"AID",o.T),pe(c,"CI",o.F?"0":"1"),!o.F&&o.ja&&pe(c,"TO",o.ja),pe(c,"TYPE","xmlhttp"),Yr(o,c),o.m&&o.o&&wa(c,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=es(_t(c)),h.m=null,h.P=!0,Ou(h,o)}n.Za=function(){this.C!=null&&(this.C=null,rs(this),Ia(this),We(19))};function ss(o){o.C!=null&&(l.clearTimeout(o.C),o.C=null)}function ch(o,c){var h=null;if(o.g==c){ss(o),Fa(o),o.g=null;var g=2}else if(xa(o.h,c))h=c.D,Uu(o.h,c),g=1;else return;if(o.G!=0){if(c.o)if(g==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var C=o.B;g=Hi(),Ge(g,new Du(g,h)),is(o)}else ah(o);else if(C=c.s,C==3||C==0&&0<c.X||!(g==1&&Pb(o,c)||g==2&&Ia(o)))switch(h&&0<h.length&&(c=o.h,c.i=c.i.concat(h)),C){case 1:bn(o,5);break;case 4:bn(o,10);break;case 3:bn(o,6);break;default:bn(o,2)}}}function dh(o,c){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*c}function bn(o,c){if(o.j.info("Error code "+c),c==2){var h=x(o.fb,o),g=o.Xa;let C=!g;g=new gn(g||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Xi(g,"https"),es(g),C?Fb(g.toString(),h):Ab(g.toString(),h)}else We(2);o.G=0,o.l&&o.l.sa(c),uh(o),ih(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),We(2)):(this.j.info("Failed to ping google.com"),We(1))};function uh(o){if(o.G=0,o.ka=[],o.l){let c=ju(o.h);(c.length!=0||o.i.length!=0)&&(k(o.ka,c),k(o.ka,o.i),o.h.i.length=0,T(o.i),o.i.length=0),o.l.ra()}}function hh(o,c,h){var g=h instanceof gn?_t(h):new gn(h);if(g.g!="")c&&(g.g=c+"."+g.g),Zi(g,g.s);else{var C=l.location;g=C.protocol,c=c?c+"."+C.hostname:C.hostname,C=+C.port;var N=new gn(null);g&&Xi(N,g),c&&(N.g=c),C&&Zi(N,C),h&&(N.l=h),g=N}return h=o.D,c=o.ya,h&&c&&pe(g,h,c),pe(g,"VER",o.la),Yr(o,g),g}function ph(o,c,h){if(c&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=o.Ca&&!o.pa?new be(new Gr({eb:h})):new be(o.pa),c.Ha(o.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function fh(){}n=fh.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function os(){}os.prototype.g=function(o,c){return new Je(o,c)};function Je(o,c){$e.call(this),this.g=new rh(c),this.l=o,this.h=c&&c.messageUrlParams||null,o=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(o?o["X-WebChannel-Content-Type"]=c.messageContentType:o={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(o?o["X-WebChannel-Client-Profile"]=c.va:o={"X-WebChannel-Client-Profile":c.va}),this.g.S=o,(o=c&&c.Sb)&&!R(o)&&(this.g.m=o),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!R(c)&&(this.g.D=c,o=this.h,o!==null&&c in o&&(o=this.h,c in o&&delete o[c])),this.j=new Qn(this)}S(Je,$e),Je.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Je.prototype.close=function(){_a(this.g)},Je.prototype.o=function(o){var c=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=ua(o),o=h);c.i.push(new mb(c.Ya++,o)),c.G==3&&is(c)},Je.prototype.N=function(){this.g.l=null,delete this.j,_a(this.g),delete this.g,Je.aa.N.call(this)};function mh(o){pa.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var c=o.__sm__;if(c){e:{for(let h in c){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,c=c!==null&&o in c?c[o]:void 0),this.data=c}else this.data=o}S(mh,pa);function gh(){fa.call(this),this.status=1}S(gh,fa);function Qn(o){this.g=o}S(Qn,fh),Qn.prototype.ua=function(){Ge(this.g,"a")},Qn.prototype.ta=function(o){Ge(this.g,new mh(o))},Qn.prototype.sa=function(o){Ge(this.g,new gh)},Qn.prototype.ra=function(){Ge(this.g,"b")},os.prototype.createWebChannel=os.prototype.g,Je.prototype.send=Je.prototype.o,Je.prototype.open=Je.prototype.m,Je.prototype.close=Je.prototype.close,Rl=kt.createWebChannelTransport=function(){return new os},Pl=kt.getStatEventTarget=function(){return Hi()},Dl=kt.Event=fn,Zs=kt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Yi.NO_ERROR=0,Yi.TIMEOUT=8,Yi.HTTP_ERROR=6,bi=kt.ErrorCode=Yi,Pu.COMPLETE="complete",kl=kt.EventType=Pu,Tu.EventType=Lr,Lr.OPEN="a",Lr.CLOSE="b",Lr.ERROR="c",Lr.MESSAGE="d",$e.prototype.listen=$e.prototype.K,nr=kt.WebChannel=Tu,Ux=kt.FetchXmlHttpFactory=Gr,be.prototype.listenOnce=be.prototype.L,be.prototype.getLastError=be.prototype.Ka,be.prototype.getLastErrorCode=be.prototype.Ba,be.prototype.getStatus=be.prototype.Z,be.prototype.getResponseJson=be.prototype.Oa,be.prototype.getResponseText=be.prototype.oa,be.prototype.send=be.prototype.ea,be.prototype.setWithCredentials=be.prototype.Ha,Cl=kt.XhrIo=be}).apply(typeof Xs<"u"?Xs:typeof self<"u"?self:typeof window<"u"?window:{});var Qp="@firebase/firestore",Jp="4.8.0";var De=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};De.UNAUTHENTICATED=new De(null),De.GOOGLE_CREDENTIALS=new De("google-credentials-uid"),De.FIRST_PARTY=new De("first-party-uid"),De.MOCK_USER=new De("mock-user");var Tr="11.10.0";var kn=new zt("@firebase/firestore");function rr(){return kn.logLevel}function j(n,...e){if(kn.logLevel<=te.DEBUG){let t=e.map(Td);kn.debug(`Firestore (${Tr}): ${n}`,...t)}}function Rt(n,...e){if(kn.logLevel<=te.ERROR){let t=e.map(Td);kn.error(`Firestore (${Tr}): ${n}`,...t)}}function nn(n,...e){if(kn.logLevel<=te.WARN){let t=e.map(Td);kn.warn(`Firestore (${Tr}): ${n}`,...t)}}function Td(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function K(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Gf(n,r,t)}function Gf(n,e,t){let r=`FIRESTORE (${Tr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Rt(r),new Error(r)}function ce(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Gf(e,i,r)}function J(n,e){return n}var V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},U=class extends Xe{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var Dt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var oo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Ml=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(De.UNAUTHENTICATED)))}shutdown(){}},Bl=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Ul=class{constructor(e){this.t=e,this.currentUser=De.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ce(this.o===void 0,42304);let r=this.i,i=d=>this.i!==r?(r=this.i,t(d)):Promise.resolve(),s=new Dt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Dt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let d=s;e.enqueueRetryable((async()=>{await d.promise,await i(this.currentUser)}))},l=d=>{j("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=d,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((d=>l(d))),setTimeout((()=>{if(!this.auth){let d=this.t.getImmediate({optional:!0});d?l(d):(j("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Dt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(j("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ce(typeof r.accessToken=="string",31837,{l:r}),new oo(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return ce(e===null||typeof e=="string",2055,{h:e}),new De(e)}},jl=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=De.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},ql=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new jl(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(De.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},ao=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},zl=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ze(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ce(this.o===void 0,3512);let r=s=>{s.error!=null&&j("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,j("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{j("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):j("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new ao(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ce(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new ao(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function jx(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}function Wf(){return new TextEncoder}var _i=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=jx(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function ee(n,e){return n<e?-1:n>e?1:0}function Gl(n,e){let t=0;for(;t<n.length&&t<e.length;){let r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return ee(r,i);{let s=Wf(),a=qx(s.encode(Xp(n,t)),s.encode(Xp(e,t)));return a!==0?a:ee(r,i)}}t+=r>65535?2:1}return ee(n.length,e.length)}function Xp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function qx(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return ee(n[t],e[t]);return ee(n.length,e.length)}function ur(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}var Zp="__name__",lo=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&K(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&K(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return ee(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Gl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Ct.fromString(e.substring(4,e.length-2))}},ge=class n extends lo{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new U(V.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},zx=/^[_a-zA-Z][_a-zA-Z0-9]*$/,tt=class n extends lo{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return zx.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Zp}static keyField(){return new n([Zp])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new U(V.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let l=e[i];if(l==="\\"){if(i+1===e.length)throw new U(V.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let d=e[i+1];if(d!=="\\"&&d!=="."&&d!=="`")throw new U(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=d,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(s(),i++)}if(s(),a)throw new U(V.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var G=class n{constructor(e){this.path=e}static fromPath(e){return new n(ge.fromString(e))}static fromName(e){return new n(ge.fromString(e).popFirst(5))}static empty(){return new n(ge.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ge.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ge.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ge(e.slice()))}};function Kf(n,e,t){if(!t)throw new U(V.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Gx(n,e,t,r){if(e===!0&&r===!0)throw new U(V.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function ef(n){if(!G.isDocumentKey(n))throw new U(V.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function tf(n){if(G.isDocumentKey(n))throw new U(V.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Hf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Bo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":K(12329,{type:typeof n})}function Pt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new U(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Bo(n);throw new U(V.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function Fe(n,e){let t={typeString:n};return e&&(t.value=e),t}function Ni(n,e){if(!Hf(n))throw new U(V.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new U(V.INVALID_ARGUMENT,t);return!0}var nf=-62135596800,rf=1e6,Ae=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*rf);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new U(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new U(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<nf)throw new U(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new U(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/rf}_compareTo(e){return this.seconds===e.seconds?ee(this.nanoseconds,e.nanoseconds):ee(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ni(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-nf;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Ae._jsonSchemaVersion="firestore/timestamp/1.0",Ae._jsonSchema={type:Fe("string",Ae._jsonSchemaVersion),seconds:Fe("number"),nanoseconds:Fe("number")};var X=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Ae(0,0))}static max(){return new n(new Ae(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var Ii=-1,Wl=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Wl.UNKNOWN_ID=-1;function Wx(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=X.fromTimestamp(r===1e9?new Ae(t+1,0):new Ae(t,r));return new Dn(i,G.empty(),e)}function Kx(n){return new Dn(n.readTime,n.key,Ii)}var Dn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(X.min(),G.empty(),Ii)}static max(){return new n(X.max(),G.empty(),Ii)}};function Hx(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=G.comparator(n.documentKey,e.documentKey),t!==0?t:ee(n.largestBatchId,e.largestBatchId))}var Yx="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Kl=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function Sr(n){if(n.code!==V.FAILED_PRECONDITION||n.message!==Yx)throw n;j("LocalStore","Unexpectedly lost primary lease")}var $=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&K(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((l=>{++i,l.next((()=>{++s,a&&s===i&&t()}),(d=>r(d)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),l=0;for(let d=0;d<s;d++){let u=d;t(e[u]).next((m=>{a[u]=m,++l,l===s&&r(a)}),(m=>i(m)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};function Qx(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Cr(n){return n.name==="IndexedDbTransactionError"}var hr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};hr.ue=-1;var Sd=-1;function Uo(n){return n==null}function Fi(n){return n===0&&1/n==-1/0}function Jx(n){return typeof n=="number"&&Number.isInteger(n)&&!Fi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Yf="";function Xx(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=sf(e)),e=Zx(n.get(t),e);return sf(e)}function Zx(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Yf:t+="";break;default:t+=s}}return t}function sf(n){return n+Yf+""}var eE="remoteDocuments",Qf="owner";var Jf="mutationQueues";var Xf="mutations";var Zf="documentMutations",tE="remoteDocumentsV14";var em="remoteDocumentGlobal";var tm="targets";var nm="targetDocuments";var rm="targetGlobal",im="collectionParents";var sm="clientMetadata";var om="bundles";var am="namedQueries";var nE="indexConfiguration";var rE="indexState";var iE="indexEntries";var lm="documentOverlays";var sE="globals";var oE=[Jf,Xf,Zf,eE,tm,Qf,rm,nm,sm,em,im,om,am],KI=[...oE,lm],aE=[Jf,Xf,Zf,tE,tm,Qf,rm,nm,sm,em,im,om,am,lm],lE=aE,cE=[...lE,nE,rE,iE];var HI=[...cE,sE];function of(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function an(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function cm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var ve=class n{constructor(e,t){this.comparator=e,this.root=t||bt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,bt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,bt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ar(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ar(this.root,e,this.comparator,!1)}getReverseIterator(){return new ar(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ar(this.root,e,this.comparator,!0)}},ar=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},bt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw K(43730,{key:this.key,value:this.value});if(this.right.isRed())throw K(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw K(27949);return e+(this.isRed()?0:1)}};bt.EMPTY=null,bt.RED=!0,bt.BLACK=!1;bt.EMPTY=new class{constructor(){this.size=0}get key(){throw K(57766)}get value(){throw K(16141)}get color(){throw K(16727)}get left(){throw K(29726)}get right(){throw K(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new bt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Pe=class n{constructor(e){this.comparator=e,this.data=new ve(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new co(this.data.getIterator())}getIteratorFrom(e){return new co(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},co=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var st=class n{constructor(e){this.fields=e,e.sort(tt.comparator)}static empty(){return new n([])}unionWith(e){let t=new Pe(tt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ur(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};var uo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var qe=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new uo("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ee(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};qe.EMPTY_BYTE_STRING=new qe("");var dE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Nt(n){if(ce(!!n,39018),typeof n=="string"){let e=0,t=dE.exec(n);if(ce(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:me(n.seconds),nanos:me(n.nanos)}}function me(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Ot(n){return typeof n=="string"?qe.fromBase64String(n):qe.fromUint8Array(n)}var dm="server_timestamp",um="__type__",hm="__previous_value__",pm="__local_write_time__";function Cd(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[um])===null||t===void 0?void 0:t.stringValue)===dm}function jo(n){let e=n.mapValue.fields[hm];return Cd(e)?jo(e):e}function Ai(n){let e=Nt(n.mapValue.fields[pm].timestampValue);return new Ae(e.seconds,e.nanos)}var Hl=class{constructor(e,t,r,i,s,a,l,d,u,m){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=d,this.useFetchStreams=u,this.isUsingEmulator=m}},ho="(default)",po=class n{constructor(e,t){this.projectId=e,this.database=t||ho}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===ho}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var kd="__type__",fm="__max__",eo={mapValue:{fields:{__type__:{stringValue:fm}}}},Dd="__vector__",pr="value";function rn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Cd(n)?4:gm(n)?9007199254740991:mm(n)?10:11:K(28295,{value:n})}function xt(n,e){if(n===e)return!0;let t=rn(n);if(t!==rn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Ai(n).isEqual(Ai(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=Nt(i.timestampValue),l=Nt(s.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return Ot(i.bytesValue).isEqual(Ot(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return me(i.geoPointValue.latitude)===me(s.geoPointValue.latitude)&&me(i.geoPointValue.longitude)===me(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return me(i.integerValue)===me(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=me(i.doubleValue),l=me(s.doubleValue);return a===l?Fi(a)===Fi(l):isNaN(a)&&isNaN(l)}return!1})(n,e);case 9:return ur(n.arrayValue.values||[],e.arrayValue.values||[],xt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},l=s.mapValue.fields||{};if(of(a)!==of(l))return!1;for(let d in a)if(a.hasOwnProperty(d)&&(l[d]===void 0||!xt(a[d],l[d])))return!1;return!0})(n,e);default:return K(52216,{left:n})}}function Ti(n,e){return(n.values||[]).find((t=>xt(t,e)))!==void 0}function fr(n,e){if(n===e)return 0;let t=rn(n),r=rn(e);if(t!==r)return ee(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ee(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let l=me(s.integerValue||s.doubleValue),d=me(a.integerValue||a.doubleValue);return l<d?-1:l>d?1:l===d?0:isNaN(l)?isNaN(d)?0:-1:1})(n,e);case 3:return af(n.timestampValue,e.timestampValue);case 4:return af(Ai(n),Ai(e));case 5:return Gl(n.stringValue,e.stringValue);case 6:return(function(s,a){let l=Ot(s),d=Ot(a);return l.compareTo(d)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let l=s.split("/"),d=a.split("/");for(let u=0;u<l.length&&u<d.length;u++){let m=ee(l[u],d[u]);if(m!==0)return m}return ee(l.length,d.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let l=ee(me(s.latitude),me(a.latitude));return l!==0?l:ee(me(s.longitude),me(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return lf(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var l,d,u,m;let f=s.fields||{},x=a.fields||{},A=(l=f[pr])===null||l===void 0?void 0:l.arrayValue,S=(d=x[pr])===null||d===void 0?void 0:d.arrayValue,T=ee(((u=A?.values)===null||u===void 0?void 0:u.length)||0,((m=S?.values)===null||m===void 0?void 0:m.length)||0);return T!==0?T:lf(A,S)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===eo.mapValue&&a===eo.mapValue)return 0;if(s===eo.mapValue)return 1;if(a===eo.mapValue)return-1;let l=s.fields||{},d=Object.keys(l),u=a.fields||{},m=Object.keys(u);d.sort(),m.sort();for(let f=0;f<d.length&&f<m.length;++f){let x=Gl(d[f],m[f]);if(x!==0)return x;let A=fr(l[d[f]],u[m[f]]);if(A!==0)return A}return ee(d.length,m.length)})(n.mapValue,e.mapValue);default:throw K(23264,{le:t})}}function af(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ee(n,e);let t=Nt(n),r=Nt(e),i=ee(t.seconds,r.seconds);return i!==0?i:ee(t.nanos,r.nanos)}function lf(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=fr(t[i],r[i]);if(s)return s}return ee(t.length,r.length)}function mr(n){return Yl(n)}function Yl(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=Nt(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Ot(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return G.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=Yl(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${Yl(t.fields[a])}`;return i+"}"})(n.mapValue):K(61005,{value:n})}function ro(n){switch(rn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=jo(n);return e?16+ro(e):16;case 5:return 2*n.stringValue.length;case 6:return Ot(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+ro(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return an(r.fields,((s,a)=>{i+=s.length+ro(a)})),i})(n.mapValue);default:throw K(13486,{value:n})}}function cf(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Ql(n){return!!n&&"integerValue"in n}function Pd(n){return!!n&&"arrayValue"in n}function df(n){return!!n&&"nullValue"in n}function uf(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function io(n){return!!n&&"mapValue"in n}function mm(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[kd])===null||t===void 0?void 0:t.stringValue)===Dd}function yi(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return an(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=yi(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=yi(n.arrayValue.values[t]);return e}return Object.assign({},n)}function gm(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===fm}var QI={mapValue:{fields:{[kd]:{stringValue:Dd},[pr]:{arrayValue:{}}}}};var et=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!io(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=yi(t)}setAll(e){let t=tt.emptyPath(),r={},i=[];e.forEach(((a,l)=>{if(!t.isImmediateParentOf(l)){let d=this.getFieldsMap(t);this.applyChanges(d,r,i),r={},i=[],t=l.popLast()}a?r[l.lastSegment()]=yi(a):i.push(l.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());io(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return xt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];io(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){an(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(yi(this.value))}};function bm(n){let e=[];return an(n.fields,((t,r)=>{let i=new tt([t]);if(io(r)){let s=bm(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new st(e)}var dt=class n{constructor(e,t,r,i,s,a,l){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=l}static newInvalidDocument(e){return new n(e,0,X.min(),X.min(),X.min(),et.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,X.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,X.min(),X.min(),et.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,X.min(),X.min(),et.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(X.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=et.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=et.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=X.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var gr=class{constructor(e,t){this.position=e,this.inclusive=t}};function hf(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=G.comparator(G.fromName(a.referenceValue),t.key):r=fr(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function pf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!xt(n.position[t],e.position[t]))return!1;return!0}var br=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function uE(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var fo=class{},Ie=class n extends fo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Xl(e,t,r):t==="array-contains"?new tc(e,r):t==="in"?new nc(e,r):t==="not-in"?new rc(e,r):t==="array-contains-any"?new ic(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Zl(e,r):new ec(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(fr(t,this.value)):t!==null&&rn(this.value)===rn(t)&&this.matchesComparison(fr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return K(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},ut=class n extends fo{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return vm(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function vm(n){return n.op==="and"}function ym(n){return hE(n)&&vm(n)}function hE(n){for(let e of n.filters)if(e instanceof ut)return!1;return!0}function Jl(n){if(n instanceof Ie)return n.field.canonicalString()+n.op.toString()+mr(n.value);if(ym(n))return n.filters.map((e=>Jl(e))).join(",");{let e=n.filters.map((t=>Jl(t))).join(",");return`${n.op}(${e})`}}function xm(n,e){return n instanceof Ie?(function(r,i){return i instanceof Ie&&r.op===i.op&&r.field.isEqual(i.field)&&xt(r.value,i.value)})(n,e):n instanceof ut?(function(r,i){return i instanceof ut&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,l)=>s&&xm(a,i.filters[l])),!0):!1})(n,e):void K(19439)}function Em(n){return n instanceof Ie?(function(t){return`${t.field.canonicalString()} ${t.op} ${mr(t.value)}`})(n):n instanceof ut?(function(t){return t.op.toString()+" {"+t.getFilters().map(Em).join(" ,")+"}"})(n):"Filter"}var Xl=class extends Ie{constructor(e,t,r){super(e,t,r),this.key=G.fromName(r.referenceValue)}matches(e){let t=G.comparator(e.key,this.key);return this.matchesComparison(t)}},Zl=class extends Ie{constructor(e,t){super(e,"in",t),this.keys=wm("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},ec=class extends Ie{constructor(e,t){super(e,"not-in",t),this.keys=wm("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function wm(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>G.fromName(r.referenceValue)))}var tc=class extends Ie{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Pd(t)&&Ti(t.arrayValue,this.value)}},nc=class extends Ie{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Ti(this.value.arrayValue,t)}},rc=class extends Ie{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ti(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ti(this.value.arrayValue,t)}},ic=class extends Ie{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Pd(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Ti(this.value.arrayValue,r)))}};var sc=class{constructor(e,t=null,r=[],i=[],s=null,a=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=l,this.Pe=null}};function ff(n,e=null,t=[],r=[],i=null,s=null,a=null){return new sc(n,e,t,r,i,s,a)}function Rd(n){let e=J(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Jl(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Uo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>mr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>mr(r))).join(",")),e.Pe=t}return e.Pe}function Nd(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!uE(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!xm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!pf(n.startAt,e.startAt)&&pf(n.endAt,e.endAt)}function oc(n){return G.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var Pn=class{constructor(e,t=null,r=[],i=[],s=null,a="F",l=null,d=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=l,this.endAt=d,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function pE(n,e,t,r,i,s,a,l){return new Pn(n,e,t,r,i,s,a,l)}function Od(n){return new Pn(n)}function mf(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function _m(n){return n.collectionGroup!==null}function xi(n){let e=J(n);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new Pe(tt.comparator);return a.filters.forEach((d=>{d.getFlattenedFilters().forEach((u=>{u.isInequality()&&(l=l.add(u.field))}))})),l})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new br(s,r))})),t.has(tt.keyField().canonicalString())||e.Te.push(new br(tt.keyField(),r))}return e.Te}function vt(n){let e=J(n);return e.Ie||(e.Ie=fE(e,xi(n))),e.Ie}function fE(n,e){if(n.limitType==="F")return ff(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new br(i.field,s)}));let t=n.endAt?new gr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new gr(n.startAt.position,n.startAt.inclusive):null;return ff(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function ac(n,e){let t=n.filters.concat([e]);return new Pn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function lc(n,e,t){return new Pn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function qo(n,e){return Nd(vt(n),vt(e))&&n.limitType===e.limitType}function Im(n){return`${Rd(vt(n))}|lt:${n.limitType}`}function ir(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Em(i))).join(", ")}]`),Uo(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>mr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>mr(i))).join(",")),`Target(${r})`})(vt(n))}; limitType=${n.limitType})`}function zo(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):G.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of xi(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,l,d){let u=hf(a,l,d);return a.inclusive?u<=0:u<0})(r.startAt,xi(r),i)||r.endAt&&!(function(a,l,d){let u=hf(a,l,d);return a.inclusive?u>=0:u>0})(r.endAt,xi(r),i))})(n,e)}function mE(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Fm(n){return(e,t)=>{let r=!1;for(let i of xi(n)){let s=gE(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function gE(n,e,t){let r=n.field.isKeyField()?G.comparator(e.key,t.key):(function(s,a,l){let d=a.data.field(s),u=l.data.field(s);return d!==null&&u!==null?fr(d,u):K(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return K(19790,{direction:n.dir})}}var Vt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){an(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return cm(this.inner)}size(){return this.innerSize}};var bE=new ve(G.comparator);function Lt(){return bE}var Am=new ve(G.comparator);function vi(...n){let e=Am;for(let t of n)e=e.insert(t.key,t);return e}function Tm(n){let e=Am;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function An(){return Ei()}function Sm(){return Ei()}function Ei(){return new Vt((n=>n.toString()),((n,e)=>n.isEqual(e)))}var vE=new ve(G.comparator),yE=new Pe(G.comparator);function ne(...n){let e=yE;for(let t of n)e=e.add(t);return e}var xE=new Pe(ee);function EE(){return xE}function Vd(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Fi(e)?"-0":e}}function Cm(n){return{integerValue:""+n}}function wE(n,e){return Jx(e)?Cm(e):Vd(n,e)}var vr=class{constructor(){this._=void 0}};function _E(n,e,t){return n instanceof Rn?(function(i,s){let a={fields:{[um]:{stringValue:dm},[pm]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Cd(s)&&(s=jo(s)),s&&(a.fields[hm]=s),{mapValue:a}})(t,e):n instanceof Nn?Dm(n,e):n instanceof On?Pm(n,e):(function(i,s){let a=km(i,s),l=gf(a)+gf(i.Ee);return Ql(a)&&Ql(i.Ee)?Cm(l):Vd(i.serializer,l)})(n,e)}function IE(n,e,t){return n instanceof Nn?Dm(n,e):n instanceof On?Pm(n,e):t}function km(n,e){return n instanceof yr?(function(r){return Ql(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var Rn=class extends vr{},Nn=class extends vr{constructor(e){super(),this.elements=e}};function Dm(n,e){let t=Rm(e);for(let r of n.elements)t.some((i=>xt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var On=class extends vr{constructor(e){super(),this.elements=e}};function Pm(n,e){let t=Rm(e);for(let r of n.elements)t=t.filter((i=>!xt(i,r)));return{arrayValue:{values:t}}}var yr=class extends vr{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function gf(n){return me(n.integerValue||n.doubleValue)}function Rm(n){return Pd(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var cc=class{constructor(e,t){this.field=e,this.transform=t}};function FE(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof Nn&&i instanceof Nn||r instanceof On&&i instanceof On?ur(r.elements,i.elements,xt):r instanceof yr&&i instanceof yr?xt(r.Ee,i.Ee):r instanceof Rn&&i instanceof Rn})(n.transform,e.transform)}var dc=class{constructor(e,t){this.version=e,this.transformResults=t}},ot=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function so(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var xr=class{};function Nm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Er(n.key,ot.none()):new Vn(n.key,n.data,ot.none());{let t=n.data,r=et.empty(),i=new Pe(tt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Et(n.key,r,new st(i.toArray()),ot.none())}}function AE(n,e,t){n instanceof Vn?(function(i,s,a){let l=i.value.clone(),d=vf(i.fieldTransforms,s,a.transformResults);l.setAll(d),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):n instanceof Et?(function(i,s,a){if(!so(i.precondition,s))return void s.convertToUnknownDocument(a.version);let l=vf(i.fieldTransforms,s,a.transformResults),d=s.data;d.setAll(Om(i)),d.setAll(l),s.convertToFoundDocument(a.version,d).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function wi(n,e,t,r){return n instanceof Vn?(function(s,a,l,d){if(!so(s.precondition,a))return l;let u=s.value.clone(),m=yf(s.fieldTransforms,d,a);return u.setAll(m),a.convertToFoundDocument(a.version,u).setHasLocalMutations(),null})(n,e,t,r):n instanceof Et?(function(s,a,l,d){if(!so(s.precondition,a))return l;let u=yf(s.fieldTransforms,d,a),m=a.data;return m.setAll(Om(s)),m.setAll(u),a.convertToFoundDocument(a.version,m).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((f=>f.field)))})(n,e,t,r):(function(s,a,l){return so(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l})(n,e,t)}function TE(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=km(r.transform,i||null);s!=null&&(t===null&&(t=et.empty()),t.set(r.field,s))}return t||null}function bf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&ur(r,i,((s,a)=>FE(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Vn=class extends xr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Et=class extends xr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function Om(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function vf(n,e,t){let r=new Map;ce(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,l=e.data.field(s.field);r.set(s.field,IE(a,l,t[i]))}return r}function yf(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,_E(s,a,e))}return r}var Er=class extends xr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},uc=class extends xr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var hc=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&AE(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=wi(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=wi(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Sm();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,l=this.applyToLocalView(a,s.mutatedFields);l=t.has(i.key)?null:l;let d=Nm(a,l);d!==null&&r.set(i.key,d),a.isValidDocument()||a.convertToNoDocument(X.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ne())}isEqual(e){return this.batchId===e.batchId&&ur(this.mutations,e.mutations,((t,r)=>bf(t,r)))&&ur(this.baseMutations,e.baseMutations,((t,r)=>bf(t,r)))}},pc=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){ce(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=(function(){return vE})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};var fc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var mc=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var we,se;function SE(n){switch(n){case V.OK:return K(64938);case V.CANCELLED:case V.UNKNOWN:case V.DEADLINE_EXCEEDED:case V.RESOURCE_EXHAUSTED:case V.INTERNAL:case V.UNAVAILABLE:case V.UNAUTHENTICATED:return!1;case V.INVALID_ARGUMENT:case V.NOT_FOUND:case V.ALREADY_EXISTS:case V.PERMISSION_DENIED:case V.FAILED_PRECONDITION:case V.ABORTED:case V.OUT_OF_RANGE:case V.UNIMPLEMENTED:case V.DATA_LOSS:return!0;default:return K(15467,{code:n})}}function Vm(n){if(n===void 0)return Rt("GRPC error has no .code"),V.UNKNOWN;switch(n){case we.OK:return V.OK;case we.CANCELLED:return V.CANCELLED;case we.UNKNOWN:return V.UNKNOWN;case we.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case we.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case we.INTERNAL:return V.INTERNAL;case we.UNAVAILABLE:return V.UNAVAILABLE;case we.UNAUTHENTICATED:return V.UNAUTHENTICATED;case we.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case we.NOT_FOUND:return V.NOT_FOUND;case we.ALREADY_EXISTS:return V.ALREADY_EXISTS;case we.PERMISSION_DENIED:return V.PERMISSION_DENIED;case we.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case we.ABORTED:return V.ABORTED;case we.OUT_OF_RANGE:return V.OUT_OF_RANGE;case we.UNIMPLEMENTED:return V.UNIMPLEMENTED;case we.DATA_LOSS:return V.DATA_LOSS;default:return K(39323,{code:n})}}(se=we||(we={}))[se.OK=0]="OK",se[se.CANCELLED=1]="CANCELLED",se[se.UNKNOWN=2]="UNKNOWN",se[se.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",se[se.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",se[se.NOT_FOUND=5]="NOT_FOUND",se[se.ALREADY_EXISTS=6]="ALREADY_EXISTS",se[se.PERMISSION_DENIED=7]="PERMISSION_DENIED",se[se.UNAUTHENTICATED=16]="UNAUTHENTICATED",se[se.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",se[se.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",se[se.ABORTED=10]="ABORTED",se[se.OUT_OF_RANGE=11]="OUT_OF_RANGE",se[se.UNIMPLEMENTED=12]="UNIMPLEMENTED",se[se.INTERNAL=13]="INTERNAL",se[se.UNAVAILABLE=14]="UNAVAILABLE",se[se.DATA_LOSS=15]="DATA_LOSS";var xf=null;var CE=new Ct([4294967295,4294967295],0);function Ef(n){let e=Wf().encode(n),t=new Sl;return t.update(e),new Uint8Array(t.digest())}function wf(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Ct([t,r],0),new Ct([i,s],0)]}var gc=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Tn(`Invalid padding: ${t}`);if(r<0)throw new Tn(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Tn(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Tn(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Ct.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(Ct.fromNumber(r)));return i.compare(CE)===1&&(i=new Ct([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=Ef(e),[r,i]=wf(t);for(let s=0;s<this.hashCount;s++){let a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((l=>a.insert(l))),a}insert(e){if(this.fe===0)return;let t=Ef(e),[r,i]=wf(t);for(let s=0;s<this.hashCount;s++){let a=this.pe(r,i,s);this.we(a)}}we(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Tn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var mo=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,Si.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(X.min(),i,new ve(ee),Lt(),ne())}},Si=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,ne(),ne(),ne())}};var lr=class{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}},go=class{constructor(e,t){this.targetId=e,this.De=t}},bo=class{constructor(e,t,r=qe.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},vo=class{constructor(){this.ve=0,this.Ce=_f(),this.Fe=qe.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ne(),t=ne(),r=ne();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:K(38017,{changeType:s})}})),new Si(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=_f()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,ce(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},bc=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=Lt(),this.je=to(),this.Je=to(),this.He=new ve(ee)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:K(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){let t=e.targetId,r=e.De.count,i=this.st(t);if(i){let s=i.target;if(oc(s))if(r===0){let a=new G(s.path);this.Xe(t,a,dt.newNoDocument(a,X.min()))}else ce(r===1,20013,{expectedCount:r});else{let a=this.ot(t);if(a!==r){let l=this._t(e),d=l?this.ut(l,e,a):1;if(d!==0){this.rt(t);let u=d===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,u)}xf?.ct((function(m,f,x,A,S){var T,k,D,R,O,L;let Y={localCacheCount:m,existenceFilterCount:f.count,databaseId:x.database,projectId:x.projectId},Q=f.unchangedNames;return Q&&(Y.bloomFilter={applied:S===0,hashCount:(T=Q?.hashCount)!==null&&T!==void 0?T:0,bitmapLength:(R=(D=(k=Q?.bits)===null||k===void 0?void 0:k.bitmap)===null||D===void 0?void 0:D.length)!==null&&R!==void 0?R:0,padding:(L=(O=Q?.bits)===null||O===void 0?void 0:O.padding)!==null&&L!==void 0?L:0,mightContain:w=>{var y;return(y=A?.mightContain(w))!==null&&y!==void 0&&y}}),Y})(a,e.De,this.We.lt(),l,d))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,l;try{a=Ot(r).toUint8Array()}catch(d){if(d instanceof uo)return nn("Decoding the base64 bloom filter in existence filter failed ("+d.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw d}try{l=new gc(a,i,s)}catch(d){return nn(d instanceof Tn?"BloomFilter error: ":"Applying bloom filter failed: ",d),null}return l.fe===0?null:l}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){let r=this.We.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.We.lt(),l=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,s,null),i++)})),i}Pt(e){let t=new Map;this.Ge.forEach(((s,a)=>{let l=this.st(a);if(l){if(s.current&&oc(l.target)){let d=new G(l.target.path);this.Tt(d).has(a)||this.It(a,d)||this.Xe(a,d,dt.newNoDocument(d,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=ne();this.Je.forEach(((s,a)=>{let l=!0;a.forEachWhile((d=>{let u=this.st(d);return!u||u.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));let i=new mo(e,t,this.He,this.ze,r);return this.ze=Lt(),this.je=to(),this.Je=to(),this.He=new ve(ee),i}Ze(e,t){if(!this.nt(e))return;let r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new vo,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Pe(ee),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Pe(ee),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||j("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new vo),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function to(){return new ve(G.comparator)}function _f(){return new ve(G.comparator)}var kE={asc:"ASCENDING",desc:"DESCENDING"},DE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},PE={and:"AND",or:"OR"},vc=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function yc(n,e){return n.useProto3Json||Uo(e)?e:{value:e}}function yo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Lm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function RE(n,e){return yo(n,e.toTimestamp())}function yt(n){return ce(!!n,49232),X.fromTimestamp((function(t){let r=Nt(t);return new Ae(r.seconds,r.nanos)})(n))}function Ld(n,e){return xc(n,e).canonicalString()}function xc(n,e){let t=(function(i){return new ge(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function $m(n){let e=ge.fromString(n);return ce(qm(e),10190,{key:e.toString()}),e}function Ec(n,e){return Ld(n.databaseId,e.path)}function Nl(n,e){let t=$m(e);if(t.get(1)!==n.databaseId.projectId)throw new U(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new U(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new G(Bm(t))}function Mm(n,e){return Ld(n.databaseId,e)}function NE(n){let e=$m(n);return e.length===4?ge.emptyPath():Bm(e)}function wc(n){return new ge(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Bm(n){return ce(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function If(n,e,t){return{name:Ec(n,e),fields:t.value.mapValue.fields}}function OE(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:K(39313,{state:u})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(u,m){return u.useProto3Json?(ce(m===void 0||typeof m=="string",58123),qe.fromBase64String(m||"")):(ce(m===void 0||m instanceof Buffer||m instanceof Uint8Array,16193),qe.fromUint8Array(m||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,l=a&&(function(u){let m=u.code===void 0?V.UNKNOWN:Vm(u.code);return new U(m,u.message||"")})(a);t=new bo(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Nl(n,r.document.name),s=yt(r.document.updateTime),a=r.document.createTime?yt(r.document.createTime):X.min(),l=new et({mapValue:{fields:r.document.fields}}),d=dt.newFoundDocument(i,s,a,l),u=r.targetIds||[],m=r.removedTargetIds||[];t=new lr(u,m,d.key,d)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Nl(n,r.document),s=r.readTime?yt(r.readTime):X.min(),a=dt.newNoDocument(i,s),l=r.removedTargetIds||[];t=new lr([],l,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Nl(n,r.document),s=r.removedTargetIds||[];t=new lr([],s,i,null)}else{if(!("filter"in e))return K(11601,{At:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new mc(i,s),l=r.targetId;t=new go(l,a)}}return t}function VE(n,e){let t;if(e instanceof Vn)t={update:If(n,e.key,e.value)};else if(e instanceof Er)t={delete:Ec(n,e.key)};else if(e instanceof Et)t={update:If(n,e.key,e.data),updateMask:GE(e.fieldMask)};else{if(!(e instanceof uc))return K(16599,{Rt:e.type});t={verify:Ec(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let l=a.transform;if(l instanceof Rn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Nn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof On)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof yr)return{fieldPath:a.field.canonicalString(),increment:l.Ee};throw K(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:RE(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:K(27497)})(n,e.precondition)),t}function LE(n,e){return n&&n.length>0?(ce(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?yt(i.updateTime):yt(s);return a.isEqual(X.min())&&(a=yt(s)),new dc(a,i.transformResults||[])})(t,e)))):[]}function $E(n,e){return{documents:[Mm(n,e.path)]}}function ME(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Mm(n,i);let s=(function(u){if(u.length!==0)return jm(ut.create(u,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(u){if(u.length!==0)return u.map((m=>(function(x){return{field:sr(x.field),direction:jE(x.dir)}})(m)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let l=yc(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{Vt:t,parent:i}}function BE(n){let e=NE(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){ce(r===1,65062);let m=t.from[0];m.allDescendants?i=m.collectionId:e=e.child(m.collectionId)}let s=[];t.where&&(s=(function(f){let x=Um(f);return x instanceof ut&&ym(x)?x.getFilters():[x]})(t.where));let a=[];t.orderBy&&(a=(function(f){return f.map((x=>(function(S){return new br(or(S.field),(function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(S.direction))})(x)))})(t.orderBy));let l=null;t.limit&&(l=(function(f){let x;return x=typeof f=="object"?f.value:f,Uo(x)?null:x})(t.limit));let d=null;t.startAt&&(d=(function(f){let x=!!f.before,A=f.values||[];return new gr(A,x)})(t.startAt));let u=null;return t.endAt&&(u=(function(f){let x=!f.before,A=f.values||[];return new gr(A,x)})(t.endAt)),pE(e,i,a,s,l,"F",d,u)}function UE(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return K(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Um(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=or(t.unaryFilter.field);return Ie.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=or(t.unaryFilter.field);return Ie.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=or(t.unaryFilter.field);return Ie.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=or(t.unaryFilter.field);return Ie.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return K(61313);default:return K(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Ie.create(or(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return K(58110);default:return K(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return ut.create(t.compositeFilter.filters.map((r=>Um(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return K(1026)}})(t.compositeFilter.op))})(n):K(30097,{filter:n})}function jE(n){return kE[n]}function qE(n){return DE[n]}function zE(n){return PE[n]}function sr(n){return{fieldPath:n.canonicalString()}}function or(n){return tt.fromServerFormat(n.fieldPath)}function jm(n){return n instanceof Ie?(function(t){if(t.op==="=="){if(uf(t.value))return{unaryFilter:{field:sr(t.field),op:"IS_NAN"}};if(df(t.value))return{unaryFilter:{field:sr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(uf(t.value))return{unaryFilter:{field:sr(t.field),op:"IS_NOT_NAN"}};if(df(t.value))return{unaryFilter:{field:sr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:sr(t.field),op:qE(t.op),value:t.value}}})(n):n instanceof ut?(function(t){let r=t.getFilters().map((i=>jm(i)));return r.length===1?r[0]:{compositeFilter:{op:zE(t.op),filters:r}}})(n):K(54877,{filter:n})}function GE(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function qm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Ci=class n{constructor(e,t,r,i,s=X.min(),a=X.min(),l=qe.EMPTY_BYTE_STRING,d=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=d}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var _c=class{constructor(e){this.gt=e}};function WE(n){let e=BE({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?lc(e,e.limit,"L"):e}var xo=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(me(e.integerValue));else if("doubleValue"in e){let r=me(e.doubleValue);isNaN(r)?this.Ct(t,13):(this.Ct(t,15),Fi(r)?t.Ft(0):t.Ft(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ct(t,20),typeof r=="string"&&(r=Nt(r)),t.Mt(`${r.seconds||""}`),t.Ft(r.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Ot(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ct(t,45),t.Ft(r.latitude||0),t.Ft(r.longitude||0)}else"mapValue"in e?gm(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):mm(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):K(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let r=e.fields||{};this.Ct(t,55);for(let i of Object.keys(r))this.xt(i,t),this.Dt(r[i],t)}Lt(e,t){var r,i;let s=e.fields||{};this.Ct(t,53);let a=pr,l=((i=(r=s[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(me(l)),this.xt(a,t),this.Dt(s[a],t)}qt(e,t){let r=e.values||[];this.Ct(t,50);for(let i of r)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),G.fromName(e).path.forEach((r=>{this.Ct(t,60),this.$t(r,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};xo.Ut=new xo;var Ic=class{constructor(){this.Dn=new Fc}addToCollectionParentIndex(e,t){return this.Dn.add(t),$.resolve()}getCollectionParents(e,t){return $.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return $.resolve()}deleteFieldIndex(e,t){return $.resolve()}deleteAllFieldIndexes(e){return $.resolve()}createTargetIndexes(e,t){return $.resolve()}getDocumentsMatchingTarget(e,t){return $.resolve(null)}getIndexType(e,t){return $.resolve(0)}getFieldIndexes(e,t){return $.resolve([])}getNextCollectionGroupToUpdate(e){return $.resolve(null)}getMinOffset(e,t){return $.resolve(Dn.min())}getMinOffsetFromCollectionGroup(e,t){return $.resolve(Dn.min())}updateCollectionGroup(e,t,r){return $.resolve()}updateIndexEntries(e,t){return $.resolve()}},Fc=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Pe(ge.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Pe(ge.comparator)).toArray()}};var JI=new Uint8Array(0);var Ff={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},zm=41943040,it=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};it.DEFAULT_COLLECTION_PERCENTILE=10,it.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,it.DEFAULT=new it(zm,it.DEFAULT_COLLECTION_PERCENTILE,it.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),it.DISABLED=new it(-1,0,0);var ki=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var Af="LruGarbageCollector",KE=1048576;function Tf([n,e],[t,r]){let i=ee(n,t);return i===0?ee(e,r):i}var Ac=class{constructor(e){this.Tr=e,this.buffer=new Pe(Tf),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();Tf(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Tc=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){j(Af,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Cr(t)?j(Af,"Ignoring IndexedDB error during garbage collection: ",t):await Sr(t)}await this.Rr(3e5)}))}},Sc=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return $.resolve(hr.ue);let r=new Ac(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(j("LruGarbageCollector","Garbage collection skipped; disabled"),$.resolve(Ff)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(j("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Ff):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,l,d,u,m=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((f=>(f>this.params.maximumSequenceNumbersToCollect?(j("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),i=this.params.maximumSequenceNumbersToCollect):i=f,a=Date.now(),this.nthSequenceNumber(e,i)))).next((f=>(r=f,l=Date.now(),this.removeTargets(e,r,t)))).next((f=>(s=f,d=Date.now(),this.removeOrphanedDocuments(e,r)))).next((f=>(u=Date.now(),rr()<=te.DEBUG&&j("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-m}ms
	Determined least recently used ${i} in `+(l-a)+`ms
	Removed ${s} targets in `+(d-l)+`ms
	Removed ${f} documents in `+(u-d)+`ms
Total Duration: ${u-m}ms`),$.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:f}))))}};function HE(n,e){return new Sc(n,e)}var Cc=class{constructor(){this.changes=new Vt((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,dt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?$.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var kc=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Dc=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&wi(r.mutation,i,st.empty(),Ae.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,ne()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=ne()){let i=An();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=vi();return s.forEach(((l,d)=>{a=a.insert(l,d.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=An();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,ne())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,l)=>{t.set(a,l)}))}))}computeViews(e,t,r,i){let s=Lt(),a=Ei(),l=(function(){return Ei()})();return t.forEach(((d,u)=>{let m=r.get(u.key);i.has(u.key)&&(m===void 0||m.mutation instanceof Et)?s=s.insert(u.key,u):m!==void 0?(a.set(u.key,m.mutation.getFieldMask()),wi(m.mutation,u,m.mutation.getFieldMask(),Ae.now())):a.set(u.key,st.empty())})),this.recalculateAndSaveOverlays(e,s).next((d=>(d.forEach(((u,m)=>a.set(u,m))),t.forEach(((u,m)=>{var f;return l.set(u,new kc(m,(f=a.get(u))!==null&&f!==void 0?f:null))})),l)))}recalculateAndSaveOverlays(e,t){let r=Ei(),i=new ve(((a,l)=>a-l)),s=ne();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let l of a)l.keys().forEach((d=>{let u=t.get(d);if(u===null)return;let m=r.get(d)||st.empty();m=l.applyToLocalView(u,m),r.set(d,m);let f=(i.get(l.batchId)||ne()).add(d);i=i.insert(l.batchId,f)}))})).next((()=>{let a=[],l=i.getReverseIterator();for(;l.hasNext();){let d=l.getNext(),u=d.key,m=d.value,f=Sm();m.forEach((x=>{if(!s.has(x)){let A=Nm(t.get(x),r.get(x));A!==null&&f.set(x,A),s=s.add(x)}})),a.push(this.documentOverlayCache.saveOverlays(e,u,f))}return $.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return G.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):_m(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):$.resolve(An()),l=Ii,d=s;return a.next((u=>$.forEach(u,((m,f)=>(l<f.largestBatchId&&(l=f.largestBatchId),s.get(m)?$.resolve():this.remoteDocumentCache.getEntry(e,m).next((x=>{d=d.insert(m,x)}))))).next((()=>this.populateOverlays(e,u,s))).next((()=>this.computeViews(e,d,u,ne()))).next((m=>({batchId:l,changes:Tm(m)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new G(t)).next((r=>{let i=vi();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=vi();return this.indexManager.getCollectionParents(e,s).next((l=>$.forEach(l,(d=>{let u=(function(f,x){return new Pn(x,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)})(t,d.child(s));return this.getDocumentsMatchingCollectionQuery(e,u,r,i).next((m=>{m.forEach(((f,x)=>{a=a.insert(f,x)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((d,u)=>{let m=u.getKey();a.get(m)===null&&(a=a.insert(m,dt.newInvalidDocument(m)))}));let l=vi();return a.forEach(((d,u)=>{let m=s.get(d);m!==void 0&&wi(m.mutation,u,st.empty(),Ae.now()),zo(t,u)&&(l=l.insert(d,u))})),l}))}};var Pc=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return $.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:yt(i.createTime)}})(t)),$.resolve()}getNamedQuery(e,t){return $.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:WE(i.bundledQuery),readTime:yt(i.readTime)}})(t)),$.resolve()}};var Rc=class{constructor(){this.overlays=new ve(G.comparator),this.kr=new Map}getOverlay(e,t){return $.resolve(this.overlays.get(t))}getOverlays(e,t){let r=An();return $.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),$.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),$.resolve()}getOverlaysForCollection(e,t,r){let i=An(),s=t.length+1,a=new G(t.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){let d=l.getNext().value,u=d.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===s&&d.largestBatchId>r&&i.set(d.getKey(),d)}return $.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new ve(((u,m)=>u-m)),a=this.overlays.getIterator();for(;a.hasNext();){let u=a.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>r){let m=s.get(u.largestBatchId);m===null&&(m=An(),s=s.insert(u.largestBatchId,m)),m.set(u.getKey(),u)}}let l=An(),d=s.getIterator();for(;d.hasNext()&&(d.getNext().value.forEach(((u,m)=>l.set(u,m))),!(l.size()>=i)););return $.resolve(l)}wt(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new fc(t,r));let s=this.kr.get(t);s===void 0&&(s=ne(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}};var Nc=class{constructor(){this.sessionToken=qe.EMPTY_BYTE_STRING}getSessionToken(e){return $.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,$.resolve()}};var Di=class{constructor(){this.qr=new Pe(_e.Qr),this.$r=new Pe(_e.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let r=new _e(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new _e(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){let t=new G(new ge([])),r=new _e(t,e),i=new _e(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new G(new ge([])),r=new _e(t,e),i=new _e(t,e+1),s=ne();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new _e(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},_e=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return G.comparator(e.key,t.key)||ee(e.Hr,t.Hr)}static Ur(e,t){return ee(e.Hr,t.Hr)||G.comparator(e.key,t.key)}};var Oc=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Pe(_e.Qr)}checkEmpty(e){return $.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new hc(s,t,r,i);this.mutationQueue.push(a);for(let l of i)this.Yr=this.Yr.add(new _e(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return $.resolve(a)}lookupMutationBatch(e,t){return $.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.Xr(r),s=i<0?0:i;return $.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return $.resolve(this.mutationQueue.length===0?Sd:this.er-1)}getAllMutationBatches(e){return $.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new _e(t,0),i=new _e(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{let l=this.Zr(a.Hr);s.push(l)})),$.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Pe(ee);return t.forEach((i=>{let s=new _e(i,0),a=new _e(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(l=>{r=r.add(l.Hr)}))})),$.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;G.isDocumentKey(s)||(s=s.child(""));let a=new _e(new G(s),0),l=new Pe(ee);return this.Yr.forEachWhile((d=>{let u=d.key.path;return!!r.isPrefixOf(u)&&(u.length===i&&(l=l.add(d.Hr)),!0)}),a),$.resolve(this.ei(l))}ei(e){let t=[];return e.forEach((r=>{let i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){ce(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return $.forEach(t.mutations,(i=>{let s=new _e(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){let r=new _e(t,0),i=this.Yr.firstAfterOrEqual(r);return $.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,$.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Vc=class{constructor(e){this.ni=e,this.docs=(function(){return new ve(G.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return $.resolve(r?r.document.mutableCopy():dt.newInvalidDocument(t))}getEntries(e,t){let r=Lt();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():dt.newInvalidDocument(i))})),$.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=Lt(),a=t.path,l=new G(a.child("__id-9223372036854775808__")),d=this.docs.getIteratorFrom(l);for(;d.hasNext();){let{key:u,value:{document:m}}=d.getNext();if(!a.isPrefixOf(u.path))break;u.path.length>a.length+1||Hx(Kx(m),r)<=0||(i.has(m.key)||zo(t,m))&&(s=s.insert(m.key,m.mutableCopy()))}return $.resolve(s)}getAllFromCollectionGroup(e,t,r,i){K(9500)}ri(e,t){return $.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new Lc(this)}getSize(e){return $.resolve(this.size)}},Lc=class extends Cc{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),$.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var $c=class{constructor(e){this.persistence=e,this.ii=new Vt((t=>Rd(t)),Nd),this.lastRemoteSnapshotVersion=X.min(),this.highestTargetId=0,this.si=0,this.oi=new Di,this.targetCount=0,this._i=ki.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),$.resolve()}getLastRemoteSnapshotVersion(e){return $.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return $.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),$.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),$.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new ki(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,$.resolve()}updateTargetData(e,t){return this.hr(t),$.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,$.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.ii.forEach(((a,l)=>{l.sequenceNumber<=t&&r.get(l.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),$.waitFor(s).next((()=>i))}getTargetCount(e){return $.resolve(this.targetCount)}getTargetData(e,t){let r=this.ii.get(t)||null;return $.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),$.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),$.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),$.resolve()}getMatchingKeysForTargetId(e,t){let r=this.oi.Jr(t);return $.resolve(r)}containsKey(e,t){return $.resolve(this.oi.containsKey(t))}};var Eo=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new hr(0),this.ci=!1,this.ci=!0,this.li=new Nc,this.referenceDelegate=e(this),this.hi=new $c(this),this.indexManager=new Ic,this.remoteDocumentCache=(function(i){return new Vc(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new _c(t),this.Ti=new Pc(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Rc,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new Oc(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){j("MemoryPersistence","Starting transaction:",e);let i=new Mc(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return $.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}},Mc=class extends Kl{constructor(e){super(),this.currentSequenceNumber=e}},Bc=class n{constructor(e){this.persistence=e,this.Ai=new Di,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw K(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),$.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),$.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),$.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return $.forEach(this.mi,(r=>{let i=G.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,X.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return $.or([()=>$.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},wo=class n{constructor(e,t){this.persistence=e,this.gi=new Vt((r=>Xx(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=HE(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return $.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return $.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?$.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((l=>{l||(r++,s.removeEntry(a,X.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),$.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),$.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),$.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),$.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=ro(e.data.value)),t}Sr(e,t,r){return $.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return $.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Uc=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=ne(),i=ne();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};var jc=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var qc=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return kh()?8:Qx(Ce())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new jc;return this.ws(e,t,a).next((l=>{if(s.result=l,this.Rs)return this.Ss(e,t,a,l.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(rr()<=te.DEBUG&&j("QueryEngine","SDK will not create cache indexes for query:",ir(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),$.resolve()):(rr()<=te.DEBUG&&j("QueryEngine","Query:",ir(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(rr()<=te.DEBUG&&j("QueryEngine","The SDK decides to create cache indexes for query:",ir(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,vt(t))):$.resolve())}ps(e,t){if(mf(t))return $.resolve(null);let r=vt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=lc(t,null,"F"),r=vt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=ne(...s);return this.gs.getDocuments(e,a).next((l=>this.indexManager.getMinOffset(e,r).next((d=>{let u=this.bs(t,l);return this.Ds(t,u,a,d.readTime)?this.ps(e,lc(t,null,"F")):this.vs(e,u,t,d)}))))})))))}ys(e,t,r,i){return mf(t)||i.isEqual(X.min())?$.resolve(null):this.gs.getDocuments(e,r).next((s=>{let a=this.bs(t,s);return this.Ds(t,a,r,i)?$.resolve(null):(rr()<=te.DEBUG&&j("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),ir(t)),this.vs(e,a,t,Wx(i,Ii)).next((l=>l)))}))}bs(e,t){let r=new Pe(Fm(e));return t.forEach(((i,s)=>{zo(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return rr()<=te.DEBUG&&j("QueryEngine","Using full collection scan to execute query:",ir(t)),this.gs.getDocumentsMatchingQuery(e,t,Dn.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};var $d="LocalStore",YE=3e8,zc=class{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new ve(ee),this.Ms=new Vt((s=>Rd(s)),Nd),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Dc(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function QE(n,e,t,r){return new zc(n,e,t,r)}async function Gm(n,e){let t=J(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],l=[],d=ne();for(let u of i){a.push(u.batchId);for(let m of u.mutations)d=d.add(m.key)}for(let u of s){l.push(u.batchId);for(let m of u.mutations)d=d.add(m.key)}return t.localDocuments.getDocuments(r,d).next((u=>({Bs:u,removedBatchIds:a,addedBatchIds:l})))}))}))}function JE(n,e){let t=J(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return(function(l,d,u,m){let f=u.batch,x=f.keys(),A=$.resolve();return x.forEach((S=>{A=A.next((()=>m.getEntry(d,S))).next((T=>{let k=u.docVersions.get(S);ce(k!==null,48541),T.version.compareTo(k)<0&&(f.applyToRemoteDocument(T,u),T.isValidDocument()&&(T.setReadTime(u.commitVersion),m.addEntry(T)))}))})),A.next((()=>l.mutationQueue.removeMutationBatch(d,f)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(l){let d=ne();for(let u=0;u<l.mutationResults.length;++u)l.mutationResults[u].transformResults.length>0&&(d=d.add(l.batch.mutations[u].key));return d})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function Wm(n){let e=J(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function XE(n,e){let t=J(n),r=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let l=[];e.targetChanges.forEach(((m,f)=>{let x=i.get(f);if(!x)return;l.push(t.hi.removeMatchingKeys(s,m.removedDocuments,f).next((()=>t.hi.addMatchingKeys(s,m.addedDocuments,f))));let A=x.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(f)!==null?A=A.withResumeToken(qe.EMPTY_BYTE_STRING,X.min()).withLastLimboFreeSnapshotVersion(X.min()):m.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(m.resumeToken,r)),i=i.insert(f,A),(function(T,k,D){return T.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-T.snapshotVersion.toMicroseconds()>=YE?!0:D.addedDocuments.size+D.modifiedDocuments.size+D.removedDocuments.size>0})(x,A,m)&&l.push(t.hi.updateTargetData(s,A))}));let d=Lt(),u=ne();if(e.documentUpdates.forEach((m=>{e.resolvedLimboDocuments.has(m)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(s,m))})),l.push(ZE(s,a,e.documentUpdates).next((m=>{d=m.Ls,u=m.ks}))),!r.isEqual(X.min())){let m=t.hi.getLastRemoteSnapshotVersion(s).next((f=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));l.push(m)}return $.waitFor(l).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,d,u))).next((()=>d))})).then((s=>(t.Fs=i,s)))}function ZE(n,e,t){let r=ne(),i=ne();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=Lt();return t.forEach(((l,d)=>{let u=s.get(l);d.isFoundDocument()!==u.isFoundDocument()&&(i=i.add(l)),d.isNoDocument()&&d.version.isEqual(X.min())?(e.removeEntry(l,d.readTime),a=a.insert(l,d)):!u.isValidDocument()||d.version.compareTo(u.version)>0||d.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(d),a=a.insert(l,d)):j($d,"Ignoring outdated watch update for ",l,". Current version:",u.version," Watch version:",d.version)})),{Ls:a,ks:i}}))}function ew(n,e){let t=J(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=Sd),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function tw(n,e){let t=J(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,$.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new Ci(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function Gc(n,e,t){let r=J(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!Cr(a))throw a;j($d,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function Sf(n,e,t){let r=J(n),i=X.min(),s=ne();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(d,u,m){let f=J(d),x=f.Ms.get(m);return x!==void 0?$.resolve(f.Fs.get(x)):f.hi.getTargetData(u,m)})(r,a,vt(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next((d=>{s=d}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:X.min(),t?s:ne()))).next((l=>(nw(r,mE(e),l),{documents:l,qs:s})))))}function nw(n,e,t){let r=n.xs.get(e)||X.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}var _o=class{constructor(){this.activeTargetIds=EE()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Wc=class{constructor(){this.Fo=new _o,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new _o,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Kc=class{xo(e){}shutdown(){}};var Cf="ConnectivityMonitor",Io=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){j(Cf,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){j(Cf,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var no=null;function Hc(){return no===null?no=(function(){return 268435456+Math.round(2147483648*Math.random())})():no++,"0x"+no.toString(16)}var Ol="RestConnection",rw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Yc=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===ho?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){let a=Hc(),l=this.Go(e,t.toUriEncodedString());j(Ol,`Sending RPC '${e}' ${a}:`,l,r);let d={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(d,i,s);let{host:u}=new URL(l),m=qt(u);return this.jo(e,l,d,r,m).then((f=>(j(Ol,`Received RPC '${e}' ${a}: `,f),f)),(f=>{throw nn(Ol,`RPC '${e}' ${a} failed with error: `,f,"url: ",l,"request:",r),f}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Tr})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){let r=rw[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}};var Qc=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var je="WebChannelConnection",Jc=class extends Yc{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){let a=Hc();return new Promise(((l,d)=>{let u=new Cl;u.setWithCredentials(!0),u.listenOnce(kl.COMPLETE,(()=>{try{switch(u.getLastErrorCode()){case bi.NO_ERROR:let f=u.getResponseJson();j(je,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(f)),l(f);break;case bi.TIMEOUT:j(je,`RPC '${e}' ${a} timed out`),d(new U(V.DEADLINE_EXCEEDED,"Request time out"));break;case bi.HTTP_ERROR:let x=u.getStatus();if(j(je,`RPC '${e}' ${a} failed with status:`,x,"response text:",u.getResponseText()),x>0){let A=u.getResponseJson();Array.isArray(A)&&(A=A[0]);let S=A?.error;if(S&&S.status&&S.message){let T=(function(D){let R=D.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(R)>=0?R:V.UNKNOWN})(S.status);d(new U(T,S.message))}else d(new U(V.UNKNOWN,"Server responded with status "+u.getStatus()))}else d(new U(V.UNAVAILABLE,"Connection failed."));break;default:K(9055,{c_:e,streamId:a,l_:u.getLastErrorCode(),h_:u.getLastError()})}}finally{j(je,`RPC '${e}' ${a} completed.`)}}));let m=JSON.stringify(i);j(je,`RPC '${e}' ${a} sending request:`,i),u.send(t,"POST",m,r,15)}))}P_(e,t,r){let i=Hc(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Rl(),l=Pl(),d={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(d.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(d.useFetchStreams=!0),this.zo(d.initMessageHeaders,t,r),d.encodeInitMessageHeaders=!0;let m=s.join("");j(je,`Creating RPC '${e}' stream ${i}: ${m}`,d);let f=a.createWebChannel(m,d);this.T_(f);let x=!1,A=!1,S=new Qc({Ho:k=>{A?j(je,`Not sending because RPC '${e}' stream ${i} is closed:`,k):(x||(j(je,`Opening RPC '${e}' stream ${i} transport.`),f.open(),x=!0),j(je,`RPC '${e}' stream ${i} sending:`,k),f.send(k))},Yo:()=>f.close()}),T=(k,D,R)=>{k.listen(D,(O=>{try{R(O)}catch(L){setTimeout((()=>{throw L}),0)}}))};return T(f,nr.EventType.OPEN,(()=>{A||(j(je,`RPC '${e}' stream ${i} transport opened.`),S.s_())})),T(f,nr.EventType.CLOSE,(()=>{A||(A=!0,j(je,`RPC '${e}' stream ${i} transport closed`),S.__(),this.I_(f))})),T(f,nr.EventType.ERROR,(k=>{A||(A=!0,nn(je,`RPC '${e}' stream ${i} transport errored. Name:`,k.name,"Message:",k.message),S.__(new U(V.UNAVAILABLE,"The operation could not be completed")))})),T(f,nr.EventType.MESSAGE,(k=>{var D;if(!A){let R=k.data[0];ce(!!R,16349);let O=R,L=O?.error||((D=O[0])===null||D===void 0?void 0:D.error);if(L){j(je,`RPC '${e}' stream ${i} received error:`,L);let Y=L.status,Q=(function(b){let _=we[b];if(_!==void 0)return Vm(_)})(Y),w=L.message;Q===void 0&&(Q=V.INTERNAL,w="Unknown error status: "+Y+" with message "+L.message),A=!0,S.__(new U(Q,w)),f.close()}else j(je,`RPC '${e}' stream ${i} received:`,R),S.a_(R)}})),T(l,Dl.STAT_EVENT,(k=>{k.stat===Zs.PROXY?j(je,`RPC '${e}' stream ${i} detected buffering proxy`):k.stat===Zs.NOPROXY&&j(je,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{S.o_()}),0),S}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function Vl(){return typeof document<"u"?document:null}function Go(n){return new vc(n,!0)}var Fo=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&j("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var kf="PersistentStream",Ao=class{constructor(e,t,r,i,s,a,l,d){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=d,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Fo(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===V.RESOURCE_EXHAUSTED?(Rt(t.toString()),Rt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{let i=new U(V.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){let r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return j(kf,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(j(kf,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Xc=class extends Ao{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=OE(this.serializer,e),r=(function(s){if(!("targetChange"in s))return X.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?X.min():a.readTime?yt(a.readTime):X.min()})(e);return this.listener.J_(t,r)}H_(e){let t={};t.database=wc(this.serializer),t.addTarget=(function(s,a){let l,d=a.target;if(l=oc(d)?{documents:$E(s,d)}:{query:ME(s,d).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=Lm(s,a.resumeToken);let u=yc(s,a.expectedCount);u!==null&&(l.expectedCount=u)}else if(a.snapshotVersion.compareTo(X.min())>0){l.readTime=yo(s,a.snapshotVersion.toTimestamp());let u=yc(s,a.expectedCount);u!==null&&(l.expectedCount=u)}return l})(this.serializer,e);let r=UE(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){let t={};t.database=wc(this.serializer),t.removeTarget=e,this.k_(t)}},Zc=class extends Ao{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return ce(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ce(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){ce(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=LE(e.writeResults,e.commitTime),r=yt(e.commitTime);return this.listener.ta(r,t)}na(){let e={};e.database=wc(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>VE(this.serializer,r)))};this.k_(t)}};var ed=class{},td=class extends ed{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new U(V.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,xc(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new U(V.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,l])=>this.connection.Jo(e,xc(t,r),i,a,l,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new U(V.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},nd=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Rt(t),this._a=!1):j("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var Ln="RemoteStore",rd=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{Mn(this)&&(j(Ln,"Restarting streams for network reachability change."),await(async function(d){let u=J(d);u.Ia.add(4),await Oi(u),u.Aa.set("Unknown"),u.Ia.delete(4),await Wo(u)})(this))}))})),this.Aa=new nd(r,i)}};async function Wo(n){if(Mn(n))for(let e of n.da)await e(!0)}async function Oi(n){for(let e of n.da)await e(!1)}function Km(n,e){let t=J(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),jd(t)?Ud(t):kr(t).x_()&&Bd(t,e))}function Md(n,e){let t=J(n),r=kr(t);t.Ta.delete(e),r.x_()&&Hm(t,e),t.Ta.size===0&&(r.x_()?r.B_():Mn(t)&&t.Aa.set("Unknown"))}function Bd(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(X.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}kr(n).H_(e)}function Hm(n,e){n.Ra.$e(e),kr(n).Y_(e)}function Ud(n){n.Ra=new bc({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),kr(n).start(),n.Aa.aa()}function jd(n){return Mn(n)&&!kr(n).M_()&&n.Ta.size>0}function Mn(n){return J(n).Ia.size===0}function Ym(n){n.Ra=void 0}async function iw(n){n.Aa.set("Online")}async function sw(n){n.Ta.forEach(((e,t)=>{Bd(n,e)}))}async function ow(n,e){Ym(n),jd(n)?(n.Aa.la(e),Ud(n)):n.Aa.set("Unknown")}async function aw(n,e,t){if(n.Aa.set("Online"),e instanceof bo&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let l of s.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))})(n,e)}catch(r){j(Ln,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await To(n,r)}else if(e instanceof lr?n.Ra.Ye(e):e instanceof go?n.Ra.it(e):n.Ra.et(e),!t.isEqual(X.min()))try{let r=await Wm(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let l=s.Ra.Pt(a);return l.targetChanges.forEach(((d,u)=>{if(d.resumeToken.approximateByteSize()>0){let m=s.Ta.get(u);m&&s.Ta.set(u,m.withResumeToken(d.resumeToken,a))}})),l.targetMismatches.forEach(((d,u)=>{let m=s.Ta.get(d);if(!m)return;s.Ta.set(d,m.withResumeToken(qe.EMPTY_BYTE_STRING,m.snapshotVersion)),Hm(s,d);let f=new Ci(m.target,d,u,m.sequenceNumber);Bd(s,f)})),s.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(r){j(Ln,"Failed to raise snapshot:",r),await To(n,r)}}async function To(n,e,t){if(!Cr(e))throw e;n.Ia.add(1),await Oi(n),n.Aa.set("Offline"),t||(t=()=>Wm(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{j(Ln,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Wo(n)}))}function Qm(n,e){return e().catch((t=>To(n,t,e)))}async function Ko(n){let e=J(n),t=sn(e),r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Sd;for(;lw(e);)try{let i=await ew(e.localStore,r);if(i===null){e.Pa.length===0&&t.B_();break}r=i.batchId,cw(e,i)}catch(i){await To(e,i)}Jm(e)&&Xm(e)}function lw(n){return Mn(n)&&n.Pa.length<10}function cw(n,e){n.Pa.push(e);let t=sn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Jm(n){return Mn(n)&&!sn(n).M_()&&n.Pa.length>0}function Xm(n){sn(n).start()}async function dw(n){sn(n).na()}async function uw(n){let e=sn(n);for(let t of n.Pa)e.X_(t.mutations)}async function hw(n,e,t){let r=n.Pa.shift(),i=pc.from(r,e,t);await Qm(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Ko(n)}async function pw(n,e){e&&sn(n).Z_&&await(async function(r,i){if((function(a){return SE(a)&&a!==V.ABORTED})(i.code)){let s=r.Pa.shift();sn(r).N_(),await Qm(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Ko(r)}})(n,e),Jm(n)&&Xm(n)}async function Df(n,e){let t=J(n);t.asyncQueue.verifyOperationInProgress(),j(Ln,"RemoteStore received new credentials");let r=Mn(t);t.Ia.add(3),await Oi(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Wo(t)}async function fw(n,e){let t=J(n);e?(t.Ia.delete(2),await Wo(t)):e||(t.Ia.add(2),await Oi(t),t.Aa.set("Unknown"))}function kr(n){return n.Va||(n.Va=(function(t,r,i){let s=J(t);return s.ia(),new Xc(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:iw.bind(null,n),e_:sw.bind(null,n),n_:ow.bind(null,n),J_:aw.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),jd(n)?Ud(n):n.Aa.set("Unknown")):(await n.Va.stop(),Ym(n))}))),n.Va}function sn(n){return n.ma||(n.ma=(function(t,r,i){let s=J(t);return s.ia(),new Zc(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:dw.bind(null,n),n_:pw.bind(null,n),ea:uw.bind(null,n),ta:hw.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Ko(n)):(await n.ma.stop(),n.Pa.length>0&&(j(Ln,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var id=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new Dt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,l=new n(e,t,a,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new U(V.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function qd(n,e){if(Rt("AsyncQueue",`${e}: ${n}`),Cr(n))return new U(V.UNAVAILABLE,`${e}: ${n}`);throw n}var So=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||G.comparator(t.key,r.key):(t,r)=>G.comparator(t.key,r.key),this.keyedMap=vi(),this.sortedSet=new ve(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var Co=class{constructor(){this.fa=new ve(G.comparator)}track(e){let t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):K(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}},wr=class n{constructor(e,t,r,i,s,a,l,d,u){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=d,this.hasCachedResults=u}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((l=>{a.push({type:0,doc:l})})),new n(e,t,So.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&qo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var sd=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},od=class{constructor(){this.queries=Pf(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){let i=J(t),s=i.queries;i.queries=Pf(),s.forEach(((a,l)=>{for(let d of l.wa)d.onError(r)}))})(this,new U(V.ABORTED,"Firestore shutting down"))}};function Pf(){return new Vt((n=>Im(n)),qo)}async function mw(n,e){let t=J(n),r=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new sd,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let l=qd(a,`Initialization of query '${ir(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&zd(t)}async function gw(n,e){let t=J(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function bw(n,e){let t=J(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&zd(t)}function vw(n,e,t){let r=J(n),i=r.queries.get(e);if(i)for(let s of i.wa)s.onError(t);r.queries.delete(e)}function zd(n){n.Da.forEach((e=>{e.next()}))}var ad,Rf;(Rf=ad||(ad={})).Fa="default",Rf.Cache="cache";var ld=class{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new wr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=wr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==ad.Cache}};var ko=class{constructor(e){this.key=e}},Do=class{constructor(e){this.key=e}},cd=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ne(),this.mutatedKeys=ne(),this.Xa=Fm(e),this.eu=new So(this.Xa)}get tu(){return this.Ha}nu(e,t){let r=t?t.ru:new Co,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,l=!1,d=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,u=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((m,f)=>{let x=i.get(m),A=zo(this.query,f)?f:null,S=!!x&&this.mutatedKeys.has(x.key),T=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations),k=!1;x&&A?x.data.isEqual(A.data)?S!==T&&(r.track({type:3,doc:A}),k=!0):this.iu(x,A)||(r.track({type:2,doc:A}),k=!0,(d&&this.Xa(A,d)>0||u&&this.Xa(A,u)<0)&&(l=!0)):!x&&A?(r.track({type:0,doc:A}),k=!0):x&&!A&&(r.track({type:1,doc:x}),k=!0,(d||u)&&(l=!0)),k&&(A?(a=a.add(A),s=T?s.add(m):s.delete(m)):(a=a.delete(m),s=s.delete(m)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let m=this.query.limitType==="F"?a.last():a.first();a=a.delete(m.key),s=s.delete(m.key),r.track({type:1,doc:m})}return{eu:a,ru:r,Ds:l,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((m,f)=>(function(A,S){let T=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return K(20277,{At:k})}};return T(A)-T(S)})(m.type,f.type)||this.Xa(m.doc,f.doc))),this.su(r),i=i!=null&&i;let l=t&&!i?this.ou():[],d=this.Za.size===0&&this.current&&!i?1:0,u=d!==this.Ya;return this.Ya=d,a.length!==0||u?{snapshot:new wr(this.query,e.eu,s,a,e.mutatedKeys,d===0,u,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Co,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=ne(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));let t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new Do(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new ko(r))})),t}uu(e){this.Ha=e.qs,this.Za=ne();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return wr.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Gd="SyncEngine",dd=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},ud=class{constructor(e){this.key=e,this.lu=!1}},hd=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Vt((l=>Im(l)),qo),this.Tu=new Map,this.Iu=new Set,this.du=new ve(G.comparator),this.Eu=new Map,this.Au=new Di,this.Ru={},this.Vu=new Map,this.mu=ki.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function yw(n,e,t=!0){let r=ig(n),i,s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Zm(r,e,t,!0),i}async function xw(n,e){let t=ig(n);await Zm(t,e,!0,!1)}async function Zm(n,e,t,r){let i=await tw(n.localStore,vt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),l;return r&&(l=await Ew(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Km(n.remoteStore,i),l}async function Ew(n,e,t,r,i){n.gu=(f,x,A)=>(async function(T,k,D,R){let O=k.view.nu(D);O.Ds&&(O=await Sf(T.localStore,k.query,!1).then((({documents:w})=>k.view.nu(w,O))));let L=R&&R.targetChanges.get(k.targetId),Y=R&&R.targetMismatches.get(k.targetId)!=null,Q=k.view.applyChanges(O,T.isPrimaryClient,L,Y);return Of(T,k.targetId,Q._u),Q.snapshot})(n,f,x,A);let s=await Sf(n.localStore,e,!0),a=new cd(e,s.qs),l=a.nu(s.documents),d=Si.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),u=a.applyChanges(l,n.isPrimaryClient,d);Of(n,t,u._u);let m=new dd(e,t,a);return n.Pu.set(e,m),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),u.snapshot}async function ww(n,e,t){let r=J(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!qo(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Gc(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Md(r.remoteStore,i.targetId),pd(r,i.targetId)})).catch(Sr)):(pd(r,i.targetId),await Gc(r.localStore,i.targetId,!0))}async function _w(n,e){let t=J(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Md(t.remoteStore,r.targetId))}async function Iw(n,e,t){let r=Dw(n);try{let i=await(function(a,l){let d=J(a),u=Ae.now(),m=l.reduce(((A,S)=>A.add(S.key)),ne()),f,x;return d.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let S=Lt(),T=ne();return d.Os.getEntries(A,m).next((k=>{S=k,S.forEach(((D,R)=>{R.isValidDocument()||(T=T.add(D))}))})).next((()=>d.localDocuments.getOverlayedDocuments(A,S))).next((k=>{f=k;let D=[];for(let R of l){let O=TE(R,f.get(R.key).overlayedDocument);O!=null&&D.push(new Et(R.key,O,bm(O.value.mapValue),ot.exists(!0)))}return d.mutationQueue.addMutationBatch(A,u,D,l)})).next((k=>{x=k;let D=k.applyToLocalDocumentSet(f,T);return d.documentOverlayCache.saveOverlays(A,k.batchId,D)}))})).then((()=>({batchId:x.batchId,changes:Tm(f)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,l,d){let u=a.Ru[a.currentUser.toKey()];u||(u=new ve(ee)),u=u.insert(l,d),a.Ru[a.currentUser.toKey()]=u})(r,i.batchId,t),await Vi(r,i.changes),await Ko(r.remoteStore)}catch(i){let s=qd(i,"Failed to persist write");t.reject(s)}}async function eg(n,e){let t=J(n);try{let r=await XE(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Eu.get(s);a&&(ce(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?ce(a.lu,14607):i.removedDocuments.size>0&&(ce(a.lu,42227),a.lu=!1))})),await Vi(t,r,e)}catch(r){await Sr(r)}}function Nf(n,e,t){let r=J(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Pu.forEach(((s,a)=>{let l=a.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(a,l){let d=J(a);d.onlineState=l;let u=!1;d.queries.forEach(((m,f)=>{for(let x of f.wa)x.va(l)&&(u=!0)})),u&&zd(d)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function Fw(n,e,t){let r=J(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Eu.get(e),s=i&&i.key;if(s){let a=new ve(G.comparator);a=a.insert(s,dt.newNoDocument(s,X.min()));let l=ne().add(s),d=new mo(X.min(),new Map,new ve(ee),a,l);await eg(r,d),r.du=r.du.remove(s),r.Eu.delete(e),Wd(r)}else await Gc(r.localStore,e,!1).then((()=>pd(r,e,t))).catch(Sr)}async function Aw(n,e){let t=J(n),r=e.batch.batchId;try{let i=await JE(t.localStore,e);ng(t,r,null),tg(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Vi(t,i)}catch(i){await Sr(i)}}async function Tw(n,e,t){let r=J(n);try{let i=await(function(a,l){let d=J(a);return d.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let m;return d.mutationQueue.lookupMutationBatch(u,l).next((f=>(ce(f!==null,37113),m=f.keys(),d.mutationQueue.removeMutationBatch(u,f)))).next((()=>d.mutationQueue.performConsistencyCheck(u))).next((()=>d.documentOverlayCache.removeOverlaysForBatchId(u,m,l))).next((()=>d.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,m))).next((()=>d.localDocuments.getDocuments(u,m)))}))})(r.localStore,e);ng(r,e,t),tg(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Vi(r,i)}catch(i){await Sr(i)}}function tg(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function ng(n,e,t){let r=J(n),i=r.Ru[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function pd(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||rg(n,r)}))}function rg(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Md(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Wd(n))}function Of(n,e,t){for(let r of t)r instanceof ko?(n.Au.addReference(r.key,e),Sw(n,r)):r instanceof Do?(j(Gd,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||rg(n,r.key)):K(19791,{yu:r})}function Sw(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(j(Gd,"New document in limbo: "+t),n.Iu.add(r),Wd(n))}function Wd(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new G(ge.fromString(e)),r=n.mu.next();n.Eu.set(r,new ud(t)),n.du=n.du.insert(t,r),Km(n.remoteStore,new Ci(vt(Od(t.path)),r,"TargetPurposeLimboResolution",hr.ue))}}async function Vi(n,e,t){let r=J(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((l,d)=>{a.push(r.gu(d,e,t).then((u=>{var m;if((u||t)&&r.isPrimaryClient){let f=u?!u.fromCache:(m=t?.targetChanges.get(d.targetId))===null||m===void 0?void 0:m.current;r.sharedClientState.updateQueryState(d.targetId,f?"current":"not-current")}if(u){i.push(u);let f=Uc.Es(d.targetId,u);s.push(f)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(d,u){let m=J(d);try{await m.persistence.runTransaction("notifyLocalViewChanges","readwrite",(f=>$.forEach(u,(x=>$.forEach(x.Is,(A=>m.persistence.referenceDelegate.addReference(f,x.targetId,A))).next((()=>$.forEach(x.ds,(A=>m.persistence.referenceDelegate.removeReference(f,x.targetId,A)))))))))}catch(f){if(!Cr(f))throw f;j($d,"Failed to update sequence numbers: "+f)}for(let f of u){let x=f.targetId;if(!f.fromCache){let A=m.Fs.get(x),S=A.snapshotVersion,T=A.withLastLimboFreeSnapshotVersion(S);m.Fs=m.Fs.insert(x,T)}}})(r.localStore,s))}async function Cw(n,e){let t=J(n);if(!t.currentUser.isEqual(e)){j(Gd,"User change. New user:",e.toKey());let r=await Gm(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((l=>{l.forEach((d=>{d.reject(new U(V.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Vi(t,r.Bs)}}function kw(n,e){let t=J(n),r=t.Eu.get(e);if(r&&r.lu)return ne().add(r.key);{let i=ne(),s=t.Tu.get(e);if(!s)return i;for(let a of s){let l=t.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function ig(n){let e=J(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=eg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=kw.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Fw.bind(null,e),e.hu.J_=bw.bind(null,e.eventManager),e.hu.pu=vw.bind(null,e.eventManager),e}function Dw(n){let e=J(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Aw.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Tw.bind(null,e),e}var _r=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Go(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return QE(this.persistence,new qc,e.initialUser,this.serializer)}Du(e){return new Eo(Bc.Vi,this.serializer)}bu(e){return new Wc}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};_r.provider={build:()=>new _r};var fd=class extends _r{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){ce(this.persistence.referenceDelegate instanceof wo,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new Tc(r,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?it.withCacheSize(this.cacheSizeBytes):it.DEFAULT;return new Eo((r=>wo.Vi(r,t)),this.serializer)}};var Pi=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Nf(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Cw.bind(null,this.syncEngine),await fw(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new od})()}createDatastore(e){let t=Go(e.databaseInfo.databaseId),r=(function(s){return new Jc(s)})(e.databaseInfo);return(function(s,a,l,d){return new td(s,a,l,d)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,l){return new rd(r,i,s,a,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>Nf(this.syncEngine,t,0)),(function(){return Io.C()?new Io:new Kc})())}createSyncEngine(e,t){return(function(i,s,a,l,d,u,m){let f=new hd(i,s,a,l,d,u);return m&&(f.fu=!0),f})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){let s=J(i);j(Ln,"RemoteStore shutting down."),s.Ia.add(5),await Oi(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Pi.provider={build:()=>new Pi};var md=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Rt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var on="FirestoreClient",gd=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=De.UNAUTHENTICATED,this.clientId=_i.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{j(on,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(j(on,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Dt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=qd(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Ll(n,e){n.asyncQueue.verifyOperationInProgress(),j(on,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Gm(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{nn("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{j("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{nn("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function Vf(n,e){n.asyncQueue.verifyOperationInProgress();let t=await Pw(n);j(on,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>Df(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>Df(e.remoteStore,i))),n._onlineComponents=e}async function Pw(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){j(on,"Using user provided OfflineComponentProvider");try{await Ll(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===V.FAILED_PRECONDITION||i.code===V.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;nn("Error using user provided cache. Falling back to memory cache: "+t),await Ll(n,new _r)}}else j(on,"Using default OfflineComponentProvider"),await Ll(n,new fd(void 0));return n._offlineComponents}async function sg(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(j(on,"Using user provided OnlineComponentProvider"),await Vf(n,n._uninitializedComponentsProvider._online)):(j(on,"Using default OnlineComponentProvider"),await Vf(n,new Pi))),n._onlineComponents}function Rw(n){return sg(n).then((e=>e.syncEngine))}async function Lf(n){let e=await sg(n),t=e.eventManager;return t.onListen=yw.bind(null,e.syncEngine),t.onUnlisten=ww.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=xw.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=_w.bind(null,e.syncEngine),t}function og(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var $f=new Map;var ag="firestore.googleapis.com",Mf=!0,Po=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new U(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=ag,this.ssl=Mf}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Mf;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=zm;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<KE)throw new U(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Gx("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=og((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new U(V.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new U(V.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new U(V.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Ir=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Po({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new U(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new U(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Po(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Ml;switch(r.type){case"firstParty":return new ql(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new U(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=$f.get(t);r&&(j("ComponentProvider","Removing Datastore"),$f.delete(t),r.terminate())})(this),Promise.resolve()}};function Nw(n,e,t,r={}){var i;n=Pt(n,Ir);let s=qt(e),a=n._getSettings(),l=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),d=`${e}:${t}`;s&&(us(`https://${d}`),hs("Firestore",!0)),a.host!==ag&&a.host!==d&&nn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u=Object.assign(Object.assign({},a),{host:d,ssl:s,emulatorOptions:r});if(!ht(u,l)&&(n._setSettings(u),r.mockUserToken)){let m,f;if(typeof r.mockUserToken=="string")m=r.mockUserToken,f=De.MOCK_USER;else{m=Ih(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let x=r.mockUserToken.sub||r.mockUserToken.user_id;if(!x)throw new U(V.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");f=new De(x)}n._authCredentials=new Bl(new oo(m,f))}}var Fr=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Oe=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Xt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Ni(t,n._jsonSchema))return new n(e,r||null,new G(ge.fromString(t.referencePath)))}};Oe._jsonSchemaVersion="firestore/documentReference/1.0",Oe._jsonSchema={type:Fe("string",Oe._jsonSchemaVersion),referencePath:Fe("string")};var Xt=class n extends Fr{constructor(e,t,r){super(e,t,Od(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Oe(this.firestore,null,new G(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function ue(n,e,...t){if(n=fe(n),Kf("collection","path",e),n instanceof Ir){let r=ge.fromString(e,...t);return tf(r),new Xt(n,null,r)}{if(!(n instanceof Oe||n instanceof Xt))throw new U(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ge.fromString(e,...t));return tf(r),new Xt(n.firestore,null,r)}}function re(n,e,...t){if(n=fe(n),arguments.length===1&&(e=_i.newId()),Kf("doc","path",e),n instanceof Ir){let r=ge.fromString(e,...t);return ef(r),new Oe(n,null,new G(r))}{if(!(n instanceof Oe||n instanceof Xt))throw new U(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ge.fromString(e,...t));return ef(r),new Oe(n.firestore,n instanceof Xt?n.converter:null,new G(r))}}var Bf="AsyncQueue",Ro=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Fo(this,"async_queue_retry"),this.oc=()=>{let r=Vl();r&&j(Bf,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;let t=Vl();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=Vl();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new Dt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Cr(e))throw e;j(Bf,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,Rt("INTERNAL UNHANDLED ERROR: ",Uf(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=id.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&K(47125,{hc:Uf(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function Uf(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function jf(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}var $t=class extends Ir{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Ro,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Ro(e),this._firestoreClient=void 0,await e}}};function lg(n,e){let t=typeof n=="object"?n:gs(),r=typeof n=="string"?n:e||ho,i=Zr(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=_h("firestore");s&&Nw(i,...s)}return i}function Kd(n){if(n._terminated)throw new U(V.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Ow(n),n._firestoreClient}function Ow(n){var e,t,r;let i=n._freezeSettings(),s=(function(l,d,u,m){return new Hl(l,d,u,m.host,m.ssl,m.experimentalForceLongPolling,m.experimentalAutoDetectLongPolling,og(m.experimentalLongPollingOptions),m.useFetchStreams,m.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new gd(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(l){let d=l?._online.build();return{_offline:l?._offline.build(d),_online:d}})(n._componentsProvider))}var Zt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(qe.fromBase64String(e))}catch(t){throw new U(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(qe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Ni(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Zt._jsonSchemaVersion="firestore/bytes/1.0",Zt._jsonSchema={type:Fe("string",Zt._jsonSchemaVersion),bytes:Fe("string")};var $n=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new U(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new tt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Ar=class{constructor(e){this._methodName=e}};var en=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new U(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new U(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ee(this._lat,e._lat)||ee(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Ni(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};en._jsonSchemaVersion="firestore/geoPoint/1.0",en._jsonSchema={type:Fe("string",en._jsonSchemaVersion),latitude:Fe("number"),longitude:Fe("number")};var tn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ni(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new U(V.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};tn._jsonSchemaVersion="firestore/vectorValue/1.0",tn._jsonSchema={type:Fe("string",tn._jsonSchemaVersion),vectorValues:Fe("object")};var Vw=/^__.*__$/,bd=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Et(e,this.data,this.fieldMask,t,this.fieldTransforms):new Vn(e,this.data,t,this.fieldTransforms)}},No=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Et(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function cg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw K(40011,{Ec:n})}}var vd=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Vo(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(cg(this.Ec)&&Vw.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},yd=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Go(e)}Dc(e,t,r,i=!1){return new vd({Ec:e,methodName:t,bc:r,path:tt.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Ho(n){let e=n._freezeSettings(),t=Go(n._databaseId);return new yd(n._databaseId,!!e.ignoreUndefinedProperties,t)}function dg(n,e,t,r,i,s={}){let a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);Hd("Data must be an object, but it was:",a,r);let l=pg(r,a),d,u;if(s.merge)d=new st(a.fieldMask),u=a.fieldTransforms;else if(s.mergeFields){let m=[];for(let f of s.mergeFields){let x=Ed(e,f,t);if(!a.contains(x))throw new U(V.INVALID_ARGUMENT,`Field '${x}' is specified in your field mask but missing from your input data.`);mg(m,x)||m.push(x)}d=new st(m),u=a.fieldTransforms.filter((f=>d.covers(f.field)))}else d=null,u=a.fieldTransforms;return new bd(new et(l),d,u)}var Oo=class n extends Ar{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var xd=class n extends Ar{_toFieldTransform(e){return new cc(e.path,new Rn)}isEqual(e){return e instanceof n}};function ug(n,e,t,r){let i=n.Dc(1,e,t);Hd("Data must be an object, but it was:",i,r);let s=[],a=et.empty();an(r,((d,u)=>{let m=Yd(e,d,t);u=fe(u);let f=i.gc(m);if(u instanceof Oo)s.push(m);else{let x=Li(u,f);x!=null&&(s.push(m),a.set(m,x))}}));let l=new st(s);return new No(a,l,i.fieldTransforms)}function hg(n,e,t,r,i,s){let a=n.Dc(1,e,t),l=[Ed(e,r,t)],d=[i];if(s.length%2!=0)throw new U(V.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let x=0;x<s.length;x+=2)l.push(Ed(e,s[x])),d.push(s[x+1]);let u=[],m=et.empty();for(let x=l.length-1;x>=0;--x)if(!mg(u,l[x])){let A=l[x],S=d[x];S=fe(S);let T=a.gc(A);if(S instanceof Oo)u.push(A);else{let k=Li(S,T);k!=null&&(u.push(A),m.set(A,k))}}let f=new st(u);return new No(m,f,a.fieldTransforms)}function Lw(n,e,t,r=!1){return Li(t,n.Dc(r?4:3,e))}function Li(n,e){if(fg(n=fe(n)))return Hd("Unsupported field value:",e,n),pg(n,e);if(n instanceof Ar)return(function(r,i){if(!cg(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let l of r){let d=Li(l,i.yc(a));d==null&&(d={nullValue:"NULL_VALUE"}),s.push(d),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=fe(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return wE(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Ae.fromDate(r);return{timestampValue:yo(i.serializer,s)}}if(r instanceof Ae){let s=new Ae(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:yo(i.serializer,s)}}if(r instanceof en)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Zt)return{bytesValue:Lm(i.serializer,r._byteString)};if(r instanceof Oe){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Ld(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof tn)return(function(a,l){return{mapValue:{fields:{[kd]:{stringValue:Dd},[pr]:{arrayValue:{values:a.toArray().map((u=>{if(typeof u!="number")throw l.wc("VectorValues must only contain numeric values.");return Vd(l.serializer,u)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${Bo(r)}`)})(n,e)}function pg(n,e){let t={};return cm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):an(n,((r,i)=>{let s=Li(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function fg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Ae||n instanceof en||n instanceof Zt||n instanceof Oe||n instanceof Ar||n instanceof tn)}function Hd(n,e,t){if(!fg(t)||!Hf(t)){let r=Bo(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function Ed(n,e,t){if((e=fe(e))instanceof $n)return e._internalPath;if(typeof e=="string")return Yd(n,e);throw Vo("Field path arguments must be of type string or ",n,!1,void 0,t)}var $w=new RegExp("[~\\*/\\[\\]]");function Yd(n,e,t){if(e.search($w)>=0)throw Vo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new $n(...e.split("."))._internalPath}catch{throw Vo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Vo(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let d="";return(s||a)&&(d+=" (found",s&&(d+=` in field ${r}`),a&&(d+=` in document ${i}`),d+=")"),new U(V.INVALID_ARGUMENT,l+n+d)}function mg(n,e){return n.some((t=>t.isEqual(e)))}var Lo=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Oe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new wd(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Qd("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},wd=class extends Lo{data(){return super.data()}};function Qd(n,e){return typeof e=="string"?Yd(n,e):e instanceof $n?e._internalPath:e._delegate._internalPath}function Mw(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new U(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Ri=class{},_d=class extends Ri{};function ln(n,e,...t){let r=[];e instanceof Ri&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((d=>d instanceof Id)).length,l=s.filter((d=>d instanceof $o)).length;if(a>1||a>0&&l>0)throw new U(V.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var $o=class n extends _d{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return gg(e._query,t),new Fr(e.firestore,e.converter,ac(e._query,t))}_parse(e){let t=Ho(e.firestore);return(function(s,a,l,d,u,m,f){let x;if(u.isKeyField()){if(m==="array-contains"||m==="array-contains-any")throw new U(V.INVALID_ARGUMENT,`Invalid Query. You can't perform '${m}' queries on documentId().`);if(m==="in"||m==="not-in"){zf(f,m);let S=[];for(let T of f)S.push(qf(d,s,T));x={arrayValue:{values:S}}}else x=qf(d,s,f)}else m!=="in"&&m!=="not-in"&&m!=="array-contains-any"||zf(f,m),x=Lw(l,a,f,m==="in"||m==="not-in");return Ie.create(u,m,x)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function cn(n,e,t){let r=e,i=Qd("where",n);return $o._create(i,r,t)}var Id=class n extends Ri{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:ut.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,l=s.getFlattenedFilters();for(let d of l)gg(a,d),a=ac(a,d)})(e._query,t),new Fr(e.firestore,e.converter,ac(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function qf(n,e,t){if(typeof(t=fe(t))=="string"){if(t==="")throw new U(V.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!_m(e)&&t.indexOf("/")!==-1)throw new U(V.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(ge.fromString(t));if(!G.isDocumentKey(r))throw new U(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return cf(n,new G(r))}if(t instanceof Oe)return cf(n,t._key);throw new U(V.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Bo(t)}.`)}function zf(n,e){if(!Array.isArray(n)||n.length===0)throw new U(V.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function gg(n,e){let t=(function(i,s){for(let a of i)for(let l of a.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new U(V.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new U(V.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Fd=class{convertValue(e,t="none"){switch(rn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return me(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ot(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw K(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return an(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;let s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[pr].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>me(a.doubleValue)));return new tn(s)}convertGeoPoint(e){return new en(me(e.latitude),me(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=jo(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Ai(e));default:return null}}convertTimestamp(e){let t=Nt(e);return new Ae(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ge.fromString(e);ce(qm(r),9688,{name:e});let i=new po(r.get(1),r.get(3)),s=new G(r.popFirst(5));return i.isEqual(t)||Rt(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function bg(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Sn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Cn=class n extends Lo{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new cr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Qd("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new U(V.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Cn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Cn._jsonSchema={type:Fe("string",Cn._jsonSchemaVersion),bundleSource:Fe("string","DocumentSnapshot"),bundleName:Fe("string"),bundle:Fe("string")};var cr=class extends Cn{data(e={}){return super.data(e)}},dr=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Sn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new cr(this._firestore,this._userDataWriter,r.key,r,new Sn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new U(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((l=>{let d=new cr(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Sn(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:d,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>s||l.type!==3)).map((l=>{let d=new cr(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Sn(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter),u=-1,m=-1;return l.type!==0&&(u=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),m=a.indexOf(l.doc.key)),{type:Bw(l.type),doc:d,oldIndex:u,newIndex:m}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new U(V.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=_i.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Bw(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return K(61501,{type:n})}}dr._jsonSchemaVersion="firestore/querySnapshot/1.0",dr._jsonSchema={type:Fe("string",dr._jsonSchemaVersion),bundleSource:Fe("string","QuerySnapshot"),bundleName:Fe("string"),bundle:Fe("string")};var Mo=class extends Fd{constructor(e){super(),this.firestore=e}convertBytes(e){return new Zt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Oe(this.firestore,null,t)}};function ye(n,e,t,...r){n=Pt(n,Oe);let i=Pt(n.firestore,$t),s=Ho(i),a;return a=typeof(e=fe(e))=="string"||e instanceof $n?hg(s,"updateDoc",n._key,e,t,r):ug(s,"updateDoc",n._key,e),Yo(i,[a.toMutation(n._key,ot.exists(!0))])}function Dr(n){return Yo(Pt(n.firestore,$t),[new Er(n._key,ot.none())])}function Ke(n,e){let t=Pt(n.firestore,$t),r=re(n),i=bg(n.converter,e);return Yo(t,[dg(Ho(n.firestore),"addDoc",r._key,i,n.converter!==null,{}).toMutation(r._key,ot.exists(!1))]).then((()=>r))}function dn(n,...e){var t,r,i;n=fe(n);let s={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||jf(e[a])||(s=e[a++]);let l={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(jf(e[a])){let f=e[a];e[a]=(t=f.next)===null||t===void 0?void 0:t.bind(f),e[a+1]=(r=f.error)===null||r===void 0?void 0:r.bind(f),e[a+2]=(i=f.complete)===null||i===void 0?void 0:i.bind(f)}let d,u,m;if(n instanceof Oe)u=Pt(n.firestore,$t),m=Od(n._key.path),d={next:f=>{e[a]&&e[a](Uw(u,n,f))},error:e[a+1],complete:e[a+2]};else{let f=Pt(n,Fr);u=Pt(f.firestore,$t),m=f._query;let x=new Mo(u);d={next:A=>{e[a]&&e[a](new dr(u,x,f,A))},error:e[a+1],complete:e[a+2]},Mw(n._query)}return(function(x,A,S,T){let k=new md(T),D=new ld(A,k,S);return x.asyncQueue.enqueueAndForget((async()=>mw(await Lf(x),D))),()=>{k.Ou(),x.asyncQueue.enqueueAndForget((async()=>gw(await Lf(x),D)))}})(Kd(u),m,l,d)}function Yo(n,e){return(function(r,i){let s=new Dt;return r.asyncQueue.enqueueAndForget((async()=>Iw(await Rw(r),i,s))),s.promise})(Kd(n),e)}function Uw(n,e,t){let r=t.docs.get(e._key),i=new Mo(n);return new Cn(n,i,e._key,r,new Sn(t.hasPendingWrites,t.fromCache),e.converter)}var Ad=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Ho(e)}set(e,t,r){this._verifyNotCommitted();let i=$l(e,this._firestore),s=bg(i.converter,t,r),a=dg(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(a.toMutation(i._key,ot.none())),this}update(e,t,r,...i){this._verifyNotCommitted();let s=$l(e,this._firestore),a;return a=typeof(t=fe(t))=="string"||t instanceof $n?hg(this._dataReader,"WriteBatch.update",s._key,t,r,i):ug(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(a.toMutation(s._key,ot.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=$l(e,this._firestore);return this._mutations=this._mutations.concat(new Er(t._key,ot.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new U(V.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function $l(n,e){if((n=fe(n)).firestore!==e)throw new U(V.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function H(){return new xd("serverTimestamp")}function Jd(n){return Kd(n=Pt(n,$t)),new Ad(n,(e=>Yo(n,e)))}(function(e,t=!0){(function(i){Tr=i})(Kt),Wt(new rt("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),l=new $t(new Ul(r.getProvider("auth-internal")),new zl(a,r.getProvider("app-check-internal")),(function(u,m){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new U(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new po(u.options.projectId,m)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),l._setSettings(s),l}),"PUBLIC").setMultipleInstances(!0)),lt(Qp,Jp,e),lt(Qp,Jp,"esm2017")})();var jw="firebase",qw="11.10.0";lt(jw,qw,"app");var Xd={apiKey:"AIzaSyBfkKRMlEWtw6AvaDvwC8lT71BHhRV7MZY",appId:"1:166693765891:web:50b2893bdb114da5b19f36",authDomain:"elated-stacker-tc43l.firebaseapp.com",messagingSenderId:"166693765891",projectId:"elated-stacker-tc43l",projectNumber:"166693765891",storageBucket:"elated-stacker-tc43l.firebasestorage.app",version:"2",firestoreDatabaseId:"agencia-yuuki-db"};var vg=Ha(Xd),Bn=Tl(vg),q=lg(vg,Xd.firestoreDatabaseId),ie=Object.freeze({CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"});function le(n,e,t){let r=Bn.currentUser,i={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:r?.uid??null,email:r?.email??null,emailVerified:r?.emailVerified??null,isAnonymous:r?.isAnonymous??null,tenantId:r?.tenantId??null,providerInfo:r?.providerData?.map(s=>({providerId:s.providerId,email:s.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(i)),new Error(JSON.stringify(i))}var Mi={enviado:{label:"V\xEDdeo bruto enviado",step:1,cls:"bg-sky-50 text-sky-700 border-sky-200"},em_edicao:{label:"Em edi\xE7\xE3o pela Yuuki",step:2,cls:"bg-violet-50 text-violet-800 border-violet-200"},aguardando_pagamento:{label:"Aguardando pagamento",step:3,cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},pagamento_em_analise:{label:"Pagamento em an\xE1lise",step:3,cls:"bg-amber-50 text-amber-800 border-amber-200"},liberado:{label:"Liberado p/ download",step:4,cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},cancelado:{label:"Cancelado",step:0,cls:"bg-slate-100 text-slate-600 border-slate-200"}},yg={pendente:{label:"Pagamento pendente",cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},aguardando_confirmacao:{label:"Comprovante enviado",cls:"bg-amber-50 text-amber-800 border-amber-200"},pago:{label:"Pago",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},isento:{label:"Cortesia / Isento",cls:"bg-teal-50 text-teal-700 border-teal-200"}},wg={matriculas:"Capta\xE7\xE3o de Matr\xEDculas",autoridade:"Autoridade & Posicionamento",evento:"Evento / Feira Escolar",institucional:"Institucional / Tour",aula:"Aula / Dica R\xE1pida"},_g={reels:"Reels / TikTok (9:16)",youtube:"YouTube / Horizontal (16:9)",stories:"Stories (9:16)",ads:"Criativo p/ An\xFAncio"},Ig={dinamico:"Din\xE2mico c/ legendas",cinematografico:"Cinematogr\xE1fico",direto:"Direto ao ponto",trend:"Trend / Viral"},xg={normal:{label:"Normal",cls:"bg-slate-100 text-slate-700 border-slate-200"},alta:{label:"Alta prioridade",cls:"bg-amber-50 text-amber-800 border-amber-200"},urgente:{label:"Urgente",cls:"bg-red-50 text-red-700 border-red-200"}},Fg=[{id:"prev-vid-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"colegio-canada@clientes.yuukimarketing.com",title:"Reel \u2014 Tour Laborat\xF3rio de Ci\xEAncias (Matr\xEDculas)",objective:"matriculas",format:"reels",editStyle:"dinamico",briefingNotes:"Destacar o experimento dos alunos do 9\xBA ano nos primeiros 3 segundos, colocar legenda din\xE2mica e encerrar com CTA para agendar visita.",captionsRequested:!0,musicPreference:"Trilha moderna e animada",desiredDate:"2027-01-08",urgency:"alta",rawSourceType:"upload",rawFileName:"IMG_4821_laboratorio.mp4",rawMimeType:"video/mp4",rawSizeBytes:142e5,rawChunkCount:26,rawUploadComplete:!0,rawDurationSec:47,rawExternalUrl:"",hasFinalVideo:!0,finalSourceType:"upload",finalFileName:"ColegioCanada_Lab_Final_HD.mp4",finalMimeType:"video/mp4",finalSizeBytes:118e5,finalChunkCount:22,hasPreviewVideo:!0,adminNotes:"Edi\xE7\xE3o pronta com corre\xE7\xE3o de cor, legendas din\xE2micas e gancho de abertura! Assim que confirmar o Pix, o download em HD libera automaticamente.",status:"aguardando_pagamento",priceCents:18e3,paymentStatus:"pendente",paymentMethod:"pix",paymentLink:"",pixTxId:"YUUKICANA01",receiptNote:"",hasReceiptFile:!1},{id:"prev-vid-2",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"curso-poliedro-guarulhos@clientes.yuukimarketing.com",title:"Depoimento Aprovado Medicina USP",objective:"autoridade",format:"reels",editStyle:"cinematografico",briefingNotes:"Cortar pausas longas da fala do ex-aluno e inserir lower-third com nome e faculdade aprovada.",captionsRequested:!0,musicPreference:"Inspiracional suave",desiredDate:"2027-01-10",urgency:"normal",rawSourceType:"link",rawFileName:"",rawMimeType:"",rawSizeBytes:0,rawChunkCount:0,rawUploadComplete:!0,rawDurationSec:92,rawExternalUrl:"https://drive.google.com",hasFinalVideo:!0,finalSourceType:"link",finalFileName:"Poliedro_AprovadoUSP_4K.mp4",finalMimeType:"video/mp4",finalSizeBytes:0,finalChunkCount:0,hasPreviewVideo:!1,adminNotes:"V\xEDdeo final renderizado em 4K com tratamento de \xE1udio!",status:"pagamento_em_analise",priceCents:22e3,paymentStatus:"aguardando_confirmacao",paymentMethod:"pix",paymentLink:"",pixTxId:"YUUKIPOLI02",receiptNote:"Pix enviado via Ita\xFA \xE0s 14:32 \u2014 comprovante anexado.",hasReceiptFile:!1},{id:"prev-vid-3",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"colegio-canada@clientes.yuukimarketing.com",title:"Convite Feira Cultural & Rob\xF3tica",objective:"evento",format:"stories",editStyle:"direto",briefingNotes:"V\xEDdeo curto da coordena\xE7\xE3o convidando as fam\xEDlias para s\xE1bado \xE0s 9h.",captionsRequested:!0,musicPreference:"",desiredDate:"2027-01-05",urgency:"normal",rawSourceType:"upload",rawFileName:"convite_feira.mp4",rawMimeType:"video/mp4",rawSizeBytes:84e5,rawChunkCount:16,rawUploadComplete:!0,rawDurationSec:28,rawExternalUrl:"",hasFinalVideo:!0,finalSourceType:"upload",finalFileName:"ColegioCanada_FeiraCultural_Final.mp4",finalMimeType:"video/mp4",finalSizeBytes:79e5,finalChunkCount:15,hasPreviewVideo:!0,adminNotes:"Liberado! J\xE1 est\xE1 no formato ideal para Stories e Reels.",status:"liberado",priceCents:15e3,paymentStatus:"pago",paymentMethod:"pix",paymentLink:"",pixTxId:"YUUKICANA03",receiptNote:"Pix confirmado.",hasReceiptFile:!1}];function Un(n){return(Number(n||0)/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function Eg(n){let e=String(n??"").replace(/[R$\s]/g,"").replace(/\./g,"").replace(",","."),t=Number(e);return!Number.isFinite(t)||t<0?0:Math.min(1e7,Math.round(t*100))}function $i(n){let e=Number(n||0);return e?e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`:""}function Ag(n){let e=Math.max(0,Math.round(Number(n||0)));if(!e)return"";let t=Math.floor(e/60),r=e%60;return t>0?`${t}m ${String(r).padStart(2,"0")}s`:`${r}s`}function Gw(n){let e=(Mi[n]||Mi.enviado).step;return`
    <div class="grid grid-cols-4 gap-1.5">
      ${["1. Enviado","2. Em edi\xE7\xE3o","3. Pagamento","4. Liberado"].map((r,i)=>{let s=e>=i+1,a=e===i+1;return`
            <div class="space-y-1">
              <div class="h-1.5 rounded-full ${s?i===3?"bg-emerald-500":"bg-[#FF7314]":"bg-[#E2E8F0]"}"></div>
              <p class="text-[10px] sm:text-[11px] font-bold leading-tight ${a?"text-[#0F172A]":s?"text-[#64748B]":"text-[#94A3B8]"}">${r}</p>
            </div>
          `}).join("")}
    </div>
  `}function Qo({orders:n,isAdminMode:e,isPreview:t,activeClient:r,allClients:i,billingSettings:s,filterStatus:a="all",escapeHtml:l,formatDateBr:d,whatsappBase:u,scopedToClient:m=!1}){let f=a==="all"?n:n.filter(L=>L.status===a),x=n.filter(L=>L.status==="enviado").length,A=n.filter(L=>L.status==="em_edicao").length,S=n.filter(L=>L.status==="aguardando_pagamento"||L.status==="pagamento_em_analise").length,T=n.filter(L=>L.status==="pagamento_em_analise").length,k=n.filter(L=>L.status==="liberado").length,D=n.filter(L=>L.status!=="cancelado"&&L.paymentStatus!=="pago"&&L.paymentStatus!=="isento").reduce((L,Y)=>L+Number(Y.priceCents||0),0),R=n.filter(L=>L.paymentStatus==="pago").reduce((L,Y)=>L+Number(Y.priceCents||0),0),O=r?.id||i[0]?.id||"";return`
    <section class="space-y-5">
      <div class="relative overflow-hidden rounded-3xl bg-white border border-[#FFD7BA] shadow-sm p-5 sm:p-6 space-y-5">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
        <img src="/logo-yuuki.png" alt="" aria-hidden="true"
             class="hidden md:block pointer-events-none select-none absolute -right-8 -top-6 w-48 opacity-[0.06] rotate-12" />

        <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[11px] font-bold uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-[#FF7314]"></span>
              ${e?"Est\xFAdio de V\xEDdeos & Pagamentos":"Envio de V\xEDdeos & Libera\xE7\xE3o"}
            </span>
            <h2 class="mt-2 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
              ${e?m&&r?`V\xEDdeos de ${l(r.name)}`:"Central de V\xEDdeos e Recebimentos":"Envie seus v\xEDdeos brutos e baixe o arquivo final em HD"}
            </h2>
            <p class="mt-1 text-xs sm:text-sm text-[#475569] max-w-2xl leading-relaxed">
              ${e?"Receba os v\xEDdeos brutos com mini-briefing, baixe para editar, defina o valor/Pix, suba o arquivo final e libere o download assim que o pagamento for confirmado.":"Suba seu v\xEDdeo bruto com um mini-briefing r\xE1pido. A equipe Yuuki edita, libera a pr\xE9via com o Pix e, ap\xF3s a confirma\xE7\xE3o do pagamento, o download final em HD fica dispon\xEDvel aqui."}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            ${e?`<button type="button" data-action="open-billing-settings"
                     class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors cursor-pointer">
                     \u2699 Configurar Pix & Pre\xE7o
                   </button>`:""}
            ${t?"":`<button type="button" data-action="open-upload-video" data-client-id="${l(O)}"
                     class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 transition-all cursor-pointer flex items-center gap-2">
                     <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/></svg>
                     <span>Subir Novo V\xEDdeo</span>
                   </button>`}
          </div>
        </div>

        <div class="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p class="text-[11px] font-semibold text-[#64748B]">${e?"Novos / Em edi\xE7\xE3o":"Em produ\xE7\xE3o"}</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${x+A}</p>
          </div>
          <div class="p-3.5 rounded-2xl ${S>0?"bg-[#FFF5EE] border-[#FFD7BA]":"bg-[#F8FAFC] border-[#E2E8F0]"} border">
            <p class="text-[11px] font-semibold ${S>0?"text-[#C2410C]":"text-[#64748B]"}">Aguardando pagamento</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold ${S>0?"text-[#FF7314]":"text-[#0F172A]"}">
              ${S}${e&&T>0?` <span class="text-xs font-bold text-amber-700">(${T} comp.)</span>`:""}
            </p>
          </div>
          <div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <p class="text-[11px] font-semibold text-emerald-700">V\xEDdeos liberados</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold text-emerald-800">${k}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p class="text-[11px] font-semibold text-[#64748B]">${e?"Recebido / A receber":"Total pago"}</p>
            <p class="mt-1 font-display text-base sm:text-lg font-extrabold text-[#0F172A]">
              ${l(Un(R))}
              ${e&&D>0?`<span class="block text-[11px] font-bold text-[#FF7314]">+ ${l(Un(D))} pendente</span>`:""}
            </p>
          </div>
        </div>

        <div class="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-1">
          <div class="flex flex-wrap items-center gap-1.5">
            ${[["all",`Todos (${n.length})`],["enviado",`Novos (${x})`],["em_edicao",`Em edi\xE7\xE3o (${A})`],["aguardando_pagamento","Aguardando Pix"],["pagamento_em_analise",`Em an\xE1lise (${T})`],["liberado",`Liberados (${k})`]].map(([L,Y])=>`
                  <button type="button" data-video-filter="${L}"
                    class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${a===L?"bg-[#FF7314] text-white border-[#FF7314] shadow-xs":"bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
                    ${Y}
                  </button>
                `).join("")}
          </div>
          ${e&&s?.pixKey?`<span class="text-[11px] text-[#64748B] font-medium">Chave Pix ativa: <strong class="text-[#0F172A]">${l(s.pixKey)}</strong> \u2022 Padr\xE3o: <strong class="text-[#FF7314]">${l(Un(s.defaultPriceCents))}</strong></span>`:""}
        </div>
      </div>

      ${f.length===0?`<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center space-y-3">
               <div class="w-14 h-14 mx-auto rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center">
                 <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
               </div>
               <h3 class="font-display text-lg font-extrabold text-[#0F172A]">Nenhum v\xEDdeo nesta etapa ainda</h3>
               <p class="text-sm text-[#64748B] max-w-md mx-auto">
                 ${e?"Quando um cliente subir um v\xEDdeo bruto com mini-briefing, ele aparecer\xE1 automaticamente aqui para edi\xE7\xE3o, cobran\xE7a e libera\xE7\xE3o.":'Clique em "Subir Novo V\xEDdeo" acima para enviar seu material bruto com um mini-briefing para a Yuuki editar.'}
               </p>
             </div>`:`<div class="space-y-4">
               ${f.map(L=>Ww({order:L,isAdminMode:e,isPreview:t,allClients:i,escapeHtml:l,formatDateBr:d,whatsappBase:u,scopedToClient:m})).join("")}
             </div>`}
    </section>
  `}function Ww({order:n,isAdminMode:e,isPreview:t,allClients:r,escapeHtml:i,formatDateBr:s,whatsappBase:a,scopedToClient:l}){let d=Mi[n.status]||Mi.enviado,u=yg[n.paymentStatus]||yg.pendente,m=xg[n.urgency]||xg.normal,f=n.status==="liberado"&&(n.paymentStatus==="pago"||n.paymentStatus==="isento"),x=Un(n.priceCents),A=(Number(n.priceCents||0)/100).toFixed(2).replace(".",","),S=r.find(O=>O.id===n.clientId),T=String(S?.whatsapp||"").replace(/\D/g,""),k=T?`https://wa.me/${T.startsWith("55")?T:`55${T}`}?text=${encodeURIComponent(`Ol\xE1! O v\xEDdeo "${n.title}" foi atualizado no Portal Yuuki (${d.label}${n.priceCents>0&&!f?` \u2014 Valor: ${x}`:""}). Acesse em: ${window.location.origin}/login`)}`:"",D=`${a}?text=${encodeURIComponent(`Ol\xE1 Yuuki! Acabei de enviar o pagamento do v\xEDdeo "${n.title}" (${x} \u2014 Ref: ${n.pixTxId||n.id}).`)}`,R=[];return n.rawSourceType==="link"?R.push("Link externo (Drive/WeTransfer)"):(n.rawFileName&&R.push(n.rawFileName),n.rawSizeBytes&&R.push($i(n.rawSizeBytes)),n.rawDurationSec&&R.push(Ag(n.rawDurationSec))),`
    <article class="bg-white rounded-3xl border ${n.status==="pagamento_em_analise"?"border-amber-300 shadow-md shadow-amber-900/5":n.status==="aguardando_pagamento"?"border-[#FFD7BA] shadow-sm":f?"border-emerald-200 shadow-sm":"border-[#E2E8F0] shadow-sm"} p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div class="space-y-2 min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            ${e&&!l?`<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#0F172A] text-white">${i(n.clientName)}</span>`:""}
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${d.cls}">${d.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${u.cls}">${u.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${i(_g[n.format]||n.format)}</span>
            ${n.urgency&&n.urgency!=="normal"?`<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${m.cls}">${m.label}</span>`:""}
          </div>
          <h3 class="font-display text-lg sm:text-xl font-extrabold text-[#0F172A] leading-snug break-words">${i(n.title)}</h3>
          <p class="text-xs text-[#64748B]">
            <strong>${i(wg[n.objective]||n.objective)}</strong>
            &bull; Estilo: ${i(Ig[n.editStyle]||n.editStyle)}
            ${n.captionsRequested?" &bull; Com legendas":""}
            ${n.desiredDate?` &bull; Prazo: <strong>${i(s(n.desiredDate))}</strong>`:""}
          </p>
        </div>

        <div class="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0 p-3 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA]">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">Valor da edi\xE7\xE3o</span>
          <strong class="font-display text-lg sm:text-xl font-extrabold text-[#FF7314]">${i(x)}</strong>
          ${n.pixTxId?`<span class="text-[10px] font-mono text-[#64748B]">Ref: ${i(n.pixTxId)}</span>`:""}
        </div>
      </div>

      ${Gw(n.status)}

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-7 space-y-3">
          ${n.briefingNotes?`<div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                   <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Mini-briefing do v\xEDdeo</p>
                   <p class="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${i(n.briefingNotes)}</p>
                   ${n.musicPreference?`<p class="text-[11px] text-[#64748B] pt-1"><strong>M\xFAsica / Ref.:</strong> ${i(n.musicPreference)}</p>`:""}
                 </div>`:""}

          <div class="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2.5">
            <div class="min-w-0">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Material bruto enviado</p>
              <p class="text-xs font-bold text-[#0F172A] mt-0.5 break-all">${i(R.join(" \u2022 ")||"V\xEDdeo bruto")}</p>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              ${n.rawSourceType==="link"?`<a href="${i(n.rawExternalUrl)}" target="_blank" rel="noopener noreferrer"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]">
                       Abrir link bruto \u2197
                     </a>`:`<button type="button" data-action="video-play" data-id="${i(n.id)}" data-kind="raw" data-title="${i(n.title)}"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
                       \u25B6 Ver bruto
                     </button>
                     <button type="button" data-action="video-download" data-id="${i(n.id)}" data-kind="raw"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">
                       \u2193 Baixar bruto
                     </button>`}
            </div>
          </div>

          ${n.adminNotes?`<div class="p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]">
                   <span class="font-extrabold text-[#C2410C]">Nota da Yuuki:</span> ${i(n.adminNotes)}
                 </div>`:""}
        </div>

        <div class="lg:col-span-5">
          ${e?Hw({order:n,priceInputVal:A,isUnlocked:f,adminWaUrl:k,escapeHtml:i}):Kw({order:n,isUnlocked:f,priceLabel:x,clientWaNotifyUrl:D,isPreview:t,escapeHtml:i})}
        </div>
      </div>

      ${!t&&(e||n.status==="enviado"&&n.paymentStatus==="pendente")?`<div class="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
               <span class="text-[#94A3B8]">Pedido #${i(n.id.slice(0,8))}</span>
               <button type="button" data-action="delete-video-order" data-id="${i(n.id)}" data-title="${i(n.title)}"
                 class="font-semibold text-red-600 hover:text-red-800 cursor-pointer">
                 Excluir pedido
               </button>
             </div>`:""}
    </article>
  `}function Kw({order:n,isUnlocked:e,priceLabel:t,clientWaNotifyUrl:r,isPreview:i,escapeHtml:s}){return e?`
      <div class="h-full p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
            \u2713 Liberado em HD
          </span>
          <h4 class="font-display text-base font-extrabold text-emerald-950">Seu v\xEDdeo final est\xE1 pronto!</h4>
          <p class="text-xs text-emerald-800 leading-relaxed">
            Pagamento confirmado. Assista ou fa\xE7a o download do arquivo final em alta qualidade abaixo.
          </p>
          ${n.finalFileName?`<p class="text-[11px] font-bold text-emerald-900 pt-1 break-all">${s(n.finalFileName)}${n.finalSizeBytes?` \u2022 ${$i(n.finalSizeBytes)}`:""}</p>`:""}
        </div>
        <div class="space-y-2">
          ${n.hasFinalVideo?`${n.finalSourceType==="upload"?`<button type="button" data-action="video-play" data-id="${s(n.id)}" data-kind="final" data-title="${s(n.title)}"
                         class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-emerald-900 bg-white border border-emerald-300 hover:bg-emerald-100 cursor-pointer">
                         \u25B6 Assistir V\xEDdeo Final em HD
                       </button>`:""}
                 <button type="button" data-action="video-download" data-id="${s(n.id)}" data-kind="final"
                   class="btn-shine w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm cursor-pointer">
                   \u2193 Baixar V\xEDdeo Final em HD
                 </button>`:'<p class="text-xs font-semibold text-emerald-800 bg-white/80 p-3 rounded-xl border border-emerald-200">Pagamento liberado! A equipe Yuuki est\xE1 anexando o arquivo final.</p>'}
        </div>
      </div>
    `:n.status==="pagamento_em_analise"?`
      <div class="h-full p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
            \u23F3 Pagamento em an\xE1lise
          </span>
          <h4 class="font-display text-base font-extrabold text-amber-950">Recebemos seu aviso de pagamento!</h4>
          <p class="text-xs text-amber-900 leading-relaxed">
            Assim que o Gabriel confirmar o recebimento de <strong>${s(t)}</strong>, o bot\xE3o de download em HD ser\xE1 liberado automaticamente aqui.
          </p>
          ${n.receiptNote?`<p class="text-[11px] bg-white/80 p-2.5 rounded-xl border border-amber-200 text-[#0F172A]">${s(n.receiptNote)}</p>`:""}
        </div>
        <div class="space-y-2">
          ${n.hasPreviewVideo?`<button type="button" data-action="video-play" data-id="${s(n.id)}" data-kind="preview" data-title="${s(n.title)}"
                   class="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-amber-300 hover:border-[#FF7314] cursor-pointer">
                   \u25B6 Ver pr\xE9via bloqueada
                 </button>`:""}
          <a href="${r}" target="_blank" rel="noopener noreferrer"
            class="block w-full text-center py-2.5 px-4 rounded-xl text-xs font-bold text-emerald-800 bg-white border border-emerald-200 hover:bg-emerald-50">
            Avisar no WhatsApp da Yuuki \u2192
          </a>
        </div>
      </div>
    `:n.status==="aguardando_pagamento"?`
      <div class="h-full p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF7314] text-white text-[10px] font-extrabold uppercase tracking-wider">
            \u{1F512} Arquivo Final Pronto \u2014 Pague p/ Liberar
          </span>
          <h4 class="font-display text-base font-extrabold text-[#0F172A]">Edi\xE7\xE3o conclu\xEDda!</h4>
          <p class="text-xs text-[#475569] leading-relaxed">
            Seu v\xEDdeo editado j\xE1 est\xE1 pronto. O download em HD sem marca d'\xE1gua \xE9 liberado mediante o pagamento de <strong class="text-[#FF7314]">${s(t)}</strong>.
          </p>
        </div>
        <div class="space-y-2">
          ${n.hasPreviewVideo?`<button type="button" data-action="video-play" data-id="${s(n.id)}" data-kind="preview" data-title="${s(n.title)}"
                   class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-white border border-[#FFD7BA] hover:border-[#FF7314] hover:text-[#FF7314] cursor-pointer">
                   \u25B6 Assistir Pr\xE9via (com marca d'\xE1gua)
                 </button>`:""}
          <button type="button" data-action="open-video-checkout" data-id="${s(n.id)}" ${i?'title="Fa\xE7a login para gerar o Pix real"':""}
            class="btn-shine w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
            Pagar ${s(t)} e Liberar Download
          </button>
        </div>
      </div>
    `:`
    <div class="h-full p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between gap-3">
      <div class="space-y-1.5">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[#475569] text-[10px] font-extrabold uppercase tracking-wider">
          ${n.status==="em_edicao"?"\u{1F3AC} Em edi\xE7\xE3o":"\u{1F4E5} Recebido pela Yuuki"}
        </span>
        <h4 class="font-display text-base font-extrabold text-[#0F172A]">
          ${n.status==="em_edicao"?"A equipe est\xE1 editando seu v\xEDdeo":"V\xEDdeo recebido com sucesso!"}
        </h4>
        <p class="text-xs text-[#64748B] leading-relaxed">
          Assim que a edi\xE7\xE3o ficar pronta, a pr\xE9via e o Pix para libera\xE7\xE3o do download em HD aparecer\xE3o automaticamente aqui.
        </p>
      </div>
      <div class="p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[11px] text-[#475569] flex items-center justify-between">
        <span>Download em HD</span>
        <span class="font-bold text-[#94A3B8]">\u{1F512} Bloqueado at\xE9 entrega e pagamento</span>
      </div>
    </div>
  `}function Hw({order:n,priceInputVal:e,isUnlocked:t,adminWaUrl:r,escapeHtml:i}){return`
    <div class="h-full p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
      <div class="flex items-center justify-between gap-2">
        <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#FF7314]">Gest\xE3o Admin & Libera\xE7\xE3o</p>
        ${n.hasFinalVideo?'<span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">\u2713 Final anexado</span>':'<span class="px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600 text-[10px] font-bold">Sem arquivo final</span>'}
      </div>

      ${n.receiptNote||n.hasReceiptFile?`<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
               <p class="text-[11px] font-extrabold text-amber-900">Comprovante / aviso do cliente:</p>
               ${n.receiptNote?`<p class="text-xs text-[#0F172A]">${i(n.receiptNote)}</p>`:""}
               ${n.hasReceiptFile?`<button type="button" data-action="video-view-receipt" data-id="${i(n.id)}"
                        class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 text-[11px] font-bold hover:bg-amber-100 cursor-pointer">
                        \u{1F4CE} Abrir comprovante anexado
                      </button>`:""}
             </div>`:""}

      <form data-form="admin-video-order" data-id="${i(n.id)}" class="space-y-2.5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Etapa</label>
            <select name="status" class="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A]">
              ${Object.entries(Mi).map(([s,a])=>`<option value="${s}" ${n.status===s?"selected":""}>${a.label}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Valor (R$)</label>
            <input name="priceBrl" type="text" value="${i(e)}" placeholder="180,00"
              class="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
          </div>
        </div>

        <div>
          <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Link de pagamento opcional (Cart\xE3o / Mercado Pago / Stripe)</label>
          <input name="paymentLink" type="url" value="${i(n.paymentLink||"")}" placeholder="https://... (opcional al\xE9m do Pix)"
            class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
        </div>

        <div>
          <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Mensagem para o cliente</label>
          <textarea name="adminNotes" rows="2" maxlength="1200" placeholder="Ex: Edi\xE7\xE3o finalizada! Veja a pr\xE9via e fa\xE7a o Pix para liberar o download."
            class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] focus:border-[#FF7314] focus:outline-none">${i(n.adminNotes||"")}</textarea>
        </div>

        <button type="submit"
          class="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#FF7314] hover:text-[#FF7314] cursor-pointer">
          Salvar valor, nota e etapa
        </button>
      </form>

      <div class="pt-2 border-t border-[#E2E8F0] space-y-2">
        <button type="button" data-action="open-upload-final-video" data-id="${i(n.id)}"
          class="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
          ${n.hasFinalVideo?"\u2191 Substituir Arquivo Final Editado":"\u2191 Enviar V\xEDdeo Final Editado"}
        </button>

        ${n.hasFinalVideo?`<button type="button" data-action="video-download" data-id="${i(n.id)}" data-kind="final"
                 class="w-full py-2 px-3 rounded-xl text-xs font-semibold text-[#475569] bg-white border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
                 Testar / Baixar arquivo final anexado
               </button>`:""}

        ${t?`<button type="button" data-action="reopen-video-payment" data-id="${i(n.id)}"
                 class="w-full py-2 px-3 rounded-xl text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 cursor-pointer">
                 \u{1F512} Bloquear download novamente
               </button>`:`<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                 <button type="button" data-action="confirm-video-payment" data-id="${i(n.id)}"
                   class="btn-shine py-2.5 px-3 rounded-xl text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm cursor-pointer">
                   \u2713 Confirmar Pago e Liberar
                 </button>
                 <button type="button" data-action="waive-video-payment" data-id="${i(n.id)}"
                   class="py-2.5 px-3 rounded-xl text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 cursor-pointer">
                   Liberar Cortesia
                 </button>
               </div>`}

        ${r?`<a href="${r}" target="_blank" rel="noopener noreferrer"
                 class="block w-full text-center py-2 px-3 rounded-xl text-xs font-bold text-emerald-700 bg-white border border-emerald-200 hover:bg-emerald-50">
                 Avisar cliente no WhatsApp \u2192
               </a>`:""}
      </div>
    </div>
  `}async function ze(n,e,t={}){if(!n)throw new Error("Fa\xE7a login para executar esta a\xE7\xE3o.");let r=await n.getIdToken(),i=await fetch(e,{...t,headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`,...t.headers||{}}}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`Erro na requisi\xE7\xE3o (${i.status}).`);return s}async function Zd({user:n,orderId:e,kind:t,file:r,onProgress:i}){let s=await n.getIdToken(),a=Math.ceil(r.size/563200);for(let l=0;l<a;l+=1){let d=l*563200,u=Math.min(r.size,d+563200),f=await r.slice(d,u).arrayBuffer(),x=await fetch(`/api/videos/orders/${encodeURIComponent(e)}/chunk?kind=${encodeURIComponent(t)}&index=${l}&total=${a}`,{method:"POST",headers:{"Content-Type":"application/octet-stream",Authorization:`Bearer ${s}`},body:f}),A=await x.json().catch(()=>({}));if(!x.ok)throw new Error(A.error||`Falha ao enviar bloco ${l+1}/${a}.`);i&&i(Math.round((l+1)/a*100),l+1,a)}return ze(n,`/api/videos/orders/${encodeURIComponent(e)}/complete-upload`,{method:"POST",body:JSON.stringify({kind:t,fileName:r.name,mimeType:r.type||(t==="receipt"?"image/png":"video/mp4")})})}function Yw(n){return new Promise(e=>{try{let t=URL.createObjectURL(n),r=document.createElement("video");r.preload="metadata",r.onloadedmetadata=()=>{let i=Number.isFinite(r.duration)?Math.round(r.duration):0;URL.revokeObjectURL(t),e(i)},r.onerror=()=>{URL.revokeObjectURL(t),e(0)},r.src=t}catch{e(0)}})}function Tg({getState:n,requireAuth:e,showToast:t,closeModal:r,escapeHtml:i,onBillingUpdated:s}){async function a(){let T=n();if(!T.user)return null;try{let k=await ze(T.user,"/api/billing/settings",{method:"GET"});return k.settings&&s&&s(k.settings),k.settings}catch{return null}}function l(T=""){let k=n();if(!e())return;let D=document.getElementById("modal-root");if(!D)return;document.body.style.overflow="hidden";let R=T||k.adminSelectedClientId||k.clients[0]?.id||"",O="upload",L=null,Y=0;D.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-2xl p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-bold uppercase tracking-wider">
                Est\xFAdio de V\xEDdeos Yuuki
              </span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Subir V\xEDdeo + Mini-Briefing</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Envie o v\xEDdeo bruto e diga o que espera da edi\xE7\xE3o. O arquivo final \xE9 liberado mediante pagamento.</p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">\u2715</button>
          </div>

          <form id="modal-upload-video-form" class="mt-5 space-y-4">
            ${k.isAdmin?`<div>
                     <label class="block text-xs font-bold text-[#0F172A] mb-1">Cliente *</label>
                     <select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-semibold">
                       ${k.clients.map(F=>`<option value="${i(F.id)}" ${R===F.id?"selected":""}>${i(F.name)}</option>`).join("")}
                     </select>
                   </div>`:`<input type="hidden" name="clientId" value="${i(R)}" />`}

            <div>
              <label class="block text-xs font-bold text-[#0F172A] mb-1.5">Como deseja enviar o v\xEDdeo bruto? *</label>
              <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <button type="button" data-raw-mode="upload"
                  class="py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#FF7314] text-white shadow-xs">
                  \u2191 Subir arquivo (at\xE9 25 MB)
                </button>
                <button type="button" data-raw-mode="link"
                  class="py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-[#475569] hover:text-[#FF7314]">
                  \u{1F517} Link Drive / WeTransfer (4K+)
                </button>
              </div>
            </div>

            <div id="raw-upload-box" class="space-y-2">
              <label id="raw-dropzone" class="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl border-2 border-dashed border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE] transition-colors cursor-pointer text-center">
                <input id="input-raw-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
                <span class="w-10 h-10 rounded-xl bg-white border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center font-extrabold text-lg">\u2191</span>
                <div>
                  <p class="text-sm font-bold text-[#0F172A]">Clique para escolher o v\xEDdeo ou arraste aqui</p>
                  <p class="text-xs text-[#64748B] mt-0.5">MP4, MOV ou WEBM at\xE9 25 MB</p>
                </div>
                <p id="raw-file-meta" class="text-xs font-bold text-[#FF7314] hidden"></p>
              </label>
            </div>

            <div id="raw-link-box" class="hidden">
              <label class="block text-xs font-bold text-[#0F172A] mb-1">Link do v\xEDdeo bruto (Google Drive, WeTransfer, Dropbox) *</label>
              <input id="input-raw-url" name="rawExternalUrl" type="url" placeholder="https://drive.google.com/..."
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0F172A] mb-1">T\xEDtulo do v\xEDdeo *</label>
              <input name="title" type="text" required maxlength="140" placeholder="Ex: Tour pelos laborat\xF3rios \u2014 Matr\xEDculas 2027"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Objetivo</label>
                <select name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                  ${Object.entries(wg).map(([F,E])=>`<option value="${F}">${E}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Formato</label>
                <select name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                  ${Object.entries(_g).map(([F,E])=>`<option value="${F}">${E}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Estilo de edi\xE7\xE3o</label>
                <select name="editStyle" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                  ${Object.entries(Ig).map(([F,E])=>`<option value="${F}">${E}</option>`).join("")}
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0F172A] mb-1">Mini-briefing (o que \xE9 o v\xEDdeo, o que destacar ou cortar) *</label>
              <textarea name="briefingNotes" rows="3" required maxlength="1500"
                placeholder="Ex: V\xEDdeo gravado na feira de ci\xEAncias. Quero cortes din\xE2micos, destaque para os alunos falando e chamada final convidando os pais para agendar visita."
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none"></textarea>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">M\xFAsica / Refer\xEAncia</label>
                <input name="musicPreference" type="text" maxlength="160" placeholder="Opcional"
                  class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Prazo desejado</label>
                <input name="desiredDate" type="date"
                  class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Urg\xEAncia</label>
                <select name="urgency" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                  <option value="normal">Normal</option>
                  <option value="alta">Alta prioridade</option>
                  <option value="urgente">Urgente</option>
                </select>
              </div>
            </div>

            <label class="flex items-center gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
              <input name="captionsRequested" type="checkbox" checked class="w-4 h-4 accent-[#FF7314]" />
              <span class="text-xs sm:text-sm font-semibold text-[#0F172A]">Quero legendas din\xE2micas na edi\xE7\xE3o</span>
            </label>

            <div id="raw-upload-progress" class="hidden p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
              <div class="flex items-center justify-between text-xs font-bold text-[#C2410C]">
                <span id="raw-progress-label">Enviando v\xEDdeo...</span>
                <span id="raw-progress-pct">0%</span>
              </div>
              <div class="h-2 rounded-full bg-white overflow-hidden border border-[#FFD7BA]">
                <div id="raw-progress-bar" class="h-full bg-[#FF7314] transition-all duration-150" style="width:0%"></div>
              </div>
            </div>

            <div class="pt-2 flex items-center justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button id="btn-submit-raw-video" type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
                Enviar v\xEDdeo para a Yuuki
              </button>
            </div>
          </form>
        </div>
      </div>
    `,D.querySelector("[data-modal-backdrop]")?.addEventListener("click",F=>{(F.target===F.currentTarget||F.target.closest("[data-close-modal]"))&&r()});let Q=D.querySelector("#raw-upload-box"),w=D.querySelector("#raw-link-box");D.querySelectorAll("[data-raw-mode]").forEach(F=>{F.addEventListener("click",()=>{O=F.dataset.rawMode,D.querySelectorAll("[data-raw-mode]").forEach(E=>{let Ee=E.dataset.rawMode===O;E.className=Ee?"py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#FF7314] text-white shadow-xs":"py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-[#475569] hover:text-[#FF7314]"}),Q.classList.toggle("hidden",O!=="upload"),w.classList.toggle("hidden",O!=="link")})});let y=D.querySelector("#input-raw-file"),b=D.querySelector("#raw-file-meta"),_=async F=>{if(F){if(F.size>26214400){t('Esse v\xEDdeo passa de 25 MB. Use a aba "Link Drive / WeTransfer (4K+)"!',"error");return}L=F,Y=await Yw(F),b.textContent=`\u2713 ${F.name} (${$i(F.size)}${Y?` \u2022 ${Ag(Y)}`:""})`,b.classList.remove("hidden")}};y?.addEventListener("change",F=>_(F.target.files?.[0]));let I=D.querySelector("#raw-dropzone");I?.addEventListener("dragover",F=>{F.preventDefault(),I.classList.add("border-[#FF7314]")}),I?.addEventListener("dragleave",()=>I.classList.remove("border-[#FF7314]")),I?.addEventListener("drop",F=>{F.preventDefault(),I.classList.remove("border-[#FF7314]"),_(F.dataTransfer?.files?.[0])}),D.querySelector("#modal-upload-video-form")?.addEventListener("submit",async F=>{F.preventDefault();let E=new FormData(F.currentTarget),Ee=D.querySelector("#btn-submit-raw-video"),Le=D.querySelector("#raw-upload-progress"),wt=D.querySelector("#raw-progress-label"),P=D.querySelector("#raw-progress-pct"),de=D.querySelector("#raw-progress-bar");if(O==="upload"&&!L){t("Selecione um arquivo de v\xEDdeo para enviar (ou troque para a aba de Link).","error");return}let Te={clientId:String(E.get("clientId")||""),title:String(E.get("title")||"").trim(),objective:String(E.get("objective")||"matriculas"),format:String(E.get("format")||"reels"),editStyle:String(E.get("editStyle")||"dinamico"),briefingNotes:String(E.get("briefingNotes")||"").trim(),musicPreference:String(E.get("musicPreference")||"").trim(),desiredDate:String(E.get("desiredDate")||"").trim(),urgency:String(E.get("urgency")||"normal"),captionsRequested:E.get("captionsRequested")==="on",rawSourceType:O,rawExternalUrl:O==="link"?String(E.get("rawExternalUrl")||"").trim():"",rawFileName:L?L.name:"",rawMimeType:L?L.type||"video/mp4":"",rawSizeBytes:L?L.size:0,rawDurationSec:Y};Ee.disabled=!0,Ee.textContent="Enviando...";try{let Re=await ze(k.user,"/api/videos/orders",{method:"POST",body:JSON.stringify(Te)});O==="upload"&&L&&(Le.classList.remove("hidden"),await Zd({user:k.user,orderId:Re.id,kind:"raw",file:L,onProgress:(Ye,Se,xe)=>{wt.textContent=`Enviando v\xEDdeo bruto (${Se}/${xe})...`,P.textContent=`${Ye}%`,de.style.width=`${Ye}%`}})),t("V\xEDdeo e mini-briefing enviados para a Yuuki!"),r()}catch(Re){t(Re?.message||"Erro ao enviar v\xEDdeo.","error"),Ee.disabled=!1,Ee.textContent="Enviar v\xEDdeo para a Yuuki"}})}function d(T){let k=n();if(!e()||!k.isAdmin)return;let D=document.getElementById("modal-root");if(!D)return;document.body.style.overflow="hidden";let R="upload",O=null;D.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-xl p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-bold uppercase tracking-wider">
                Entrega Protegida por Pagamento
              </span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Enviar Arquivo Final Editado</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Pedido: <strong class="text-[#0F172A]">${i(T.title)}</strong> (${i(T.clientName)})</p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">\u2715</button>
          </div>

          <form id="modal-upload-final-form" class="mt-5 space-y-4">
            <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <button type="button" data-final-mode="upload"
                class="py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#FF7314] text-white shadow-xs">
                \u2191 Subir v\xEDdeo final (at\xE9 25 MB)
              </button>
              <button type="button" data-final-mode="link"
                class="py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-[#475569] hover:text-[#FF7314]">
                \u{1F512} Link HD protegido (Drive/Vimeo)
              </button>
            </div>

            <div id="final-upload-box">
              <label class="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl border-2 border-dashed border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE] transition-colors cursor-pointer text-center">
                <input id="input-final-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
                <span class="w-10 h-10 rounded-xl bg-white border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center font-extrabold text-lg">\u2191</span>
                <div>
                  <p class="text-sm font-bold text-[#0F172A]">Selecionar v\xEDdeo final editado</p>
                  <p class="text-xs text-[#64748B] mt-0.5">O cliente ver\xE1 pr\xE9via com marca d'\xE1gua e s\xF3 baixa em HD ap\xF3s o pagamento.</p>
                </div>
                <p id="final-file-meta" class="text-xs font-bold text-[#FF7314] hidden"></p>
              </label>
            </div>

            <div id="final-link-box" class="hidden space-y-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Link final protegido (s\xF3 aparece para o cliente ap\xF3s pago) *</label>
                <input name="finalExternalUrl" type="url" placeholder="https://drive.google.com/..."
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Nome do arquivo exibido</label>
                <input name="finalFileName" type="text" value="${i(`${T.title} \u2014 Final HD.mp4`)}"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
            </div>

            <div id="final-upload-progress" class="hidden p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
              <div class="flex items-center justify-between text-xs font-bold text-[#C2410C]">
                <span id="final-progress-label">Enviando v\xEDdeo final...</span>
                <span id="final-progress-pct">0%</span>
              </div>
              <div class="h-2 rounded-full bg-white overflow-hidden border border-[#FFD7BA]">
                <div id="final-progress-bar" class="h-full bg-[#FF7314] transition-all duration-150" style="width:0%"></div>
              </div>
            </div>

            <div class="pt-2 flex items-center justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button id="btn-submit-final-video" type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md cursor-pointer">
                Salvar Arquivo Final
              </button>
            </div>
          </form>
        </div>
      </div>
    `,D.querySelector("[data-modal-backdrop]")?.addEventListener("click",y=>{(y.target===y.currentTarget||y.target.closest("[data-close-modal]"))&&r()});let L=D.querySelector("#final-upload-box"),Y=D.querySelector("#final-link-box");D.querySelectorAll("[data-final-mode]").forEach(y=>{y.addEventListener("click",()=>{R=y.dataset.finalMode,D.querySelectorAll("[data-final-mode]").forEach(b=>{let _=b.dataset.finalMode===R;b.className=_?"py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#FF7314] text-white shadow-xs":"py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-[#475569] hover:text-[#FF7314]"}),L.classList.toggle("hidden",R!=="upload"),Y.classList.toggle("hidden",R!=="link")})});let Q=D.querySelector("#input-final-file"),w=D.querySelector("#final-file-meta");Q?.addEventListener("change",y=>{let b=y.target.files?.[0];if(b){if(b.size>26214400){t('Esse v\xEDdeo passa de 25 MB. Use a op\xE7\xE3o "Link HD protegido"!',"error");return}O=b,w.textContent=`\u2713 ${b.name} (${$i(b.size)})`,w.classList.remove("hidden")}}),D.querySelector("#modal-upload-final-form")?.addEventListener("submit",async y=>{y.preventDefault();let b=new FormData(y.currentTarget),_=D.querySelector("#btn-submit-final-video"),I=D.querySelector("#final-upload-progress"),F=D.querySelector("#final-progress-label"),E=D.querySelector("#final-progress-pct"),Ee=D.querySelector("#final-progress-bar");_.disabled=!0,_.textContent="Salvando...";try{if(R==="upload"){if(!O)throw new Error("Selecione o arquivo de v\xEDdeo final.");I.classList.remove("hidden"),await Zd({user:k.user,orderId:T.id,kind:"final",file:O,onProgress:(Le,wt,P)=>{F.textContent=`Subindo arquivo final (${wt}/${P})...`,E.textContent=`${Le}%`,Ee.style.width=`${Le}%`}})}else{let Le=String(b.get("finalExternalUrl")||"").trim(),wt=String(b.get("finalFileName")||"").trim();if(!Le)throw new Error("Informe o link protegido do arquivo final.");await ze(k.user,`/api/videos/orders/${encodeURIComponent(T.id)}/admin`,{method:"PATCH",body:JSON.stringify({finalExternalUrl:Le,finalFileName:wt})})}t("Arquivo final salvo! O cliente j\xE1 pode ver a cobran\xE7a e liberar ap\xF3s o pagamento."),r()}catch(Le){t(Le?.message||"Erro ao enviar v\xEDdeo final.","error"),_.disabled=!1,_.textContent="Salvar Arquivo Final"}})}async function u(T,k,D){let R=n();if(!R.user){t("Fa\xE7a login para reproduzir v\xEDdeos reais do portal.","info");return}try{let O=await ze(R.user,`/api/videos/orders/${encodeURIComponent(T)}/access-token`,{method:"POST",body:JSON.stringify({kind:k,download:!1})});if(O.sourceType==="link"&&O.externalUrl){window.open(O.externalUrl,"_blank","noopener,noreferrer");return}let L=document.getElementById("modal-root");if(!L)return;document.body.style.overflow="hidden";let Y=k==="preview",Q=k==="raw"?"V\xEDdeo Bruto":k==="final"?"\u2713 V\xEDdeo Final em HD":"\u{1F512} Pr\xE9via Protegida";if(L.innerHTML=`
        <div class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
          <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-3xl p-4 sm:p-6 my-auto space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${k==="final"?"bg-emerald-50 border border-emerald-200 text-emerald-700":"bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314]"}">${Q}</span>
                <h3 class="mt-1 font-display text-lg font-extrabold text-[#0F172A]">${i(D||"Reprodutor Yuuki")}</h3>
              </div>
              <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">\u2715</button>
            </div>

            <div class="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center select-none" oncontextmenu="return false">
              <video id="yuuki-video-player" src="${i(O.url)}" controls ${Y?'controlsList="nodownload noplaybackrate" disablePictureInPicture':""} playsinline class="w-full h-full max-h-[65vh] object-contain"></video>
              ${Y?`<div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                       <div class="rotate-[-22deg] text-center space-y-4 opacity-50">
                         <p class="font-display text-xl sm:text-3xl font-extrabold tracking-widest text-white drop-shadow-md">PR\xC9VIA YUUKI</p>
                         <p class="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FF7314] bg-black/50 px-4 py-1 rounded-full">Download em HD liberado ap\xF3s pagamento</p>
                       </div>
                     </div>`:""}
            </div>

            ${Y?`<div class="p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                     <p class="text-xs text-[#0F172A]"><strong>Pr\xE9via protegida:</strong> esta visualiza\xE7\xE3o possui marca d'\xE1gua. Realize o pagamento para liberar o download sem marca d'\xE1gua em HD.</p>
                     <button type="button" id="btn-player-goto-pay" class="px-4 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-extrabold cursor-pointer shrink-0">
                       Pagar e Liberar HD \u2192
                     </button>
                   </div>`:`<div class="flex justify-end">
                     <button type="button" id="btn-player-download" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer">
                       \u2193 Baixar arquivo
                     </button>
                   </div>`}
          </div>
        </div>
      `,L.querySelector("[data-modal-backdrop]")?.addEventListener("click",w=>{(w.target===w.currentTarget||w.target.closest("[data-close-modal]"))&&r()}),Y){let w=L.querySelector("#yuuki-video-player");w?.addEventListener("timeupdate",()=>{w.duration>18&&w.currentTime>15&&(w.pause(),w.currentTime=0,t("Pr\xE9via limitada a 15s. Realize o pagamento para liberar o v\xEDdeo completo em HD!","info"))}),L.querySelector("#btn-player-goto-pay")?.addEventListener("click",()=>{r(),x(T)})}else L.querySelector("#btn-player-download")?.addEventListener("click",()=>{m(T,k)})}catch(O){t(O?.message||"N\xE3o foi poss\xEDvel abrir o v\xEDdeo.","error")}}async function m(T,k){let D=n();if(!D.user){t("Fa\xE7a login para baixar o arquivo.","info");return}try{let R=await ze(D.user,`/api/videos/orders/${encodeURIComponent(T)}/access-token`,{method:"POST",body:JSON.stringify({kind:k,download:!0})});if(R.sourceType==="link"&&R.externalUrl){window.open(R.externalUrl,"_blank","noopener,noreferrer");return}let O=document.createElement("a");O.href=R.url,O.download=R.fileName||"video-yuuki.mp4",document.body.appendChild(O),O.click(),O.remove(),t("Download iniciado!")}catch(R){t(R?.message||"Download indispon\xEDvel.","error")}}async function f(T){let k=n();if(k.user)try{let D=await ze(k.user,`/api/videos/orders/${encodeURIComponent(T)}/access-token`,{method:"POST",body:JSON.stringify({kind:"receipt",download:!1})});window.open(D.url,"_blank","noopener,noreferrer")}catch(D){t(D?.message||"Comprovante indispon\xEDvel.","error")}}async function x(T){let k=n();if(!k.user){t("Fa\xE7a login para gerar o Pix real e liberar o download.","info");return}let D=k.videoOrders.find(O=>O.id===T);if(!D)return;let R=document.getElementById("modal-root");if(R){document.body.style.overflow="hidden",R.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] p-8 text-center space-y-3 max-w-sm w-full">
          <div class="w-8 h-8 mx-auto rounded-full border-2 border-[#FF7314] border-t-transparent animate-spin"></div>
          <p class="text-sm font-bold text-[#0F172A]">Gerando QR Code Pix...</p>
        </div>
      </div>
    `;try{let O=await ze(k.user,`/api/videos/orders/${encodeURIComponent(T)}/payment-info`,{method:"GET"}),L=null;R.innerHTML=`
        <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
          <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto space-y-4 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
            <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
              <div>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">
                  Pagamento para Libera\xE7\xE3o em HD
                </span>
                <h2 class="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${i(D.title)}</h2>
                <p class="text-xs text-[#64748B] mt-0.5">Valor: <strong class="text-[#FF7314] text-sm">${i(Un(O.priceCents))}</strong> &bull; Ref: <span class="font-mono">${i(O.pixTxId)}</span></p>
              </div>
              <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">\u2715</button>
            </div>

            ${O.pixPayload?`<div class="p-4 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] space-y-3 text-center">
                     <p class="text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">Pague via Pix (QR Code ou Copia e Cola)</p>
                     ${O.pixQrSvg?`<div class="mx-auto w-44 h-44 bg-white p-2 rounded-2xl border border-[#FFD7BA] shadow-xs flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">${O.pixQrSvg}</div>`:""}
                     <div class="text-[11px] text-[#475569]">
                       Favorecido: <strong>${i(O.merchantName)}</strong> &bull; Chave: <strong>${i(O.pixKey)}</strong>
                     </div>
                     <button type="button" id="btn-copy-pix-code"
                       class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
                       Copiar c\xF3digo Pix (Copia e Cola)
                     </button>
                   </div>`:""}

            ${O.paymentLink?`<a href="${i(O.paymentLink)}" target="_blank" rel="noopener noreferrer"
                     class="block w-full text-center py-3 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold">
                     Pagar via Cart\xE3o / Link Externo \u2197
                   </a>`:""}

            ${O.paymentInstructions?`<p class="text-xs text-[#475569] leading-relaxed">${i(O.paymentInstructions)}</p>`:""}

            <form id="form-submit-proof" class="pt-3 border-t border-[#E2E8F0] space-y-3">
              <p class="text-xs font-extrabold text-[#0F172A]">J\xE1 realizou o pagamento? Envie o comprovante:</p>
              <label class="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] hover:border-[#FF7314] cursor-pointer text-xs">
                <input id="input-receipt-file" type="file" accept="image/png,image/jpeg,image/webp,application/pdf" class="hidden" />
                <span id="receipt-file-label" class="font-semibold text-[#475569] truncate">\u{1F4CE} Anexar print ou PDF do comprovante (opcional)</span>
                <span class="px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] font-bold shrink-0">Escolher</span>
              </label>
              <input name="receiptNote" type="text" maxlength="500" placeholder="Observa\xE7\xE3o opcional (ex: Pix pago \xE0s 15h10)"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              <button id="btn-send-proof" type="submit"
                class="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
                \u2713 J\xE1 fiz o pagamento \u2014 Enviar p/ Libera\xE7\xE3o
              </button>
            </form>

            ${O.sandboxInstantPayEnabled?`<div class="pt-3 border-t border-dashed border-[#FFD7BA] space-y-1.5">
                     <p class="text-[11px] font-bold text-[#9A3412] text-center">Ambiente de Testes (plataforma-teste)</p>
                     <button type="button" id="btn-sandbox-pay"
                       class="w-full py-2.5 px-4 rounded-xl bg-[#FFF5EE] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA] text-[#C2410C] text-xs font-extrabold transition-colors cursor-pointer">
                       \u26A1 Simular pagamento aprovado agora (Teste instant\xE2neo)
                     </button>
                   </div>`:""}
          </div>
        </div>
      `,R.querySelector("[data-modal-backdrop]")?.addEventListener("click",w=>{(w.target===w.currentTarget||w.target.closest("[data-close-modal]"))&&r()}),R.querySelector("#btn-copy-pix-code")?.addEventListener("click",async()=>{try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(O.pixPayload);else{let w=document.createElement("textarea");w.value=O.pixPayload,w.style.position="fixed",w.style.opacity="0",document.body.appendChild(w),w.select(),document.execCommand("copy"),w.remove()}t("C\xF3digo Pix Copia e Cola copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o c\xF3digo Pix.","error")}});let Y=R.querySelector("#input-receipt-file"),Q=R.querySelector("#receipt-file-label");Y?.addEventListener("change",w=>{let y=w.target.files?.[0];if(y){if(y.size>5242880){t("Comprovante deve ter no m\xE1ximo 5 MB.","error");return}L=y,Q.textContent=`\u2713 ${y.name} (${$i(y.size)})`}}),R.querySelector("#form-submit-proof")?.addEventListener("submit",async w=>{w.preventDefault();let y=new FormData(w.currentTarget),b=R.querySelector("#btn-send-proof");b.disabled=!0,b.textContent="Enviando comprovante...";try{L&&await Zd({user:k.user,orderId:T,kind:"receipt",file:L}),await ze(k.user,`/api/videos/orders/${encodeURIComponent(T)}/submit-payment-proof`,{method:"POST",body:JSON.stringify({receiptNote:String(y.get("receiptNote")||"").trim()})}),t("Aviso de pagamento enviado! Assim que a Yuuki confirmar, o v\xEDdeo libera automaticamente."),r()}catch(_){t(_?.message||"Erro ao enviar comprovante.","error"),b.disabled=!1,b.textContent="\u2713 J\xE1 fiz o pagamento \u2014 Enviar p/ Libera\xE7\xE3o"}}),R.querySelector("#btn-sandbox-pay")?.addEventListener("click",async()=>{try{await ze(k.user,`/api/videos/orders/${encodeURIComponent(T)}/sandbox-pay`,{method:"POST",body:JSON.stringify({})}),t("Pagamento de teste confirmado! Download em HD liberado agora!"),r()}catch(w){t(w?.message||"Erro no pagamento de teste.","error")}})}catch(O){t(O?.message||"Erro ao carregar dados do pagamento.","error"),r()}}}async function A(){let T=n();if(!e()||!T.isAdmin)return;let k=document.getElementById("modal-root");if(!k)return;document.body.style.overflow="hidden";let D=await a()||T.billingSettings||{pixKey:"65564010000103",pixKeyType:"cnpj",merchantName:"YUUKI MARKETING EDUC",merchantCity:"GUARULHOS",defaultPriceCents:18e3,paymentInstructions:"",defaultPaymentLink:"",sandboxInstantPayEnabled:!0},R=(Number(D.defaultPriceCents||0)/100).toFixed(2).replace(".",",");k.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">
                Configura\xE7\xF5es Financeiras
              </span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Pix & Cobran\xE7a de V\xEDdeos</h2>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">\u2715</button>
          </div>

          <form id="modal-billing-form" class="mt-5 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Tipo da Chave Pix</label>
                <select name="pixKeyType" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">
                  <option value="cnpj" ${D.pixKeyType==="cnpj"?"selected":""}>CNPJ</option>
                  <option value="cpf" ${D.pixKeyType==="cpf"?"selected":""}>CPF</option>
                  <option value="telefone" ${D.pixKeyType==="telefone"?"selected":""}>Telefone / WhatsApp</option>
                  <option value="email" ${D.pixKeyType==="email"?"selected":""}>E-mail</option>
                  <option value="aleatoria" ${D.pixKeyType==="aleatoria"?"selected":""}>Chave aleat\xF3ria</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Chave Pix *</label>
                <input name="pixKey" type="text" required value="${i(D.pixKey||"")}" placeholder="65564010000103"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Nome no Pix (at\xE9 25 letras)</label>
                <input name="merchantName" type="text" maxlength="25" value="${i(D.merchantName||"YUUKI MARKETING EDUC")}"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Cidade (at\xE9 15 letras)</label>
                <input name="merchantCity" type="text" maxlength="15" value="${i(D.merchantCity||"GUARULHOS")}"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Pre\xE7o padr\xE3o por v\xEDdeo (R$)</label>
                <input name="defaultPriceBrl" type="text" value="${i(R)}" placeholder="180,00"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-bold" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Link de pagamento padr\xE3o (opcional)</label>
                <input name="defaultPaymentLink" type="url" value="${i(D.defaultPaymentLink||"")}" placeholder="https://link.mercadopago..."
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0F172A] mb-1">Instru\xE7\xF5es na tela de pagamento</label>
              <textarea name="paymentInstructions" rows="2" maxlength="500"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${i(D.paymentInstructions||"")}</textarea>
            </div>

            <label class="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] cursor-pointer">
              <input name="sandboxInstantPayEnabled" type="checkbox" ${D.sandboxInstantPayEnabled?"checked":""} class="mt-0.5 w-4 h-4 accent-[#FF7314]" />
              <span class="text-xs text-[#0F172A] leading-relaxed">
                <strong>Ativar bot\xE3o "Simular pagamento aprovado" (Modo Teste)</strong> \u2014 \xFAtil enquanto estamos testando em <code>plataforma-teste</code>; desmarque quando for cobrar clientes reais.
              </span>
            </label>

            <div class="pt-2 flex items-center justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md cursor-pointer">
                Salvar configura\xE7\xF5es
              </button>
            </div>
          </form>
        </div>
      </div>
    `,k.querySelector("[data-modal-backdrop]")?.addEventListener("click",O=>{(O.target===O.currentTarget||O.target.closest("[data-close-modal]"))&&r()}),k.querySelector("#modal-billing-form")?.addEventListener("submit",async O=>{O.preventDefault();let L=new FormData(O.currentTarget);try{let Y=await ze(T.user,"/api/admin/billing/settings",{method:"PUT",body:JSON.stringify({pixKeyType:String(L.get("pixKeyType")||"cnpj"),pixKey:String(L.get("pixKey")||"").trim(),merchantName:String(L.get("merchantName")||"").trim(),merchantCity:String(L.get("merchantCity")||"").trim(),defaultPriceCents:Eg(L.get("defaultPriceBrl")),defaultPaymentLink:String(L.get("defaultPaymentLink")||"").trim(),paymentInstructions:String(L.get("paymentInstructions")||"").trim(),sandboxInstantPayEnabled:L.get("sandboxInstantPayEnabled")==="on"})});Y.settings&&s&&s(Y.settings),t("Configura\xE7\xF5es de Pix e cobran\xE7a salvas!"),r()}catch(Y){t(Y?.message||"Erro ao salvar configura\xE7\xF5es.","error")}})}function S({setVideoFilter:T,getActiveOrders:k}){let D=n();document.querySelectorAll("[data-video-filter]").forEach(R=>{R.addEventListener("click",()=>T(R.dataset.videoFilter||"all"))}),document.querySelectorAll('[data-action="open-upload-video"]').forEach(R=>{R.addEventListener("click",()=>l(R.dataset.clientId||""))}),document.querySelectorAll('[data-action="open-billing-settings"]').forEach(R=>{R.addEventListener("click",()=>A())}),document.querySelectorAll('[data-action="open-upload-final-video"]').forEach(R=>{R.addEventListener("click",()=>{let O=k().find(L=>L.id===R.dataset.id);O&&d(O)})}),document.querySelectorAll('[data-action="video-play"]').forEach(R=>{R.addEventListener("click",()=>{u(R.dataset.id,R.dataset.kind,R.dataset.title||"")})}),document.querySelectorAll('[data-action="video-download"]').forEach(R=>{R.addEventListener("click",()=>{m(R.dataset.id,R.dataset.kind)})}),document.querySelectorAll('[data-action="video-view-receipt"]').forEach(R=>{R.addEventListener("click",()=>f(R.dataset.id))}),document.querySelectorAll('[data-action="open-video-checkout"]').forEach(R=>{R.addEventListener("click",()=>x(R.dataset.id))}),document.querySelectorAll('[data-form="admin-video-order"]').forEach(R=>{R.addEventListener("submit",async O=>{if(O.preventDefault(),!e()||!D.isAdmin)return;let L=new FormData(R);try{await ze(D.user,`/api/videos/orders/${encodeURIComponent(R.dataset.id)}/admin`,{method:"PATCH",body:JSON.stringify({status:String(L.get("status")||""),priceCents:Eg(L.get("priceBrl")),paymentLink:String(L.get("paymentLink")||"").trim(),adminNotes:String(L.get("adminNotes")||"").trim()})}),t("Pedido de v\xEDdeo atualizado!")}catch(Y){t(Y?.message||"Erro ao atualizar pedido.","error")}})}),document.querySelectorAll('[data-action="confirm-video-payment"]').forEach(R=>{R.addEventListener("click",async()=>{if(!(!e()||!D.isAdmin)&&window.confirm("Confirmar pagamento e liberar o download em HD para o cliente agora?"))try{await ze(D.user,`/api/videos/orders/${encodeURIComponent(R.dataset.id)}/confirm-payment`,{method:"POST",body:JSON.stringify({waive:!1})}),t("Pagamento confirmado! V\xEDdeo final liberado em HD para o cliente.")}catch(O){t(O?.message||"Erro ao confirmar pagamento.","error")}})}),document.querySelectorAll('[data-action="waive-video-payment"]').forEach(R=>{R.addEventListener("click",async()=>{if(!(!e()||!D.isAdmin)&&window.confirm("Liberar o v\xEDdeo final como cortesia (isento de pagamento)?"))try{await ze(D.user,`/api/videos/orders/${encodeURIComponent(R.dataset.id)}/confirm-payment`,{method:"POST",body:JSON.stringify({waive:!0})}),t("V\xEDdeo liberado como cortesia!")}catch(O){t(O?.message||"Erro ao liberar cortesia.","error")}})}),document.querySelectorAll('[data-action="reopen-video-payment"]').forEach(R=>{R.addEventListener("click",async()=>{if(!(!e()||!D.isAdmin)&&window.confirm("Bloquear novamente o download final e voltar para aguardando pagamento?"))try{await ze(D.user,`/api/videos/orders/${encodeURIComponent(R.dataset.id)}/reopen-payment`,{method:"POST",body:JSON.stringify({})}),t("Download bloqueado novamente.")}catch(O){t(O?.message||"Erro ao bloquear pedido.","error")}})}),document.querySelectorAll('[data-action="delete-video-order"]').forEach(R=>{R.addEventListener("click",async()=>{if(e()&&window.confirm(`Excluir o pedido de v\xEDdeo "${R.dataset.title||""}" e os arquivos enviados?`))try{await ze(D.user,`/api/videos/orders/${encodeURIComponent(R.dataset.id)}`,{method:"DELETE"}),t("Pedido de v\xEDdeo exclu\xEDdo.")}catch(O){t(O?.message||"Erro ao excluir pedido.","error")}})})}return{loadBillingSettings:a,openUploadRawVideoModal:l,openUploadFinalVideoModal:d,openCheckoutModal:x,openBillingSettingsModal:A,wireVideoStudioEvents:S}}var Rr="gabriel.yuuki.okuno@gmail.com",Ug="clientes.yuukimarketing.com",Nr="https://wa.me/5511989594217";function jg(n){let e=String(n||"").trim();if(!e)return"";if(e.includes("@"))return e.toLowerCase();let t=e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");return t?`${t}@${Ug}`:""}function Mt(n,e=""){let t=String(n||"").trim().toLowerCase();return t.endsWith(`@${Ug}`)?e||t.split("@")[0]:t}(function(){let e=new URL(window.location.href);e.hostname==="127.0.0.1"&&(e.hostname="localhost",window.location.replace(e.toString()))})();var un=()=>{let n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`},qn=()=>{let n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`},zn=n=>{let e=new Date;return e.setDate(e.getDate()+n),`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},Gn=[{id:"preview-colegio-canada",name:"Col\xE9gio Canad\xE1",segment:"Escola Particular",clientEmail:"colegio-canada@clientes.yuukimarketing.com",status:"ativo",plan:"Gest\xE3o Completa + Reels",monthlyReelsGoal:8,contactName:"Coordena\xE7\xE3o Col\xE9gio Canad\xE1",whatsapp:"(11) 99999-0001",instagram:"@colegiocanada",logoUrl:"/logo-colegio-canada.png",notes:"Login: Col\xE9gio Canad\xE1 | Campanha de matr\xEDculas e produ\xE7\xE3o recorrente de Reels institucionais.",driveUrl:"https://drive.google.com",canvaUrl:"https://www.canva.com",adsReportUrl:"https://lookerstudio.google.com",brandGuidelines:"Tom acolhedor, foco em resultados acad\xEAmicos, seguran\xE7a e rotina dos laborat\xF3rios."},{id:"preview-poliedro-guarulhos",name:"Curso Poliedro Guarulhos",segment:"Pr\xE9-Vestibular",clientEmail:"curso-poliedro-guarulhos@clientes.yuukimarketing.com",status:"ativo",plan:"Capta\xE7\xE3o + Produ\xE7\xE3o de Reels",monthlyReelsGoal:10,contactName:"Equipe Poliedro Guarulhos",whatsapp:"(11) 99999-0002",instagram:"@poliedroguarulhos",logoUrl:"/logo-poliedro-guarulhos.png",notes:"Login: Curso Poliedro Guarulhos | Foco em aprova\xE7\xF5es, vestibulares e aulas abertas.",driveUrl:"https://drive.google.com",canvaUrl:"",adsReportUrl:"https://lookerstudio.google.com",brandGuidelines:"Tom de alta performance, foco em aprova\xE7\xF5es USP/Unicamp/ITA e simulados."},{id:"preview-prof-almir",name:"Almir Vieira",segment:"Professor Independente",clientEmail:"almir-vieira@clientes.yuukimarketing.com",status:"ativo",plan:"Posicionamento & Reels de Qu\xEDmica",monthlyReelsGoal:12,contactName:"Prof. Almir Vieira",whatsapp:"(11) 99999-0004",instagram:"@profalmirvieira",logoUrl:"/foto-almir-vieira.png",notes:"Login: Almir Vieira | S\xE9rie de Reels de Qu\xEDmica para ENEM e Fuvest.",driveUrl:"",canvaUrl:"",adsReportUrl:"",brandGuidelines:"Did\xE1tica direta, experimentos r\xE1pidos e dicas certeiras de vestibular."}],Qw=[{id:"prev-brief-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"contato@colegiocanada.com.br",createdByUid:"preview",title:"Campanha Matr\xEDculas 2027 \u2014 Ensino M\xE9dio",objective:"matriculas",format:"reels",targetAudience:"Pais de alunos do 9\xBA ano e 1\xBA ano em Guarulhos",coreMessage:"Mostrar os diferenciais dos laborat\xF3rios de ci\xEAncias, orienta\xE7\xE3o vocacional e aprova\xE7\xF5es nos principais vestibulares.",cta:"Agendar visita presencial pelo WhatsApp",referenceUrl:"https://instagram.com/agencia.yuuki",desiredDate:zn(5),urgency:"campanha_critica",status:"em_analise",agencyVerdict:"viavel",agencyAnalysis:"Excelente pauta! Sugiro abrirmos os primeiros 3 segundos dentro do laborat\xF3rio com um aluno apresentando o experimento, e fecharmos com convite direto da coordena\xE7\xE3o para visita.",linkedDeliverableId:""},{id:"prev-brief-2",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"marketing@poliedroguarulhos.com.br",createdByUid:"preview",title:"Aul\xE3o Aberto de Revis\xE3o Fuvest & ENEM",objective:"evento",format:"ads",targetAudience:"Vestibulandos de Guarulhos e regi\xE3o (16 a 21 anos)",coreMessage:"Divulgar inscri\xE7\xF5es gratuitas para o aul\xE3o presencial com professores especialistas e material incluso.",cta:"Garantir vaga gratuita no link da bio",referenceUrl:"",desiredDate:zn(8),urgency:"alta",status:"recebido",agencyVerdict:"pendente",agencyAnalysis:"",linkedDeliverableId:""}],Jw=[{id:"prev-idea-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"contato@colegiocanada.com.br",title:'Reel: "3 perguntas que todo pai faz na visita \xE0 escola"',hook:"Come\xE7ar no port\xE3o com a coordenadora respondendo de forma objetiva sobre acolhimento, seguran\xE7a e ensino m\xE9dio.",category:"reels",status:"aprovada_calendario",priority:"alta",authorRole:"agencia",authorUid:"preview-admin",authorName:"Gabriel Yuuki",authorEmail:Rr,upvoterIds:["u1","u2"],upvoteCount:2,targetMonth:un(),referenceUrl:"",agencyNotes:"Grava\xE7\xE3o r\xE1pida de 15 min com microfone lapela \u2014 \xF3timo para rodar em tr\xE1fego local."},{id:"prev-idea-2",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"contato@colegiocanada.com.br",title:"Bastidores da Feira de Ci\xEAncias com depoimento dos pais",hook:"Captar rea\xE7\xF5es espont\xE2neas das fam\xEDlias visitando os estandes dos alunos do Ensino Fundamental II.",category:"bastidores",status:"ideia",priority:"media",authorRole:"cliente",authorUid:"preview-client",authorName:"Coordena\xE7\xE3o Col\xE9gio Canad\xE1",authorEmail:"contato@colegiocanada.com.br",upvoterIds:["u1"],upvoteCount:1,targetMonth:un(),referenceUrl:"",agencyNotes:""},{id:"prev-idea-3",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"marketing@poliedroguarulhos.com.br",title:'S\xE9rie "1 minuto de aprova\xE7\xE3o" com ex-alunos na USP',hook:"Entrevistas curtas contando a rotina de simulados e qual conselho dariam para quem est\xE1 estudando agora.",category:"depoimento",status:"em_producao",priority:"alta",authorRole:"agencia",authorUid:"preview-admin",authorName:"Gabriel Yuuki",authorEmail:Rr,upvoterIds:["u1","u2","u3"],upvoteCount:3,targetMonth:un(),referenceUrl:"",agencyNotes:"Formato com maior reten\xE7\xE3o e compartilhamento entre estudantes."}],Xw=[{id:"prev-del-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"contato@colegiocanada.com.br",title:"Reel \u2014 Tour pelos laborat\xF3rios e rotina escolar",category:"reels",status:"aguardando_cliente",dueDate:zn(3),previewUrl:"https://instagram.com/agencia.yuuki",description:"Edi\xE7\xE3o finalizada com legenda din\xE2mica e chamada para agendamento de visita.",clientFeedback:""},{id:"prev-del-2",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"marketing@poliedroguarulhos.com.br",title:"Relat\xF3rio Mensal de Capta\xE7\xE3o e Reels",category:"relatorio",status:"aprovado",dueDate:zn(1),previewUrl:"https://instagram.com/agencia.yuuki",description:"Consolidado de alcance org\xE2nico, leads qualificados e custo por matr\xEDcula.",clientFeedback:"Aprovado pela dire\xE7\xE3o!"}],Zw=[{id:"prev-task-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"colegio-canada@clientes.yuukimarketing.com",title:"Gravar v\xEDdeo tour nos laborat\xF3rios",date:zn(2),done:!1},{id:"prev-task-2",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"curso-poliedro-guarulhos@clientes.yuukimarketing.com",title:"Publicar Reel de depoimento de ex-aluno",date:zn(4),done:!1}];function qg(){return(window.location.pathname||"/").replace(/\/+$/,"").toLowerCase()||"/"}function e_(){return new URLSearchParams(window.location.search).get("preview")==="1"}function zg(){let n=qg(),e=e_();return n==="/admin"&&e?"open-admin":(n==="/portal"||n==="/clientes")&&e?"open-client":"login"}var p={authReady:!1,user:null,isAdmin:!1,view:zg(),openClientId:Gn[0].id,loginInput:"",showPassword:!1,signingIn:!1,authSwitching:!1,unverifiedAuthError:!1,authError:null,adminTab:"briefings",adminSelectedClientId:null,adminClientTab:"calendar",adminShowRequests:!1,adminShowVideoHub:!1,clientTab:"calendar",videoFilterStatus:"all",previewClientId:null,searchQuery:"",filterClient:"all",deliverableFilterStatus:"all",briefingFilterStatus:"all",ideaFilterStatus:"all",ideaFilterAuthor:"all",ideaSort:"votes",ideaShowDeleted:!1,calendarMonth:un(),selectedCalendarDate:qn(),calendarShowHolidays:!0,editingCalTaskId:null,clients:[],deliverables:[],briefings:[],ideas:[],calendarTasks:[],accessRequests:[],videoOrders:[],billingSettings:null,loadingData:!1,editingProfile:!1,revisionTargetId:null},iu=null,su=null,ou=null,au=null,lu=null,cu=null,du=null;function na(){[iu,su,ou,au,lu,cu,du].forEach(n=>{n&&n()}),iu=null,su=null,ou=null,au=null,lu=null,cu=null,du=null}function ji(n,e=null){p.view=n,p.authError=null,e&&`${window.location.pathname}${window.location.search}`!==e&&window.history.pushState({},"",e),W()}window.addEventListener("popstate",()=>{p.view=zg(),p.authError=null,W()});function v(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function hn(n){let e=String(n||"").trim();if(!e)return"";try{let t=new URL(e);if(t.protocol==="https:"||t.protocol==="http:")return t.toString()}catch{return""}return""}function mu(n){let e=String(n||"").trim();return e?e.startsWith("/")&&!e.startsWith("//")?e:hn(e):""}function Ve(n){if(!n)return 0;if(typeof n.toMillis=="function")return n.toMillis();if(typeof n.seconds=="number")return n.seconds*1e3;let e=Date.parse(String(n));return Number.isNaN(e)?0:e}function nt(n){if(!n)return"Sem prazo";if(/^\d{4}-\d{2}-\d{2}$/.test(n)){let[t,r,i]=n.split("-");return`${i}/${r}/${t}`}let e=Ve(n);return e?new Date(e).toLocaleDateString("pt-BR"):v(n)}function gu(n){if(!/^\d{4}-\d{2}$/.test(n||""))return n||"";let[e,t]=n.split("-").map(Number);return`${["Janeiro","Fevereiro","Mar\xE7o","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"][(t-1)%12]} ${e}`}function Sg(n,e){let[t,r]=n.split("-").map(Number),i=new Date(t,r-1+e,1);return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}`}function t_(n){if(!/^\d{4}-\d{2}-\d{2}$/.test(n||""))return nt(n);let[e,t,r]=n.split("-").map(Number);return new Date(e,t-1,r).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}function Gg(n){return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}function n_(n){let e=n%19,t=Math.floor(n/100),r=n%100,i=Math.floor(t/4),s=t%4,a=Math.floor((t+8)/25),l=Math.floor((t-a+1)/3),d=(19*e+t-i-l+15)%30,u=Math.floor(r/4),m=r%4,f=(32+2*s+2*u-d-m)%7,x=Math.floor((e+11*d+22*f)/451),A=Math.floor((d+f-7*x+114)/31),S=(d+f-7*x+114)%31+1;return new Date(n,A-1,S)}function eu(n,e){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()+e);return Gg(t)}function Cg(n,e,t,r){let i=new Date(n,e-1,1),a=1+(t-i.getDay()+7)%7+(r-1)*7;return`${n}-${String(e).padStart(2,"0")}-${String(a).padStart(2,"0")}`}function r_(n,e,t){let r=new Date(n,e,0),i=(r.getDay()-t+7)%7,s=r.getDate()-i;return`${n}-${String(e).padStart(2,"0")}-${String(s).padStart(2,"0")}`}function Wg(n,e){let t=`${n}-${String(e).padStart(2,"0")}`,r=(a,l)=>`${n}-${String(a).padStart(2,"0")}-${String(l).padStart(2,"0")}`,i=n_(n);return[{date:r(1,1),title:"Confraterniza\xE7\xE3o Universal",shortTitle:"Ano Novo",kind:"feriado",tip:"Mensagem de boas-vindas ao novo ano letivo para fam\xEDlias e alunos."},{date:r(1,24),title:"Dia Internacional da Educa\xE7\xE3o",shortTitle:"Dia da Educa\xE7\xE3o",kind:"educacao",tip:"Reel posicionando os diferenciais pedag\xF3gicos da institui\xE7\xE3o."},{date:r(1,25),title:"Anivers\xE1rio de S\xE3o Paulo",shortTitle:"Aniv. SP",kind:"comemorativa",tip:"Conte\xFAdo regional e prepara\xE7\xE3o para a volta \xE0s aulas."},{date:r(3,8),title:"Dia Internacional da Mulher",shortTitle:"Dia da Mulher",kind:"comemorativa",tip:"Homenagem \xE0s educadoras, coordenadoras, alunas e m\xE3es."},{date:r(3,15),title:"Dia da Escola",shortTitle:"Dia da Escola",kind:"educacao",tip:"Tour din\xE2mico pelos espa\xE7os da escola e bastidores do dia a dia."},{date:r(3,22),title:"Dia Mundial da \xC1gua",shortTitle:"Dia da \xC1gua",kind:"comemorativa",tip:"Mostrar projetos de sustentabilidade e ci\xEAncias dos alunos."},{date:r(4,2),title:"Conscientiza\xE7\xE3o do Autismo",shortTitle:"Autismo",kind:"educacao",tip:"Conte\xFAdo de inclus\xE3o e acolhimento escolar."},{date:r(4,18),title:"Dia Nacional do Livro Infantil",shortTitle:"Livro Infantil",kind:"educacao",tip:"Gravar alunos na biblioteca falando do livro favorito."},{date:r(4,19),title:"Dia dos Povos Ind\xEDgenas",shortTitle:"Povos Ind\xEDgenas",kind:"educacao",tip:"Cobertura de atividades culturais realizadas em sala."},{date:r(4,21),title:"Tiradentes",shortTitle:"Tiradentes",kind:"feriado",tip:"Aviso de feriado + dica r\xE1pida de hist\xF3ria para vestibulandos."},{date:r(4,28),title:"Dia da Educa\xE7\xE3o",shortTitle:"Dia da Educa\xE7\xE3o",kind:"educacao",tip:"Depoimento curto de professores ou ex-alunos sobre transforma\xE7\xE3o pela educa\xE7\xE3o."},{date:r(5,1),title:"Dia do Trabalho",shortTitle:"Dia do Trabalho",kind:"feriado",tip:"Homenagem \xE0 equipe escolar e aviso de funcionamento."},{date:Cg(n,5,0,2),title:"Dia das M\xE3es",shortTitle:"Dia das M\xE3es",kind:"comemorativa",tip:"Reel emocionante com recados espont\xE2neos dos alunos para as m\xE3es."},{date:r(5,15),title:"Dia Internacional da Fam\xEDlia",shortTitle:"Dia da Fam\xEDlia",kind:"educacao",tip:"Fortalecer v\xEDnculo escola-fam\xEDlia com fotos e bastidores de eventos."},{date:r(6,5),title:"Dia Mundial do Meio Ambiente",shortTitle:"Meio Ambiente",kind:"educacao",tip:"Mostrar projetos ecol\xF3gicos, hortas ou experimentos de ci\xEAncias."},{date:r(6,12),title:"Dia dos Namorados",shortTitle:"Namorados",kind:"comemorativa",tip:"Pauta leve para engajamento org\xE2nico nos Stories."},{date:r(6,24),title:"S\xE3o Jo\xE3o / Festa Junina",shortTitle:"Festa Junina",kind:"comemorativa",tip:"Cobertura em Reels dos bastidores, quadrilha e participa\xE7\xE3o das fam\xEDlias."},{date:r(7,20),title:"Dia do Amigo",shortTitle:"Dia do Amigo",kind:"comemorativa",tip:"V\xEDdeo leve de amizades constru\xEDdas na escola e no cursinho."},{date:r(7,26),title:"Dia dos Av\xF3s",shortTitle:"Dia dos Av\xF3s",kind:"comemorativa",tip:"Homenagem afetiva que gera alto compartilhamento entre fam\xEDlias."},{date:r(8,11),title:"Dia do Estudante",shortTitle:"Dia do Estudante",kind:"educacao",tip:"Reel protagonista com alunos contando rotina, sonhos e conquistas!"},{date:Cg(n,8,0,2),title:"Dia dos Pais",shortTitle:"Dia dos Pais",kind:"comemorativa",tip:"V\xEDdeo curto com depoimentos surpresa dos alunos para os pais."},{date:r(8,22),title:"Dia do Folclore",shortTitle:"Folclore",kind:"educacao",tip:"Cobertura das atividades culturais e apresenta\xE7\xF5es em sala."},{date:r(9,7),title:"Independ\xEAncia do Brasil",shortTitle:"Independ\xEAncia",kind:"feriado",tip:"Aviso de feriado e in\xEDcio do aquecimento para matr\xEDculas do pr\xF3ximo ano."},{date:r(9,15),title:"Dia do Cliente",shortTitle:"Dia do Cliente",kind:"comemorativa",tip:"Agradecimento \xE0s fam\xEDlias parceiras + prova social."},{date:r(9,21),title:"Dia da \xC1rvore",shortTitle:"Dia da \xC1rvore",kind:"educacao",tip:"Atividades ao ar livre e projetos ambientais da institui\xE7\xE3o."},{date:r(9,22),title:"In\xEDcio da Primavera",shortTitle:"Primavera",kind:"comemorativa",tip:"Abertura visual da temporada de matr\xEDculas e visitas guiadas."},{date:r(10,12),title:"N. Sra. Aparecida & Dia das Crian\xE7as",shortTitle:"Dia das Crian\xE7as",kind:"feriado",tip:"Semana da Crian\xE7a: Reels divertidos com brincadeiras e depoimentos."},{date:r(10,15),title:"Dia do Professor",shortTitle:"Dia do Professor",kind:"educacao",tip:"Uma das datas mais fortes do ano: homenagem real aos professores da casa!"},{date:r(10,29),title:"Dia Nacional do Livro",shortTitle:"Dia do Livro",kind:"educacao",tip:"Indica\xE7\xF5es de leitura de professores para ENEM e vestibulares."},{date:r(10,31),title:"Halloween",shortTitle:"Halloween",kind:"comemorativa",tip:"Cobertura criativa das aulas de ingl\xEAs e fantasias."},{date:r(11,2),title:"Finados",shortTitle:"Finados",kind:"feriado",tip:"Comunicado institucional s\xF3brio sobre funcionamento."},{date:r(11,15),title:"Proclama\xE7\xE3o da Rep\xFAblica",shortTitle:"Proclama\xE7\xE3o",kind:"feriado",tip:"Aviso de feriado + pauta de revis\xE3o de reta final de vestibulares."},{date:r(11,20),title:"Dia da Consci\xEAncia Negra",shortTitle:"Consci\xEAncia Negra",kind:"feriado",tip:"Destacar projetos pedag\xF3gicos, debates e mostras culturais da escola."},{date:r_(n,11,5),title:"Black Friday / Condi\xE7\xF5es Especiais",shortTitle:"Black Friday",kind:"comemorativa",tip:"Campanha de rematr\xEDcula antecipada ou bolsas de estudo."},{date:r(12,8),title:"Anivers\xE1rio de Guarulhos",shortTitle:"Aniv. Guarulhos",kind:"feriado",tip:"Feriado municipal em Guarulhos \u2014 \xF3timo gancho local de pertencimento!"},{date:r(12,21),title:"In\xEDcio do Ver\xE3o",shortTitle:"Ver\xE3o",kind:"comemorativa",tip:"Clima de f\xE9rias + retrospectiva dos melhores momentos do ano letivo."},{date:r(12,24),title:"V\xE9spera de Natal",shortTitle:"V\xE9spera Natal",kind:"comemorativa",tip:"Mensagem calorosa da dire\xE7\xE3o e equipe para todas as fam\xEDlias."},{date:r(12,25),title:"Natal",shortTitle:"Natal",kind:"feriado",tip:"Post institucional de Feliz Natal."},{date:r(12,31),title:"R\xE9veillon / Virada de Ano",shortTitle:"R\xE9veillon",kind:"comemorativa",tip:"Retrospectiva em Reel das conquistas, eventos e aprova\xE7\xF5es do ano!"},{date:eu(i,-47),title:"Carnaval",shortTitle:"Carnaval",kind:"feriado",tip:"Aviso de recesso escolar + atividades l\xFAdicas de carnaval na escola."},{date:eu(i,-2),title:"Sexta-feira Santa",shortTitle:"Sexta Santa",kind:"feriado",tip:"Comunicado de feriado prolongado para pais e alunos."},{date:Gg(i),title:"P\xE1scoa",shortTitle:"P\xE1scoa",kind:"comemorativa",tip:"Mensagem de P\xE1scoa e cobertura das atividades da semana."},{date:eu(i,60),title:"Corpus Christi",shortTitle:"Corpus Christi",kind:"feriado",tip:"Aviso de feriado e calend\xE1rio de provas/simulados."}].filter(a=>a.date.startsWith(t)).sort((a,l)=>a.date.localeCompare(l.date))}function i_(n){let e=String(n||"").replace(/\D/g,"").slice(0,11);return e.length<=2?e:e.length<=6?`(${e.slice(0,2)}) ${e.slice(2)}`:e.length<=10?`(${e.slice(0,2)}) ${e.slice(2,6)}-${e.slice(6)}`:`(${e.slice(0,2)}) ${e.slice(2,7)}-${e.slice(7)}`}function M(n,e="success"){let t=document.getElementById("toast-root");if(!t)return;let r=document.createElement("div"),i=e==="error"?"bg-red-50 text-red-800 border-red-200":e==="info"?"bg-[#FFF5EE] text-[#0F172A] border-[#FFD7BA]":"bg-[#131316] text-white border-[#27272A]";r.className=`pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-sm font-medium flex items-center justify-between gap-3 transition-all ${i}`,r.innerHTML=`<span>${v(n)}</span>`,t.appendChild(r),setTimeout(()=>{r.style.opacity="0",r.style.transform="translateY(8px)",setTimeout(()=>r.remove(),250)},3800)}function pn(){return!p.user}function qi(){return pn()?{clients:Gn,deliverables:Xw,briefings:Qw,ideas:Jw,calendarTasks:Zw,accessRequests:[],videoOrders:Fg}:{clients:p.clients,deliverables:p.deliverables,briefings:p.briefings,ideas:p.ideas,calendarTasks:p.calendarTasks,accessRequests:p.accessRequests,videoOrders:p.videoOrders}}function Z(){return p.user?!0:(M("Fa\xE7a login para salvar altera\xE7\xF5es no portal.","info"),ji("login","/login"),!1)}var ta={ativo:{label:"Ativo",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},onboarding:{label:"Onboarding",cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},pausado:{label:"Pausado",cls:"bg-slate-100 text-slate-600 border-slate-200"}},Wn={em_producao:{label:"Em produ\xE7\xE3o",cls:"bg-sky-50 text-sky-700 border-sky-200"},aguardando_cliente:{label:"Aguardando voc\xEA",cls:"bg-amber-50 text-amber-800 border-amber-200"},ajustes:{label:"Ajustes solicitados",cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},aprovado:{label:"Aprovado",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"}},zi={reels:"Reels",campanha:"Campanha / Ads",relatorio:"Relat\xF3rio Mensal",arte:"Design / Arte"},uu={matriculas:"Capta\xE7\xE3o de Matr\xEDculas",autoridade:"Autoridade & Posicionamento",evento:"Evento / Feira / Aula Aberta",lancamento:"Lan\xE7amento / Curso Novo",institucional:"Institucional / Aviso"},Ui={reels:"Reels / V\xEDdeo Curto",ads:"Campanha de Tr\xE1fego (Ads)",carrossel:"Carrossel / Artes",youtube:"V\xEDdeo Longo / YouTube",cobertura:"Cobertura Presencial"},hu={normal:{label:"Normal",cls:"bg-slate-100 text-slate-700 border-slate-200"},alta:{label:"Alta prioridade",cls:"bg-amber-50 text-amber-800 border-amber-200"},campanha_critica:{label:"Campanha cr\xEDtica",cls:"bg-red-50 text-red-700 border-red-200"}},jn={recebido:{label:"Recebido",step:1,cls:"bg-amber-50 text-amber-800 border-amber-200"},em_analise:{label:"Em an\xE1lise",step:2,cls:"bg-sky-50 text-sky-700 border-sky-200"},precisa_info:{label:"Precisa de info",step:2,cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},aprovado_producao:{label:"Aprovado p/ produ\xE7\xE3o",step:4,cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},arquivado:{label:"Arquivado",step:0,cls:"bg-slate-100 text-slate-600 border-slate-200"}},Xo={pendente:{label:"Aguardando parecer",cls:"bg-slate-100 text-slate-600"},viavel:{label:"Vi\xE1vel \u2014 pronto p/ produzir",cls:"bg-emerald-100 text-emerald-800"},ajustar_escopo:{label:"Ajustar escopo / gancho",cls:"bg-amber-100 text-amber-900"},aguardar_calendario:{label:"Encaixar no pr\xF3ximo ciclo",cls:"bg-sky-100 text-sky-800"}},pu={reels:"Reels",ads:"Campanha / Ads",institucional:"Institucional",bastidores:"Bastidores da Escola",depoimento:"Depoimento / Prova Social"},Bi={ideia:{label:"Nova ideia",cls:"bg-slate-100 text-slate-700 border-slate-200"},aprovada_calendario:{label:"Aprovada p/ pauta",cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},em_producao:{label:"Em produ\xE7\xE3o",cls:"bg-sky-50 text-sky-700 border-sky-200"},publicada:{label:"Publicada",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},descartada:{label:"Arquivada",cls:"bg-slate-100 text-slate-500 border-slate-200"}},kg={baixa:{label:"Baixa",cls:"text-slate-500"},media:{label:"M\xE9dia",cls:"text-amber-700"},alta:{label:"Alta",cls:"text-[#FF7314]"}},Dg={pendente:{label:"Pendente",cls:"bg-amber-50 text-amber-800 border-amber-200"},aprovado:{label:"Aprovado",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},recusado:{label:"Recusado",cls:"bg-red-50 text-red-700 border-red-200"}},s_=new Set(["admin","gabriel","yuuki","gabriel yuuki","administrador",Rr]);function o_(n){let e=String(n||"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();return s_.has(e)?Rr:""}function a_(n){let e=o_(n);return e||jg(n)}function l_(n){let e=n?.code||"";return e==="auth/operation-not-allowed"?"Login por senha temporariamente indispon\xEDvel. Fale com a equipe Yuuki.":e==="auth/invalid-credential"||e==="auth/wrong-password"||e==="auth/user-not-found"?"Login ou senha incorretos. Verifique os dados e tente novamente.":e==="auth/user-disabled"?"Este acesso foi desativado. Fale com a equipe Yuuki.":e==="auth/too-many-requests"?"Muitas tentativas em sequ\xEAncia. Aguarde alguns instantes e tente novamente.":e==="auth/network-request-failed"?"Sem conex\xE3o com a internet. Verifique sua rede e tente novamente.":"N\xE3o foi poss\xEDvel concluir o login agora. Tente novamente em instantes."}async function c_(n,e){let t=String(n||"").trim();p.loginInput=t;let r=a_(t);if(!r){p.authError="Informe seu login para entrar.",W();return}if(!e||e.length<6){p.authError="A senha precisa ter no m\xEDnimo 6 caracteres.",W();return}p.signingIn=!0,p.authSwitching=!0,p.authError=null,W();try{Bn.currentUser&&(na(),await Qs(Bn));let i=await _l(Bn,r,e),s=(i.user.email||"").trim().toLowerCase();p.user=i.user,p.isAdmin=!!(i.user.emailVerified&&s===Rr),p.previewClientId=null,p.adminSelectedClientId=null,p.clientTab="calendar",window.history.replaceState({},"",p.isAdmin?"/admin":"/portal"),Yg(i.user)}catch(i){p.authError=l_(i)}finally{p.authSwitching=!1,p.signingIn=!1,W()}}async function Kg(n,e,t){if(!p.user)throw new Error("Fa\xE7a login como administrador primeiro.");let r=await p.user.getIdToken(),i=await fetch("/api/admin/provision-client-auth",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},body:JSON.stringify({email:n,password:e,displayName:t})}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"Erro ao configurar senha no servidor.");return s}var Hg=Tg({getState:()=>p,requireAuth:()=>Z(),showToast:(n,e)=>M(n,e),closeModal:()=>He(),escapeHtml:n=>v(n),onBillingUpdated:n=>{p.billingSettings=n,W()}});async function Zo(){na(),p.clients=[],p.deliverables=[],p.briefings=[],p.ideas=[],p.calendarTasks=[],p.accessRequests=[],p.videoOrders=[],p.billingSettings=null,p.previewClientId=null,p.adminSelectedClientId=null,p.adminShowRequests=!1,p.adminShowVideoHub=!1,p.editingCalTaskId=null,p.unverifiedAuthError=!1,p.authError=null,p.user=null,p.isAdmin=!1,await Qs(Bn),ji("login","/login")}function Yg(n){if(na(),!n)return;let e=(n.email||"").trim().toLowerCase(),t=!!(n.emailVerified&&e===Rr);if(p.isAdmin=t,p.unverifiedAuthError=!1,!n.emailVerified){p.unverifiedAuthError=!0,p.loadingData=!1,W();return}p.loadingData=!0,W();let r=t?ue(q,"clients"):ln(ue(q,"clients"),cn("clientEmail","==",e)),i=t?ue(q,"deliverables"):ln(ue(q,"deliverables"),cn("clientEmail","==",e)),s=t?ue(q,"briefings"):ln(ue(q,"briefings"),cn("clientEmail","==",e)),a=t?ue(q,"ideas"):ln(ue(q,"ideas"),cn("clientEmail","==",e)),l=t?ue(q,"calendarTasks"):ln(ue(q,"calendarTasks"),cn("clientEmail","==",e)),d=t?ue(q,"accessRequests"):ln(ue(q,"accessRequests"),cn("ownerId","==",n.uid)),u=t?ue(q,"videoOrders"):ln(ue(q,"videoOrders"),cn("clientEmail","==",e)),m=new Set,f=A=>{m.add(A),m.has("clients")&&m.size>=4&&(p.loadingData=!1),W()},x=(A,S)=>{console.error(`Firestore listener error (${S}):`,A),m.add(S),(m.has("clients")||m.size>=4)&&(p.loadingData=!1),W()};iu=dn(r,A=>{p.clients=A.docs.map(S=>({id:S.id,...S.data()})).sort((S,T)=>(S.name||"").localeCompare(T.name||"","pt-BR")),f("clients")},A=>x(A,"clients")),su=dn(i,A=>{p.deliverables=A.docs.map(S=>({id:S.id,...S.data()})).sort((S,T)=>Ve(T.updatedAt)-Ve(S.updatedAt)),f("deliverables")},A=>x(A,"deliverables")),ou=dn(s,A=>{p.briefings=A.docs.map(S=>({id:S.id,...S.data()})).sort((S,T)=>Ve(T.updatedAt)-Ve(S.updatedAt)),f("briefings")},A=>x(A,"briefings")),au=dn(a,A=>{p.ideas=A.docs.map(S=>({id:S.id,...S.data()})).sort((S,T)=>Ve(T.updatedAt)-Ve(S.updatedAt)),f("ideas")},A=>x(A,"ideas")),lu=dn(l,A=>{p.calendarTasks=A.docs.map(S=>({id:S.id,...S.data()})).sort((S,T)=>(S.date||"").localeCompare(T.date||"")||Ve(S.createdAt)-Ve(T.createdAt)),W()},A=>x(A,"calendarTasks")),cu=dn(d,A=>{p.accessRequests=A.docs.map(S=>({id:S.id,...S.data()})).sort((S,T)=>Ve(T.createdAt)-Ve(S.createdAt)),W()},A=>x(A,"accessRequests")),du=dn(u,A=>{p.videoOrders=A.docs.map(S=>({id:S.id,...S.data()})).sort((S,T)=>Ve(T.updatedAt)-Ve(S.updatedAt)),W()},A=>x(A,"videoOrders")),Hg.loadBillingSettings()}Il(Bn,n=>{p.authSwitching||(p.authReady=!0,p.user=n,n?Yg(n):(na(),p.isAdmin=!1,p.clients=[],p.deliverables=[],p.briefings=[],p.ideas=[],p.calendarTasks=[],p.accessRequests=[],p.videoOrders=[],p.billingSettings=null,p.previewClientId=null,p.adminSelectedClientId=null,p.adminShowVideoHub=!1,p.unverifiedAuthError=!1,p.loadingData=!1,W()))});async function d_(){if(!Z(!0))return;let n=Gn.map(({id:r,...i})=>i),e=new Set(p.clients.map(r=>(r.clientEmail||"").toLowerCase())),t=0;try{for(let r of n){if(e.has(r.clientEmail.toLowerCase()))continue;let i=await Ke(ue(q,"clients"),{...r,createdAt:H(),updatedAt:H()});t+=1,t===1&&(await Ke(ue(q,"deliverables"),{clientId:i.id,clientName:r.name,clientEmail:r.clientEmail,title:"Reel \u2014 Tour pelos laborat\xF3rios e rotina escolar",category:"reels",status:"aguardando_cliente",dueDate:zn(3),previewUrl:"https://instagram.com/agencia.yuuki",description:"Edi\xE7\xE3o finalizada com legenda din\xE2mica e chamada para agendamento de visita.",clientFeedback:"",createdAt:H(),updatedAt:H()}),await Ke(ue(q,"ideas"),{clientId:i.id,clientName:r.name,clientEmail:r.clientEmail,title:'Reel: "3 perguntas que todo pai faz na visita \xE0 escola"',hook:"Come\xE7ar no port\xE3o da escola com a coordenadora respondendo de forma direta sobre acolhimento, seguran\xE7a e ensino m\xE9dio.",category:"reels",status:"aprovada_calendario",priority:"alta",authorRole:"agencia",authorUid:p.user.uid,authorName:p.user.displayName||"Gabriel Yuuki",authorEmail:(p.user.email||"").toLowerCase(),upvoterIds:[],upvoteCount:0,targetMonth:un(),referenceUrl:"",agencyNotes:"Grava\xE7\xE3o r\xE1pida de 15 min com microfone lapela \u2014 \xF3timo para rodar em tr\xE1fego local.",createdAt:H(),updatedAt:H()}))}M(t>0?`${t} perfis carregados (Col\xE9gio Canad\xE1, Curso Poliedro Guarulhos e Almir Vieira)! Clique em "Definir Senha" em cada card.`:"Os 3 perfis j\xE1 est\xE3o cadastrados.")}catch(r){M("Erro ao carregar clientes base.","error"),le(r,ie.CREATE,"clients")}}async function u_(n,e=null){if(!Z(!0))return;let t=jg(n.clientEmail||n.name);if(!t){M("Informe o login (nome da escola ou professor).","error");return}let r=String(n.clientPassword||"");if(r&&r.length<6){M("A senha do cliente precisa ter no m\xEDnimo 6 caracteres.","error");return}let i={name:n.name.trim(),segment:n.segment.trim(),clientEmail:t,status:n.status,plan:n.plan.trim()||"Gest\xE3o de Marketing Educacional",monthlyReelsGoal:Math.max(0,Math.min(100,Number.parseInt(n.monthlyReelsGoal,10)||0)),contactName:(n.contactName||"").trim(),whatsapp:(n.whatsapp||"").trim(),instagram:(n.instagram||"").trim(),logoUrl:(n.logoUrl||"").trim(),notes:(n.notes||"").trim(),driveUrl:(n.driveUrl||"").trim(),canvaUrl:(n.canvaUrl||"").trim(),adsReportUrl:(n.adsReportUrl||"").trim(),brandGuidelines:(n.brandGuidelines||"").trim(),updatedAt:H()};try{if(e){let s=Jd(q);s.update(re(q,"clients",e),i);let a=[["deliverables",p.deliverables],["briefings",p.briefings],["ideas",p.ideas],["calendarTasks",p.calendarTasks]];for(let[l,d]of a)for(let u of d.filter(m=>m.clientId===e))(u.clientEmail!==i.clientEmail||u.clientName!==i.name)&&s.update(re(q,l,u.id),{clientEmail:i.clientEmail,clientName:i.name,updatedAt:H()});await s.commit()}else await Ke(ue(q,"clients"),{...i,createdAt:H()});if(r)try{await Kg(i.clientEmail,r,i.name),M(e?"Cliente e senha atualizados com sucesso!":"Cliente cadastrado e senha criada!")}catch(s){M(`Cliente salvo, mas a senha falhou: ${s.message}`,"error")}else M(e?"Cliente atualizado com sucesso.":"Novo cliente cadastrado!");He()}catch(s){M("N\xE3o foi poss\xEDvel salvar os dados do cliente. Verifique os links (https://).","error"),le(s,e?ie.UPDATE:ie.CREATE,"clients")}}async function h_(n,e){if(Z(!0)&&window.confirm(`Remover "${e}" junto com entregas, briefings, tarefas e ideias vinculadas?`))try{let t=Jd(q);p.deliverables.filter(r=>r.clientId===n).forEach(r=>t.delete(re(q,"deliverables",r.id))),p.briefings.filter(r=>r.clientId===n).forEach(r=>t.delete(re(q,"briefings",r.id))),p.ideas.filter(r=>r.clientId===n).forEach(r=>t.delete(re(q,"ideas",r.id))),p.calendarTasks.filter(r=>r.clientId===n).forEach(r=>t.delete(re(q,"calendarTasks",r.id))),t.delete(re(q,"clients",n)),await t.commit(),p.previewClientId===n&&(p.previewClientId=null),p.adminSelectedClientId===n&&(p.adminSelectedClientId=null),M("Cliente e dados vinculados removidos.")}catch(t){M("Erro ao remover cliente.","error"),le(t,ie.DELETE,`clients/${n}`)}}async function p_(n,e){if(Z(!0))try{await ye(re(q,"clients",n),{status:e,updatedAt:H()}),M("Status do cliente atualizado.")}catch(t){M("Erro ao atualizar status do cliente.","error"),le(t,ie.UPDATE,`clients/${n}`)}}async function f_(n,e=null){if(!Z(!0))return;let t=p.clients.find(i=>i.id===n.clientId);if(!t){M("Selecione um cliente v\xE1lido.","error");return}let r={clientId:t.id,clientName:t.name,clientEmail:t.clientEmail.toLowerCase(),title:n.title.trim(),category:n.category,status:n.status,dueDate:(n.dueDate||"").trim(),previewUrl:(n.previewUrl||"").trim(),description:(n.description||"").trim(),clientFeedback:(n.clientFeedback||"").trim(),updatedAt:H()};try{e?(await ye(re(q,"deliverables",e),r),M("Entrega atualizada.")):(await Ke(ue(q,"deliverables"),{...r,createdAt:H()}),M("Entrega criada para o cliente.")),He()}catch(i){M("Erro ao salvar entrega.","error"),le(i,e?ie.UPDATE:ie.CREATE,"deliverables")}}async function m_(n){if(Z(!0)&&window.confirm("Excluir esta entrega permanentemente?"))try{await Dr(re(q,"deliverables",n)),M("Entrega exclu\xEDda.")}catch(e){M("Erro ao excluir entrega.","error"),le(e,ie.DELETE,`deliverables/${n}`)}}async function Pg(n,e,t="Entrega atualizada."){if(Z(!0))try{await ye(re(q,"deliverables",n),{...e,updatedAt:H()}),M(t)}catch(r){M("Erro ao atualizar entrega.","error"),le(r,ie.UPDATE,`deliverables/${n}`)}}async function Rg(n,e,t=""){if(Z(!1))try{await ye(re(q,"deliverables",n),{status:e,clientFeedback:t.trim(),updatedAt:H()}),p.revisionTargetId=null,M(e==="aprovado"?"Entrega aprovada!":"Pedido de ajuste enviado!"),W()}catch(r){M("N\xE3o foi poss\xEDvel registrar sua revis\xE3o.","error"),le(r,ie.UPDATE,`deliverables/${n}`)}}async function g_(n,e,t=null){if(!Z(p.isAdmin))return;let r=p.user;if(!r||!e)return;let i=String(n.coreMessage??t?.coreMessage??"").trim();try{t&&!p.isAdmin?(await ye(re(q,"briefings",t.id),{title:n.title.trim(),objective:n.objective,format:n.format,targetAudience:n.targetAudience.trim(),coreMessage:i,cta:(n.cta||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),desiredDate:(n.desiredDate||"").trim(),urgency:n.urgency,status:"recebido",updatedAt:H()}),M("Briefing atualizado e reenviado para an\xE1lise!")):t&&p.isAdmin?(await ye(re(q,"briefings",t.id),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),title:n.title.trim(),objective:n.objective,format:n.format,targetAudience:n.targetAudience.trim(),coreMessage:i,cta:(n.cta||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),desiredDate:(n.desiredDate||"").trim(),urgency:n.urgency,status:n.status,agencyVerdict:n.agencyVerdict,agencyAnalysis:(n.agencyAnalysis||"").trim(),linkedDeliverableId:t.linkedDeliverableId||"",updatedAt:H()}),M("An\xE1lise de briefing salva!")):(await Ke(ue(q,"briefings"),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),createdByUid:r.uid,title:n.title.trim(),objective:n.objective,format:n.format,targetAudience:n.targetAudience.trim(),coreMessage:i,cta:(n.cta||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),desiredDate:(n.desiredDate||"").trim(),urgency:n.urgency,status:p.isAdmin?n.status||"em_analise":"recebido",agencyVerdict:p.isAdmin&&n.agencyVerdict||"pendente",agencyAnalysis:p.isAdmin?(n.agencyAnalysis||"").trim():"",linkedDeliverableId:"",createdAt:H(),updatedAt:H()}),M(n.desiredDate?"Briefing enviado e marcado no calend\xE1rio!":"Solicita\xE7\xE3o de briefing enviada!")),He()}catch(s){M("Erro ao salvar briefing. Verifique os campos.","error"),le(s,t?ie.UPDATE:ie.CREATE,"briefings")}}async function b_(n){if(Z(p.isAdmin)&&window.confirm("Excluir esta solicita\xE7\xE3o de briefing?"))try{await Dr(re(q,"briefings",n)),M("Briefing exclu\xEDdo.")}catch(e){M("Erro ao excluir briefing.","error"),le(e,ie.DELETE,`briefings/${n}`)}}async function tu(n,e,t="Briefing atualizado."){if(Z(!0))try{await ye(re(q,"briefings",n),{...e,updatedAt:H()}),M(t)}catch(r){M("Erro ao atualizar briefing.","error"),le(r,ie.UPDATE,`briefings/${n}`)}}async function v_(n){if(!Z(!0))return;let e={reels:"reels",ads:"campanha",carrossel:"arte",youtube:"reels",cobertura:"reels"},t=[n.coreMessage,n.targetAudience?`P\xFAblico: ${n.targetAudience}`:"",n.cta?`CTA: ${n.cta}`:""].filter(Boolean);try{let r=await Ke(ue(q,"deliverables"),{clientId:n.clientId,clientName:n.clientName,clientEmail:n.clientEmail.toLowerCase(),title:n.title.slice(0,140),category:e[n.format]||"reels",status:"em_producao",dueDate:n.desiredDate||"",previewUrl:n.referenceUrl||"",description:t.join(" | ").slice(0,1e3),clientFeedback:"",createdAt:H(),updatedAt:H()});await ye(re(q,"briefings",n.id),{status:"aprovado_producao",agencyVerdict:n.agencyVerdict==="pendente"?"viavel":n.agencyVerdict,linkedDeliverableId:r.id,updatedAt:H()}),M("Briefing promovido para Entregas!")}catch(r){M("Erro ao promover briefing.","error"),le(r,ie.CREATE,"deliverables")}}async function Qg(n,e){if(!Z(p.isAdmin))return;let t=p.user;if(!t||!e)return;let r=String(n.title||"").trim(),i=String(n.date||"").trim();if(!r||!/^\d{4}-\d{2}-\d{2}$/.test(i)){M("Informe o t\xEDtulo e a data da tarefa.","error");return}try{await Ke(ue(q,"calendarTasks"),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),createdByUid:t.uid,title:r.slice(0,140),date:i,done:!1,createdAt:H(),updatedAt:H()}),p.calendarMonth=i.slice(0,7),p.selectedCalendarDate=i,M("Tarefa adicionada ao calend\xE1rio!"),W()}catch(s){M("Erro ao adicionar tarefa.","error"),le(s,ie.CREATE,"calendarTasks")}}async function y_(n){if(Z(p.isAdmin))try{await ye(re(q,"calendarTasks",n.id),{done:!n.done,updatedAt:H()})}catch(e){M("Erro ao atualizar tarefa.","error"),le(e,ie.UPDATE,`calendarTasks/${n.id}`)}}async function x_(n){if(Z(p.isAdmin))try{await Dr(re(q,"calendarTasks",n)),p.editingCalTaskId===n&&(p.editingCalTaskId=null),M("Tarefa removida.")}catch(e){M("Erro ao remover tarefa.","error"),le(e,ie.DELETE,`calendarTasks/${n}`)}}async function E_(n,e,t){if(!Z(p.isAdmin))return;let r=String(e||"").trim(),i=String(t||"").trim();if(!r||!/^\d{4}-\d{2}-\d{2}$/.test(i)){M("Informe o t\xEDtulo e uma data v\xE1lida.","error");return}try{await ye(re(q,"calendarTasks",n),{title:r.slice(0,140),date:i,updatedAt:H()}),p.editingCalTaskId=null,p.calendarMonth=i.slice(0,7),p.selectedCalendarDate=i,M("Tarefa atualizada!"),W()}catch(s){M("Erro ao editar tarefa.","error"),le(s,ie.UPDATE,`calendarTasks/${n}`)}}async function w_(n,e,t=null){if(!Z(p.isAdmin))return;let r=p.user;if(!(!r||!e))try{t&&!p.isAdmin?(await ye(re(q,"ideas",t.id),{title:n.title.trim(),hook:(n.hook||"").trim(),category:n.category,priority:n.priority,targetMonth:(n.targetMonth||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),updatedAt:H()}),M("Ideia atualizada!")):t&&p.isAdmin?(await ye(re(q,"ideas",t.id),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),title:n.title.trim(),hook:(n.hook||"").trim(),category:n.category,status:n.status,priority:n.priority,targetMonth:(n.targetMonth||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),agencyNotes:(n.agencyNotes||"").trim(),updatedAt:H()}),M("Ideia atualizada no banco!")):(await Ke(ue(q,"ideas"),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),title:n.title.trim(),hook:(n.hook||"").trim(),category:n.category,status:p.isAdmin&&n.status||"ideia",priority:n.priority||"media",authorRole:p.isAdmin?"agencia":"cliente",authorUid:r.uid,authorName:(r.displayName||(p.isAdmin?"Equipe Yuuki":e.contactName||e.name)).slice(0,120),authorEmail:(r.email||"").trim().toLowerCase(),upvoterIds:[],upvoteCount:0,targetMonth:(n.targetMonth||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),agencyNotes:p.isAdmin?(n.agencyNotes||"").trim():"",createdAt:H(),updatedAt:H()}),M("Nova ideia adicionada!")),He()}catch(i){M("Erro ao salvar ideia.","error"),le(i,t?ie.UPDATE:ie.CREATE,"ideas")}}async function __(n){if(!Z(p.isAdmin))return;let e=p.user?.uid;if(!e)return;let t=Array.isArray(n.upvoterIds)?n.upvoterIds:[],r=t.includes(e),i=r?t.filter(a=>a!==e):[...t,e],s=r?Math.max(0,(n.upvoteCount||0)-1):(n.upvoteCount||0)+1;try{await ye(re(q,"ideas",n.id),{upvoterIds:i,upvoteCount:s,updatedAt:H()})}catch(a){M("N\xE3o foi poss\xEDvel registrar seu voto agora.","error"),le(a,ie.UPDATE,`ideas/${n.id}`)}}async function I_(n,e){if(Z(!0))try{await ye(re(q,"ideas",n),{status:e,updatedAt:H()}),M("Status da ideia atualizado.")}catch(t){M("Erro ao atualizar status.","error"),le(t,ie.UPDATE,`ideas/${n}`)}}async function F_(n,e,t="Ideia atualizada."){if(Z(!0))try{await ye(re(q,"ideas",n),{...e,updatedAt:H()}),M(t)}catch(r){M("Erro ao atualizar ideia.","error"),le(r,ie.UPDATE,`ideas/${n}`)}}async function A_(n,e,t){if(!Z(!0))return;let r=p.user,i=String(n||"").trim();if(!(!r||!t||!i))try{await Ke(ue(q,"ideas"),{clientId:t.id,clientName:t.name,clientEmail:t.clientEmail.toLowerCase(),title:i.slice(0,140),hook:"",category:e||"reels",status:"ideia",priority:"media",authorRole:"agencia",authorUid:r.uid,authorName:(r.displayName||"Equipe Yuuki").slice(0,120),authorEmail:(r.email||"").trim().toLowerCase(),upvoterIds:[],upvoteCount:0,targetMonth:un(),referenceUrl:"",agencyNotes:"",createdAt:H(),updatedAt:H()}),M("Ideia adicionada!")}catch(s){M("Erro ao adicionar ideia.","error"),le(s,ie.CREATE,"ideas")}}async function T_(n){if(!Z(!0))return;let e={reels:"reels",ads:"campanha",institucional:"reels",bastidores:"reels",depoimento:"reels"};try{await Ke(ue(q,"deliverables"),{clientId:n.clientId,clientName:n.clientName,clientEmail:n.clientEmail.toLowerCase(),title:n.title.slice(0,140),category:e[n.category]||"reels",status:"em_producao",dueDate:"",previewUrl:n.referenceUrl||"",description:`${n.hook||""}${n.agencyNotes?` | Nota Yuuki: ${n.agencyNotes}`:""}`.trim().slice(0,1e3),clientFeedback:"",createdAt:H(),updatedAt:H()}),await ye(re(q,"ideas",n.id),{status:"em_producao",updatedAt:H()}),M("Ideia enviada para produ\xE7\xE3o (Entregas)!")}catch(t){M("Erro ao enviar ideia para produ\xE7\xE3o.","error"),le(t,ie.CREATE,"deliverables")}}async function S_(n){if(!Z(p.isAdmin))return;let e=p.user;if(!e||!n)return;let t=p.isAdmin?"Mover esta ideia para a aba Apagadas? Voc\xEA poder\xE1 restaur\xE1-la depois.":"Apagar esta ideia do seu Banco de Ideias?";if(!window.confirm(t))return;let r=(e.displayName||(p.isAdmin?"Equipe Yuuki":n.clientName||"Cliente")).slice(0,120);try{await ye(re(q,"ideas",n.id),{deleted:!0,deletedAt:H(),deletedByUid:e.uid,deletedByName:r,deletedByRole:p.isAdmin?"agencia":"cliente",updatedAt:H()}),M(p.isAdmin?"Ideia movida para Apagadas.":"Ideia apagada do Banco de Ideias.")}catch(i){M("Erro ao apagar ideia.","error"),le(i,ie.UPDATE,`ideas/${n.id}`)}}async function C_(n){if(Z(!0)&&n)try{await ye(re(q,"ideas",n.id),{deleted:!1,deletedAt:null,deletedByUid:"",deletedByName:"",deletedByRole:"",updatedAt:H()}),M("Ideia restaurada para o Banco de Ideias!")}catch(e){M("Erro ao restaurar ideia.","error"),le(e,ie.UPDATE,`ideas/${n.id}`)}}async function k_(n){if(Z(!0)&&window.confirm("Excluir esta ideia DEFINITIVAMENTE? Essa a\xE7\xE3o n\xE3o pode ser desfeita."))try{await Dr(re(q,"ideas",n)),M("Ideia exclu\xEDda definitivamente.")}catch(e){M("Erro ao excluir ideia.","error"),le(e,ie.DELETE,`ideas/${n}`)}}async function D_(n,e,t,r){if(Z(!1))try{await ye(re(q,"clients",n),{contactName:e.trim(),whatsapp:t.trim(),instagram:r.trim(),updatedAt:H()}),p.editingProfile=!1,M("Dados de contato atualizados."),W()}catch(i){M("Erro ao atualizar contato.","error"),le(i,ie.UPDATE,`clients/${n}`)}}async function P_(n){if(!Z(!1))return;let e=p.user;try{await Ke(ue(q,"accessRequests"),{ownerId:e.uid,name:n.name.trim(),email:(e.email||"").trim().toLowerCase(),institution:n.institution.trim(),roleTitle:n.roleTitle.trim(),whatsapp:n.whatsapp.trim(),message:(n.message||"").trim(),status:"pendente",createdAt:H(),updatedAt:H()}),M("Solicita\xE7\xE3o enviada! A equipe Yuuki vai liberar seu acesso em breve.")}catch(t){M("N\xE3o foi poss\xEDvel enviar a solicita\xE7\xE3o.","error"),le(t,ie.CREATE,"accessRequests")}}async function R_(n){if(Z(!0))try{let e=n.email.toLowerCase();p.clients.some(r=>r.clientEmail?.toLowerCase()===e)||await Ke(ue(q,"clients"),{name:n.institution,segment:"Escola Particular",clientEmail:e,status:"ativo",plan:"Gest\xE3o de Marketing Educacional",monthlyReelsGoal:8,contactName:n.name,whatsapp:n.whatsapp,instagram:"",logoUrl:"",notes:n.message||`Vinculado via solicita\xE7\xE3o (${n.roleTitle}).`,driveUrl:"",canvaUrl:"",adsReportUrl:"",brandGuidelines:"",createdAt:H(),updatedAt:H()}),await ye(re(q,"accessRequests",n.id),{status:"aprovado",updatedAt:H()}),M(`Acesso aprovado e cliente "${n.institution}" vinculado!`)}catch(e){M("Erro ao aprovar solicita\xE7\xE3o.","error"),le(e,ie.UPDATE,`accessRequests/${n.id}`)}}async function N_(n){if(Z(!0))try{await ye(re(q,"accessRequests",n),{status:"recusado",updatedAt:H()}),M("Solicita\xE7\xE3o recusada.")}catch(e){M("Erro ao atualizar solicita\xE7\xE3o.","error"),le(e,ie.UPDATE,`accessRequests/${n}`)}}async function O_(n){if(Z(!1))try{await Dr(re(q,"accessRequests",n)),M("Solicita\xE7\xE3o cancelada.")}catch(e){M("Erro ao cancelar solicita\xE7\xE3o.","error"),le(e,ie.DELETE,`accessRequests/${n}`)}}function V_(){let n=Mt(p.user?.email||"",p.user?.displayName||"");return`
    ${Kn()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-12 px-4 flex items-center justify-center">
      <div class="max-w-lg w-full bg-white rounded-3xl border border-[#FFD7BA] shadow-sm p-7 sm:p-9 space-y-4">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold uppercase tracking-wider">
          Ativa\xE7\xE3o pendente
        </span>
        <h1 class="font-display text-2xl font-extrabold text-[#0F172A]">Seu acesso precisa ser ativado</h1>
        <p class="text-sm text-[#475569] leading-relaxed">
          O login <strong>${v(n)}</strong> entrou com sucesso, mas ainda n\xE3o foi ativado pelo painel da Yuuki. Pe\xE7a ao administrador para clicar em <strong>"Definir senha"</strong> no seu perfil para liberar na hora.
        </p>
        <div class="pt-2 flex flex-wrap gap-2.5">
          <button id="btn-signout-unverified" type="button" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">
            Voltar ao login
          </button>
        </div>
      </div>
    </main>
  `}function Ng(){let n=`${Nr}?text=${encodeURIComponent("Ol\xE1! Preciso de ajuda para acessar o portal da Yuuki.")}`,e=!!p.user,t=e?p.isAdmin?"Admin":Mt(p.user.email,p.user.displayName||"Cliente"):"";return`
    <div class="min-h-screen flex flex-col lg:flex-row bg-white">
      <div class="w-full lg:w-1/2 flex flex-col justify-between px-5 sm:px-10 lg:px-14 py-6 sm:py-8">
        <div class="flex items-center justify-between gap-2">
          <a href="/" class="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#FF7314] transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
            <span>Voltar para o site</span>
          </a>
        </div>

        <div class="w-full max-w-md mx-auto my-10 lg:my-auto">
          <div class="flex items-center justify-between gap-3 mb-5">
            <img src="/logo-yuuki.png" alt="Logo Yuuki" class="h-10 w-auto object-contain lg:hidden" />
            <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-[#FF7314]"></span>
              Portal Yuuki
            </span>
          </div>

          <h1 class="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Entre na sua \xE1rea da Yuuki
          </h1>
          <p class="mt-3 text-[#475569] text-sm sm:text-base leading-relaxed">
            Informe seu <strong>login</strong> e <strong>senha</strong> para acessar seu painel. Voc\xEA ser\xE1 direcionado automaticamente para o seu perfil.
          </p>

          ${e?`<div class="mt-5 p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                   <div class="text-xs text-[#0F172A]">
                     <p class="font-extrabold text-[#C2410C]">Conectado como ${v(t)}</p>
                     <p class="text-[#475569] mt-0.5">Volte ao seu painel ou entre abaixo com outro login para trocar de conta.</p>
                   </div>
                   <button type="button" data-action="go-back-dashboard"
                     class="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer shrink-0">
                     ${p.isAdmin?"Ir para o Admin \u2192":"Voltar ao Portal \u2192"}
                   </button>
                 </div>`:""}

          ${p.authError?`<div id="login-error-box" role="alert" class="mt-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">${v(p.authError)}</div>`:""}

          <form id="form-unified-login" class="mt-6 space-y-4" novalidate>
            <div>
              <label for="input-login" class="block text-xs font-bold text-[#0F172A] mb-1.5">Login *</label>
              <input id="input-login" name="login" type="text" autocomplete="username" required maxlength="160"
                value="${v(p.loginInput)}"
                class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0F172A] focus:bg-white focus:border-[#FF7314] focus:outline-none transition-colors" />
            </div>

            <div>
              <label for="input-password" class="block text-xs font-bold text-[#0F172A] mb-1.5">Senha *</label>
              <div class="relative">
                <input id="input-password" name="password" type="password" autocomplete="current-password" required minlength="6" maxlength="128"
                  class="w-full px-4 py-3 pr-20 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0F172A] focus:bg-white focus:border-[#FF7314] focus:outline-none transition-colors" />
                <button type="button" data-toggle-pass="input-password"
                  class="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg text-xs font-bold text-[#475569] hover:text-[#FF7314] cursor-pointer">
                  Mostrar
                </button>
              </div>
            </div>

            <button type="submit" ${p.signingIn?"disabled":""}
              class="btn-shine w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] disabled:opacity-60 text-white font-bold text-base shadow-md shadow-[#FF7314]/25 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2.5">
              ${p.signingIn?'<span class="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span><span>Entrando...</span>':"<span>Entrar na Plataforma</span>"}
            </button>
          </form>

          <div class="mt-7 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <span class="text-[#475569]">Esqueceu a senha ou precisa liberar acesso?</span>
            <a href="${n}" target="_blank" rel="noopener noreferrer" class="font-bold text-[#FF7314] hover:text-[#E55F06]">
              Falar no WhatsApp \u2192
            </a>
          </div>
        </div>

        <p class="text-xs text-[#64748B]">&copy; ${new Date().getFullYear()} Yuuki | Marketing Educacional &bull; CNPJ: 65.564.010/0001-03</p>
      </div>

      <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#FFF5EE] via-white to-[#FFF5EE] border-l border-[#FFD7BA] flex-col justify-between p-12 xl:p-16">
        <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
        <img src="/logo-yuuki.png" alt="" aria-hidden="true"
             class="pointer-events-none select-none absolute -right-12 -bottom-12 w-80 opacity-[0.06] rotate-12" />

        <div class="relative z-10 flex items-center justify-between">
          <img src="/logo-yuuki.png" alt="Yuuki" class="h-10 w-auto object-contain" />
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#FFD7BA] text-xs font-bold text-[#FF7314] shadow-xs">
            <span class="w-2 h-2 rounded-full bg-[#FF7314] animate-pulse"></span>
            Portal Exclusivo
          </span>
        </div>

        <div class="relative z-10 max-w-lg my-auto">
          <h2 class="font-display text-3xl xl:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Tudo da sua escola organizado com a <span class="text-[#FF7314]">Yuuki</span>.
          </h2>
          <p class="mt-4 text-[#475569] text-base leading-relaxed">
            Acompanhe o calend\xE1rio editorial com datas escolares, envie briefings em segundos, priorize ideias junto com a equipe e aprove seus Reels com 1 clique.
          </p>

          <div class="mt-8 space-y-3">
            <div class="p-4 rounded-2xl bg-white border border-[#FFD7BA]/80 shadow-xs flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center shrink-0 font-display font-extrabold">1</div>
              <div>
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Est\xFAdio de V\xEDdeos &amp; Libera\xE7\xE3o em HD</h3>
                <p class="text-xs text-[#475569] mt-0.5">Suba seus v\xEDdeos brutos com mini-briefing, acompanhe a edi\xE7\xE3o, pague via Pix e baixe o arquivo final em HD.</p>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-[#FFD7BA]/80 shadow-xs flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center shrink-0 font-display font-extrabold">2</div>
              <div>
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Calend\xE1rio Editorial &amp; Datas Comemorativas</h3>
                <p class="text-xs text-[#475569] mt-0.5">Feriados, datas da educa\xE7\xE3o, tarefas, prazos e exporta\xE7\xE3o do m\xEAs em PDF, Excel, Google Agenda ou WhatsApp.</p>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-[#FFD7BA]/80 shadow-xs flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 font-display font-extrabold">3</div>
              <div>
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Briefings, Banco de Ideias &amp; Aprova\xE7\xF5es</h3>
                <p class="text-xs text-[#475569] mt-0.5">Envie novas demandas, vote nas prioridades e aprove suas entregas sem confus\xE3o no WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}function Kn(){let n=pn(),e=p.user;if(n){let r=p.view==="open-admin";return`
      <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        <div class="bg-[#131316] text-white px-4 py-2 text-xs">
          <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-[#FF7314] animate-pulse shrink-0"></span>
              <span><strong>Modo Aberto (Pr\xE9via):</strong> navegue livremente entre <strong>Admin</strong> e <strong>Cliente</strong>. Para salvar dados reais, fa\xE7a login.</span>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" data-nav-view="login:/login" class="px-3 py-1 rounded-lg bg-[#FF7314] hover:bg-[#E55F06] text-white font-bold cursor-pointer">Fazer Login</button>
            </div>
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <a href="/" class="shrink-0" aria-label="Yuuki \u2014 Site principal">
              <img src="/logo-yuuki.png" alt="Logo Yuuki" class="h-9 sm:h-10 w-auto object-contain" />
            </a>
            <div class="inline-flex items-center p-1 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA]">
              <button type="button" data-nav-view="open-client:/portal?preview=1"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${r?"text-[#9A3412] hover:text-[#FF7314]":"bg-[#FF7314] text-white shadow-sm"}">
                Vis\xE3o Cliente
              </button>
              <button type="button" data-nav-view="open-admin:/admin?preview=1"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${r?"bg-[#131316] text-white shadow-sm":"text-[#9A3412] hover:text-[#FF7314]"}">
                Vis\xE3o Admin
              </button>
            </div>
            ${r?"":`<select id="select-open-client" class="hidden md:block px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                     ${Gn.map(i=>`<option value="${i.id}" ${p.openClientId===i.id?"selected":""}>Cliente: ${v(i.name)}</option>`).join("")}
                   </select>`}
          </div>

          <div class="flex items-center gap-2">
            <a href="/" class="hidden sm:inline-flex items-center px-3 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:text-[#FF7314] hover:bg-[#FFF5EE]">
              Site Principal
            </a>
          </div>
        </div>
      </header>
    `}let t=(e?.displayName||e?.email||"U").split(/\s+/).slice(0,2).map(r=>r[0]?.toUpperCase()||"").join("");return`
    <header class="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <a href="/" class="shrink-0" aria-label="Yuuki \u2014 Site principal">
            <img src="/logo-yuuki.png" alt="Logo Yuuki" class="h-9 sm:h-11 w-auto object-contain" />
          </a>
          ${(()=>{if(!p.isAdmin)return'<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold">\xC1rea do Cliente</span>';let r=!p.previewClientId&&p.adminSelectedClientId?p.clients.find(i=>i.id===p.adminSelectedClientId):null;return r?`<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold max-w-[260px] truncate">Admin \u2022 ${v(r.name)}</span>`:'<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold">Painel Admin</span>'})()}
          ${p.isAdmin&&p.previewClientId?`<button id="btn-exit-preview" type="button"
                   class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FF7314] text-white text-xs font-bold hover:bg-[#E55F06] transition-colors cursor-pointer">
                   <span>\u2190 Voltar ao Admin</span>
                 </button>`:""}
        </div>

        <div class="flex items-center gap-2.5 sm:gap-3">
          <a href="/" class="hidden md:inline-flex items-center px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#FF7314] hover:bg-[#FFF5EE]">
            Site Principal
          </a>
          <div class="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            ${e?.photoURL?`<img src="${v(e.photoURL)}" alt="" class="w-7 h-7 rounded-full object-cover" referrerpolicy="no-referrer" />`:`<span class="w-7 h-7 rounded-full bg-[#FF7314] text-white text-xs font-bold flex items-center justify-center">${v(t)}</span>`}
            <div class="hidden sm:block leading-tight max-w-[180px] truncate">
              <p class="text-xs font-bold text-[#0F172A] truncate">${v(e?.displayName||"Usu\xE1rio")}</p>
              <p class="text-[11px] text-[#475569] truncate">${v(p.isAdmin?"Administrador Yuuki":"Portal do Cliente")}</p>
            </div>
          </div>
          <button id="btn-signout" type="button"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#0F172A] bg-white border border-slate-200 hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer">
            <span>Sair</span>
          </button>
        </div>
      </div>
    </header>
  `}function Jg(n,e=!1){let t=hn(n.driveUrl),r=hn(n.canvaUrl),i=hn(n.adsReportUrl),s=(n.brandGuidelines||"").trim();return!t&&!r&&!i&&!s?e?`
      <section class="bg-white rounded-2xl border border-dashed border-[#FFD7BA] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 text-xs text-[#64748B]">
          <span class="px-2.5 py-1 rounded-lg bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-bold">Brand Kit</span>
          <span>Adicione links do Drive, Canva, Relat\xF3rio ou tom de voz deste cliente.</span>
        </div>
        <button type="button" data-action="edit-client" data-id="${v(n.id)}"
          class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
          + Configurar Brand Kit
        </button>
      </section>
    `:"":`
    <section class="bg-white rounded-2xl border border-[#E2E8F0] px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div class="flex items-start gap-3 min-w-0">
        <span class="px-2.5 py-1 rounded-lg bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold shrink-0">Brand Kit</span>
        <p class="text-xs sm:text-sm text-[#475569] leading-relaxed">${s?v(s):"Atalhos r\xE1pidos para os arquivos e relat\xF3rios da institui\xE7\xE3o."}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        ${t?`<a href="${v(t)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Pasta Drive \u2197</a>`:""}
        ${r?`<a href="${v(r)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Identidade / Canva \u2197</a>`:""}
        ${i?`<a href="${v(i)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Relat\xF3rio de Tr\xE1fego \u2197</a>`:""}
        ${e?`<button type="button" data-action="edit-client" data-id="${v(n.id)}"
                 class="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
                 Editar
               </button>`:""}
      </div>
    </section>
  `}function Xg({list:n,isAdminMode:e,isPreview:t,activeClient:r,allClients:i,scopedToClient:s=!1}){return`
    <section class="space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="font-display text-xl font-extrabold text-[#0F172A]">An\xE1lise de Briefings</h2>
          <p class="text-xs sm:text-sm text-[#475569] mt-0.5">
            ${e?"Edite status, veredito e escreva seu parecer/gancho diretamente nos cards.":"Envie uma nova demanda de campanha, evento ou Reel para an\xE1lise estrat\xE9gica da equipe Yuuki."}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${e&&!s?`<select id="select-filter-client" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                   <option value="all">Todos os clientes</option>
                   ${i.map(a=>`<option value="${v(a.id)}" ${p.filterClient===a.id?"selected":""}>${v(a.name)}</option>`).join("")}
                 </select>`:""}
          <select id="select-briefing-status" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
            <option value="all">Todos os status</option>
            ${Object.entries(jn).map(([a,l])=>`<option value="${a}" ${p.briefingFilterStatus===a?"selected":""}>${l.label}</option>`).join("")}
          </select>
          ${t?"":`<button type="button" data-action="new-briefing" data-client-id="${v(r?.id||"")}"
                   class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer">
                   ${e?"+ Novo Briefing":"+ Solicitar Briefing"}
                 </button>`}
        </div>
      </div>

      ${n.length===0?`<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center">
               <h3 class="font-display text-lg font-bold text-[#0F172A]">Nenhum briefing nesta lista</h3>
               <p class="text-sm text-[#475569] mt-1 max-w-md mx-auto">${e?"Crie um briefing para este cliente ou aguarde uma solicita\xE7\xE3o.":"Envie uma solicita\xE7\xE3o de an\xE1lise de briefing para receber o parecer estrat\xE9gico da Yuuki."}</p>
             </div>`:`<div class="space-y-4">
              ${n.map(a=>{let l=jn[a.status]||jn.recebido,d=hu[a.urgency]||hu.normal,u=Xo[a.agencyVerdict]||Xo.pendente,m=hn(a.referenceUrl),f=!e&&!t&&(a.status==="recebido"||a.status==="precisa_info"),x=!e&&!t&&a.status==="recebido"&&(!p.user||a.createdByUid===p.user.uid),A=l.step===4?100:l.step===2?55:l.step===1?25:0;return e?`
                      <article class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 space-y-4 hover:border-[#FFD7BA] transition-colors">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                          <div class="space-y-1.5 min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${d.cls}">${d.label}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${v(Ui[a.format]||a.format)}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C]">${v(uu[a.objective]||a.objective)}</span>
                              ${s?"":`<span class="text-xs font-bold text-[#FF7314]">\u2022 ${v(a.clientName)}</span>`}
                            </div>
                            <h3 class="font-display text-base sm:text-lg font-extrabold text-[#0F172A]">${v(a.title)}</h3>
                          </div>

                          <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                            ${m?`<a href="${v(m)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Ref \u2197</a>`:""}
                            ${!a.linkedDeliverableId&&a.status!=="arquivado"?`<button type="button" data-action="promote-briefing" data-id="${v(a.id)}" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Virar Entrega</button>`:""}
                            <button type="button" data-action="analyze-briefing" data-id="${v(a.id)}" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] cursor-pointer">Editar tudo</button>
                            <button type="button" data-action="delete-briefing" data-id="${v(a.id)}" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>
                          </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-3.5">
                          <div>
                            <p class="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">P\xFAblico-alvo</p>
                            <p class="font-semibold text-[#0F172A] mt-0.5">${v(a.targetAudience)}</p>
                          </div>
                          <div>
                            <p class="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">CTA desejado</p>
                            <p class="font-semibold text-[#0F172A] mt-0.5">${v(a.cta||"A definir")}</p>
                          </div>
                          <div>
                            <p class="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Data desejada</p>
                            ${a.desiredDate?`<button type="button" data-action="jump-calendar-date" data-date="${v(a.desiredDate)}"
                                     class="mt-0.5 inline-flex items-center gap-1 font-bold text-[#FF7314] hover:underline cursor-pointer">
                                     <span>${nt(a.desiredDate)}</span>
                                     <span class="text-[11px]">\u2022 Calend\xE1rio \u2192</span>
                                   </button>`:'<p class="font-semibold text-[#64748B] mt-0.5">Sem data</p>'}
                          </div>
                          ${(a.coreMessage||"").trim()?`<div class="md:col-span-3 pt-2 border-t border-[#E2E8F0]">
                                   <p class="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Observa\xE7\xF5es</p>
                                   <p class="text-[#334155] mt-0.5 leading-relaxed whitespace-pre-line">${v(a.coreMessage)}</p>
                                 </div>`:""}
                        </div>

                        <form data-form="quick-briefing-analysis" data-id="${v(a.id)}" class="p-4 rounded-2xl bg-[#FFF5EE]/75 border border-[#FFD7BA] space-y-3">
                          <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">Parecer &amp; Gancho da Yuuki</span>
                            <div class="flex flex-wrap items-center gap-2">
                              <select data-action="quick-briefing-status" data-id="${v(a.id)}" aria-label="Status do briefing"
                                class="px-2.5 py-1.5 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                                ${Object.entries(jn).map(([S,T])=>`<option value="${S}" ${a.status===S?"selected":""}>Status: ${T.label}</option>`).join("")}
                              </select>
                              <select data-action="quick-briefing-verdict" data-id="${v(a.id)}" aria-label="Veredito do briefing"
                                class="px-2.5 py-1.5 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                                ${Object.entries(Xo).map(([S,T])=>`<option value="${S}" ${a.agencyVerdict===S?"selected":""}>${T.label}</option>`).join("")}
                              </select>
                            </div>
                          </div>
                          <div class="flex flex-col sm:flex-row gap-2 items-stretch sm:items-end">
                            <textarea name="agencyAnalysis" rows="2" maxlength="1200"
                              placeholder="Escreva aqui o gancho sugerido ou parecer estrat\xE9gico para o cliente..."
                              class="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">${v(a.agencyAnalysis||"")}</textarea>
                            <button type="submit" class="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-xs cursor-pointer shrink-0">
                              Salvar parecer
                            </button>
                          </div>
                          ${a.linkedDeliverableId?'<p class="text-xs font-bold text-emerald-700">\u2713 J\xE1 convertido em entrega na aba Entregas.</p>':""}
                        </form>
                      </article>
                    `:`
                    <article class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4 hover:border-[#FFD7BA] transition-colors">
                      <div class="flex flex-wrap items-start justify-between gap-3">
                        <div class="space-y-1.5">
                          <div class="flex flex-wrap items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${l.cls}">${l.label}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${d.cls}">${d.label}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${v(Ui[a.format]||a.format)}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C]">${v(uu[a.objective]||a.objective)}</span>
                          </div>
                          <h3 class="font-display text-lg font-extrabold text-[#0F172A]">${v(a.title)}</h3>
                        </div>

                        <div class="flex flex-wrap items-center gap-2 shrink-0">
                          ${m?`<a href="${v(m)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Refer\xEAncia \u2197</a>`:""}
                          ${f?`<button type="button" data-action="edit-briefing" data-id="${v(a.id)}" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">${a.status==="precisa_info"?"Complementar briefing":"Editar"}</button>`:""}
                          ${x?`<button type="button" data-action="delete-briefing" data-id="${v(a.id)}" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>`:""}
                        </div>
                      </div>

                      ${a.status!=="arquivado"?`<div class="space-y-1.5">
                               <div class="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                 <div class="h-full rounded-full bg-gradient-to-r from-[#FF7314] to-[#FB923C]" style="width: ${A}%"></div>
                               </div>
                               <div class="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
                                 <span class="${l.step>=1?"text-[#0F172A]":""}">1. Recebido</span>
                                 <span class="${l.step>=2?"text-[#0F172A]":""}">2. Em an\xE1lise</span>
                                 <span class="${l.step>=4?"text-emerald-700":""}">3. Aprovado p/ produ\xE7\xE3o</span>
                               </div>
                             </div>`:""}

                      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-4">
                        <div>
                          <p class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">P\xFAblico-alvo</p>
                          <p class="font-semibold text-[#0F172A] mt-0.5">${v(a.targetAudience)}</p>
                        </div>
                        <div>
                          <p class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">CTA desejado</p>
                          <p class="font-semibold text-[#0F172A] mt-0.5">${v(a.cta||"A definir na an\xE1lise")}</p>
                        </div>
                        <div>
                          <p class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Data desejada</p>
                          ${a.desiredDate?`<button type="button" data-action="jump-calendar-date" data-date="${v(a.desiredDate)}"
                                   class="mt-0.5 inline-flex items-center gap-1.5 font-bold text-[#FF7314] hover:text-[#E55F06] hover:underline cursor-pointer">
                                   <span>${nt(a.desiredDate)}</span>
                                   <span class="text-[11px]">\u2022 Ver no calend\xE1rio \u2192</span>
                                 </button>`:'<p class="font-semibold text-[#0F172A] mt-0.5">Sem data definida</p>'}
                        </div>
                        ${(a.coreMessage||"").trim()?`<div class="md:col-span-3 pt-2 border-t border-[#E2E8F0]">
                                 <p class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Observa\xE7\xF5es</p>
                                 <p class="text-[#334155] mt-1 leading-relaxed whitespace-pre-line">${v(a.coreMessage)}</p>
                               </div>`:""}
                      </div>

                      <div class="p-4 rounded-2xl ${a.agencyAnalysis?"bg-[#FFF5EE] border border-[#FFD7BA]":"bg-slate-50 border border-dashed border-slate-200"}">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <span class="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">Parecer da Yuuki</span>
                          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${u.cls}">${u.label}</span>
                        </div>
                        ${a.agencyAnalysis?`<p class="mt-2 text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${v(a.agencyAnalysis)}</p>`:'<p class="mt-1.5 text-xs text-[#64748B]">Ainda sem parecer registrado.</p>'}
                        ${a.linkedDeliverableId?'<p class="mt-2 text-xs font-bold text-emerald-700">\u2713 J\xE1 convertido em entrega ativa na aba Entregas.</p>':""}
                      </div>
                    </article>
                  `}).join("")}
             </div>`}
    </section>
  `}function Zg({list:n,isAdminMode:e,isPreview:t,activeClient:r,allClients:i,activeCount:s=0,deletedCount:a=0,scopedToClient:l=!1}){let d=p.user?.uid||"",u=e&&p.ideaShowDeleted,m=[...n].sort((f,x)=>{if(u)return Ve(x.deletedAt||x.updatedAt)-Ve(f.deletedAt||f.updatedAt);if(p.ideaSort==="votes"){let A=(x.upvoteCount||0)-(f.upvoteCount||0);if(A!==0)return A}return Ve(x.updatedAt)-Ve(f.updatedAt)});return`
    <section class="space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="font-display text-xl font-extrabold text-[#0F172A]">${u?"Ideias Apagadas (Lixeira Admin)":"Banco de Ideias Colaborativo"}</h2>
          <p class="text-xs sm:text-sm text-[#475569] mt-0.5">
            ${u?"Tudo o que foi apagado neste perfil fica registrado aqui. Voc\xEA pode restaurar ou excluir definitivamente.":"Ideias de Reels, campanhas e bastidores criadas tanto pela Yuuki quanto pelo cliente. Vote nas prioridades!"}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          ${e?`<div class="inline-flex items-center p-1 rounded-xl bg-white border border-[#E2E8F0]">
                   <button type="button" data-action="toggle-idea-trash" data-mode="active"
                     class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${u?"text-[#475569] hover:text-[#FF7314]":"bg-[#FF7314] text-white"}">
                     Ativas (${s})
                   </button>
                   <button type="button" data-action="toggle-idea-trash" data-mode="deleted"
                     class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${u?"bg-rose-600 text-white":a>0?"text-rose-700 hover:bg-rose-50":"text-[#475569] hover:text-[#0F172A]"}">
                     <span>Apagadas (${a})</span>
                   </button>
                 </div>`:""}
          ${!t&&!u?`<button type="button" data-action="new-idea" data-client-id="${v(r?.id||"")}"
                   class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer shrink-0">
                   ${e&&l?"+ Ideia detalhada":"+ Nova Ideia"}
                 </button>`:""}
        </div>
      </div>

      ${e&&l&&!u&&r?`<form id="form-quick-admin-idea" data-client-id="${v(r.id)}" class="bg-white rounded-2xl border border-[#FFD7BA] p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-xs">
               <input name="title" type="text" required maxlength="140"
                 placeholder="Adicionar ideia r\xE1pida para ${v(r.name)} (ex: Reel bastidores do laborat\xF3rio)..."
                 class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
               <div class="flex items-center gap-2 shrink-0">
                 <select name="category" class="px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                   ${Object.entries(pu).map(([f,x])=>`<option value="${f}">${x}</option>`).join("")}
                 </select>
                 <button type="submit" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-xs cursor-pointer">
                   + Adicionar
                 </button>
               </div>
             </form>`:""}

      <div class="flex flex-wrap items-center gap-2.5">
        ${e&&!l?`<select id="select-filter-client" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="all">Todos os clientes</option>
                 ${i.map(f=>`<option value="${v(f.id)}" ${p.filterClient===f.id?"selected":""}>${v(f.name)}</option>`).join("")}
               </select>`:""}
        ${u?"":`<select id="select-idea-status" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="all">Todos os status</option>
                 ${Object.entries(Bi).map(([f,x])=>`<option value="${f}" ${p.ideaFilterStatus===f?"selected":""}>${x.label}</option>`).join("")}
               </select>`}
        <select id="select-idea-author" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
          <option value="all" ${p.ideaFilterAuthor==="all"?"selected":""}>Autor: Todos</option>
          <option value="agencia" ${p.ideaFilterAuthor==="agencia"?"selected":""}>Sugest\xF5es da Yuuki</option>
          <option value="cliente" ${p.ideaFilterAuthor==="cliente"?"selected":""}>Ideias do Cliente</option>
        </select>
        ${u?"":`<select id="select-idea-sort" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="votes" ${p.ideaSort==="votes"?"selected":""}>Ordenar: Mais votadas</option>
                 <option value="recent" ${p.ideaSort==="recent"?"selected":""}>Ordenar: Mais recentes</option>
               </select>`}
      </div>

      ${m.length===0?`<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center">
               <h3 class="font-display text-lg font-bold text-[#0F172A]">${u?"Nenhuma ideia apagada":"Nenhuma ideia cadastrada"}</h3>
               <p class="text-sm text-[#475569] mt-1">${u?"Quando um cliente ou voc\xEA apagar uma ideia do banco, ela aparecer\xE1 aqui.":"Lance a primeira ideia para priorizar junto com a equipe!"}</p>
             </div>`:`<div class="space-y-3">
              ${m.map(f=>{let x=Bi[f.status]||Bi.ideia,A=kg[f.priority]||kg.media,S=d&&Array.isArray(f.upvoterIds)&&f.upvoterIds.includes(d),T=f.authorRole==="agencia",k=hn(f.referenceUrl),D=!e&&!t&&d&&f.authorUid===d&&f.status==="ideia",R=!e&&!t;return`
                    <article class="bg-white rounded-2xl border ${u?"border-rose-200 bg-rose-50/20":"border-[#E2E8F0] hover:border-[#FFD7BA]"} p-4 sm:p-5 flex items-start gap-4 transition-colors">
                      ${u?'<div class="w-12 h-12 rounded-2xl bg-rose-100 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0 text-sm font-extrabold">\u2715</div>':`<button type="button" ${t?"disabled":""} data-action="upvote-idea" data-id="${v(f.id)}"
                               class="w-14 py-2.5 rounded-2xl border flex flex-col items-center justify-center shrink-0 transition-all ${t?"opacity-60 cursor-default":"cursor-pointer"} ${S?"bg-[#FFF5EE] border-[#FF7314] text-[#FF7314] shadow-sm":"bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
                               <svg class="w-4 h-4" fill="${S?"currentColor":"none"}" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>
                               <span class="font-display text-sm font-extrabold mt-0.5">${Number(f.upvoteCount||0)}</span>
                             </button>`}

                      <div class="flex-1 min-w-0 space-y-2">
                        ${u?`<div class="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-xs font-bold">
                                 <span>Apagada por ${v(f.deletedByName||(f.deletedByRole==="cliente"?"Cliente":"Admin"))}</span>
                                 ${f.deletedByRole?`<span class="opacity-75">(${f.deletedByRole==="cliente"?"Cliente":"Ag\xEAncia"})</span>`:""}
                                 ${f.deletedAt?`<span>\u2022 ${nt(f.deletedAt)}</span>`:""}
                               </div>`:""}
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <div class="flex flex-wrap items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${T?"bg-[#FFF5EE] text-[#FF7314] border-[#FFD7BA]":"bg-cyan-50 text-cyan-800 border-cyan-200"}">
                              ${T?"Sugest\xE3o Yuuki":"Ideia do Cliente"}
                            </span>
                            ${!e||u?`<span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${x.cls}">${x.label}</span>`:""}
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${v(pu[f.category]||f.category)}</span>
                            ${!e||u?`<span class="text-xs font-bold ${A.cls}">Prioridade ${A.label}</span>`:""}
                            ${f.targetMonth?`<span class="text-xs text-[#64748B]">\u2022 Pauta: ${v(gu(f.targetMonth))}</span>`:""}
                            ${e&&!l?`<span class="text-xs font-bold text-[#0F172A]">\u2022 ${v(f.clientName)}</span>`:""}
                          </div>

                          <div class="flex flex-wrap items-center gap-1.5">
                            ${k?`<a href="${v(k)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200">Ref \u2197</a>`:""}
                            ${u?`<button type="button" data-action="restore-idea" data-id="${v(f.id)}" class="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">Restaurar</button>
                                   <button type="button" data-action="hard-delete-idea" data-id="${v(f.id)}" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir definitivo</button>`:e?`<select data-action="quick-idea-status" data-id="${v(f.id)}" aria-label="Status da ideia" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#F8FAFC] border border-slate-200 text-[#0F172A]">
                                       ${Object.entries(Bi).map(([O,L])=>`<option value="${O}" ${f.status===O?"selected":""}>${L.label}</option>`).join("")}
                                     </select>
                                     <select data-action="quick-idea-priority" data-id="${v(f.id)}" aria-label="Prioridade da ideia" class="px-2 py-1 rounded-lg text-xs font-bold bg-[#F8FAFC] border border-slate-200 text-[#0F172A]">
                                       <option value="alta" ${f.priority==="alta"?"selected":""}>Alta</option>
                                       <option value="media" ${(f.priority||"media")==="media"?"selected":""}>M\xE9dia</option>
                                       <option value="baixa" ${f.priority==="baixa"?"selected":""}>Baixa</option>
                                     </select>
                                     ${f.status!=="em_producao"&&f.status!=="publicada"?`<button type="button" data-action="promote-idea" data-id="${v(f.id)}" class="px-2.5 py-1 rounded-lg text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Virar Entrega</button>`:""}
                                     <button type="button" data-action="edit-idea" data-id="${v(f.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 cursor-pointer">Editar</button>
                                     <button type="button" data-action="delete-idea" data-id="${v(f.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Apagar</button>`:`${D?`<button type="button" data-action="edit-idea" data-id="${v(f.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 cursor-pointer">Editar</button>`:""}
                                     ${R?`<button type="button" data-action="delete-idea" data-id="${v(f.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Apagar</button>`:""}`}
                          </div>
                        </div>

                        <h3 class="font-display text-base sm:text-lg font-bold ${u?"text-[#475569] line-through":"text-[#0F172A]"}">${v(f.title)}</h3>
                        ${f.hook?`<p class="text-xs sm:text-sm text-[#475569] leading-relaxed">${v(f.hook)}</p>`:""}
                        ${f.agencyNotes?`<div class="p-3 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]"><span class="font-bold text-[#C2410C]">Nota da Yuuki:</span> ${v(f.agencyNotes)}</div>`:""}
                        <p class="text-[11px] text-[#64748B]">Enviada por <strong>${v(f.authorName)}</strong></p>
                      </div>
                    </article>
                  `}).join("")}
             </div>`}
    </section>
  `}function eb({deliverables:n,briefings:e,calendarTasks:t,activeClient:r,allClients:i,isAdminMode:s,isPreview:a,scopedToClient:l=!1}){let d=p.calendarMonth,[u,m]=d.split("-").map(Number),f=new Date(u,m-1,1).getDay(),x=new Date(u,m,0).getDate(),A=qn(),S=(p.selectedCalendarDate||A).startsWith(d)?p.selectedCalendarDate:A.startsWith(d)?A:`${d}-01`,T=Wg(u,m),k={};T.forEach(P=>{k[P.date]||(k[P.date]=[]),k[P.date].push(P)});let D={},R=(P,de)=>{!P||!/^\d{4}-\d{2}-\d{2}$/.test(P)||(D[P]||(D[P]=[]),D[P].push(de))};t.forEach(P=>{R(P.date,{type:"task",id:P.id,title:P.title,done:!!P.done,clientName:P.clientName,raw:P})}),e.forEach(P=>{P.desiredDate&&R(P.desiredDate,{type:"briefing",id:P.id,title:P.title,sub:`${Ui[P.format]||P.format} \u2022 ${(jn[P.status]||{}).label||P.status}`,clientName:P.clientName,raw:P})}),n.forEach(P=>{P.dueDate&&R(P.dueDate,{type:"deliverable",id:P.id,title:P.title,sub:`${zi[P.category]||P.category} \u2022 ${(Wn[P.status]||{}).label||P.status}`,clientName:P.clientName,raw:P})});let O=t.filter(P=>(P.date||"").startsWith(d)).length,L=e.filter(P=>(P.desiredDate||"").startsWith(d)).length,Y=n.filter(P=>(P.dueDate||"").startsWith(d)).length,Q=[];for(let P=0;P<f;P+=1)Q.push({empty:!0});for(let P=1;P<=x;P+=1){let de=`${d}-${String(P).padStart(2,"0")}`,Te=(f+P-1)%7,Re=p.calendarShowHolidays?k[de]||[]:[];Q.push({empty:!1,day:P,iso:de,isWeekend:Te===0||Te===6,isToday:de===A,isSelected:de===S,holidays:Re,hasFeriado:Re.some(Ye=>Ye.kind==="feriado"),hasEduDate:Re.some(Ye=>Ye.kind==="educacao"),items:D[de]||[]})}for(;Q.length%7!==0;)Q.push({empty:!0});let w=D[S]||[],y=k[S]||[],b=r?.id||(p.filterClient!=="all"?p.filterClient:i[0]?.id||""),_=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],I={feriado:{label:"Feriado",pillCls:"bg-rose-50 border-rose-200 text-rose-700",dotCls:"bg-rose-500"},educacao:{label:"Educa\xE7\xE3o",pillCls:"bg-violet-50 border-violet-200 text-violet-800",dotCls:"bg-violet-500"},comemorativa:{label:"Data especial",pillCls:"bg-amber-50 border-amber-200 text-amber-800",dotCls:"bg-amber-500"}},F=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],E=new Set;t.forEach(P=>{(P.date||"").startsWith(`${u}-`)&&E.add(P.date.slice(0,7))}),e.forEach(P=>{(P.desiredDate||"").startsWith(`${u}-`)&&E.add(P.desiredDate.slice(0,7))}),n.forEach(P=>{(P.dueDate||"").startsWith(`${u}-`)&&E.add(P.dueDate.slice(0,7))});let[Ee,Le]=d.split("-"),wt=gu(d).replace(/\s+\d{4}$/,"");return`
    <section class="space-y-5">
      <div class="relative overflow-hidden rounded-3xl bg-white border border-[#FFD7BA] shadow-sm p-5 sm:p-6 space-y-5">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
        <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-[560px] h-48 rounded-full bg-[#FFF5EE] blur-3xl opacity-90 pointer-events-none"></div>
        <img src="/logo-yuuki.png" alt="" aria-hidden="true"
             class="hidden md:block pointer-events-none select-none absolute -right-6 -top-4 w-48 opacity-[0.06] rotate-12" />

        <div class="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div class="space-y-2.5">
            <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[11px] font-bold uppercase tracking-wider">
              <span class="relative flex h-2 w-2 shrink-0">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7314] opacity-70"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-[#FF7314]"></span>
              </span>
              Calend\xE1rio Editorial Yuuki
            </span>

            <div class="flex flex-wrap items-center gap-2.5">
              <div class="inline-flex items-center bg-[#FFF5EE] border border-[#FFD7BA] rounded-2xl p-1 shadow-xs">
                <button type="button" data-action="cal-prev" aria-label="M\xEAs anterior"
                  class="w-9 h-9 rounded-xl bg-white text-[#0F172A] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA]/60 shadow-xs transition-colors text-base font-extrabold flex items-center justify-center cursor-pointer shrink-0">
                  \u2190
                </button>
                <h2 class="w-[176px] sm:w-[196px] text-center font-display text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight select-none shrink-0">
                  ${v(wt)} <span class="text-[#FF7314]">${v(Ee)}</span>
                </h2>
                <button type="button" data-action="cal-next" aria-label="Pr\xF3ximo m\xEAs"
                  class="w-9 h-9 rounded-xl bg-white text-[#0F172A] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA]/60 shadow-xs transition-colors text-base font-extrabold flex items-center justify-center cursor-pointer shrink-0">
                  \u2192
                </button>
              </div>
              <button type="button" data-action="cal-today"
                class="h-11 px-4 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#FFD7BA] text-xs font-bold text-[#FF7314] transition-colors cursor-pointer shadow-xs">
                Ir para Hoje
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-action="toggle-cal-holidays"
              class="px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${p.calendarShowHolidays?"bg-[#FFF5EE] text-[#FF7314] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white":"bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
              ${p.calendarShowHolidays?"\u2605 Feriados e datas: ON":"\u2606 Feriados e datas: OFF"}
            </button>
            <button type="button" data-action="export-calendar-month" data-client-id="${v(r?.id||b)}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-[#FFD7BA] hover:bg-[#FFF5EE] hover:text-[#FF7314] transition-all cursor-pointer shadow-xs">
              <svg class="w-4 h-4 text-[#FF7314]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/></svg>
              <span>Exportar m\xEAs</span>
            </button>
            ${s&&!l?`<select id="select-filter-client" class="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                     <option value="all">Todos os clientes</option>
                     ${i.map(P=>`<option value="${v(P.id)}" ${p.filterClient===P.id?"selected":""}>${v(P.name)}</option>`).join("")}
                   </select>`:""}
            ${a?"":`${s?`<button type="button" data-action="new-deliverable-for-date" data-date="${v(S)}" data-client-id="${v(b)}"
                            class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer">
                            + Entrega
                          </button>`:""}
                   <button type="button" data-action="new-briefing-for-date" data-date="${v(S)}" data-client-id="${v(b)}"
                     class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:bg-[#FFF5EE] hover:text-[#FF7314] transition-colors cursor-pointer shadow-xs">
                     + Briefing
                   </button>
                   <button type="button" data-action="new-cal-task" data-date="${v(S)}" data-client-id="${v(b)}"
                     class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
                     + Nova tarefa
                   </button>`}
          </div>
        </div>

        <div class="relative z-10 grid grid-cols-6 sm:grid-cols-12 gap-1.5 p-1.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
          ${F.map((P,de)=>{let Te=`${u}-${String(de+1).padStart(2,"0")}`,Re=Te===d,Ye=Te===un(),Se=E.has(Te);return`
                <button type="button" data-action="cal-set-month" data-ym="${Te}"
                  class="relative py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col items-center justify-center ${Re?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/30":Ye?"bg-[#FFF5EE] text-[#FF7314] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white":"bg-white text-[#475569] hover:bg-[#FFF5EE] hover:text-[#FF7314]"}">
                  <span>${P}</span>
                  ${Se?`<span class="w-1.5 h-1.5 rounded-full mt-0.5 ${Re?"bg-white":"bg-[#FF7314]"}"></span>`:""}
                </button>
              `}).join("")}
        </div>

        <div class="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#00B4DF]"></span>Tarefas</span>
            <strong class="font-display text-base font-extrabold text-[#0F172A]">${O}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#C2410C] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#FF7314]"></span>Briefings</span>
            <strong class="font-display text-base font-extrabold text-[#FF7314]">${L}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Entregas</span>
            <strong class="font-display text-base font-extrabold text-[#0F172A]">${Y}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>Datas do m\xEAs</span>
            <strong class="font-display text-base font-extrabold text-[#FF7314]">${T.length}</strong>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div class="xl:col-span-8 bg-white rounded-3xl border border-[#FFD7BA]/80 overflow-hidden shadow-sm">
          <div class="grid grid-cols-7 border-b border-[#E55F06] bg-gradient-to-r from-[#FF7314] to-[#E55F06] text-white">
            ${_.map((P,de)=>`<div class="py-3 text-center text-[11px] font-extrabold uppercase tracking-wider ${de===0||de===6?"text-[#FFF5EE]/85":"text-white"}">${P}</div>`).join("")}
          </div>

          <div class="grid grid-cols-7 divide-x divide-y divide-[#E2E8F0]">
            ${Q.map(P=>{if(P.empty)return'<div class="min-h-[60px] sm:min-h-[118px] bg-slate-50/60"></div>';let de=P.isSelected?"bg-[#FFF5EE]/80 ring-2 ring-inset ring-[#FF7314]":P.hasFeriado?"bg-rose-50/35 hover:bg-rose-50/60":P.hasEduDate?"bg-violet-50/30 hover:bg-violet-50/55":P.isWeekend?"bg-[#FFF5EE]/25 hover:bg-[#FFF5EE]/50":"bg-white hover:bg-[#FFF5EE]/35",Te=P.holidays.length>0?2:3,Re=P.items.slice(0,Te),Ye=Math.max(0,P.items.length-Te),Se=[];P.holidays.slice(0,1).forEach(oe=>{let Qe=I[oe.kind]||I.comemorativa;Se.push({cls:Qe.dotCls,label:`${oe.title} (${Qe.label})`})}),P.items.slice(0,3).forEach(oe=>{let Qe=oe.type==="briefing"?"bg-[#FF7314]":oe.type==="deliverable"?"bg-emerald-500":oe.done?"bg-slate-300":"bg-[#00B4DF]";Se.push({cls:Qe,label:oe.title})});let xe=P.holidays.length+P.items.length;return`
                  <div data-action="select-cal-day" data-date="${P.iso}"
                    class="group min-h-[60px] sm:min-h-[118px] p-1 sm:p-2 cursor-pointer transition-colors flex flex-col justify-between sm:block ${de}">
                    <div class="flex items-center justify-center sm:justify-between gap-1 mb-1">
                      <span class="w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center ${P.isToday?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/35":P.isSelected?"bg-[#C2410C] text-white":P.hasFeriado?"text-rose-700":P.isWeekend?"text-[#9A3412]/70":"text-[#1E293B]"}">${P.day}</span>
                      ${a?"":`<button type="button" data-action="new-cal-task" data-date="${P.iso}" data-client-id="${v(b)}" title="Adicionar tarefa em ${nt(P.iso)}"
                               class="hidden sm:flex opacity-0 group-hover:opacity-100 focus:opacity-100 w-5 h-5 rounded-md bg-[#FFF5EE] text-[#FF7314] hover:bg-[#FF7314] hover:text-white text-xs font-extrabold items-center justify-center transition-all cursor-pointer">+</button>`}
                    </div>

                    <div class="sm:hidden flex items-center justify-center flex-wrap gap-1 min-h-[16px] pb-0.5">
                      ${Se.map(oe=>`<span title="${v(oe.label)}" class="w-2 h-2 rounded-full ${oe.cls} shrink-0"></span>`).join("")}
                      ${xe>Se.length?`<span class="text-[9px] font-extrabold text-[#64748B] leading-none">+${xe-Se.length}</span>`:""}
                    </div>

                    <div class="hidden sm:block space-y-1">
                      ${P.holidays.slice(0,1).map(oe=>{let Qe=I[oe.kind]||I.comemorativa;return`<div title="${v(oe.title)} (${Qe.label})"
                            class="px-1.5 py-0.5 rounded-md border ${Qe.pillCls} text-[10px] font-bold truncate">
                            \u2605 ${v(oe.shortTitle||oe.title)}
                          </div>`}).join("")}
                      ${Re.map(oe=>oe.type==="briefing"?`<button type="button" data-action="jump-to-briefing" data-id="${v(oe.id)}" title="Briefing: ${v(oe.title)}"
                              class="w-full text-left px-1.5 py-0.5 rounded-md bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C] text-[10px] sm:text-[11px] font-bold truncate block hover:bg-[#FF7314] hover:text-white cursor-pointer">
                              ${v(oe.title)}
                            </button>`:oe.type==="deliverable"?s?`<button type="button" data-action="edit-deliverable" data-id="${v(oe.id)}" title="Editar entrega: ${v(oe.title)}"
                                class="w-full text-left px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-600 hover:text-white text-[10px] sm:text-[11px] font-bold truncate block cursor-pointer">
                                ${v(oe.title)}
                              </button>`:`<div title="Entrega: ${v(oe.title)}"
                              class="px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] sm:text-[11px] font-bold truncate">
                              ${v(oe.title)}
                            </div>`:`<div title="Tarefa: ${v(oe.title)}"
                            class="px-1.5 py-0.5 rounded-md ${oe.done?"bg-slate-100 border-slate-200 text-slate-400 line-through":"bg-cyan-50 border-cyan-200 text-cyan-900"} border text-[10px] sm:text-[11px] font-semibold truncate">
                            ${oe.done?"\u2713 ":""}${v(oe.title)}
                          </div>`).join("")}
                      ${Ye>0?`<p class="text-[10px] font-bold text-[#64748B] px-1">+${Ye} mais</p>`:""}
                    </div>
                  </div>
                `}).join("")}
          </div>
          <div class="sm:hidden px-3 py-2.5 bg-[#FFF5EE]/60 border-t border-[#FFD7BA]/60 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold text-[#64748B]">
            <span>Toque em um dia para ver os detalhes abaixo</span>
            <span class="inline-flex items-center gap-2">
              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#00B4DF]"></span>Tarefa</span>
              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#FF7314]"></span>Briefing</span>
              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>Entrega</span>
              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-rose-500"></span>Data</span>
            </span>
          </div>
        </div>

        <aside class="xl:col-span-4 space-y-5">
          <div class="bg-white rounded-3xl border border-[#FFD7BA]/80 shadow-sm p-5 space-y-4">
            <div class="flex items-start justify-between gap-2 pb-3 border-b border-[#FFF5EE]">
              <div>
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#FF7314]">${S===A?"Hoje":"Dia selecionado"}</p>
                <h3 class="font-display text-base sm:text-lg font-extrabold text-[#0F172A] mt-0.5 capitalize">${v(t_(S))}</h3>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[11px] font-bold text-[#C2410C] shrink-0">${w.length} ${w.length===1?"item":"itens"}</span>
            </div>

            ${y.length>0?`<div class="space-y-2">
                    ${y.map(P=>{let de=I[P.kind]||I.comemorativa;return`
                          <div class="p-3.5 rounded-2xl border ${de.pillCls} space-y-2">
                            <div class="flex items-center justify-between gap-2">
                              <span class="text-[10px] font-extrabold uppercase tracking-wider">\u2605 ${de.label}</span>
                            </div>
                            <p class="font-display text-sm font-extrabold text-[#0F172A]">${v(P.title)}</p>
                            ${P.tip?`<p class="text-xs text-[#475569] leading-relaxed">${v(P.tip)}</p>`:""}
                            ${a?"":`<button type="button" data-action="new-briefing-for-date" data-date="${v(P.date)}" data-title="${v(`Conte\xFAdo especial \u2014 ${P.title}`)}" data-client-id="${v(b)}"
                                     class="w-full py-2 px-3 rounded-xl bg-white border border-current/20 text-xs font-bold hover:bg-[#FF7314] hover:border-[#FF7314] hover:text-white transition-colors cursor-pointer">
                                     + Criar briefing para esta data
                                   </button>`}
                          </div>
                        `}).join("")}
                   </div>`:""}

            ${a?"":`<form id="form-quick-cal-task" class="space-y-2">
                     <input type="hidden" name="date" value="${v(S)}" />
                     ${s&&!l?`<select name="clientId" required class="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                              ${i.map(P=>`<option value="${v(P.id)}" ${b===P.id?"selected":""}>${v(P.name)}</option>`).join("")}
                            </select>`:`<input type="hidden" name="clientId" value="${v(b)}" />`}
                     <div class="flex gap-2">
                       <input name="title" type="text" required maxlength="140"
                         placeholder="Adicionar tarefa (ex: V\xEDdeo matr\xEDculas)..."
                         class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
                       <button type="submit" class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/25 cursor-pointer shrink-0">
                         +
                       </button>
                     </div>
                   </form>`}

            ${w.length===0?'<p class="text-xs text-[#64748B] py-4 text-center bg-[#F8FAFC] rounded-2xl border border-dashed border-[#E2E8F0]">Sem tarefas, briefings ou entregas neste dia.</p>':`<div class="space-y-2">
                    ${w.map(P=>P.type==="task"?!a&&p.editingCalTaskId===P.id?`
                              <form data-form="inline-edit-cal-task" data-id="${v(P.id)}" class="p-3 rounded-2xl bg-[#FFF5EE]/70 border border-[#FF7314] space-y-2">
                                <input name="title" type="text" required maxlength="140" value="${v(P.title)}"
                                  class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs sm:text-sm font-semibold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
                                <div class="flex items-center gap-2">
                                  <input name="date" type="date" required value="${v(P.raw?.date||S)}"
                                    class="flex-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#FFD7BA] text-xs font-semibold text-[#0F172A]" />
                                  <button type="submit" class="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar</button>
                                  <button type="button" data-action="cancel-edit-cal-task" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer">Cancelar</button>
                                </div>
                              </form>
                            `:`
                            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2.5">
                              <div class="flex items-center gap-2.5 min-w-0">
                                <button type="button" ${a?"disabled":""} data-action="toggle-cal-task" data-id="${v(P.id)}"
                                  class="w-5 h-5 rounded-md border flex items-center justify-center shrink-0 text-xs transition-colors ${a?"opacity-60":"cursor-pointer"} ${P.done?"bg-emerald-500 border-emerald-500 text-white":"bg-white border-slate-300 hover:border-[#FF7314]"}">${P.done?"\u2713":""}</button>
                                <div class="min-w-0">
                                  <p class="text-xs sm:text-sm font-bold truncate ${P.done?"line-through text-[#94A3B8]":"text-[#0F172A]"}">${v(P.title)}</p>
                                  ${s&&!l?`<p class="text-[11px] font-semibold text-[#FF7314] truncate">${v(P.clientName)}</p>`:""}
                                </div>
                              </div>
                              ${a?"":`<div class="flex items-center gap-1 shrink-0">
                                       <button type="button" data-action="start-edit-cal-task" data-id="${v(P.id)}" title="Editar tarefa" class="px-2 py-1 rounded-lg text-[11px] font-semibold text-[#475569] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">\u270E</button>
                                       <button type="button" data-action="delete-cal-task" data-id="${v(P.id)}" title="Excluir tarefa" class="px-2 py-1 rounded-lg text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">\u2715</button>
                                     </div>`}
                            </div>
                          `:P.type==="briefing"?`
                            <div class="p-3 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] space-y-1.5">
                              <div class="flex items-center justify-between gap-2">
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FF7314] text-white">Briefing</span>
                                <button type="button" data-action="jump-to-briefing" data-id="${v(P.id)}" class="text-[11px] font-bold text-[#FF7314] hover:underline cursor-pointer">${s?"Editar \u2192":"Abrir \u2192"}</button>
                              </div>
                              <p class="text-xs sm:text-sm font-bold text-[#0F172A]">${v(P.title)}</p>
                              <p class="text-[11px] text-[#64748B]">${v(P.sub)}${s&&!l?` \u2022 ${v(P.clientName)}`:""}</p>
                            </div>
                          `:`
                          <div class="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1">
                            <div class="flex items-center justify-between gap-2">
                              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">Entrega</span>
                              ${s?`<button type="button" data-action="edit-deliverable" data-id="${v(P.id)}" class="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer">Editar \u2192</button>`:""}
                            </div>
                            <p class="text-xs sm:text-sm font-bold text-[#0F172A]">${v(P.title)}</p>
                            <p class="text-[11px] text-[#64748B]">${v(P.sub)}${s&&!l?` \u2022 ${v(P.clientName)}`:""}</p>
                          </div>
                        `).join("")}
                   </div>`}
          </div>

          <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div>
                <h3 class="font-display text-sm sm:text-base font-extrabold text-[#0F172A]">Datas importantes do m\xEAs</h3>
                <p class="text-[11px] text-[#64748B]">Feriados e datas comemorativas para planejar conte\xFAdos.</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-extrabold">${T.length}</span>
            </div>

            ${T.length===0?'<p class="text-xs text-[#64748B] py-3 text-center">Nenhuma data especial cadastrada neste m\xEAs.</p>':`<div class="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                    ${T.map(P=>{let de=I[P.kind]||I.comemorativa,Te=P.date.slice(8,10),Re=P.date===S;return`
                          <div data-action="select-cal-day" data-date="${P.date}"
                            class="p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 ${Re?"bg-[#FFF5EE] border-[#FF7314]":"bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#FFD7BA]"}">
                            <div class="flex items-center gap-3 min-w-0">
                              <div class="w-9 h-9 rounded-xl bg-white border border-[#E2E8F0] flex flex-col items-center justify-center shrink-0">
                                <span class="font-display text-xs font-extrabold text-[#0F172A] leading-none">${Te}</span>
                                <span class="w-1.5 h-1.5 rounded-full mt-1 ${de.dotCls}"></span>
                              </div>
                              <div class="min-w-0">
                                <p class="text-xs font-bold text-[#0F172A] leading-snug">${v(P.title)}</p>
                                <p class="text-[10px] font-semibold text-[#64748B]">${de.label}</p>
                              </div>
                            </div>
                            ${a?"":`<button type="button" data-action="new-briefing-for-date" data-date="${v(P.date)}" data-title="${v(`Conte\xFAdo \u2014 ${P.title}`)}" data-client-id="${v(b)}"
                                     class="px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#FF7314] bg-white border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer shrink-0">
                                     + Briefing
                                   </button>`}
                          </div>
                        `}).join("")}
                   </div>`}
          </div>
        </aside>
      </div>
    </section>
  `}function nu(n,e=!1){let t=qi(),r=(n.clientEmail||"").toLowerCase(),i=D=>D.clientId===n.id||(D.clientEmail||"").toLowerCase()===r,s=t.deliverables.filter(i),a=t.briefings.filter(i),l=a.filter(D=>p.briefingFilterStatus==="all"||D.status===p.briefingFilterStatus),d=t.ideas.filter(D=>!D.deleted&&i(D)),u=t.calendarTasks.filter(i),m=(t.videoOrders||[]).filter(i),f=d.filter(D=>{let R=p.ideaFilterStatus==="all"||D.status===p.ideaFilterStatus,O=p.ideaFilterAuthor==="all"||D.authorRole===p.ideaFilterAuthor;return R&&O}),x=s.filter(D=>D.status==="aguardando_cliente").length,A=m.filter(D=>D.status==="aguardando_pagamento").length,S=ta[n.status]||ta.ativo,T=mu(n.logoUrl),k=`${Nr}?text=${encodeURIComponent(`Ol\xE1! Sou da equipe ${n.name} e estou falando pela \xC1rea do Cliente da Yuuki.`)}`;return`
    ${Kn()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-8 sm:py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        ${pn()?`<div class="md:hidden">
                 <select id="select-open-client-mobile" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm font-bold text-[#0F172A]">
                   ${Gn.map(D=>`<option value="${D.id}" ${p.openClientId===D.id?"selected":""}>Cliente: ${v(D.name)}</option>`).join("")}
                 </select>
               </div>`:""}

        ${e?`<div class="p-4 rounded-2xl bg-[#131316] border border-[#FF7314]/30 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 text-sm">
                  <span class="w-2 h-2 rounded-full bg-[#FF7314] shrink-0"></span>
                  <span>Modo visualiza\xE7\xE3o: voc\xEA est\xE1 vendo o portal de <strong>${v(n.name)}</strong>.</span>
                </div>
                <button data-action="exit-preview" type="button" class="px-4 py-2 rounded-xl bg-[#FF7314] text-white text-xs font-bold hover:bg-[#E55F06] cursor-pointer shrink-0">Sair da visualiza\xE7\xE3o</button>
              </div>`:""}

        <section class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            ${T?`<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                     <img src="${v(T)}" alt="${v(n.name)}" class="max-h-full max-w-full object-contain" />
                   </div>`:`<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display text-xl font-extrabold flex items-center justify-center shrink-0">
                     ${v(n.name.slice(0,2).toUpperCase())}
                   </div>`}
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${S.cls}">${S.label}</span>
                <span class="text-xs font-semibold text-[#475569]">${v(n.segment||"Institui\xE7\xE3o")}</span>
              </div>
              <h1 class="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">${v(n.name)}</h1>
              <p class="text-xs sm:text-sm text-[#475569]">${v(n.plan||"Gest\xE3o de Marketing Educacional")}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <div class="hidden xl:flex items-center gap-2 text-xs">
              <div class="px-3 py-2 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA]"><span class="text-[#C2410C]">V\xEDdeos:</span> <strong class="text-[#FF7314]">${m.length}</strong></div>
              <div class="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"><span class="text-[#64748B]">Briefings:</span> <strong class="text-[#0F172A]">${a.length}</strong></div>
              <div class="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"><span class="text-[#64748B]">Ideias:</span> <strong class="text-[#00B4DF]">${d.length}</strong></div>
              <div class="px-3 py-2 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA]"><span class="text-[#C2410C]">Meta Reels:</span> <strong class="text-[#FF7314]">${Number(n.monthlyReelsGoal||0)}/m\xEAs</strong></div>
            </div>
            <a href="${k}" target="_blank" rel="noopener noreferrer"
               class="btn-shine inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/20">
              <span>Falar com a Yuuki</span>
            </a>
          </div>
        </section>

        ${Jg(n)}

        <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
          <button type="button" data-client-tab="calendar"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${p.clientTab==="calendar"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
            <span>Calend\xE1rio</span>
          </button>
          <button type="button" data-client-tab="videos"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${p.clientTab==="videos"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#FFD7BA] hover:bg-[#FFF5EE] hover:text-[#FF7314]"}">
            <span>Est\xFAdio de V\xEDdeos (${m.length})</span>
            ${A>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${p.clientTab==="videos"?"bg-white text-[#FF7314]":"bg-[#FF7314] text-white"}">${A}</span>`:""}
          </button>
          <button type="button" data-client-tab="briefings"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${p.clientTab==="briefings"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
            An\xE1lise de Briefings (${a.length})
          </button>
          <button type="button" data-client-tab="ideas"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${p.clientTab==="ideas"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
            Banco de Ideias (${d.length})
          </button>
          <button type="button" data-client-tab="deliverables"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${p.clientTab==="deliverables"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
            <span>Entregas (${s.length})</span>
            ${x>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${p.clientTab==="deliverables"?"bg-white text-[#FF7314]":"bg-[#FF7314] text-white"}">${x}</span>`:""}
          </button>
        </div>

        ${p.clientTab==="calendar"?eb({deliverables:s,briefings:a,calendarTasks:u,activeClient:n,allClients:t.clients,isAdminMode:!1,isPreview:e}):p.clientTab==="videos"?Qo({orders:m,isAdminMode:!1,isPreview:e,activeClient:n,allClients:t.clients,billingSettings:p.billingSettings,filterStatus:p.videoFilterStatus,escapeHtml:v,formatDateBr:nt,whatsappBase:Nr,scopedToClient:!0}):p.clientTab==="briefings"?Xg({list:l,isAdminMode:!1,isPreview:e,activeClient:n,allClients:t.clients}):p.clientTab==="ideas"?Zg({list:f,isAdminMode:!1,isPreview:e,activeClient:n,allClients:t.clients}):L_(n,s,e)}
      </div>
    </main>
  `}function L_(n,e,t){return`
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section class="lg:col-span-2 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 class="font-display text-xl font-extrabold text-[#0F172A]">Entregas &amp; Aprova\xE7\xF5es</h2>
            <p class="text-xs sm:text-sm text-[#475569] mt-0.5">Revise seus Reels, artes, campanhas e relat\xF3rios mensais.</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#334155]">${e.length} itens</span>
        </div>
        ${e.length===0?'<div class="py-12 text-center"><h3 class="font-display font-bold text-[#0F172A]">Nenhuma entrega publicada ainda</h3></div>':`<div class="mt-5 space-y-4">
                ${e.map(r=>{let i=Wn[r.status]||Wn.em_producao,s=zi[r.category]||"Entrega",a=hn(r.previewUrl),l=p.revisionTargetId===r.id;return`
                      <article class="p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/60 hover:border-[#FFD7BA]">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${i.cls}">${i.label}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white border border-[#E2E8F0] text-[#475569]">${s}</span>
                              <span class="text-xs text-[#64748B]">Prazo: ${nt(r.dueDate)}</span>
                            </div>
                            <h3 class="mt-2 font-display text-base sm:text-lg font-bold text-[#0F172A]">${v(r.title)}</h3>
                          </div>
                          ${a?`<a href="${v(a)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Abrir pr\xE9via \u2197</a>`:""}
                        </div>
                        ${r.description?`<p class="mt-2.5 text-sm text-[#475569]">${v(r.description)}</p>`:""}
                        ${r.clientFeedback?`<div class="mt-3 p-3 rounded-xl bg-white border border-[#FFD7BA] text-xs sm:text-sm text-[#334155]"><span class="font-bold text-[#C2410C]">Seu coment\xE1rio:</span> ${v(r.clientFeedback)}</div>`:""}
                        ${!t&&r.status!=="aprovado"?`<div class="mt-4 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2.5">
                                 <button type="button" data-action="client-approve" data-id="${v(r.id)}" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">Aprovar entrega</button>
                                 <button type="button" data-action="toggle-revision" data-id="${v(r.id)}" class="px-4 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Solicitar ajuste</button>
                               </div>`:""}
                        ${!t&&l?`<form data-form="client-revision" data-id="${v(r.id)}" class="mt-3 space-y-2.5">
                                 <textarea name="feedback" rows="3" required maxlength="1000" placeholder="Descreva o ajuste desejado..." class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm focus:border-[#FF7314] focus:outline-none">${v(r.clientFeedback||"")}</textarea>
                                 <div class="flex items-center gap-2">
                                   <button type="submit" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Enviar ajuste</button>
                                   <button type="button" data-action="cancel-revision" class="px-3 py-2 rounded-xl text-xs font-semibold text-[#475569] cursor-pointer">Cancelar</button>
                                 </div>
                               </form>`:""}
                      </article>
                    `}).join("")}
               </div>`}
      </section>

      <aside class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 sm:p-7 h-fit space-y-5">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Dados da Institui\xE7\xE3o</h2>
          ${t?"":`<button id="btn-toggle-profile" type="button" class="text-xs font-bold text-[#FF7314] cursor-pointer">${p.editingProfile?"Cancelar":"Editar"}</button>`}
        </div>
        ${p.editingProfile&&!t?`<form id="form-client-profile" data-id="${v(n.id)}" class="space-y-3.5">
                 <div>
                   <label class="block text-xs font-semibold text-[#475569] mb-1">Respons\xE1vel</label>
                   <input name="contactName" type="text" maxlength="120" value="${v(n.contactName||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
                 </div>
                 <div>
                   <label class="block text-xs font-semibold text-[#475569] mb-1">WhatsApp</label>
                   <input name="whatsapp" type="tel" maxlength="30" value="${v(n.whatsapp||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
                 </div>
                 <div>
                   <label class="block text-xs font-semibold text-[#475569] mb-1">Instagram</label>
                   <input name="instagram" type="text" maxlength="60" value="${v(n.instagram||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
                 </div>
                 <button type="submit" class="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar altera\xE7\xF5es</button>
               </form>`:`<dl class="space-y-3.5 text-sm">
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Login de acesso</dt><dd class="font-semibold text-[#0F172A] mt-0.5 break-all">${v(Mt(n.clientEmail,n.name))}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Respons\xE1vel</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.contactName||"N\xE3o informado")}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">WhatsApp</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.whatsapp||"N\xE3o informado")}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Instagram</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.instagram||"N\xE3o informado")}</dd></div>
                 ${n.notes?`<div><dt class="text-xs font-semibold text-[#64748B]">Observa\xE7\xF5es</dt><dd class="text-xs text-[#475569] mt-1">${v(n.notes)}</dd></div>`:""}
               </dl>`}
      </aside>
    </div>
  `}function $_(){let n=p.user,e=p.accessRequests[0]||null,t=Mt(n.email,n.displayName),r=`${Nr}?text=${encodeURIComponent(`Ol\xE1! Acabei de entrar na \xC1rea do Cliente da Yuuki com o login ${t} e gostaria de vincular minha institui\xE7\xE3o.`)}`;return`
    ${Kn()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-10 sm:py-14 px-4">
      <div class="max-w-2xl mx-auto bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 sm:p-10">
        <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold uppercase tracking-wider">Primeiro Acesso</span>
        <h1 class="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Ol\xE1, ${v(n.displayName||"bem-vindo")}!</h1>
        <p class="mt-2 text-sm sm:text-base text-[#475569]">O login <strong>${v(t)}</strong> ainda n\xE3o est\xE1 vinculado a uma institui\xE7\xE3o no Portal Yuuki.</p>
        ${e&&e.status==="pendente"?`<div class="mt-6 p-5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-3">
                 <div class="flex items-center justify-between"><span class="text-sm font-extrabold">Solicita\xE7\xE3o enviada</span><span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">Aguardando aprova\xE7\xE3o</span></div>
                 <p class="text-sm text-[#475569]">Recebemos seu pedido para <strong>${v(e.institution)}</strong>. Assim que a Yuuki aprovar, seu painel libera automaticamente.</p>
                 <div class="flex flex-wrap gap-3 pt-2">
                   <a href="${r}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06]">Acelerar no WhatsApp</a>
                   <button type="button" data-action="cancel-request" data-id="${v(e.id)}" class="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#475569] hover:text-red-700 cursor-pointer">Cancelar</button>
                 </div>
               </div>`:`<form id="form-access-request" class="mt-7 space-y-4">
                 <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div><label class="block text-xs font-bold mb-1.5">Seu nome *</label><input name="name" type="text" required maxlength="120" value="${v(n.displayName||"")}" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
                   <div><label class="block text-xs font-bold mb-1.5">Institui\xE7\xE3o *</label><input name="institution" type="text" required maxlength="120" placeholder="Ex: Col\xE9gio Canad\xE1" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
                 </div>
                 <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div><label class="block text-xs font-bold mb-1.5">Cargo *</label><input name="roleTitle" type="text" required maxlength="80" placeholder="Ex: Diretor, Coordenador" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
                   <div><label class="block text-xs font-bold mb-1.5">WhatsApp *</label><input name="whatsapp" type="tel" required maxlength="30" placeholder="(11) 99999-9999" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
                 </div>
                 <div><label class="block text-xs font-bold mb-1.5">Observa\xE7\xE3o</label><textarea name="message" rows="3" maxlength="600" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"></textarea></div>
                 <button type="submit" class="btn-shine px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Solicitar v\xEDnculo de acesso</button>
               </form>`}
      </div>
    </main>
  `}function fu(n,e){let t=(n.clientEmail||"").toLowerCase(),r=k=>k.clientId===n.id||(k.clientEmail||"").toLowerCase()===t,i=e.briefings.filter(r),s=e.ideas.filter(k=>!k.deleted&&r(k)),a=e.ideas.filter(k=>!!k.deleted&&r(k)),l=e.deliverables.filter(r),d=e.calendarTasks.filter(r),u=(e.videoOrders||[]).filter(r),m=i.filter(k=>k.status==="recebido").length,f=s.filter(k=>k.authorRole==="cliente"&&k.status==="ideia").length,x=l.filter(k=>k.status==="ajustes").length,A=u.filter(k=>k.status==="enviado"||k.status==="pagamento_em_analise").length,S=d.filter(k=>(k.date||"").startsWith(p.calendarMonth)).length,T=m+f+x+A;return{briefings:i,activeIdeas:s,deletedIdeas:a,deliverables:l,calendarTasks:d,videoOrders:u,pendingBriefings:m,newClientIdeas:f,revisionDeliverables:x,attentionVideos:A,monthTasks:S,totalAttention:T}}function Og(){let n=qi(),e=p.adminSelectedClientId&&n.clients.find(f=>f.id===p.adminSelectedClientId)||null;if(e)return M_(e,n);let t=n.accessRequests.filter(f=>f.status==="pendente").length,r=n.videoOrders||[],i=r.filter(f=>f.status==="enviado"||f.status==="pagamento_em_analise").length,s=r.filter(f=>f.paymentStatus==="pago").reduce((f,x)=>f+Number(x.priceCents||0),0);if(p.adminShowVideoHub)return`
      ${Kn()}
      <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-8 sm:py-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button type="button" data-action="toggle-admin-video-hub"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] text-xs sm:text-sm font-bold text-[#0F172A] shadow-xs cursor-pointer">
              \u2190 Voltar para Seus Clientes (${n.clients.length})
            </button>
          </div>
          ${Qo({orders:r,isAdminMode:!0,isPreview:!1,activeClient:null,allClients:n.clients,billingSettings:p.billingSettings,filterStatus:p.videoFilterStatus,escapeHtml:v,formatDateBr:nt,whatsappBase:Nr,scopedToClient:!1})}
        </div>
      </main>
    `;let a=p.searchQuery.trim().toLowerCase(),l=n.clients.filter(f=>!a||(f.name||"").toLowerCase().includes(a)||(f.clientEmail||"").toLowerCase().includes(a)||(f.segment||"").toLowerCase().includes(a)||(f.plan||"").toLowerCase().includes(a)),d=n.briefings.filter(f=>f.status==="recebido").length,u=n.ideas.filter(f=>!f.deleted&&f.authorRole==="cliente"&&f.status==="ideia").length,m=n.deliverables.filter(f=>f.status==="ajustes").length;return`
    ${Kn()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-8 sm:py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <section class="relative overflow-hidden rounded-3xl bg-white border border-[#FFD7BA] shadow-sm p-6 sm:p-7">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
          <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-48 rounded-full bg-[#FFF5EE] blur-3xl opacity-90 pointer-events-none"></div>
          <img src="/logo-yuuki.png" alt="" aria-hidden="true"
               class="hidden md:block pointer-events-none select-none absolute -right-4 -top-2 w-44 opacity-[0.06] rotate-12" />

          <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[11px] font-bold uppercase tracking-wider">
                <span class="w-1.5 h-1.5 rounded-full bg-[#FF7314]"></span>
                Painel Admin Yuuki
              </span>
              <h1 class="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Seus Clientes <span class="text-[#FF7314]">(${n.clients.length})</span>
              </h1>
              <p class="text-xs sm:text-sm text-[#475569] mt-1">
                Escolha um cliente para editar calend\xE1rio, v\xEDdeos, briefings e entregas, ou abra a Central de V\xEDdeos &amp; Pagamentos.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              ${!pn()&&n.clients.length===0?'<button id="btn-seed-clients" type="button" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Importar 3 perfis base</button>':""}
              <button type="button" data-action="toggle-admin-video-hub"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#FFD7BA] bg-[#FFF5EE] text-[#C2410C] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer flex items-center gap-2 shadow-xs">
                <span>\u{1F3AC} Est\xFAdio de V\xEDdeos (${r.length})</span>
                ${i>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#FF7314] text-white">${i}</span>`:""}
              </button>
              <button type="button" data-action="open-billing-settings"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors cursor-pointer">
                \u2699 Pix
              </button>
              <button type="button" data-action="toggle-admin-requests"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer flex items-center gap-2 ${p.adminShowRequests?"bg-[#0F172A] text-white border-[#0F172A]":t>0?"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white":"bg-white text-[#475569] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
                <span>Solicita\xE7\xF5es</span>
                ${t>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#FF7314] text-white">${t}</span>`:""}
              </button>
              <button id="btn-open-new-client" type="button"
                class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
                + Novo Cliente
              </button>
            </div>
          </div>

          <div class="relative z-10 mt-5 pt-4 border-t border-[#FFF5EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <input id="input-client-search" type="search" value="${v(p.searchQuery)}"
              placeholder="Buscar cliente por nome, segmento ou plano..."
              class="w-full sm:max-w-sm px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="px-3 py-1.5 rounded-xl border font-bold ${s>0?"bg-emerald-50 border-emerald-200 text-emerald-800":"bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]"}">
                V\xEDdeos pagos: ${v(Un(s))}
              </span>
              <span class="px-3 py-1.5 rounded-xl border font-bold ${d>0?"bg-[#FFF5EE] border-[#FFD7BA] text-[#C2410C]":"bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]"}">
                ${d} ${d===1?"briefing p/ analisar":"briefings p/ analisar"}
              </span>
              <span class="px-3 py-1.5 rounded-xl border font-bold ${u>0?"bg-cyan-50 border-cyan-200 text-cyan-800":"bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]"}">
                ${u} ${u===1?"ideia nova":"ideias novas"}
              </span>
              <span class="px-3 py-1.5 rounded-xl border font-bold ${m>0?"bg-amber-50 border-amber-200 text-amber-800":"bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]"}">
                ${m} ${m===1?"ajuste":"ajustes"}
              </span>
            </div>
          </div>
        </section>

        ${p.adminShowRequests?`<section class="space-y-3">
                 <div class="flex items-center justify-between">
                   <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Solicita\xE7\xF5es de V\xEDnculo</h2>
                   <button type="button" data-action="toggle-admin-requests" class="text-xs font-bold text-[#FF7314] hover:underline cursor-pointer">Fechar</button>
                 </div>
                 ${U_(n.accessRequests)}
               </section>`:""}

        ${l.length===0?`<div class="bg-white rounded-3xl border border-[#E2E8F0] p-12 text-center space-y-2">
                 <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Nenhum cliente encontrado</h2>
                 <p class="text-sm text-[#475569]">Cadastre um novo cliente ou limpe a busca acima.</p>
               </div>`:`<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                ${l.map(f=>{let x=ta[f.status]||ta.ativo,A=mu(f.logoUrl),S=Mt(f.clientEmail,f.name),T=fu(f,n);return`
                      <article class="group bg-white rounded-3xl border ${T.totalAttention>0?"border-[#FFD7BA]":"border-[#E2E8F0]"} shadow-sm hover:shadow-md hover:border-[#FF7314] transition-all p-5 sm:p-6 flex flex-col justify-between gap-5">
                        <div data-action="open-admin-client" data-id="${v(f.id)}" class="cursor-pointer space-y-4">
                          <div class="flex items-start justify-between gap-3">
                            <div class="flex items-center gap-3.5 min-w-0">
                              ${A?`<div class="w-14 h-14 rounded-2xl bg-white border border-[#E2E8F0] p-1.5 flex items-center justify-center shrink-0 group-hover:border-[#FFD7BA] transition-colors"><img src="${v(A)}" alt="" class="max-h-full max-w-full object-contain" /></div>`:`<div class="w-14 h-14 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display text-lg font-extrabold flex items-center justify-center shrink-0">${v((f.name||"CL").slice(0,2).toUpperCase())}</div>`}
                              <div class="min-w-0">
                                <h2 class="font-display text-base sm:text-lg font-extrabold text-[#0F172A] group-hover:text-[#FF7314] transition-colors leading-snug break-words">${v(f.name)}</h2>
                                <p class="text-xs font-semibold text-[#64748B] leading-snug">${v(f.segment||"Institui\xE7\xE3o")}</p>
                                <p class="text-[11px] text-[#64748B] leading-snug break-words mt-0.5">Login: <strong class="text-[#334155]">${v(S)}</strong></p>
                              </div>
                            </div>
                            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border shrink-0 ${x.cls}">${x.label}</span>
                          </div>

                          <div class="grid grid-cols-2 gap-2 text-xs">
                            <div class="px-3 py-2 rounded-2xl border ${T.attentionVideos>0?"bg-[#FFF5EE] border-[#FF7314]":"bg-[#FFF5EE]/50 border-[#FFD7BA]"} flex items-center justify-between col-span-2">
                              <span class="${T.attentionVideos>0?"text-[#C2410C] font-extrabold":"text-[#9A3412] font-bold"}">\u{1F3AC} Est\xFAdio de V\xEDdeos</span>
                              <strong class="font-display text-sm font-extrabold text-[#FF7314]">${T.videoOrders.length}${T.attentionVideos>0?` (${T.attentionVideos} pendente${T.attentionVideos>1?"s":""})`:""}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl border ${T.pendingBriefings>0?"bg-[#FFF5EE] border-[#FFD7BA]":"bg-[#F8FAFC] border-[#E2E8F0]"} flex items-center justify-between">
                              <span class="${T.pendingBriefings>0?"text-[#C2410C] font-bold":"text-[#475569] font-medium"}">Briefings</span>
                              <strong class="font-display text-sm font-extrabold ${T.pendingBriefings>0?"text-[#FF7314]":"text-[#0F172A]"}">${T.briefings.length}${T.pendingBriefings>0?` (${T.pendingBriefings})`:""}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl border ${T.newClientIdeas>0?"bg-cyan-50/70 border-cyan-200":"bg-[#F8FAFC] border-[#E2E8F0]"} flex items-center justify-between">
                              <span class="${T.newClientIdeas>0?"text-cyan-900 font-bold":"text-[#475569] font-medium"}">Ideias</span>
                              <strong class="font-display text-sm font-extrabold ${T.newClientIdeas>0?"text-cyan-700":"text-[#0F172A]"}">${T.activeIdeas.length}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl border ${T.revisionDeliverables>0?"bg-amber-50 border-amber-200":"bg-[#F8FAFC] border-[#E2E8F0]"} flex items-center justify-between">
                              <span class="${T.revisionDeliverables>0?"text-amber-900 font-bold":"text-[#475569] font-medium"}">Entregas</span>
                              <strong class="font-display text-sm font-extrabold ${T.revisionDeliverables>0?"text-amber-700":"text-[#0F172A]"}">${T.deliverables.length}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                              <span class="text-[#475569] font-medium">Tarefas/m\xEAs</span>
                              <strong class="font-display text-sm font-extrabold text-[#0F172A]">${T.monthTasks}</strong>
                            </div>
                          </div>

                          ${T.deletedIdeas.length>0?`<p class="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5 inline-flex items-center gap-1.5">
                                   <span>${T.deletedIdeas.length} ${T.deletedIdeas.length===1?"ideia apagada":"ideias apagadas"} na lixeira</span>
                                 </p>`:""}
                        </div>

                        <div class="pt-4 border-t border-[#E2E8F0] space-y-2.5">
                          <button type="button" data-action="open-admin-client" data-id="${v(f.id)}"
                            class="btn-shine w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer flex items-center justify-center gap-2">
                            <span>Abrir espa\xE7o do cliente</span>
                            <span>\u2192</span>
                          </button>
                          <div class="flex flex-wrap items-center justify-between gap-1.5">
                            <div class="flex items-center gap-1.5">
                              <button type="button" data-action="set-client-password" data-id="${v(f.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Senha</button>
                              <button type="button" data-action="edit-client" data-id="${v(f.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#475569] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Editar</button>
                              <button type="button" data-action="preview-client" data-id="${v(f.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Ver como cliente</button>
                            </div>
                            <button type="button" data-action="delete-client" data-id="${v(f.id)}" data-name="${v(f.name)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>
                          </div>
                        </div>
                      </article>
                    `}).join("")}
               </div>`}
      </div>
    </main>
  `}function M_(n,e){let t=fu(n,e),r=mu(n.logoUrl),i=Mt(n.clientEmail,n.name),s=t.briefings.filter(u=>p.briefingFilterStatus==="all"||u.status===p.briefingFilterStatus),l=(p.ideaShowDeleted?t.deletedIdeas:t.activeIdeas).filter(u=>(p.ideaFilterStatus==="all"||u.status===p.ideaFilterStatus)&&(p.ideaFilterAuthor==="all"||u.authorRole===p.ideaFilterAuthor)),d=t.deliverables.filter(u=>p.deliverableFilterStatus==="all"||u.status===p.deliverableFilterStatus);return`
    ${Kn()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-6 sm:py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-[#FFD7BA]/80 px-4 py-3 shadow-xs">
          <div class="flex flex-wrap items-center gap-2 min-w-0">
            <button type="button" data-action="back-admin-clients"
              class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer shrink-0">
              \u2190 Todos os clientes
            </button>
            <span class="hidden sm:inline text-slate-300">|</span>
            <div class="flex flex-wrap items-center gap-1.5">
              ${e.clients.map(u=>{let m=u.id===n.id,f=fu(u,e);return`
                    <button type="button" data-action="open-admin-client" data-id="${v(u.id)}"
                      class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${m?"bg-[#FF7314] text-white shadow-xs shadow-[#FF7314]/30":"bg-[#FFF5EE]/60 text-[#475569] border border-[#FFD7BA]/60 hover:bg-[#FFF5EE] hover:text-[#FF7314]"}">
                      <span class="truncate max-w-[220px]">${v(u.name)}</span>
                      ${f.totalAttention>0?`<span class="w-2 h-2 rounded-full shrink-0 ${m?"bg-white":"bg-[#FF7314]"}"></span>`:""}
                    </button>
                  `}).join("")}
            </div>
          </div>
          <button id="btn-open-new-client" type="button"
            class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer shrink-0">
            + Novo cliente
          </button>
        </div>

        <section class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex items-center gap-4 min-w-0">
            ${r?`<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                     <img src="${v(r)}" alt="${v(n.name)}" class="max-h-full max-w-full object-contain" />
                   </div>`:`<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display text-xl font-extrabold flex items-center justify-center shrink-0">
                     ${v((n.name||"CL").slice(0,2).toUpperCase())}
                   </div>`}
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <select data-action="quick-client-status" data-id="${v(n.id)}" aria-label="Status do cliente"
                  class="px-2.5 py-0.5 rounded-full text-xs font-bold border bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA] focus:border-[#FF7314] focus:outline-none cursor-pointer">
                  <option value="ativo" ${n.status==="ativo"?"selected":""}>Ativo</option>
                  <option value="onboarding" ${n.status==="onboarding"?"selected":""}>Onboarding</option>
                  <option value="pausado" ${n.status==="pausado"?"selected":""}>Pausado</option>
                </select>
                <span class="text-xs font-semibold text-[#475569]">${v(n.segment||"Institui\xE7\xE3o")}</span>
                <span class="text-xs text-[#94A3B8]">\u2022 Login: <strong class="text-[#334155]">${v(i)}</strong></span>
              </div>
              <h1 class="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight leading-snug break-words">${v(n.name)}</h1>
              <p class="mt-0.5 text-xs sm:text-sm text-[#475569] leading-snug">${v(n.plan||"Gest\xE3o de Marketing Educacional")} &bull; Meta: <strong class="text-[#FF7314]">${Number(n.monthlyReelsGoal||0)} Reels/m\xEAs</strong></p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" data-action="edit-client" data-id="${v(n.id)}"
              class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
              Editar dados
            </button>
            <button type="button" data-action="set-client-password" data-id="${v(n.id)}"
              class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
              Definir senha
            </button>
            <button type="button" data-action="preview-client" data-id="${v(n.id)}"
              class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
              Ver como cliente
            </button>
          </div>
        </section>

        ${Jg(n,!0)}

        <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
          ${[["calendar","Calend\xE1rio",0],["videos",`V\xEDdeos (${t.videoOrders.length})`,t.attentionVideos],["briefings",`Briefings (${t.briefings.length})`,t.pendingBriefings],["ideas",`Ideias (${t.activeIdeas.length})`,t.newClientIdeas],["deliverables",`Entregas (${t.deliverables.length})`,t.revisionDeliverables]].map(([u,m,f])=>`
                <button type="button" data-admin-client-tab="${u}"
                  class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${p.adminClientTab===u?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
                  <span>${m}</span>
                  ${f>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${p.adminClientTab===u?"bg-white text-[#FF7314]":"bg-[#FF7314] text-white"}">${f}</span>`:""}
                </button>
              `).join("")}
        </div>

        ${p.adminClientTab==="calendar"?eb({deliverables:t.deliverables,briefings:t.briefings,calendarTasks:t.calendarTasks,activeClient:n,allClients:e.clients,isAdminMode:!0,isPreview:!1,scopedToClient:!0}):p.adminClientTab==="videos"?Qo({orders:t.videoOrders,isAdminMode:!0,isPreview:!1,activeClient:n,allClients:e.clients,billingSettings:p.billingSettings,filterStatus:p.videoFilterStatus,escapeHtml:v,formatDateBr:nt,whatsappBase:Nr,scopedToClient:!0}):p.adminClientTab==="briefings"?Xg({list:s,isAdminMode:!0,isPreview:!1,activeClient:n,allClients:e.clients,scopedToClient:!0}):p.adminClientTab==="ideas"?Zg({list:l,isAdminMode:!0,isPreview:!1,activeClient:n,allClients:e.clients,activeCount:t.activeIdeas.length,deletedCount:t.deletedIdeas.length,scopedToClient:!0}):B_(n,d)}
      </div>
    </main>
  `}function B_(n,e){let t=Mt(n.clientEmail,n.name);return`
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section class="lg:col-span-2 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-7 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h2 class="font-display text-xl font-extrabold text-[#0F172A]">Entregas &amp; Aprova\xE7\xF5es</h2>
            <p class="text-xs sm:text-sm text-[#475569] mt-0.5">Altere status ou prazo direto na lista ou publique novas entregas.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select id="select-del-status" class="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
              <option value="all">Todos os status</option>
              ${Object.entries(Wn).map(([r,i])=>`<option value="${r}" ${p.deliverableFilterStatus===r?"selected":""}>${i.label}</option>`).join("")}
            </select>
            <button type="button" data-action="new-deliverable-for-client" data-client-id="${v(n.id)}"
              class="btn-shine px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer">
              + Nova Entrega
            </button>
          </div>
        </div>

        ${e.length===0?`<div class="py-10 text-center space-y-1.5">
                 <h3 class="font-display font-bold text-[#0F172A]">Nenhuma entrega ainda</h3>
                 <p class="text-xs text-[#64748B]">Clique em <strong>+ Nova Entrega</strong> para enviar um Reel, arte ou relat\xF3rio para aprova\xE7\xE3o.</p>
               </div>`:`<div class="space-y-3">
                ${e.map(r=>{let i=zi[r.category]||"Entrega",s=hn(r.previewUrl);return`
                      <article class="p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/60 hover:border-[#FFD7BA] space-y-3 transition-colors">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                          <div class="min-w-0 space-y-1">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white border border-[#E2E8F0] text-[#475569]">${i}</span>
                              ${s?`<a href="${v(s)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-[#FF7314] hover:underline">Abrir pr\xE9via \u2197</a>`:""}
                            </div>
                            <h3 class="font-display text-base font-extrabold text-[#0F172A]">${v(r.title)}</h3>
                            ${r.description?`<p class="text-xs sm:text-sm text-[#475569]">${v(r.description)}</p>`:""}
                          </div>
                          <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" data-action="edit-deliverable" data-id="${v(r.id)}" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Editar</button>
                            <button type="button" data-action="delete-deliverable" data-id="${v(r.id)}" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>
                          </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
                          <select data-action="quick-del-status" data-id="${v(r.id)}" aria-label="Status da entrega"
                            class="px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                            ${Object.entries(Wn).map(([a,l])=>`<option value="${a}" ${r.status===a?"selected":""}>${l.label}</option>`).join("")}
                          </select>
                          <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                            <span>Prazo:</span>
                            <input type="date" data-action="quick-del-date" data-id="${v(r.id)}" value="${v(r.dueDate||"")}"
                              class="px-2.5 py-1 rounded-xl bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
                          </label>
                        </div>

                        ${r.clientFeedback?`<div class="p-3 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#334155]">
                                 <span class="font-bold text-[#C2410C]">Feedback do cliente:</span> ${v(r.clientFeedback)}
                               </div>`:""}
                      </article>
                    `}).join("")}
               </div>`}
      </section>

      <aside class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 h-fit space-y-5">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Dados &amp; Acesso</h2>
          <button type="button" data-action="edit-client" data-id="${v(n.id)}" class="text-xs font-bold text-[#FF7314] hover:underline cursor-pointer">Editar</button>
        </div>
        <dl class="space-y-3 text-sm">
          <div class="pb-2.5 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Login (/login)</dt><dd class="font-bold text-[#0F172A] mt-0.5 break-all">${v(t)}</dd></div>
          <div class="pb-2.5 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Respons\xE1vel</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.contactName||"N\xE3o informado")}</dd></div>
          <div class="pb-2.5 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">WhatsApp</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.whatsapp||"N\xE3o informado")}</dd></div>
          <div class="pb-2.5 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Instagram</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.instagram||"N\xE3o informado")}</dd></div>
          ${n.notes?`<div><dt class="text-xs font-semibold text-[#64748B]">Observa\xE7\xF5es</dt><dd class="text-xs text-[#475569] mt-1 leading-relaxed">${v(n.notes)}</dd></div>`:""}
        </dl>
        <div class="pt-2 flex flex-col gap-2">
          <button type="button" data-action="set-client-password" data-id="${v(n.id)}" class="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Definir / trocar senha</button>
          <button type="button" data-action="delete-client" data-id="${v(n.id)}" data-name="${v(n.name)}" class="w-full py-2 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir cliente</button>
        </div>
      </aside>
    </div>
  `}function U_(n){return n.length===0?`
      <div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center">
        <h3 class="font-display text-lg font-bold text-[#0F172A]">Nenhuma solicita\xE7\xE3o de acesso</h3>
        <p class="text-sm text-[#475569] mt-1">Quando um novo cliente entrar em <strong>/login</strong> e pedir v\xEDnculo, aparecer\xE1 aqui em tempo real.</p>
      </div>
    `:`
    <div class="space-y-3">
      ${n.map(e=>{let t=Dg[e.status]||Dg.pendente;return`
            <article class="bg-white rounded-2xl border border-[#E2E8F0] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${t.cls}">${t.label}</span>
                  <h3 class="font-display font-bold text-[#0F172A]">${v(e.institution)}</h3>
                  <span class="text-xs text-[#64748B]">\u2022 ${v(e.roleTitle)}</span>
                </div>
                <p class="text-xs sm:text-sm text-[#475569]"><strong>${v(e.name)}</strong> &bull; ${v(e.email)} &bull; WhatsApp: ${v(e.whatsapp)}</p>
                ${e.message?`<p class="text-xs text-[#64748B] pt-1">"${v(e.message)}"</p>`:""}
              </div>
              ${e.status==="pendente"?`<div class="flex items-center gap-2 shrink-0">
                       <button type="button" data-action="approve-request" data-id="${v(e.id)}" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">Aprovar e vincular</button>
                       <button type="button" data-action="decline-request" data-id="${v(e.id)}" class="px-3.5 py-2 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 cursor-pointer">Recusar</button>
                     </div>`:""}
            </article>
          `}).join("")}
    </div>
  `}function He(){let n=document.getElementById("modal-root");n&&(n.innerHTML=""),document.body.style.overflow=""}function j_(n){if(!Z(!0))return;let e=document.getElementById("modal-root");if(!e||!n)return;let t=Mt(n.clientEmail,n.name);e.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-md p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Definir Senha de Acesso</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-set-password-form" class="mt-5 space-y-4">
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs space-y-1">
            <p><strong>Cliente:</strong> ${v(n.name)}</p>
            <p><strong>Login na tela /login:</strong> ${v(t)}</p>
            <p class="text-[#64748B] break-all"><strong>ID interno Auth:</strong> ${v(n.clientEmail)}</p>
          </div>
          <div>
            <label class="block text-xs font-bold text-[#0F172A] mb-1">Nova senha (m\xEDn. 6 caracteres) *</label>
            <input name="password" type="text" required minlength="6" maxlength="128" placeholder="Digite uma senha com 6+ caracteres"
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
          <p class="text-[11px] text-[#64748B]">A senha \xE9 gravada diretamente no Firebase Authentication (nunca em texto puro no banco). Lembre-se de ter ativado <strong>Email/Password</strong> no Firebase Console.</p>
          <div class="pt-2 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar Senha</button>
          </div>
        </form>
      </div>
    </div>
  `,e.querySelector("[data-modal-backdrop]")?.addEventListener("click",r=>{(r.target===r.currentTarget||r.target.closest("[data-close-modal]"))&&He()}),e.querySelector("#modal-set-password-form")?.addEventListener("submit",async r=>{r.preventDefault();let i=String(new FormData(r.currentTarget).get("password")||"");try{await Kg(n.clientEmail,i,n.name),M(`Senha definida para "${t}"!`),He()}catch(s){M(s.message||"Erro ao definir senha.","error")}})}function Vg(n=null){if(!Z(!0))return;let e=document.getElementById("modal-root");if(!e)return;let t=!!n;e.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-2xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold text-[#0F172A]">${t?"Editar Cliente &amp; Brand Kit":"Cadastrar Novo Cliente"}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-client-form" class="mt-5 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Nome da institui\xE7\xE3o *</label><input name="name" type="text" required maxlength="120" value="${v(n?.name||"")}" placeholder="Ex: Col\xE9gio Canad\xE1" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Segmento *</label><select name="segment" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${["Escola Particular","Pr\xE9-Vestibular","Sistema de Ensino","Professor Independente","Faculdade / Curso"].map(r=>`<option value="${r}" ${n?.segment===r?"selected":""}>${r}</option>`).join("")}</select></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Login (Nome da Escola ou Professor) *</label><input name="clientEmail" type="text" required maxlength="160" value="${v(n?Mt(n.clientEmail,n.name):"")}" placeholder="Ex: Col\xE9gio Canad\xE1" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Definir / alterar senha (opcional, m\xEDn. 6)</label><input name="clientPassword" type="text" minlength="6" maxlength="128" placeholder="Deixe vazio p/ manter atual" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold mb-1">Status *</label><select name="status" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"><option value="ativo" ${n?.status==="ativo"?"selected":""}>Ativo</option><option value="onboarding" ${n?.status==="onboarding"?"selected":""}>Onboarding</option><option value="pausado" ${n?.status==="pausado"?"selected":""}>Pausado</option></select></div>
            <div><label class="block text-xs font-bold mb-1">Plano / Escopo</label><input name="plan" type="text" maxlength="80" value="${v(n?.plan||"Gest\xE3o Completa + Reels")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Meta Reels/m\xEAs</label><input name="monthlyReelsGoal" type="number" min="0" max="100" value="${Number(n?.monthlyReelsGoal??8)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold mb-1">Respons\xE1vel</label><input name="contactName" type="text" maxlength="120" value="${v(n?.contactName||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">WhatsApp</label><input name="whatsapp" type="tel" maxlength="30" value="${v(n?.whatsapp||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Instagram</label><input name="instagram" type="text" maxlength="60" value="${v(n?.instagram||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">Brand Kit &amp; Atalhos (opcional)</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div><label class="block text-[11px] font-bold mb-1">Pasta Drive</label><input name="driveUrl" type="url" maxlength="500" value="${v(n?.driveUrl||"")}" class="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs" /></div>
              <div><label class="block text-[11px] font-bold mb-1">Canva / Identidade</label><input name="canvaUrl" type="url" maxlength="500" value="${v(n?.canvaUrl||"")}" class="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs" /></div>
              <div><label class="block text-[11px] font-bold mb-1">Relat\xF3rio Ads</label><input name="adsReportUrl" type="url" maxlength="500" value="${v(n?.adsReportUrl||"")}" class="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs" /></div>
            </div>
            <div><label class="block text-[11px] font-bold mb-1">Diretrizes de tom de voz</label><input name="brandGuidelines" type="text" maxlength="400" value="${v(n?.brandGuidelines||"")}" class="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Logo (/logo-... ou https://)</label><input name="logoUrl" type="text" maxlength="300" value="${v(n?.logoUrl||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Observa\xE7\xF5es</label><input name="notes" type="text" maxlength="1000" value="${v(n?.notes||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">${t?"Salvar altera\xE7\xF5es":"Cadastrar cliente"}</button>
          </div>
        </form>
      </div>
    </div>
  `,e.querySelector("[data-modal-backdrop]")?.addEventListener("click",r=>{(r.target===r.currentTarget||r.target.closest("[data-close-modal]"))&&He()}),e.querySelector("#modal-client-form")?.addEventListener("submit",async r=>{r.preventDefault(),await u_(Object.fromEntries(new FormData(r.currentTarget).entries()),n?.id||null)})}function ea(n=null,e="",t=""){if(!Z(!0))return;if(p.clients.length===0){M("Cadastre ao menos um cliente primeiro.","info");return}let r=document.getElementById("modal-root");if(!r)return;let i=!!n,s=n?.clientId||e||p.adminSelectedClientId||p.clients[0].id,a=n?.dueDate||t||"";r.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${i?"Editar Entrega":"Nova Entrega"}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-deliverable-form" class="mt-5 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${p.clients.map(l=>`<option value="${v(l.id)}" ${s===l.id?"selected":""}>${v(l.name)}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Categoria *</label><select name="category" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(zi).map(([l,d])=>`<option value="${l}" ${n?.category===l?"selected":""}>${d}</option>`).join("")}</select></div>
          </div>
          <div><label class="block text-xs font-bold mb-1">T\xEDtulo *</label><input name="title" type="text" required maxlength="140" value="${v(n?.title||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Status *</label><select name="status" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(Wn).map(([l,d])=>`<option value="${l}" ${(n?.status||"aguardando_cliente")===l?"selected":""}>${d.label}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Prazo</label><input name="dueDate" type="date" value="${v(a)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div><label class="block text-xs font-bold mb-1">Link da pr\xE9via (https://)</label><input name="previewUrl" type="url" maxlength="500" value="${v(n?.previewUrl||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div><label class="block text-xs font-bold mb-1">Resumo</label><textarea name="description" rows="3" maxlength="1000" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${v(n?.description||"")}</textarea></div>
          <input type="hidden" name="clientFeedback" value="${v(n?.clientFeedback||"")}" />
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">${i?"Salvar":"Publicar"}</button>
          </div>
        </form>
      </div>
    </div>
  `,r.querySelector("[data-modal-backdrop]")?.addEventListener("click",l=>{(l.target===l.currentTarget||l.target.closest("[data-close-modal]"))&&He()}),r.querySelector("#modal-deliverable-form")?.addEventListener("submit",async l=>{l.preventDefault(),await f_(Object.fromEntries(new FormData(l.currentTarget).entries()),n?.id||null)})}function Jo(n=null,e="",t={}){if(!Z(p.view==="open-admin"||p.isAdmin))return;if(p.clients.length===0){M("Cadastre ao menos um cliente primeiro.","info");return}let r=document.getElementById("modal-root");if(!r)return;let i=!!n,s=n?.clientId||e||p.adminSelectedClientId||(p.filterClient!=="all"?p.filterClient:p.clients[0].id),a=n?.title||t.title||"",l=n?.desiredDate||t.desiredDate||"";r.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-2xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${p.isAdmin&&i?"Analisar / Editar Briefing":i?"Complementar Briefing":"Solicitar An\xE1lise de Briefing"}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-briefing-form" class="mt-5 space-y-4">
          ${p.isAdmin?`<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${p.clients.map(d=>`<option value="${v(d.id)}" ${s===d.id?"selected":""}>${v(d.name)}</option>`).join("")}</select></div>`:`<input type="hidden" name="clientId" value="${v(s)}" />`}
          <div><label class="block text-xs font-bold mb-1">T\xEDtulo do briefing *</label><input name="title" type="text" required maxlength="140" value="${v(a)}" placeholder="Ex: Reel campanha de matr\xEDculas 2027" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div><label class="block text-xs font-bold mb-1">Objetivo *</label><select name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(uu).map(([d,u])=>`<option value="${d}" ${n?.objective===d?"selected":""}>${u}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Formato *</label><select name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(Ui).map(([d,u])=>`<option value="${d}" ${n?.format===d?"selected":""}>${u}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Urg\xEAncia *</label><select name="urgency" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(hu).map(([d,u])=>`<option value="${d}" ${(n?.urgency||"normal")===d?"selected":""}>${u.label}</option>`).join("")}</select></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">P\xFAblico-alvo *</label><input name="targetAudience" type="text" required maxlength="160" value="${v(n?.targetAudience||"")}" placeholder="Ex: Pais de alunos do Ensino M\xE9dio" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">CTA desejado (opcional)</label><input name="cta" type="text" maxlength="160" value="${v(n?.cta||"")}" placeholder="Ex: Agendar visita pelo WhatsApp" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Link de refer\xEAncia (opcional)</label><input name="referenceUrl" type="url" maxlength="500" value="${v(n?.referenceUrl||"")}" placeholder="https://..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Data desejada (aparece no calend\xE1rio)</label><input name="desiredDate" type="date" value="${v(l)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          ${p.isAdmin?`<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-3">
                   <p class="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">Parecer &amp; Gancho da Yuuki</p>
                   <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                     <div><label class="block text-[11px] font-bold mb-1">Status</label><select name="status" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(jn).map(([d,u])=>`<option value="${d}" ${(n?.status||"em_analise")===d?"selected":""}>${u.label}</option>`).join("")}</select></div>
                     <div><label class="block text-[11px] font-bold mb-1">Veredito</label><select name="agencyVerdict" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(Xo).map(([d,u])=>`<option value="${d}" ${(n?.agencyVerdict||"viavel")===d?"selected":""}>${u.label}</option>`).join("")}</select></div>
                   </div>
                   <div><label class="block text-[11px] font-bold mb-1">Parecer / Gancho sugerido</label><textarea name="agencyAnalysis" rows="3" maxlength="1200" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-sm">${v(n?.agencyAnalysis||"")}</textarea></div>
                 </div>`:""}
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  `,r.querySelector("[data-modal-backdrop]")?.addEventListener("click",d=>{(d.target===d.currentTarget||d.target.closest("[data-close-modal]"))&&He()}),r.querySelector("#modal-briefing-form")?.addEventListener("submit",async d=>{d.preventDefault();let u=Object.fromEntries(new FormData(d.currentTarget).entries()),m=p.clients.find(f=>f.id===u.clientId);await g_(u,m,n)})}function q_(n="",e=""){if(!Z(p.view==="open-admin"||p.isAdmin))return;if(p.clients.length===0){M("Cadastre ao menos um cliente primeiro.","info");return}let t=document.getElementById("modal-root");if(!t)return;let r=e||p.adminSelectedClientId||(p.filterClient!=="all"?p.filterClient:p.clients[0].id),i=n||p.selectedCalendarDate||qn();t.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-md p-6 sm:p-7 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Nova tarefa no calend\xE1rio</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-cal-task-form" class="mt-5 space-y-4">
          ${p.isAdmin?`<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${p.clients.map(s=>`<option value="${v(s.id)}" ${r===s.id?"selected":""}>${v(s.name)}</option>`).join("")}</select></div>`:`<input type="hidden" name="clientId" value="${v(r)}" />`}
          <div>
            <label class="block text-xs font-bold mb-1">O que vai acontecer nesse dia? *</label>
            <input name="title" type="text" required maxlength="140" autofocus placeholder="Ex: V\xEDdeo sobre feira de ci\xEAncias" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
          <div>
            <label class="block text-xs font-bold mb-1">Data *</label>
            <input name="date" type="date" required value="${v(i)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
          <div class="pt-2 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Adicionar</button>
          </div>
        </form>
      </div>
    </div>
  `,t.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&He()}),t.querySelector("#modal-cal-task-form")?.addEventListener("submit",async s=>{s.preventDefault();let a=Object.fromEntries(new FormData(s.currentTarget).entries()),l=p.clients.find(d=>d.id===a.clientId);await Qg(a,l),He()})}function tb(n,e,t){let r=new Blob([e],{type:t}),i=URL.createObjectURL(r),s=document.createElement("a");s.href=i,s.download=n,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function z_(n="",e=!0){let t=qi(),r=p.calendarMonth,[i,s]=r.split("-").map(Number),a=gu(r),l=new Date(i,s,0).getDate(),d=new Date(i,s-1,1).getDay(),u=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],m=["Domingo","Segunda-feira","Ter\xE7a-feira","Quarta-feira","Quinta-feira","Sexta-feira","S\xE1bado"],f=(n?t.clients.find(b=>b.id===n):null)||(p.adminSelectedClientId?t.clients.find(b=>b.id===p.adminSelectedClientId):null)||(p.previewClientId?t.clients.find(b=>b.id===p.previewClientId):null)||(pn()&&p.view==="open-client"?t.clients.find(b=>b.id===p.openClientId)||t.clients[0]:null)||(p.isAdmin?null:t.clients[0])||null,x=b=>{if(!f)return b;let _=(f.clientEmail||"").toLowerCase();return b.filter(I=>I.clientId===f.id||_&&(I.clientEmail||"").toLowerCase()===_)},A=x(t.calendarTasks).filter(b=>(b.date||"").startsWith(r)),S=x(t.briefings).filter(b=>(b.desiredDate||"").startsWith(r)),T=x(t.deliverables).filter(b=>(b.dueDate||"").startsWith(r)),k=e?Wg(i,s):[],D={},R=[],O=b=>{let[_,I,F]=b.split("-").map(Number),E=new Date(_,I-1,F).getDay();return{short:u[E]||"",full:m[E]||""}},L=(b,_)=>{if(!b||!/^\d{4}-\d{2}-\d{2}$/.test(b))return;D[b]||(D[b]=[]);let I=O(b),F={..._,date:b,weekdayShort:I.short,weekdayFull:I.full};D[b].push(F),R.push(F)},Y={feriado:"Feriado",educacao:"Data da Educa\xE7\xE3o",comemorativa:"Data Comemorativa"};k.forEach(b=>{L(b.date,{kind:b.kind,kindLabel:Y[b.kind]||"Data especial",title:b.title,details:b.tip||"",clientName:f?.name||"Yuuki"})}),A.forEach(b=>{L(b.date,{kind:"task",kindLabel:"Tarefa",title:b.title,details:b.done?"Conclu\xEDda":"Pendente",done:!!b.done,clientName:b.clientName||f?.name||""})}),S.forEach(b=>{let _=(jn[b.status]||{}).label||b.status||"",I=Ui[b.format]||b.format||"";L(b.desiredDate,{kind:"briefing",kindLabel:"Briefing",title:b.title,details:[I,_].filter(Boolean).join(" \u2022 "),clientName:b.clientName||f?.name||""})}),T.forEach(b=>{let _=(Wn[b.status]||{}).label||b.status||"",I=zi[b.category]||b.category||"";L(b.dueDate,{kind:"deliverable",kindLabel:"Entrega",title:b.title,details:[I,_].filter(Boolean).join(" \u2022 "),clientName:b.clientName||f?.name||""})});let Q={feriado:0,educacao:1,comemorativa:2,deliverable:3,briefing:4,task:5};R.sort((b,_)=>b.date.localeCompare(_.date)||(Q[b.kind]??9)-(Q[_.kind]??9));let w=f?.name||"Todos os clientes",y=w.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");return{ym:r,year:i,month:s,monthLabel:a,daysInMonth:l,firstDayOfWeek:d,clientName:w,fileBase:`calendario-yuuki-${y||"portal"}-${r}`,includeHolidays:e,counts:{tasks:A.length,briefings:S.length,deliverables:T.length,holidays:k.length,total:R.length},byDate:D,entries:R}}function G_(n){let e=i=>`"${String(i??"").replace(/"/g,'""')}"`,r=[["Data","Dia da Semana","Tipo","T\xEDtulo","Detalhes / Status","Cliente"].map(e).join(";")];n.entries.forEach(i=>{r.push([nt(i.date),i.weekdayFull,i.kindLabel,i.title,i.details,i.clientName].map(e).join(";"))}),tb(`${n.fileBase}.csv`,`\uFEFF${r.join(`\r
`)}`,"text/csv;charset=utf-8"),M("Planilha do calend\xE1rio (.csv) baixada!")}function W_(n){let e=s=>String(s??"").replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;"),t=s=>{let[a,l,d]=s.split("-").map(Number),u=new Date(Date.UTC(a,l-1,d+1));return`${u.getUTCFullYear()}${String(u.getUTCMonth()+1).padStart(2,"0")}${String(u.getUTCDate()).padStart(2,"0")}`},r=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z"),i=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Yuuki Marketing Educacional//Calendario Editorial//PT-BR","CALSCALE:GREGORIAN","METHOD:PUBLISH",`X-WR-CALNAME:${e(`Calend\xE1rio Yuuki \u2014 ${n.clientName} (${n.monthLabel})`)}`];n.entries.forEach((s,a)=>{let l=s.date.replace(/-/g,""),d=t(s.date),u=`[${s.kindLabel}] ${s.title}`,m=[`Cliente: ${s.clientName}`];s.details&&m.push(s.details),i.push("BEGIN:VEVENT",`UID:yuuki-${n.ym}-${l}-${a}@yuukimarketing.com`,`DTSTAMP:${r}`,`DTSTART;VALUE=DATE:${l}`,`DTEND;VALUE=DATE:${d}`,`SUMMARY:${e(u)}`,`DESCRIPTION:${e(m.join(" | "))}`,"END:VEVENT")}),i.push("END:VCALENDAR"),tb(`${n.fileBase}.ics`,`${i.join(`\r
`)}\r
`,"text/calendar;charset=utf-8"),M("Arquivo de agenda (.ics) baixado! Importe no Google Agenda, Apple ou Outlook.")}async function K_(n){let e=[`*Calend\xE1rio Editorial Yuuki \u2014 ${n.monthLabel}*`,`Cliente: *${n.clientName}*`,`Resumo: ${n.counts.tasks} tarefa(s) \u2022 ${n.counts.briefings} briefing(s) \u2022 ${n.counts.deliverables} entrega(s)${n.includeHolidays?` \u2022 ${n.counts.holidays} data(s) do m\xEAs`:""}`,""];n.entries.length===0?e.push("Nenhum item agendado neste m\xEAs."):Object.keys(n.byDate).sort().forEach(i=>{let s=n.byDate[i]||[];s.length!==0&&(e.push(`*${nt(i)} (${s[0].weekdayShort})*`),s.forEach(a=>{let l=a.kind==="task"&&a.done?" [Conclu\xEDda]":"",d=a.details&&a.kind!=="task"?` \u2014 ${a.details}`:"";e.push(`- [${a.kindLabel}] ${a.title}${l}${d}`)}),e.push(""))}),e.push("_Gerado pelo Portal Yuuki | Marketing Educacional_");let t=e.join(`
`).trim();try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(t);else{let r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select(),document.execCommand("copy"),r.remove()}M("Resumo do m\xEAs copiado! Agora \xE9 s\xF3 colar no WhatsApp.")}catch{M("N\xE3o foi poss\xEDvel copiar automaticamente. Tente baixar em PDF ou CSV.","error")}}function H_(n){let e=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],t=[];for(let m=0;m<n.firstDayOfWeek;m+=1)t.push({empty:!0});for(let m=1;m<=n.daysInMonth;m+=1){let f=`${n.ym}-${String(m).padStart(2,"0")}`,x=(n.firstDayOfWeek+m-1)%7;t.push({empty:!1,day:m,iso:f,isWeekend:x===0||x===6,items:n.byDate[f]||[]})}for(;t.length%7!==0;)t.push({empty:!0});let r={feriado:"background:#FFF1F2;border-color:#FECDD3;color:#BE123C;",educacao:"background:#F5F3FF;border-color:#DDD6FE;color:#5B21B6;",comemorativa:"background:#FFFBEB;border-color:#FDE68A;color:#92400E;",task:"background:#ECFEFF;border-color:#A5F3FC;color:#0E7490;",briefing:"background:#FFF5EE;border-color:#FFD7BA;color:#C2410C;",deliverable:"background:#ECFDF5;border-color:#A7F3D0;color:#047857;"},i=window.location.origin,s=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>${v(`Calend\xE1rio Editorial Yuuki \u2014 ${n.clientName} (${n.monthLabel})`)}</title>
  <style>
    @page { size: A4 landscape; margin: 10mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif; color: #0F172A; margin: 0; background: #FFFFFF; }
    .top-bar { height: 6px; background: linear-gradient(90deg, #FF7314, #FB923C, #FF7314); border-radius: 999px; margin-bottom: 14px; }
    .header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid #FFD7BA; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand img { height: 34px; width: auto; object-fit: contain; }
    .kicker { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #FF7314; }
    h1 { font-size: 20px; font-weight: 800; margin: 2px 0 0; color: #0F172A; }
    .sub { font-size: 12px; color: #475569; margin: 2px 0 0; }
    .stats { display: flex; gap: 8px; flex-wrap: wrap; }
    .stat { padding: 6px 10px; border-radius: 10px; background: #FFF5EE; border: 1px solid #FFD7BA; font-size: 11px; color: #9A3412; font-weight: 700; }
    .stat strong { color: #0F172A; margin-left: 4px; }
    .grid-wrap { border: 1px solid #FFD7BA; border-radius: 14px; overflow: hidden; }
    .weekdays { display: grid; grid-template-columns: repeat(7, 1fr); background: #FF7314; color: #FFFFFF; }
    .weekdays div { text-align: center; padding: 7px 4px; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; }
    .days { display: grid; grid-template-columns: repeat(7, 1fr); }
    .cell { min-height: 78px; padding: 5px; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0; background: #FFFFFF; }
    .cell:nth-child(7n) { border-right: none; }
    .cell.empty { background: #F8FAFC; }
    .cell.weekend { background: #FFFBF7; }
    .day-num { font-size: 11px; font-weight: 800; color: #1E293B; margin-bottom: 4px; }
    .pill { font-size: 9px; line-height: 1.25; font-weight: 700; padding: 2px 5px; border-radius: 5px; border: 1px solid; margin-bottom: 3px; word-break: break-word; }
    .pill.done { text-decoration: line-through; opacity: 0.65; }
    .agenda { margin-top: 18px; page-break-before: auto; }
    .agenda h2 { font-size: 14px; font-weight: 800; color: #0F172A; margin: 0 0 8px; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th { text-align: left; padding: 7px 8px; background: #FFF5EE; color: #9A3412; border-bottom: 1px solid #FFD7BA; font-size: 10px; text-transform: uppercase; }
    td { padding: 6px 8px; border-bottom: 1px solid #E2E8F0; vertical-align: top; }
    .badge { display: inline-block; padding: 2px 6px; border-radius: 999px; font-size: 9px; font-weight: 800; border: 1px solid; }
    .footer { margin-top: 14px; font-size: 10px; color: #64748B; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="top-bar"></div>
  <div class="header">
    <div class="brand">
      <img src="${i}/logo-yuuki.png" alt="Yuuki" />
      <div>
        <div class="kicker">Calend\xE1rio Editorial Yuuki</div>
        <h1>${v(n.monthLabel)} \u2014 ${v(n.clientName)}</h1>
        <p class="sub">Planejamento mensal de conte\xFAdo, briefings, entregas${n.includeHolidays?" e datas importantes":""}</p>
      </div>
    </div>
    <div class="stats">
      <div class="stat">Tarefas<strong>${n.counts.tasks}</strong></div>
      <div class="stat">Briefings<strong>${n.counts.briefings}</strong></div>
      <div class="stat">Entregas<strong>${n.counts.deliverables}</strong></div>
      ${n.includeHolidays?`<div class="stat">Datas<strong>${n.counts.holidays}</strong></div>`:""}
    </div>
  </div>

  <div class="grid-wrap">
    <div class="weekdays">
      ${e.map(m=>`<div>${m}</div>`).join("")}
    </div>
    <div class="days">
      ${t.map(m=>m.empty?'<div class="cell empty"></div>':`
            <div class="cell ${m.isWeekend?"weekend":""}">
              <div class="day-num">${m.day}</div>
              ${m.items.map(f=>`<div class="pill ${f.done?"done":""}" style="${r[f.kind]||r.task}">${v(f.title)}</div>`).join("")}
            </div>
          `).join("")}
    </div>
  </div>

  ${n.entries.length>0?`<div class="agenda">
           <h2>Detalhamento do m\xEAs (${n.entries.length} ${n.entries.length===1?"item":"itens"})</h2>
           <table>
             <thead>
               <tr>
                 <th style="width:92px;">Data</th>
                 <th style="width:120px;">Tipo</th>
                 <th>T\xEDtulo</th>
                 <th style="width:220px;">Detalhes / Status</th>
               </tr>
             </thead>
             <tbody>
               ${n.entries.map(m=>`
                     <tr>
                       <td><strong>${v(nt(m.date))}</strong><br /><span style="color:#64748B;font-size:10px;">${v(m.weekdayShort)}</span></td>
                       <td><span class="badge" style="${r[m.kind]||r.task}">${v(m.kindLabel)}</span></td>
                       <td><strong>${v(m.title)}</strong></td>
                       <td style="color:#475569;">${v(m.details||"\u2014")}</td>
                     </tr>
                   `).join("")}
             </tbody>
           </table>
         </div>`:""}

  <div class="footer">
    <span>Yuuki | Marketing Educacional</span>
    <span>Gerado em ${v(nt(qn()))}</span>
  </div>
</body>
</html>`,a=document.getElementById("yuuki-calendar-print-frame");a&&a.remove();let l=document.createElement("iframe");l.id="yuuki-calendar-print-frame",l.style.position="fixed",l.style.right="0",l.style.bottom="0",l.style.width="0",l.style.height="0",l.style.border="0",l.setAttribute("aria-hidden","true"),document.body.appendChild(l);let d=l.contentWindow?.document;if(!d){M("N\xE3o foi poss\xEDvel abrir a impress\xE3o agora. Tente baixar em CSV ou ICS.","error"),l.remove();return}d.open(),d.write(s),d.close(),setTimeout(()=>{try{l.contentWindow?.focus(),l.contentWindow?.print()}catch{M("N\xE3o foi poss\xEDvel abrir a janela de impress\xE3o/PDF.","error")}setTimeout(()=>l.remove(),6e4)},250),M("Abrindo visualiza\xE7\xE3o pronta para salvar em PDF ou imprimir!")}function Y_(n=""){let e=document.getElementById("modal-root");if(!e)return;document.body.style.overflow="hidden";let t=!!p.calendarShowHolidays,r=()=>{let i=z_(n,t);e.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-4 sm:p-7 my-auto space-y-3.5 sm:space-y-5 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-3 sm:pb-4 border-b border-[#E2E8F0]">
            <div class="min-w-0">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                Exportar Calend\xE1rio
              </span>
              <h2 class="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-[#0F172A] leading-tight">${v(i.monthLabel)}</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Cliente: <strong class="text-[#0F172A]">${v(i.clientName)}</strong></p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">\u2715</button>
          </div>

          <div class="grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
            <div class="p-2 sm:p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <p class="text-[10px] sm:text-[11px] font-semibold text-[#64748B]">Tarefas</p>
              <p class="font-display text-sm sm:text-base font-extrabold text-[#0F172A]">${i.counts.tasks}</p>
            </div>
            <div class="p-2 sm:p-2.5 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA]">
              <p class="text-[10px] sm:text-[11px] font-semibold text-[#C2410C]">Briefings</p>
              <p class="font-display text-sm sm:text-base font-extrabold text-[#FF7314]">${i.counts.briefings}</p>
            </div>
            <div class="p-2 sm:p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <p class="text-[10px] sm:text-[11px] font-semibold text-emerald-700">Entregas</p>
              <p class="font-display text-sm sm:text-base font-extrabold text-emerald-800">${i.counts.deliverables}</p>
            </div>
            <div class="p-2 sm:p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <p class="text-[10px] sm:text-[11px] font-semibold text-[#64748B]">Datas</p>
              <p class="font-display text-sm sm:text-base font-extrabold text-[#0F172A]">${i.counts.holidays}</p>
            </div>
          </div>

          <label class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            <span class="text-xs sm:text-sm font-semibold text-[#0F172A] leading-snug">Incluir feriados e datas comemorativas no arquivo</span>
            <input id="chk-export-holidays" type="checkbox" ${t?"checked":""} class="w-4 h-4 accent-[#FF7314] cursor-pointer shrink-0" />
          </label>

          <div class="space-y-2 sm:space-y-2.5">
            <button type="button" id="btn-export-pdf"
              class="btn-shine w-full p-3 sm:p-4 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-left shadow-md shadow-[#FF7314]/25 transition-all cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-bold text-sm sm:text-base">Baixar em PDF / Imprimir</p>
                <p class="text-[11px] sm:text-xs text-white/90 mt-0.5 leading-snug">Calend\xE1rio visual em grade A4 + tabela detalhada da Yuuki.</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-white/20 text-xs font-extrabold shrink-0">PDF</span>
            </button>

            <button type="button" id="btn-export-csv"
              class="w-full p-3 sm:p-3.5 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#E2E8F0] hover:border-[#FFD7BA] text-left transition-all cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-bold text-xs sm:text-sm text-[#0F172A]">Baixar Planilha (Excel / Google Sheets)</p>
                <p class="text-[11px] sm:text-xs text-[#64748B] mt-0.5 leading-snug">Arquivo .csv pronto com datas, tipos, t\xEDtulos e status.</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] text-xs font-extrabold shrink-0">.CSV</span>
            </button>

            <button type="button" id="btn-export-ics"
              class="w-full p-3 sm:p-3.5 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#E2E8F0] hover:border-[#FFD7BA] text-left transition-all cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-bold text-xs sm:text-sm text-[#0F172A]">Baixar para Google Agenda / Celular</p>
                <p class="text-[11px] sm:text-xs text-[#64748B] mt-0.5 leading-snug">Arquivo .ics para importar direto na sua agenda.</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] text-xs font-extrabold shrink-0">.ICS</span>
            </button>

            <button type="button" id="btn-export-whatsapp"
              class="w-full p-3 sm:p-3.5 rounded-2xl bg-white hover:bg-emerald-50/70 border border-[#E2E8F0] hover:border-emerald-200 text-left transition-all cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-bold text-xs sm:text-sm text-[#0F172A]">Copiar resumo pronto para WhatsApp</p>
                <p class="text-[11px] sm:text-xs text-[#64748B] mt-0.5 leading-snug">Texto organizado por data para colar no grupo da escola.</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold shrink-0">Copiar</span>
            </button>
          </div>
        </div>
      </div>
    `,e.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&He()}),e.querySelector("#chk-export-holidays")?.addEventListener("change",s=>{t=!!s.target.checked,r()}),e.querySelector("#btn-export-pdf")?.addEventListener("click",()=>{H_(i)}),e.querySelector("#btn-export-csv")?.addEventListener("click",()=>{G_(i)}),e.querySelector("#btn-export-ics")?.addEventListener("click",()=>{W_(i)}),e.querySelector("#btn-export-whatsapp")?.addEventListener("click",async()=>{await K_(i)})};r()}function Lg(n=null,e=""){if(!Z(p.view==="open-admin"||p.isAdmin))return;if(p.clients.length===0){M("Cadastre ao menos um cliente primeiro.","info");return}let t=document.getElementById("modal-root");if(!t)return;let r=!!n,i=n?.clientId||e||p.adminSelectedClientId||(p.filterClient!=="all"?p.filterClient:p.clients[0].id);t.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${r?"Editar Ideia":"Lan\xE7ar Nova Ideia"}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-idea-form" class="mt-5 space-y-4">
          ${p.isAdmin?`<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${p.clients.map(s=>`<option value="${v(s.id)}" ${i===s.id?"selected":""}>${v(s.name)}</option>`).join("")}</select></div>`:`<input type="hidden" name="clientId" value="${v(i)}" />`}
          <div><label class="block text-xs font-bold mb-1">T\xEDtulo da ideia *</label><input name="title" type="text" required maxlength="140" value="${v(n?.title||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div><label class="block text-xs font-bold mb-1">Gancho / Roteiro curto</label><textarea name="hook" rows="3" maxlength="600" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${v(n?.hook||"")}</textarea></div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div><label class="block text-xs font-bold mb-1">Categoria *</label><select name="category" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(pu).map(([s,a])=>`<option value="${s}" ${n?.category===s?"selected":""}>${a}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Prioridade *</label><select name="priority" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"><option value="media" ${(n?.priority||"media")==="media"?"selected":""}>M\xE9dia</option><option value="alta" ${n?.priority==="alta"?"selected":""}>Alta</option><option value="baixa" ${n?.priority==="baixa"?"selected":""}>Baixa</option></select></div>
            <div><label class="block text-xs font-bold mb-1">M\xEAs sugerido</label><input name="targetMonth" type="month" value="${v(n?.targetMonth||un())}" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div><label class="block text-xs font-bold mb-1">Link de inspira\xE7\xE3o (https://)</label><input name="referenceUrl" type="url" maxlength="500" value="${v(n?.referenceUrl||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          ${p.isAdmin?`<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-3">
                   <div><label class="block text-[11px] font-bold mb-1">Status</label><select name="status" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(Bi).map(([s,a])=>`<option value="${s}" ${(n?.status||"ideia")===s?"selected":""}>${a.label}</option>`).join("")}</select></div>
                   <div><label class="block text-[11px] font-bold mb-1">Nota da Yuuki</label><textarea name="agencyNotes" rows="2" maxlength="800" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-sm">${v(n?.agencyNotes||"")}</textarea></div>
                 </div>`:""}
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar ideia</button>
          </div>
        </form>
      </div>
    </div>
  `,t.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&He()}),t.querySelector("#modal-idea-form")?.addEventListener("submit",async s=>{s.preventDefault();let a=Object.fromEntries(new FormData(s.currentTarget).entries()),l=p.clients.find(d=>d.id===a.clientId);await w_(a,l,n)})}function W(){let n=document.getElementById("app-root");if(!n||!p.authReady)return;let e=qg();if(p.user){if(e==="/login"||e==="/login.html"||e==="/admin-login"||!p.isAdmin&&e==="/admin"){document.title="Login \u2014 Yuuki | Marketing Educacional",n.innerHTML=Ng(),$g();return}if(p.unverifiedAuthError){document.title="Ativa\xE7\xE3o Pendente \u2014 Yuuki | Marketing Educacional",n.innerHTML=V_(),document.getElementById("btn-signout")?.addEventListener("click",()=>Zo()),document.getElementById("btn-signout-unverified")?.addEventListener("click",()=>Zo());return}if(p.loadingData){n.innerHTML=`
        ${Kn()}
        <div class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] flex items-center justify-center px-4">
          <div class="flex items-center gap-3 text-sm font-semibold text-[#475569]">
            <span class="w-5 h-5 rounded-full border-2 border-[#FF7314] border-t-transparent animate-spin"></span>
            <span>Carregando dados do portal...</span>
          </div>
        </div>
      `,document.getElementById("btn-signout")?.addEventListener("click",()=>Zo());return}if(p.isAdmin){if(document.title="Painel Admin \u2014 Yuuki | Marketing Educacional",e!=="/admin"&&window.history.replaceState({},"","/admin"),p.previewClientId){let r=p.clients.find(i=>i.id===p.previewClientId);if(r){n.innerHTML=nu(r,!0),Pr(),ru();return}p.previewClientId=null}n.innerHTML=Og(),Mg(),Pr();return}document.title="\xC1rea do Cliente \u2014 Yuuki | Marketing Educacional",e!=="/portal"&&window.history.replaceState({},"","/portal");let t=p.clients[0]||null;t?(n.innerHTML=nu(t,!1),Bg(),ru(),Pr()):(n.innerHTML=$_(),Q_(),Pr());return}if(p.view==="open-admin"){document.title="Pr\xE9via Admin \u2014 Yuuki | Marketing Educacional",n.innerHTML=Og(),Mg(),Pr();return}if(p.view==="open-client"){document.title="Pr\xE9via \xC1rea do Cliente \u2014 Yuuki | Marketing Educacional";let t=Gn.find(r=>r.id===p.openClientId)||Gn[0];n.innerHTML=nu(t,!1),Bg(),ru(),Pr();return}document.title="Login \u2014 Yuuki | Marketing Educacional",n.innerHTML=Ng(),$g()}function $g(){document.querySelectorAll("[data-nav-view]").forEach(r=>{r.addEventListener("click",()=>{let[i,s]=r.dataset.navView.split(":");ji(i,s)})}),document.querySelectorAll("[data-toggle-pass]").forEach(r=>{r.addEventListener("click",()=>{let i=r.dataset.togglePass,s=i?document.getElementById(i):r.parentElement?.querySelector("input");if(!s)return;let a=s.type==="password";s.type=a?"text":"password",r.textContent=a?"Ocultar":"Mostrar",s.focus()})});let n=()=>{p.authError&&(p.authError=null,document.getElementById("login-error-box")?.remove())},e=document.getElementById("input-login"),t=document.getElementById("input-password");e?.addEventListener("input",r=>{p.loginInput=r.target.value,n()}),t?.addEventListener("input",n),document.querySelector('[data-action="go-back-dashboard"]')?.addEventListener("click",()=>{window.history.pushState({},"",p.isAdmin?"/admin":"/portal"),p.authError=null,W()}),document.getElementById("form-unified-login")?.addEventListener("submit",async r=>{r.preventDefault();let i=new FormData(r.currentTarget);await c_(String(i.get("login")||""),String(i.get("password")||""))})}function Pr(){let n=qi();document.getElementById("btn-signout")?.addEventListener("click",()=>Zo()),document.getElementById("btn-exit-preview")?.addEventListener("click",()=>{p.previewClientId=null,W()}),document.querySelectorAll('[data-action="exit-preview"]').forEach(e=>{e.addEventListener("click",()=>{p.previewClientId=null,W()})}),document.querySelectorAll("[data-nav-view]").forEach(e=>{e.addEventListener("click",()=>{let[t,r]=e.dataset.navView.split(":");ji(t,r)})}),["select-open-client","select-open-client-mobile"].forEach(e=>{document.getElementById(e)?.addEventListener("change",t=>{p.openClientId=t.target.value,W()})}),document.querySelectorAll('[data-action="new-briefing"]').forEach(e=>{e.addEventListener("click",()=>Jo(null,e.dataset.clientId||""))}),document.querySelectorAll('[data-action="edit-briefing"], [data-action="analyze-briefing"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.briefings.find(r=>r.id===e.dataset.id);t&&Jo(t)})}),document.querySelectorAll('[data-action="delete-briefing"]').forEach(e=>{e.addEventListener("click",()=>b_(e.dataset.id))}),document.querySelectorAll('[data-action="promote-briefing"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.briefings.find(r=>r.id===e.dataset.id);t&&v_(t)})}),document.querySelectorAll('[data-action="new-idea"]').forEach(e=>{e.addEventListener("click",()=>Lg(null,e.dataset.clientId||""))}),document.querySelectorAll('[data-action="edit-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&Lg(t)})}),document.querySelectorAll('[data-action="delete-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&S_(t)})}),document.querySelectorAll('[data-action="restore-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&C_(t)})}),document.querySelectorAll('[data-action="hard-delete-idea"]').forEach(e=>{e.addEventListener("click",()=>k_(e.dataset.id))}),document.querySelectorAll('[data-action="toggle-idea-trash"]').forEach(e=>{e.addEventListener("click",()=>{p.ideaShowDeleted=e.dataset.mode==="deleted",W()})}),document.querySelectorAll('[data-action="upvote-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&__(t)})}),document.querySelectorAll('[data-action="quick-idea-status"]').forEach(e=>{e.addEventListener("change",t=>I_(e.dataset.id,t.target.value))}),document.querySelectorAll('[data-action="quick-idea-priority"]').forEach(e=>{e.addEventListener("change",t=>F_(e.dataset.id,{priority:t.target.value},"Prioridade atualizada."))}),document.getElementById("form-quick-admin-idea")?.addEventListener("submit",async e=>{e.preventDefault();let t=e.currentTarget,r=new FormData(t),i=String(r.get("title")||"").trim(),s=String(r.get("category")||"reels"),a=p.clients.find(l=>l.id===t.dataset.clientId);i&&(await A_(i,s,a),t.reset())}),document.querySelectorAll('[data-action="quick-briefing-status"]').forEach(e=>{e.addEventListener("change",t=>tu(e.dataset.id,{status:t.target.value},"Status do briefing atualizado."))}),document.querySelectorAll('[data-action="quick-briefing-verdict"]').forEach(e=>{e.addEventListener("change",t=>tu(e.dataset.id,{agencyVerdict:t.target.value},"Veredito atualizado."))}),document.querySelectorAll('[data-form="quick-briefing-analysis"]').forEach(e=>{e.addEventListener("submit",async t=>{t.preventDefault();let r=new FormData(e),i=String(r.get("agencyAnalysis")||"").trim();await tu(e.dataset.id,{agencyAnalysis:i},"Parecer da Yuuki salvo!")})}),document.querySelectorAll('[data-action="promote-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&T_(t)})}),document.getElementById("select-filter-client")?.addEventListener("change",e=>{p.filterClient=e.target.value,W()}),document.getElementById("select-briefing-status")?.addEventListener("change",e=>{p.briefingFilterStatus=e.target.value,W()}),document.getElementById("select-idea-status")?.addEventListener("change",e=>{p.ideaFilterStatus=e.target.value,W()}),document.getElementById("select-idea-author")?.addEventListener("change",e=>{p.ideaFilterAuthor=e.target.value,W()}),document.getElementById("select-idea-sort")?.addEventListener("change",e=>{p.ideaSort=e.target.value,W()}),document.querySelector('[data-action="cal-prev"]')?.addEventListener("click",()=>{p.calendarMonth=Sg(p.calendarMonth,-1),W()}),document.querySelector('[data-action="cal-next"]')?.addEventListener("click",()=>{p.calendarMonth=Sg(p.calendarMonth,1),W()}),document.querySelector('[data-action="cal-today"]')?.addEventListener("click",()=>{let e=qn();p.calendarMonth=e.slice(0,7),p.selectedCalendarDate=e,W()}),document.querySelectorAll('[data-action="cal-set-month"]').forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.ym;t&&/^\d{4}-\d{2}$/.test(t)&&(p.calendarMonth=t,W())})}),document.querySelector('[data-action="toggle-cal-holidays"]')?.addEventListener("click",()=>{p.calendarShowHolidays=!p.calendarShowHolidays,W()}),document.querySelectorAll('[data-action="export-calendar-month"]').forEach(e=>{e.addEventListener("click",()=>{Y_(e.dataset.clientId||"")})}),document.querySelectorAll('[data-action="new-briefing-for-date"]').forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),Jo(null,e.dataset.clientId||"",{title:e.dataset.title||"",desiredDate:e.dataset.date||""})})}),document.querySelectorAll('[data-action="new-deliverable-for-date"]').forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),ea(null,e.dataset.clientId||"",e.dataset.date||"")})}),document.querySelectorAll('[data-action="select-cal-day"]').forEach(e=>{e.addEventListener("click",t=>{t.target.closest('button[data-action="new-cal-task"]')||t.target.closest('[data-action="jump-to-briefing"]')||t.target.closest('[data-action="edit-deliverable"]')||t.target.closest('[data-action="new-briefing-for-date"]')||(p.selectedCalendarDate=e.dataset.date,p.editingCalTaskId=null,W())})}),document.querySelectorAll('[data-action="new-cal-task"]').forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),q_(e.dataset.date||p.selectedCalendarDate,e.dataset.clientId||"")})}),document.getElementById("form-quick-cal-task")?.addEventListener("submit",async e=>{e.preventDefault();let t=new FormData(e.currentTarget),r=String(t.get("title")||"").trim(),i=String(t.get("date")||p.selectedCalendarDate||qn()).trim(),s=String(t.get("clientId")||"").trim();if(!r)return;let a=p.clients.find(l=>l.id===s)||p.clients[0];await Qg({title:r,date:i},a)}),document.querySelectorAll('[data-action="start-edit-cal-task"]').forEach(e=>{e.addEventListener("click",()=>{Z(p.isAdmin)&&(p.editingCalTaskId=e.dataset.id,W())})}),document.querySelectorAll('[data-action="cancel-edit-cal-task"]').forEach(e=>{e.addEventListener("click",()=>{p.editingCalTaskId=null,W()})}),document.querySelectorAll('[data-form="inline-edit-cal-task"]').forEach(e=>{e.addEventListener("submit",async t=>{t.preventDefault();let r=new FormData(e);await E_(e.dataset.id,String(r.get("title")||""),String(r.get("date")||""))})}),document.querySelectorAll('[data-action="toggle-cal-task"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.calendarTasks.find(r=>r.id===e.dataset.id);t&&y_(t)})}),document.querySelectorAll('[data-action="delete-cal-task"]').forEach(e=>{e.addEventListener("click",()=>x_(e.dataset.id))}),document.querySelectorAll('[data-action="jump-calendar-date"]').forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.date||qn();p.calendarMonth=t.slice(0,7),p.selectedCalendarDate=t,p.isAdmin&&!p.previewClientId||pn()&&p.view==="open-admin"?p.adminClientTab="calendar":p.clientTab="calendar",W()})}),document.querySelectorAll('[data-action="jump-to-briefing"]').forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();let r=n.briefings.find(i=>i.id===e.dataset.id);if(p.isAdmin&&!p.previewClientId&&r){Jo(r);return}p.isAdmin&&!p.previewClientId||pn()&&p.view==="open-admin"?p.adminClientTab="briefings":p.clientTab="briefings",W()})}),Hg.wireVideoStudioEvents({setVideoFilter:e=>{p.videoFilterStatus=e,W()},getActiveOrders:()=>n.videoOrders||[]})}function ru(){document.querySelectorAll("[data-client-tab]").forEach(n=>{n.addEventListener("click",()=>{p.clientTab=n.dataset.clientTab,W()})})}function Mg(){let n=qi();document.getElementById("btn-seed-clients")?.addEventListener("click",d_),document.getElementById("btn-open-new-client")?.addEventListener("click",()=>Vg(null)),document.getElementById("btn-open-new-deliverable")?.addEventListener("click",()=>ea(null,p.adminSelectedClientId||"")),document.querySelectorAll('[data-action="open-admin-client"]').forEach(t=>{t.addEventListener("click",()=>{let r=t.dataset.id;r&&(p.adminSelectedClientId!==r&&(p.adminSelectedClientId=r,p.adminShowVideoHub=!1,p.adminClientTab="calendar",p.ideaShowDeleted=!1,p.briefingFilterStatus="all",p.ideaFilterStatus="all",p.ideaFilterAuthor="all",p.deliverableFilterStatus="all",p.videoFilterStatus="all",p.editingCalTaskId=null),W())})}),document.querySelectorAll('[data-action="back-admin-clients"]').forEach(t=>{t.addEventListener("click",()=>{p.adminSelectedClientId=null,p.adminShowVideoHub=!1,p.editingCalTaskId=null,W()})}),document.querySelectorAll('[data-action="toggle-admin-video-hub"]').forEach(t=>{t.addEventListener("click",()=>{p.adminShowVideoHub=!p.adminShowVideoHub,p.adminShowRequests=!1,p.videoFilterStatus="all",W()})}),document.querySelectorAll('[data-action="toggle-admin-requests"]').forEach(t=>{t.addEventListener("click",()=>{p.adminShowRequests=!p.adminShowRequests,W()})}),document.querySelectorAll("[data-admin-client-tab]").forEach(t=>{t.addEventListener("click",()=>{p.adminClientTab=t.dataset.adminClientTab,p.editingCalTaskId=null,W()})}),document.querySelectorAll('[data-action="quick-client-status"]').forEach(t=>{t.addEventListener("change",r=>p_(t.dataset.id,r.target.value))}),document.querySelectorAll('[data-action="new-deliverable-for-client"]').forEach(t=>{t.addEventListener("click",()=>ea(null,t.dataset.clientId||p.adminSelectedClientId||""))}),document.querySelectorAll('[data-action="quick-del-status"]').forEach(t=>{t.addEventListener("change",r=>Pg(t.dataset.id,{status:r.target.value},"Status da entrega atualizado."))}),document.querySelectorAll('[data-action="quick-del-date"]').forEach(t=>{t.addEventListener("change",r=>Pg(t.dataset.id,{dueDate:r.target.value},"Prazo atualizado no calend\xE1rio!"))});let e=document.getElementById("input-client-search");e&&e.addEventListener("input",t=>{p.searchQuery=t.target.value;let r=t.target.selectionStart;W();let i=document.getElementById("input-client-search");i&&(i.focus(),typeof r=="number"&&i.setSelectionRange(r,r))}),document.getElementById("select-del-status")?.addEventListener("change",t=>{p.deliverableFilterStatus=t.target.value,W()}),document.querySelectorAll('[data-action="preview-client"]').forEach(t=>{t.addEventListener("click",()=>{pn()?(p.openClientId=t.dataset.id,ji("open-client","/portal")):(p.previewClientId=t.dataset.id,W())})}),document.querySelectorAll('[data-action="set-client-password"]').forEach(t=>{t.addEventListener("click",()=>{let r=n.clients.find(i=>i.id===t.dataset.id);r&&j_(r)})}),document.querySelectorAll('[data-action="edit-client"]').forEach(t=>{t.addEventListener("click",()=>{let r=n.clients.find(i=>i.id===t.dataset.id);r&&Vg(r)})}),document.querySelectorAll('[data-action="delete-client"]').forEach(t=>{t.addEventListener("click",()=>h_(t.dataset.id,t.dataset.name))}),document.querySelectorAll('[data-action="edit-deliverable"]').forEach(t=>{t.addEventListener("click",r=>{r.stopPropagation();let i=n.deliverables.find(s=>s.id===t.dataset.id);i&&ea(i)})}),document.querySelectorAll('[data-action="delete-deliverable"]').forEach(t=>{t.addEventListener("click",()=>m_(t.dataset.id))}),document.querySelectorAll('[data-action="approve-request"]').forEach(t=>{t.addEventListener("click",()=>{let r=n.accessRequests.find(i=>i.id===t.dataset.id);r&&R_(r)})}),document.querySelectorAll('[data-action="decline-request"]').forEach(t=>{t.addEventListener("click",()=>N_(t.dataset.id))})}function Bg(){document.getElementById("btn-toggle-profile")?.addEventListener("click",()=>{Z(!1)&&(p.editingProfile=!p.editingProfile,W())}),document.getElementById("form-client-profile")?.addEventListener("submit",async n=>{n.preventDefault();let e=n.currentTarget,t=new FormData(e);await D_(e.dataset.id,String(t.get("contactName")||""),String(t.get("whatsapp")||""),String(t.get("instagram")||""))}),document.querySelectorAll('[data-action="client-approve"]').forEach(n=>{n.addEventListener("click",()=>Rg(n.dataset.id,"aprovado",""))}),document.querySelectorAll('[data-action="toggle-revision"]').forEach(n=>{n.addEventListener("click",()=>{Z(!1)&&(p.revisionTargetId=p.revisionTargetId===n.dataset.id?null:n.dataset.id,W())})}),document.querySelectorAll('[data-action="cancel-revision"]').forEach(n=>{n.addEventListener("click",()=>{p.revisionTargetId=null,W()})}),document.querySelectorAll('[data-form="client-revision"]').forEach(n=>{n.addEventListener("submit",async e=>{e.preventDefault();let t=new FormData(n);await Rg(n.dataset.id,"ajustes",String(t.get("feedback")||""))})})}function Q_(){let n=document.getElementById("form-access-request");n&&(n.querySelector('input[name="whatsapp"]')?.addEventListener("input",t=>{t.target.value=i_(t.target.value)}),n.addEventListener("submit",async t=>{t.preventDefault(),await P_(Object.fromEntries(new FormData(t.currentTarget).entries()))})),document.querySelectorAll('[data-action="cancel-request"]').forEach(e=>{e.addEventListener("click",()=>O_(e.dataset.id))})}
/*! Bundled license information:

@firebase/util/dist/postinstall.mjs:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/logger/dist/esm/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
  (**
  * @license
  * Copyright 2020 Google LLC
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *   http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
