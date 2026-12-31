var gh=()=>{};var vh=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Fb=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],l=n[t++],d=((i&7)<<18|(s&63)<<12|(a&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(d>>10)),e[r++]=String.fromCharCode(56320+(d&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},xh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,l=a?n[i+1]:0,d=i+2<n.length,u=d?n[i+2]:0,m=s>>2,p=(s&3)<<4|l>>4,b=(l&15)<<2|u>>6,E=u&63;d||(E=64,a||(b=64)),r.push(t[m],t[p],t[b],t[E])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(vh(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Fb(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;let u=i<n.length?t[n.charAt(i)]:64;++i;let p=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||l==null||u==null||p==null)throw new Aa;let b=s<<2|l>>4;if(r.push(b),u!==64){let E=l<<4&240|u>>2;if(r.push(E),p!==64){let _=u<<6&192|p;r.push(_)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Aa=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Sb=function(n){let e=vh(n);return xh.encodeByteArray(e,!0)},Yr=function(n){return Sb(n).replace(/\./g,"")},os=function(n){try{return xh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Eh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Cb=()=>Eh().__FIREBASE_DEFAULTS__,kb=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Pb=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&os(n[1]);return e&&JSON.parse(e)},as=()=>{try{return gh()||Cb()||kb()||Pb()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Fa=n=>{var e,t;return(t=(e=as())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},wh=n=>{let e=Fa(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Sa=()=>{var n;return(n=as())===null||n===void 0?void 0:n.config},Ca=n=>{var e;return(e=as())===null||e===void 0?void 0:e[`_${n}`]};var ss=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function Ut(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ls(n){return(await fetch(n,{credentials:"include"})).ok}function _h(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Yr(JSON.stringify(t)),Yr(JSON.stringify(a)),""].join(".")}var Hr={};function Rb(){let n={prod:[],emulator:[]};for(let e of Object.keys(Hr))Hr[e]?n.emulator.push(e):n.prod.push(e);return n}function Db(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var bh=!1;function cs(n,e){if(typeof window>"u"||typeof document>"u"||!Ut(window.location.host)||Hr[n]===e||Hr[n]||bh)return;Hr[n]=e;function t(b){return`__firebase__banner__${b}`}let r="__firebase__banner",s=Rb().prod.length>0;function a(){let b=document.getElementById(r);b&&b.remove()}function l(b){b.style.display="flex",b.style.background="#7faaf0",b.style.position="fixed",b.style.bottom="5px",b.style.left="5px",b.style.padding=".5em",b.style.borderRadius="5px",b.style.alignItems="center"}function d(b,E){b.setAttribute("width","24"),b.setAttribute("id",E),b.setAttribute("height","24"),b.setAttribute("viewBox","0 0 24 24"),b.setAttribute("fill","none"),b.style.marginLeft="-6px"}function u(){let b=document.createElement("span");return b.style.cursor="pointer",b.style.marginLeft="16px",b.style.fontSize="24px",b.innerHTML=" &times;",b.onclick=()=>{bh=!0,a()},b}function m(b,E){b.setAttribute("id",E),b.innerText="Learn more",b.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",b.setAttribute("target","__blank"),b.style.paddingLeft="5px",b.style.textDecoration="underline"}function p(){let b=Db(r),E=t("text"),_=document.getElementById(E)||document.createElement("span"),F=t("learnmore"),R=document.getElementById(F)||document.createElement("a"),M=t("preprendIcon"),L=document.getElementById(M)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(b.created){let j=b.element;l(j),m(R,F);let H=u();d(L,M),j.append(L,_,R,H),document.body.appendChild(j)}s?(_.innerText="Preview backend disconnected.",L.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(L.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,_.innerText="Preview backend running in this workspace."),_.setAttribute("id",E)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",p):p()}function Te(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ih(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Te())}function Nb(){var n;let e=(n=as())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Ah(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Th(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Fh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Sh(){let n=Te();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Ch(){return!Nb()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ka(){try{return typeof indexedDB=="object"}catch{return!1}}function kh(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var Ob="FirebaseError",He=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Ob,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,_t.prototype.create)}},_t=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?Vb(s,r):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new He(i,l,r)}};function Vb(n,e){return n.replace(Lb,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var Lb=/\{\$([^}]+)}/g;function Ph(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function ut(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(yh(s)&&yh(a)){if(!ut(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function yh(n){return n!==null&&typeof n=="object"}function Qn(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Jn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Xn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Rh(n,e){let t=new Ta(n,e);return t.subscribe.bind(t)}var Ta=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");$b(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Ia),i.error===void 0&&(i.error=Ia),i.complete===void 0&&(i.complete=Ia);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function $b(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ia(){}var K_=14400*1e3;function fe(n){return n&&n._delegate?n._delegate:n}var Ze=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var fn="[DEFAULT]";var Pa=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new ss;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Bb(e))try{this.getOrInitializeService({instanceIdentifier:fn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=fn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=fn){return this.instances.has(e)}getOptions(e=fn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let l=this.normalizeInstanceIdentifier(s);r===l&&a.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);let a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Mb(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=fn){return this.component?this.component.multipleInstances?e:fn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Mb(n){return n===fn?void 0:n}function Bb(n){return n.instantiationMode==="EAGER"}var ds=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Pa(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var Ub=[],ee;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ee||(ee={}));var jb={debug:ee.DEBUG,verbose:ee.VERBOSE,info:ee.INFO,warn:ee.WARN,error:ee.ERROR,silent:ee.SILENT},qb=ee.INFO,zb={[ee.DEBUG]:"log",[ee.VERBOSE]:"log",[ee.INFO]:"info",[ee.WARN]:"warn",[ee.ERROR]:"error"},Gb=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=zb[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},jt=class{constructor(e){this.name=e,this._logLevel=qb,this._logHandler=Gb,this._userLogHandler=null,Ub.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ee))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?jb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ee.DEBUG,...e),this._logHandler(this,ee.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ee.VERBOSE,...e),this._logHandler(this,ee.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ee.INFO,...e),this._logHandler(this,ee.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ee.WARN,...e),this._logHandler(this,ee.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ee.ERROR,...e),this._logHandler(this,ee.ERROR,...e)}};var Wb=(n,e)=>e.some(t=>n instanceof t),Dh,Nh;function Kb(){return Dh||(Dh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Hb(){return Nh||(Nh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Oh=new WeakMap,Da=new WeakMap,Vh=new WeakMap,Ra=new WeakMap,Oa=new WeakMap;function Yb(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(ht(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Oh.set(t,n)}).catch(()=>{}),Oa.set(e,n),e}function Qb(n){if(Da.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Da.set(n,e)}var Na={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Da.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Vh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ht(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Lh(n){Na=n(Na)}function Jb(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(us(this),e,...t);return Vh.set(r,e.sort?e.sort():[e]),ht(r)}:Hb().includes(n)?function(...e){return n.apply(us(this),e),ht(Oh.get(this))}:function(...e){return ht(n.apply(us(this),e))}}function Xb(n){return typeof n=="function"?Jb(n):(n instanceof IDBTransaction&&Qb(n),Wb(n,Kb())?new Proxy(n,Na):n)}function ht(n){if(n instanceof IDBRequest)return Yb(n);if(Ra.has(n))return Ra.get(n);let e=Xb(n);return e!==n&&(Ra.set(n,e),Oa.set(e,n)),e}var us=n=>Oa.get(n);function Mh(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),l=ht(a);return r&&a.addEventListener("upgradeneeded",d=>{r(ht(a.result),d.oldVersion,d.newVersion,ht(a.transaction),d)}),t&&a.addEventListener("blocked",d=>t(d.oldVersion,d.newVersion,d)),l.then(d=>{s&&d.addEventListener("close",()=>s()),i&&d.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),l}var Zb=["get","getKey","getAll","getAllKeys","count"],ey=["put","add","delete","clear"],Va=new Map;function $h(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Va.get(e))return Va.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=ey.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Zb.includes(t)))return;let s=async function(a,...l){let d=this.transaction(a,i?"readwrite":"readonly"),u=d.store;return r&&(u=u.index(l.shift())),(await Promise.all([u[t](...l),i&&d.done]))[0]};return Va.set(e,s),s}Lh(n=>({...n,get:(e,t,r)=>$h(e,t)||n.get(e,t,r),has:(e,t)=>!!$h(e,t)||n.has(e,t)}));var $a=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(ty(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function ty(n){let e=n.getComponent();return e?.type==="VERSION"}var Ma="@firebase/app",Bh="0.13.2";var It=new jt("@firebase/app"),ny="@firebase/app-compat",ry="@firebase/analytics-compat",iy="@firebase/analytics",sy="@firebase/app-check-compat",oy="@firebase/app-check",ay="@firebase/auth",ly="@firebase/auth-compat",cy="@firebase/database",dy="@firebase/data-connect",uy="@firebase/database-compat",hy="@firebase/functions",py="@firebase/functions-compat",fy="@firebase/installations",my="@firebase/installations-compat",gy="@firebase/messaging",by="@firebase/messaging-compat",yy="@firebase/performance",vy="@firebase/performance-compat",xy="@firebase/remote-config",Ey="@firebase/remote-config-compat",wy="@firebase/storage",_y="@firebase/storage-compat",Iy="@firebase/firestore",Ay="@firebase/ai",Ty="@firebase/firestore-compat",Fy="firebase",Sy="11.10.0";var Ba="[DEFAULT]",Cy={[Ma]:"fire-core",[ny]:"fire-core-compat",[iy]:"fire-analytics",[ry]:"fire-analytics-compat",[oy]:"fire-app-check",[sy]:"fire-app-check-compat",[ay]:"fire-auth",[ly]:"fire-auth-compat",[cy]:"fire-rtdb",[dy]:"fire-data-connect",[uy]:"fire-rtdb-compat",[hy]:"fire-fn",[py]:"fire-fn-compat",[fy]:"fire-iid",[my]:"fire-iid-compat",[gy]:"fire-fcm",[by]:"fire-fcm-compat",[yy]:"fire-perf",[vy]:"fire-perf-compat",[xy]:"fire-rc",[Ey]:"fire-rc-compat",[wy]:"fire-gcs",[_y]:"fire-gcs-compat",[Iy]:"fire-fst",[Ty]:"fire-fst-compat",[Ay]:"fire-vertex","fire-js":"fire-js",[Fy]:"fire-js-all"};var hs=new Map,ky=new Map,Ua=new Map;function Uh(n,e){try{n.container.addComponent(e)}catch(t){It.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function zt(n){let e=n.name;if(Ua.has(e))return It.debug(`There were multiple attempts to register component ${e}.`),!1;Ua.set(e,n);for(let t of hs.values())Uh(t,n);for(let t of ky.values())Uh(t,n);return!0}function Jr(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ye(n){return n==null?!1:n.settings!==void 0}var Py={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},qt=new _t("app","Firebase",Py);var ja=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ze("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw qt.create("app-deleted",{appName:this._name})}};var Gt=Sy;function Ga(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:Ba,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw qt.create("bad-app-name",{appName:String(i)});if(t||(t=Sa()),!t)throw qt.create("no-options");let s=hs.get(i);if(s){if(ut(t,s.options)&&ut(r,s.config))return s;throw qt.create("duplicate-app",{appName:i})}let a=new ds(i);for(let d of Ua.values())a.addComponent(d);let l=new ja(t,r,a);return hs.set(i,l),l}function ps(n=Ba){let e=hs.get(n);if(!e&&n===Ba&&Sa())return Ga();if(!e)throw qt.create("no-app",{appName:n});return e}function st(n,e,t){var r;let i=(r=Cy[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){let l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&l.push("and"),a&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),It.warn(l.join(" "));return}zt(new Ze(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var Ry="firebase-heartbeat-database",Dy=1,Qr="firebase-heartbeat-store",La=null;function Gh(){return La||(La=Mh(Ry,Dy,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Qr)}catch(t){console.warn(t)}}}}).catch(n=>{throw qt.create("idb-open",{originalErrorMessage:n.message})})),La}async function Ny(n){try{let t=(await Gh()).transaction(Qr),r=await t.objectStore(Qr).get(Wh(n));return await t.done,r}catch(e){if(e instanceof He)It.warn(e.message);else{let t=qt.create("idb-get",{originalErrorMessage:e?.message});It.warn(t.message)}}}async function jh(n,e){try{let r=(await Gh()).transaction(Qr,"readwrite");await r.objectStore(Qr).put(e,Wh(n)),await r.done}catch(t){if(t instanceof He)It.warn(t.message);else{let r=qt.create("idb-set",{originalErrorMessage:t?.message});It.warn(r.message)}}}function Wh(n){return`${n.name}!${n.options.appId}`}var Oy=1024,Vy=30,qa=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new za(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=qh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>Vy){let a=$y(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){It.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=qh(),{heartbeatsToSend:r,unsentEntries:i}=Ly(this._heartbeatsCache.heartbeats),s=Yr(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return It.warn(t),""}}};function qh(){return new Date().toISOString().substring(0,10)}function Ly(n,e=Oy){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),zh(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),zh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var za=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ka()?kh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Ny(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return jh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return jh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function zh(n){return Yr(JSON.stringify({version:2,heartbeats:n})).length}function $y(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}function My(n){zt(new Ze("platform-logger",e=>new $a(e),"PRIVATE")),zt(new Ze("heartbeat",e=>new qa(e),"PRIVATE")),st(Ma,Bh,n),st(Ma,Bh,"esm2017"),st("fire-js","")}My("");function fs(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function up(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var hp=up,pp=new _t("auth","Firebase",up());var Es=new jt("@firebase/auth");function By(n,...e){Es.logLevel<=ee.WARN&&Es.warn(`Auth (${Gt}): ${n}`,...e)}function gs(n,...e){Es.logLevel<=ee.ERROR&&Es.error(`Auth (${Gt}): ${n}`,...e)}function ot(n,...e){throw gl(n,...e)}function ft(n,...e){return gl(n,...e)}function fp(n,e,t){let r=Object.assign(Object.assign({},hp()),{[e]:t});return new _t("auth","Firebase",r).create(e,{appName:n.name})}function Ht(n){return fp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function gl(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return pp.create(n,...e)}function q(n,e,...t){if(!n)throw gl(e,...t)}function pt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw gs(e),new Error(e)}function Tt(n,e){n||pt(e)}function Ja(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Uy(){return Kh()==="http:"||Kh()==="https:"}function Kh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function jy(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Uy()||Th()||"connection"in navigator)?navigator.onLine:!0}function qy(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var mn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Tt(t>e,"Short delay should be less than long delay!"),this.isMobile=Ih()||Fh()}get(){return jy()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function bl(n,e){Tt(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var ws=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;pt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;pt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;pt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var zy={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var Gy=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Wy=new mn(3e4,6e4);function Fe(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function $e(n,e,t,r,i={}){return mp(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let l=Qn(Object.assign({key:n.config.apiKey},a)).slice(1),d=await n._getAdditionalHeaders();d["Content-Type"]="application/json",n.languageCode&&(d["X-Firebase-Locale"]=n.languageCode);let u=Object.assign({method:e,headers:d},s);return Ah()||(u.referrerPolicy="no-referrer"),n.emulatorConfig&&Ut(n.emulatorConfig.host)&&(u.credentials="include"),ws.fetch()(await gp(n,n.config.apiHost,t,l),u)})}async function mp(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},zy),e);try{let i=new Xa(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw Zr(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let l=s.ok?a.errorMessage:a.error.message,[d,u]=l.split(" : ");if(d==="FEDERATED_USER_ID_ALREADY_LINKED")throw Zr(n,"credential-already-in-use",a);if(d==="EMAIL_EXISTS")throw Zr(n,"email-already-in-use",a);if(d==="USER_DISABLED")throw Zr(n,"user-disabled",a);let m=r[d]||d.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw fp(n,m,u);ot(n,m)}}catch(i){if(i instanceof He)throw i;ot(n,"network-request-failed",{message:String(i)})}}async function En(n,e,t,r,i={}){let s=await $e(n,e,t,r,i);return"mfaPendingCredential"in s&&ot(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function gp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?bl(n.config,i):`${n.config.apiScheme}://${i}`;return Gy.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function Ky(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Xa=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(ft(this.auth,"network-request-failed")),Wy.get())})}};function Zr(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=ft(n,e,r);return i.customData._tokenResponse=t,i}function Hh(n){return n!==void 0&&n.enterprise!==void 0}var _s=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Ky(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function bp(n,e){return $e(n,"GET","/v2/recaptchaConfig",Fe(n,e))}async function Hy(n,e){return $e(n,"POST","/v1/accounts:delete",e)}async function Is(n,e){return $e(n,"POST","/v1/accounts:lookup",e)}function ei(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function yp(n,e=!1){let t=fe(n),r=await t.getIdToken(e),i=yl(r);q(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:ei(Wa(i.auth_time)),issuedAtTime:ei(Wa(i.iat)),expirationTime:ei(Wa(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Wa(n){return Number(n)*1e3}function yl(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return gs("JWT malformed, contained fewer than 3 sections"),null;try{let i=os(t);return i?JSON.parse(i):(gs("Failed to decode base64 JWT payload"),null)}catch(i){return gs("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Yh(n){let e=yl(n);return q(e,"internal-error"),q(typeof e.exp<"u","internal-error"),q(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function ii(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof He&&Yy(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Yy({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Za=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var si=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ei(this.lastLoginAt),this.creationTime=ei(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function As(n){var e;let t=n.auth,r=await n.getIdToken(),i=await ii(n,Is(t,{idToken:r}));q(i?.users.length,t,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?xp(s.providerUserInfo):[],l=Qy(n.providerData,a),d=n.isAnonymous,u=!(n.email&&s.passwordHash)&&!l?.length,m=d?u:!1,p={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new si(s.createdAt,s.lastLoginAt),isAnonymous:m};Object.assign(n,p)}async function vp(n){let e=fe(n);await As(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Qy(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function xp(n){return n.map(e=>{var{providerId:t}=e,r=fs(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function Jy(n,e){let t=await mp(n,{},async()=>{let r=Qn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await gp(n,i,"/v1/token",`key=${s}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";let d={method:"POST",headers:l,body:r};return n.emulatorConfig&&Ut(n.emulatorConfig.host)&&(d.credentials="include"),ws.fetch()(a,d)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Xy(n,e){return $e(n,"POST","/v2/accounts:revokeToken",Fe(n,e))}var ti=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){q(e.idToken,"internal-error"),q(typeof e.idToken<"u","internal-error"),q(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Yh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){q(e.length!==0,"internal-error");let t=Yh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await Jy(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(q(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(q(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(q(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return pt("not implemented")}};function Wt(n,e){q(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Kt=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=fs(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Za(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new si(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await ii(this,this.stsTokenManager.getToken(this.auth,e));return q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return yp(this,e)}reload(){return vp(this)}_assign(e){this!==e&&(q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await As(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ye(this.auth.app))return Promise.reject(Ht(this.auth));let e=await this.getIdToken();return await ii(this,Hy(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,l,d,u,m;let p=(r=t.displayName)!==null&&r!==void 0?r:void 0,b=(i=t.email)!==null&&i!==void 0?i:void 0,E=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,_=(a=t.photoURL)!==null&&a!==void 0?a:void 0,F=(l=t.tenantId)!==null&&l!==void 0?l:void 0,R=(d=t._redirectEventId)!==null&&d!==void 0?d:void 0,M=(u=t.createdAt)!==null&&u!==void 0?u:void 0,L=(m=t.lastLoginAt)!==null&&m!==void 0?m:void 0,{uid:j,emailVerified:H,isAnonymous:ce,providerData:J,stsTokenManager:T}=t;q(j&&T,e,"internal-error");let x=ti.fromJSON(this.name,T);q(typeof j=="string",e,"internal-error"),Wt(p,e.name),Wt(b,e.name),q(typeof H=="boolean",e,"internal-error"),q(typeof ce=="boolean",e,"internal-error"),Wt(E,e.name),Wt(_,e.name),Wt(F,e.name),Wt(R,e.name),Wt(M,e.name),Wt(L,e.name);let y=new n({uid:j,auth:e,email:b,emailVerified:H,displayName:p,isAnonymous:ce,photoURL:_,phoneNumber:E,tenantId:F,stsTokenManager:x,createdAt:M,lastLoginAt:L});return J&&Array.isArray(J)&&(y.providerData=J.map(I=>Object.assign({},I))),R&&(y._redirectEventId=R),y}static async _fromIdTokenResponse(e,t,r=!1){let i=new ti;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await As(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];q(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?xp(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,l=new ti;l.updateFromIdToken(r);let d=new n({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new si(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(d,u),d}};var Qh=new Map;function At(n){Tt(n instanceof Function,"Expected a class definition");let e=Qh.get(n);return e?(Tt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Qh.set(n,e),e)}var Ts=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Ts.type="NONE";var el=Ts;function bs(n,e,t){return`firebase:${n}:${e}:${t}`}var Fs=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=bs(this.userKey,i.apiKey,s),this.fullPersistenceKey=bs("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Is(this.auth,{idToken:e}).catch(()=>{});return t?Kt._fromGetAccountInfoResponse(this.auth,t,e):null}return Kt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(At(el),e,r);let i=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u),s=i[0]||At(el),a=bs(r,e.config.apiKey,e.name),l=null;for(let u of t)try{let m=await u._get(a);if(m){let p;if(typeof m=="string"){let b=await Is(e,{idToken:m}).catch(()=>{});if(!b)break;p=await Kt._fromGetAccountInfoResponse(e,b,m)}else p=Kt._fromJSON(e,m);u!==s&&(l=p),s=u;break}}catch{}let d=i.filter(u=>u._shouldAllowMigration);return!s._shouldAllowMigration||!d.length?new n(s,e,r):(s=d[0],l&&await s._set(a,l.toJSON()),await Promise.all(t.map(async u=>{if(u!==s)try{await u._remove(a)}catch{}})),new n(s,e,r))}};function Jh(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Ip(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Ep(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Tp(e))return"Blackberry";if(Fp(e))return"Webos";if(wp(e))return"Safari";if((e.includes("chrome/")||_p(e))&&!e.includes("edge/"))return"Chrome";if(Ap(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Ep(n=Te()){return/firefox\//i.test(n)}function wp(n=Te()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function _p(n=Te()){return/crios\//i.test(n)}function Ip(n=Te()){return/iemobile/i.test(n)}function Ap(n=Te()){return/android/i.test(n)}function Tp(n=Te()){return/blackberry/i.test(n)}function Fp(n=Te()){return/webos/i.test(n)}function vl(n=Te()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Zy(n=Te()){var e;return vl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function ev(){return Sh()&&document.documentMode===10}function Sp(n=Te()){return vl(n)||Ap(n)||Fp(n)||Tp(n)||/windows phone/i.test(n)||Ip(n)}function Cp(n,e=[]){let t;switch(n){case"Browser":t=Jh(Te());break;case"Worker":t=`${Jh(Te())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Gt}/${r}`}var tl=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,l)=>{try{let d=e(s);a(d)}catch(d){l(d)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};async function tv(n,e={}){return $e(n,"GET","/v2/passwordPolicy",Fe(n,e))}var nv=6,nl=class{constructor(e){var t,r,i,s;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:nv,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,l;let d={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,d),this.validatePasswordCharacterOptions(e,d),d.isValid&&(d.isValid=(t=d.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),d.isValid&&(d.isValid=(r=d.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),d.isValid&&(d.isValid=(i=d.containsLowercaseLetter)!==null&&i!==void 0?i:!0),d.isValid&&(d.isValid=(s=d.containsUppercaseLetter)!==null&&s!==void 0?s:!0),d.isValid&&(d.isValid=(a=d.containsNumericCharacter)!==null&&a!==void 0?a:!0),d.isValid&&(d.isValid=(l=d.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),d}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var rl=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ss(this),this.idTokenSubscription=new Ss(this),this.beforeStateQueue=new tl(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=pp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=At(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await Fs.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Is(this,{idToken:e}),r=await Kt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ye(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=i?._redirectEventId,d=await this.tryRedirectSignIn(e);(!a||a===l)&&d?.user&&(i=d.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await As(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=qy()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ye(this.app))return Promise.reject(Ht(this));let t=e?fe(e):null;return t&&q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ye(this.app)?Promise.reject(Ht(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ye(this.app)?Promise.reject(Ht(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(At(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await tv(this),t=new nl(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new _t("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Xy(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&At(e)||this._popupRedirectResolver;q(t,this,"argument-error"),this.redirectPersistenceManager=await Fs.create(this,[At(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,l=this._isInitialized?Promise.resolve():this._initializationPromise;if(q(l,this,"internal-error"),l.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let d=e.addObserver(t,r,i);return()=>{a=!0,d()}}else{let d=e.addObserver(t);return()=>{a=!0,d()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Cp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Ye(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&By(`Error while retrieving App Check token: ${t.error}`),t?.token}};function Yt(n){return fe(n)}var Ss=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Rh(t=>this.observer=t)}get next(){return q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Ws={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function rv(n){Ws=n}function kp(n){return Ws.loadJS(n)}function iv(){return Ws.recaptchaEnterpriseScript}function sv(){return Ws.gapiScript}function Pp(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var il=class{constructor(){this.enterprise=new sl}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},sl=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var ov="recaptcha-enterprise",ni="NO_RECAPTCHA",Cs=class{constructor(e){this.type=ov,this.auth=Yt(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,l)=>{bp(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(d=>{if(d.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{let u=new _s(d);return s.tenantId==null?s._agentRecaptchaConfig=u:s._tenantRecaptchaConfigs[s.tenantId]=u,a(u.siteKey)}}).catch(d=>{l(d)})})}function i(s,a,l){let d=window.grecaptcha;Hh(d)?d.enterprise.ready(()=>{d.enterprise.execute(s,{action:e}).then(u=>{a(u)}).catch(()=>{a(ni)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new il().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(l=>{if(!t&&Hh(window.grecaptcha))i(l,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let d=iv();d.length!==0&&(d+=l),kp(d).then(()=>{i(l,s,a)}).catch(u=>{a(u)})}}).catch(l=>{a(l)})})}};async function Xr(n,e,t,r=!1,i=!1){let s=new Cs(n),a;if(i)a=ni;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){let d=l.phoneEnrollmentInfo.phoneNumber,u=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:d,recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){let d=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:a}):Object.assign(l,{captchaResponse:a}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function ri(n,e,t,r,i){var s,a;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let l=await Xr(n,e,t,t==="getOobCode");return r(n,l)}else return r(n,e).catch(async l=>{if(l.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let d=await Xr(n,e,t,t==="getOobCode");return r(n,d)}else return Promise.reject(l)});else if(i==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let l=await Xr(n,e,t);return r(n,l).catch(async d=>{var u;if(((u=n._getRecaptchaConfig())===null||u===void 0?void 0:u.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(d.code==="auth/missing-recaptcha-token"||d.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let m=await Xr(n,e,t,!1,!0);return r(n,m)}return Promise.reject(d)})}else{let l=await Xr(n,e,t,!1,!0);return r(n,l)}else return Promise.reject(i+" provider is not supported.")}async function av(n){let e=Yt(n),t=await bp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new _s(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Cs(e).verify()}function Rp(n,e){let t=Jr(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(ut(s,e??{}))return i;ot(i,"already-initialized")}return t.initialize({options:e})}function lv(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(At);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function Dp(n,e,t){let r=Yt(n);q(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!t?.disableWarnings,s=Np(e),{host:a,port:l}=cv(e),d=l===null?"":`:${l}`,u={url:`${s}//${a}${d}/`},m=Object.freeze({host:a,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){q(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),q(ut(u,r.config.emulator)&&ut(m,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=u,r.emulatorConfig=m,r.settings.appVerificationDisabledForTesting=!0,Ut(a)?(ls(`${s}//${a}${d}`),cs("Auth",!0)):i||dv()}function Np(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function cv(n){let e=Np(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:Xh(r.substr(s.length+1))}}else{let[s,a]=r.split(":");return{host:s,port:Xh(a)}}}function Xh(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function dv(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var gn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return pt("not implemented")}_getIdTokenResponse(e){return pt("not implemented")}_linkToIdToken(e,t){return pt("not implemented")}_getReauthenticationResolver(e){return pt("not implemented")}};async function uv(n,e){return $e(n,"POST","/v1/accounts:signUp",e)}async function hv(n,e){return En(n,"POST","/v1/accounts:signInWithPassword",Fe(n,e))}async function pv(n,e){return En(n,"POST","/v1/accounts:signInWithEmailLink",Fe(n,e))}async function fv(n,e){return En(n,"POST","/v1/accounts:signInWithEmailLink",Fe(n,e))}var oi=class n extends gn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ri(e,t,"signInWithPassword",hv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return pv(e,{email:this._email,oobCode:this._password});default:ot(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ri(e,r,"signUpPassword",uv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return fv(e,{idToken:t,email:this._email,oobCode:this._password});default:ot(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Zn(n,e){return En(n,"POST","/v1/accounts:signInWithIdp",Fe(n,e))}var mv="http://localhost",bn=class n extends gn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):ot("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=fs(t,["providerId","signInMethod"]);if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Zn(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Zn(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Zn(e,t)}buildRequest(){let e={requestUri:mv,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Qn(t)}return e}};async function Zh(n,e){return $e(n,"POST","/v1/accounts:sendVerificationCode",Fe(n,e))}async function gv(n,e){return En(n,"POST","/v1/accounts:signInWithPhoneNumber",Fe(n,e))}async function bv(n,e){let t=await En(n,"POST","/v1/accounts:signInWithPhoneNumber",Fe(n,e));if(t.temporaryProof)throw Zr(n,"account-exists-with-different-credential",t);return t}var yv={USER_NOT_FOUND:"user-not-found"};async function vv(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return En(n,"POST","/v1/accounts:signInWithPhoneNumber",Fe(n,t),yv)}var ai=class n extends gn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return gv(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return bv(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return vv(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function xv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Ev(n){let e=Jn(Xn(n)).link,t=e?Jn(Xn(e)).deep_link_id:null,r=Jn(Xn(n)).deep_link_id;return(r?Jn(Xn(r)).link:null)||r||t||e||n}var ks=class n{constructor(e){var t,r,i,s,a,l;let d=Jn(Xn(e)),u=(t=d.apiKey)!==null&&t!==void 0?t:null,m=(r=d.oobCode)!==null&&r!==void 0?r:null,p=xv((i=d.mode)!==null&&i!==void 0?i:null);q(u&&m&&p,"argument-error"),this.apiKey=u,this.operation=p,this.code=m,this.continueUrl=(s=d.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=d.lang)!==null&&a!==void 0?a:null,this.tenantId=(l=d.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){let t=Ev(e);try{return new n(t)}catch{return null}}};var yn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return oi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=ks.parseLink(t);return q(r,"argument-error"),oi._fromEmailAndCode(e,r.code,r.tenantId)}};yn.PROVIDER_ID="password";yn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";yn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Ps=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var vn=class extends Ps{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var li=class n extends vn{constructor(){super("facebook.com")}static credential(e){return bn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};li.FACEBOOK_SIGN_IN_METHOD="facebook.com";li.PROVIDER_ID="facebook.com";var ci=class n extends vn{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return bn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};ci.GOOGLE_SIGN_IN_METHOD="google.com";ci.PROVIDER_ID="google.com";var di=class n extends vn{constructor(){super("github.com")}static credential(e){return bn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};di.GITHUB_SIGN_IN_METHOD="github.com";di.PROVIDER_ID="github.com";var ui=class n extends vn{constructor(){super("twitter.com")}static credential(e,t){return bn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};ui.TWITTER_SIGN_IN_METHOD="twitter.com";ui.PROVIDER_ID="twitter.com";var hi=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await Kt._fromIdTokenResponse(e,r,i),a=ep(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=ep(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function ep(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var ol=class n extends He{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Op(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?ol._fromErrorAndOperation(n,s,e,r):s})}async function wv(n,e,t=!1){let r=await ii(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return hi._forOperation(n,"link",r)}async function _v(n,e,t=!1){let{auth:r}=n;if(Ye(r.app))return Promise.reject(Ht(r));let i="reauthenticate";try{let s=await ii(n,Op(r,i,e,n),t);q(s.idToken,r,"internal-error");let a=yl(s.idToken);q(a,r,"internal-error");let{sub:l}=a;return q(n.uid===l,r,"user-mismatch"),hi._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&ot(r,"user-mismatch"),s}}async function Vp(n,e,t=!1){if(Ye(n.app))return Promise.reject(Ht(n));let r="signIn",i=await Op(n,r,e),s=await hi._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function Lp(n,e){return Vp(Yt(n),e)}async function Iv(n){let e=Yt(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function xl(n,e,t){return Ye(n.app)?Promise.reject(Ht(n)):Lp(fe(n),yn.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Iv(n),r})}function $p(n,e,t,r){return fe(n).onIdTokenChanged(e,t,r)}function Mp(n,e,t){return fe(n).beforeAuthStateChanged(e,t)}function El(n,e,t,r){return fe(n).onAuthStateChanged(e,t,r)}function Ks(n){return fe(n).signOut()}function tp(n,e){return $e(n,"POST","/v2/accounts/mfaEnrollment:start",Fe(n,e))}function Av(n,e){return $e(n,"POST","/v2/accounts/mfaEnrollment:finalize",Fe(n,e))}function Tv(n,e){return $e(n,"POST","/v2/accounts/mfaEnrollment:start",Fe(n,e))}function Fv(n,e){return $e(n,"POST","/v2/accounts/mfaEnrollment:finalize",Fe(n,e))}var Rs="__sak";var Ds=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Rs,"1"),this.storage.removeItem(Rs),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var Sv=1e3,Cv=10,Ns=class extends Ds{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Sp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,l,d)=>{this.notifyListeners(a,d)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);ev()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Cv):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},Sv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ns.type="LOCAL";var Bp=Ns;var kv=1e3;function Ka(n){var e,t;let r=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${r}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Ha(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var al=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Ha(e);if(window.cookieStore){let r=await window.cookieStore.get(t);return r?.value}return Ka(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Ha(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Ha(e);if(window.cookieStore){let l=(u=>{let m=u.changed.find(b=>b.name===r);m&&t(m.value),u.deleted.find(b=>b.name===r)&&t(null)}),d=()=>window.cookieStore.removeEventListener("change",l);return this.listenerUnsubscribes.set(t,d),window.cookieStore.addEventListener("change",l)}let i=Ka(r),s=setInterval(()=>{let l=Ka(r);l!==i&&(t(l),i=l)},kv),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};al.type="COOKIE";var Os=class extends Ds{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Os.type="SESSION";var wl=Os;function Pv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Vs=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let l=Array.from(a).map(async u=>u(t.origin,s)),d=await Pv(l);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:d})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Vs.receivers=[];function _l(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var ll=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((l,d)=>{let u=_l("",20);i.port1.start();let m=setTimeout(()=>{d(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(p){let b=p;if(b.data.eventId===u)switch(b.data.status){case"ack":clearTimeout(m),s=setTimeout(()=>{d(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(b.data.response);break;default:clearTimeout(m),clearTimeout(s),d(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function mt(){return window}function Rv(n){mt().location.href=n}function Up(){return typeof mt().WorkerGlobalScope<"u"&&typeof mt().importScripts=="function"}async function Dv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Nv(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Ov(){return Up()?self:null}var jp="firebaseLocalStorageDb",Vv=1,Ls="firebaseLocalStorage",qp="fbase_key",xn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Hs(n,e){return n.transaction([Ls],e?"readwrite":"readonly").objectStore(Ls)}function Lv(){let n=indexedDB.deleteDatabase(jp);return new xn(n).toPromise()}function cl(){let n=indexedDB.open(jp,Vv);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Ls,{keyPath:qp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Ls)?e(r):(r.close(),await Lv(),e(await cl()))})})}async function np(n,e,t){let r=Hs(n,!0).put({[qp]:e,value:t});return new xn(r).toPromise()}async function $v(n,e){let t=Hs(n,!1).get(e),r=await new xn(t).toPromise();return r===void 0?null:r.value}function rp(n,e){let t=Hs(n,!0).delete(e);return new xn(t).toPromise()}var Mv=800,Bv=3,$s=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await cl(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>Bv)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Up()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Vs._getInstance(Ov()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Dv(),!this.activeServiceWorker)return;this.sender=new ll(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Nv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await cl();return await np(e,Rs,"1"),await rp(e,Rs),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>np(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>$v(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>rp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Hs(i,!1).getAll();return new xn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Mv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};$s.type="LOCAL";var zp=$s;function ip(n,e){return $e(n,"POST","/v2/accounts/mfaSignIn:start",Fe(n,e))}function Uv(n,e){return $e(n,"POST","/v2/accounts/mfaSignIn:finalize",Fe(n,e))}function jv(n,e){return $e(n,"POST","/v2/accounts/mfaSignIn:finalize",Fe(n,e))}var y0=Pp("rcb"),v0=new mn(3e4,6e4);var ys="recaptcha";async function qv(n,e,t){var r;if(!n._getRecaptchaConfig())try{await av(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){q(s.type==="enroll",n,"internal-error");let a={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await ri(n,a,"mfaSmsEnrollment",async(m,p)=>{if(p.phoneEnrollmentInfo.captchaResponse===ni){q(t?.type===ys,m,"argument-error");let b=await Ya(m,p,t);return tp(m,b)}return tp(m,p)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneSessionInfo.sessionInfo}else{q(s.type==="signin",n,"internal-error");let a=((r=i.multiFactorHint)===null||r===void 0?void 0:r.uid)||i.multiFactorUid;q(a,n,"missing-multi-factor-info");let l={mfaPendingCredential:s.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await ri(n,l,"mfaSmsSignIn",async(p,b)=>{if(b.phoneSignInInfo.captchaResponse===ni){q(t?.type===ys,p,"argument-error");let E=await Ya(p,b,t);return ip(p,E)}return ip(p,b)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await ri(n,s,"sendVerificationCode",async(u,m)=>{if(m.captchaResponse===ni){q(t?.type===ys,u,"argument-error");let p=await Ya(u,m,t);return Zh(u,p)}return Zh(u,m)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Ya(n,e,t){q(t.type===ys,n,"argument-error");let r=await t.verify();q(typeof r=="string",n,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,l=i.phoneEnrollmentInfo.clientType,d=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:l,recaptchaVersion:d}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,l=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:l}}),i}else return Object.assign(i,{recaptchaToken:r}),i}var pi=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Yt(e)}verifyPhoneNumber(e,t){return qv(this.auth,e,fe(t))}static credential(e,t){return ai._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?ai._fromTokenResponse(t,r):null}};pi.PROVIDER_ID="phone";pi.PHONE_SIGN_IN_METHOD="phone";function zv(n,e){return e?At(e):(q(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var fi=class extends gn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Zn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Zn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Zn(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Gv(n){return Vp(n.auth,new fi(n),n.bypassAuthState)}function Wv(n){let{auth:e,user:t}=n;return q(t,e,"internal-error"),_v(t,new fi(n),n.bypassAuthState)}async function Kv(n){let{auth:e,user:t}=n;return q(t,e,"internal-error"),wv(t,new fi(n),n.bypassAuthState)}var Ms=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:l}=e;if(a){this.reject(a);return}let d={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(d))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Gv;case"linkViaPopup":case"linkViaRedirect":return Kv;case"reauthViaPopup":case"reauthViaRedirect":return Wv;default:ot(this.auth,"internal-error")}}resolve(e){Tt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Tt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var Hv=new mn(2e3,1e4);var dl=class n extends Ms{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return q(e,this.auth,"internal-error"),e}async onExecution(){Tt(this.filter.length===1,"Popup operations only handle one event");let e=_l();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ft(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ft(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ft(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Hv.get())};e()}};dl.currentPopupAction=null;var Yv="pendingRedirect",vs=new Map,ul=class extends Ms{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=vs.get(this.auth._key());if(!e){try{let r=await Qv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}vs.set(this.auth._key(),e)}return this.bypassAuthState||vs.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function Qv(n,e){let t=Zv(e),r=Xv(n);if(!await r._isAvailable())return!1;let i=await r._get(t)==="true";return await r._remove(t),i}function Jv(n,e){vs.set(n._key(),e)}function Xv(n){return At(n._redirectPersistence)}function Zv(n){return bs(Yv,n.config.apiKey,n.name)}async function ex(n,e,t=!1){if(Ye(n.app))return Promise.reject(Ht(n));let r=Yt(n),i=zv(r,e),a=await new ul(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}var tx=600*1e3,hl=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!nx(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Gp(e)){let i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(ft(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=tx&&this.cachedEventUids.clear(),this.cachedEventUids.has(sp(e))}saveEventToCache(e){this.cachedEventUids.add(sp(e)),this.lastProcessedEventTime=Date.now()}};function sp(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Gp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function nx(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Gp(n);default:return!1}}async function rx(n,e={}){return $e(n,"GET","/v1/projects",e)}var ix=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,sx=/^https?/;async function ox(n){if(n.config.emulator)return;let{authorizedDomains:e}=await rx(n);for(let t of e)try{if(ax(t))return}catch{}ot(n,"unauthorized-domain")}function ax(n){let e=Ja(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!sx.test(t))return!1;if(ix.test(n))return r===n;let i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}var lx=new mn(3e4,6e4);function op(){let n=mt().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function cx(n){return new Promise((e,t)=>{var r,i,s;function a(){op(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{op(),t(ft(n,"network-request-failed"))},timeout:lx.get()})}if(!((i=(r=mt().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=mt().gapi)===null||s===void 0)&&s.load)a();else{let l=Pp("iframefcb");return mt()[l]=()=>{gapi.load?a():t(ft(n,"network-request-failed"))},kp(`${sv()}?onload=${l}`).catch(d=>t(d))}}).catch(e=>{throw xs=null,e})}var xs=null;function dx(n){return xs=xs||cx(n),xs}var ux=new mn(5e3,15e3),hx="__/auth/iframe",px="emulator/auth/iframe",fx={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},mx=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function gx(n){let e=n.config;q(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?bl(e,px):`https://${n.config.authDomain}/${hx}`,r={apiKey:e.apiKey,appName:n.name,v:Gt},i=mx.get(n.config.apiHost);i&&(r.eid=i);let s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${Qn(r).slice(1)}`}async function bx(n){let e=await dx(n),t=mt().gapi;return q(t,n,"internal-error"),e.open({where:document.body,url:gx(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:fx,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});let a=ft(n,"network-request-failed"),l=mt().setTimeout(()=>{s(a)},ux.get());function d(){mt().clearTimeout(l),i(r)}r.ping(d).then(d,()=>{s(a)})}))}var yx={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},vx=500,xx=600,Ex="_blank",wx="http://localhost",Bs=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function _x(n,e,t,r=vx,i=xx){let s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString(),l="",d=Object.assign(Object.assign({},yx),{width:r.toString(),height:i.toString(),top:s,left:a}),u=Te().toLowerCase();t&&(l=_p(u)?Ex:t),Ep(u)&&(e=e||wx,d.scrollbars="yes");let m=Object.entries(d).reduce((b,[E,_])=>`${b}${E}=${_},`,"");if(Zy(u)&&l!=="_self")return Ix(e||"",l),new Bs(null);let p=window.open(e||"",l,m);q(p,n,"popup-blocked");try{p.focus()}catch{}return new Bs(p)}function Ix(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}var Ax="__/auth/handler",Tx="emulator/auth/handler",Fx=encodeURIComponent("fac");async function ap(n,e,t,r,i,s){q(n.config.authDomain,n,"auth-domain-config-required"),q(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Gt,eventId:i};if(e instanceof Ps){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Ph(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[m,p]of Object.entries(s||{}))a[m]=p}if(e instanceof vn){let m=e.getScopes().filter(p=>p!=="");m.length>0&&(a.scopes=m.join(","))}n.tenantId&&(a.tid=n.tenantId);let l=a;for(let m of Object.keys(l))l[m]===void 0&&delete l[m];let d=await n._getAppCheckToken(),u=d?`#${Fx}=${encodeURIComponent(d)}`:"";return`${Sx(n)}?${Qn(l).slice(1)}${u}`}function Sx({config:n}){return n.emulator?bl(n,Tx):`https://${n.authDomain}/${Ax}`}var Qa="webStorageSupport",pl=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wl,this._completeRedirectFn=ex,this._overrideRedirectResult=Jv}async _openPopup(e,t,r,i){var s;Tt((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");let a=await ap(e,t,r,Ja(),i);return _x(e,a,_l())}async _openRedirect(e,t,r,i){await this._originValidation(e);let s=await ap(e,t,r,Ja(),i);return Rv(s),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(Tt(s,"If manager is not set, promise should be"),s)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await bx(e),r=new hl(e);return t.register("authEvent",i=>(q(i?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Qa,{type:Qa},i=>{var s;let a=(s=i?.[0])===null||s===void 0?void 0:s[Qa];a!==void 0&&t(!!a),ot(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=ox(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Sp()||wp()||vl()}},Wp=pl,Us=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return pt("unexpected MultiFactorSessionType")}}},fl=class n extends Us{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return Av(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Uv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},js=class{constructor(){}static assertion(e){return fl._fromCredential(e)}};js.FACTOR_ID="phone";var qs=class{static assertionForEnrollment(e,t){return zs._fromSecret(e,t)}static assertionForSignIn(e,t){return zs._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;q(typeof((t=r.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await Tv(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return Gs._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};qs.FACTOR_ID="totp";var zs=class n extends Us{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return q(typeof this.secret<"u",e,"argument-error"),Fv(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){q(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return jv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Gs=class n{constructor(e,t,r,i,s,a,l){this.sessionInfo=a,this.auth=l,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(ms(e)||ms(t))&&(i=!0),i&&(ms(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),ms(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ms(n){return typeof n>"u"||n?.length===0}var lp="@firebase/auth",cp="1.10.8";var ml=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Cx(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function kx(n){zt(new Ze("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=r.options;q(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let d={apiKey:a,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Cp(n)},u=new rl(r,i,s,d);return lv(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),zt(new Ze("auth-internal",e=>{let t=Yt(e.getProvider("auth").getImmediate());return(r=>new ml(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),st(lp,cp,Cx(n)),st(lp,cp,"esm2017")}var Px=300,Rx=Ca("authIdTokenMaxAge")||Px,dp=null,Dx=n=>async e=>{let t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>Rx)return;let i=t?.token;dp!==i&&(dp=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Il(n=ps()){let e=Jr(n,"auth");if(e.isInitialized())return e.getImmediate();let t=Rp(n,{popupRedirectResolver:Wp,persistence:[zp,Bp,wl]}),r=Ca("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){let s=new URL(r,location.origin);if(location.origin===s.origin){let a=Dx(s.toString());Mp(t,a,()=>a(t.currentUser)),$p(t,l=>a(l))}}let i=Fa("auth");return i&&Dp(t,`http://${i}`),t}function Nx(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}rv({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=ft("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",Nx().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});kx("Browser");var Kp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Hp={};var Ft,Al;(function(){var n;function e(T,x){function y(){}y.prototype=x.prototype,T.D=x.prototype,T.prototype=new y,T.prototype.constructor=T,T.C=function(I,A,C){for(var w=Array(arguments.length-2),rt=2;rt<arguments.length;rt++)w[rt-2]=arguments[rt];return x.prototype[A].apply(I,w)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(T,x,y){y||(y=0);var I=Array(16);if(typeof x=="string")for(var A=0;16>A;++A)I[A]=x.charCodeAt(y++)|x.charCodeAt(y++)<<8|x.charCodeAt(y++)<<16|x.charCodeAt(y++)<<24;else for(A=0;16>A;++A)I[A]=x[y++]|x[y++]<<8|x[y++]<<16|x[y++]<<24;x=T.g[0],y=T.g[1],A=T.g[2];var C=T.g[3],w=x+(C^y&(A^C))+I[0]+3614090360&4294967295;x=y+(w<<7&4294967295|w>>>25),w=C+(A^x&(y^A))+I[1]+3905402710&4294967295,C=x+(w<<12&4294967295|w>>>20),w=A+(y^C&(x^y))+I[2]+606105819&4294967295,A=C+(w<<17&4294967295|w>>>15),w=y+(x^A&(C^x))+I[3]+3250441966&4294967295,y=A+(w<<22&4294967295|w>>>10),w=x+(C^y&(A^C))+I[4]+4118548399&4294967295,x=y+(w<<7&4294967295|w>>>25),w=C+(A^x&(y^A))+I[5]+1200080426&4294967295,C=x+(w<<12&4294967295|w>>>20),w=A+(y^C&(x^y))+I[6]+2821735955&4294967295,A=C+(w<<17&4294967295|w>>>15),w=y+(x^A&(C^x))+I[7]+4249261313&4294967295,y=A+(w<<22&4294967295|w>>>10),w=x+(C^y&(A^C))+I[8]+1770035416&4294967295,x=y+(w<<7&4294967295|w>>>25),w=C+(A^x&(y^A))+I[9]+2336552879&4294967295,C=x+(w<<12&4294967295|w>>>20),w=A+(y^C&(x^y))+I[10]+4294925233&4294967295,A=C+(w<<17&4294967295|w>>>15),w=y+(x^A&(C^x))+I[11]+2304563134&4294967295,y=A+(w<<22&4294967295|w>>>10),w=x+(C^y&(A^C))+I[12]+1804603682&4294967295,x=y+(w<<7&4294967295|w>>>25),w=C+(A^x&(y^A))+I[13]+4254626195&4294967295,C=x+(w<<12&4294967295|w>>>20),w=A+(y^C&(x^y))+I[14]+2792965006&4294967295,A=C+(w<<17&4294967295|w>>>15),w=y+(x^A&(C^x))+I[15]+1236535329&4294967295,y=A+(w<<22&4294967295|w>>>10),w=x+(A^C&(y^A))+I[1]+4129170786&4294967295,x=y+(w<<5&4294967295|w>>>27),w=C+(y^A&(x^y))+I[6]+3225465664&4294967295,C=x+(w<<9&4294967295|w>>>23),w=A+(x^y&(C^x))+I[11]+643717713&4294967295,A=C+(w<<14&4294967295|w>>>18),w=y+(C^x&(A^C))+I[0]+3921069994&4294967295,y=A+(w<<20&4294967295|w>>>12),w=x+(A^C&(y^A))+I[5]+3593408605&4294967295,x=y+(w<<5&4294967295|w>>>27),w=C+(y^A&(x^y))+I[10]+38016083&4294967295,C=x+(w<<9&4294967295|w>>>23),w=A+(x^y&(C^x))+I[15]+3634488961&4294967295,A=C+(w<<14&4294967295|w>>>18),w=y+(C^x&(A^C))+I[4]+3889429448&4294967295,y=A+(w<<20&4294967295|w>>>12),w=x+(A^C&(y^A))+I[9]+568446438&4294967295,x=y+(w<<5&4294967295|w>>>27),w=C+(y^A&(x^y))+I[14]+3275163606&4294967295,C=x+(w<<9&4294967295|w>>>23),w=A+(x^y&(C^x))+I[3]+4107603335&4294967295,A=C+(w<<14&4294967295|w>>>18),w=y+(C^x&(A^C))+I[8]+1163531501&4294967295,y=A+(w<<20&4294967295|w>>>12),w=x+(A^C&(y^A))+I[13]+2850285829&4294967295,x=y+(w<<5&4294967295|w>>>27),w=C+(y^A&(x^y))+I[2]+4243563512&4294967295,C=x+(w<<9&4294967295|w>>>23),w=A+(x^y&(C^x))+I[7]+1735328473&4294967295,A=C+(w<<14&4294967295|w>>>18),w=y+(C^x&(A^C))+I[12]+2368359562&4294967295,y=A+(w<<20&4294967295|w>>>12),w=x+(y^A^C)+I[5]+4294588738&4294967295,x=y+(w<<4&4294967295|w>>>28),w=C+(x^y^A)+I[8]+2272392833&4294967295,C=x+(w<<11&4294967295|w>>>21),w=A+(C^x^y)+I[11]+1839030562&4294967295,A=C+(w<<16&4294967295|w>>>16),w=y+(A^C^x)+I[14]+4259657740&4294967295,y=A+(w<<23&4294967295|w>>>9),w=x+(y^A^C)+I[1]+2763975236&4294967295,x=y+(w<<4&4294967295|w>>>28),w=C+(x^y^A)+I[4]+1272893353&4294967295,C=x+(w<<11&4294967295|w>>>21),w=A+(C^x^y)+I[7]+4139469664&4294967295,A=C+(w<<16&4294967295|w>>>16),w=y+(A^C^x)+I[10]+3200236656&4294967295,y=A+(w<<23&4294967295|w>>>9),w=x+(y^A^C)+I[13]+681279174&4294967295,x=y+(w<<4&4294967295|w>>>28),w=C+(x^y^A)+I[0]+3936430074&4294967295,C=x+(w<<11&4294967295|w>>>21),w=A+(C^x^y)+I[3]+3572445317&4294967295,A=C+(w<<16&4294967295|w>>>16),w=y+(A^C^x)+I[6]+76029189&4294967295,y=A+(w<<23&4294967295|w>>>9),w=x+(y^A^C)+I[9]+3654602809&4294967295,x=y+(w<<4&4294967295|w>>>28),w=C+(x^y^A)+I[12]+3873151461&4294967295,C=x+(w<<11&4294967295|w>>>21),w=A+(C^x^y)+I[15]+530742520&4294967295,A=C+(w<<16&4294967295|w>>>16),w=y+(A^C^x)+I[2]+3299628645&4294967295,y=A+(w<<23&4294967295|w>>>9),w=x+(A^(y|~C))+I[0]+4096336452&4294967295,x=y+(w<<6&4294967295|w>>>26),w=C+(y^(x|~A))+I[7]+1126891415&4294967295,C=x+(w<<10&4294967295|w>>>22),w=A+(x^(C|~y))+I[14]+2878612391&4294967295,A=C+(w<<15&4294967295|w>>>17),w=y+(C^(A|~x))+I[5]+4237533241&4294967295,y=A+(w<<21&4294967295|w>>>11),w=x+(A^(y|~C))+I[12]+1700485571&4294967295,x=y+(w<<6&4294967295|w>>>26),w=C+(y^(x|~A))+I[3]+2399980690&4294967295,C=x+(w<<10&4294967295|w>>>22),w=A+(x^(C|~y))+I[10]+4293915773&4294967295,A=C+(w<<15&4294967295|w>>>17),w=y+(C^(A|~x))+I[1]+2240044497&4294967295,y=A+(w<<21&4294967295|w>>>11),w=x+(A^(y|~C))+I[8]+1873313359&4294967295,x=y+(w<<6&4294967295|w>>>26),w=C+(y^(x|~A))+I[15]+4264355552&4294967295,C=x+(w<<10&4294967295|w>>>22),w=A+(x^(C|~y))+I[6]+2734768916&4294967295,A=C+(w<<15&4294967295|w>>>17),w=y+(C^(A|~x))+I[13]+1309151649&4294967295,y=A+(w<<21&4294967295|w>>>11),w=x+(A^(y|~C))+I[4]+4149444226&4294967295,x=y+(w<<6&4294967295|w>>>26),w=C+(y^(x|~A))+I[11]+3174756917&4294967295,C=x+(w<<10&4294967295|w>>>22),w=A+(x^(C|~y))+I[2]+718787259&4294967295,A=C+(w<<15&4294967295|w>>>17),w=y+(C^(A|~x))+I[9]+3951481745&4294967295,T.g[0]=T.g[0]+x&4294967295,T.g[1]=T.g[1]+(A+(w<<21&4294967295|w>>>11))&4294967295,T.g[2]=T.g[2]+A&4294967295,T.g[3]=T.g[3]+C&4294967295}r.prototype.u=function(T,x){x===void 0&&(x=T.length);for(var y=x-this.blockSize,I=this.B,A=this.h,C=0;C<x;){if(A==0)for(;C<=y;)i(this,T,C),C+=this.blockSize;if(typeof T=="string"){for(;C<x;)if(I[A++]=T.charCodeAt(C++),A==this.blockSize){i(this,I),A=0;break}}else for(;C<x;)if(I[A++]=T[C++],A==this.blockSize){i(this,I),A=0;break}}this.h=A,this.o+=x},r.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var x=1;x<T.length-8;++x)T[x]=0;var y=8*this.o;for(x=T.length-8;x<T.length;++x)T[x]=y&255,y/=256;for(this.u(T),T=Array(16),x=y=0;4>x;++x)for(var I=0;32>I;I+=8)T[y++]=this.g[x]>>>I&255;return T};function s(T,x){var y=l;return Object.prototype.hasOwnProperty.call(y,T)?y[T]:y[T]=x(T)}function a(T,x){this.h=x;for(var y=[],I=!0,A=T.length-1;0<=A;A--){var C=T[A]|0;I&&C==x||(y[A]=C,I=!1)}this.g=y}var l={};function d(T){return-128<=T&&128>T?s(T,function(x){return new a([x|0],0>x?-1:0)}):new a([T|0],0>T?-1:0)}function u(T){if(isNaN(T)||!isFinite(T))return p;if(0>T)return R(u(-T));for(var x=[],y=1,I=0;T>=y;I++)x[I]=T/y|0,y*=4294967296;return new a(x,0)}function m(T,x){if(T.length==0)throw Error("number format error: empty string");if(x=x||10,2>x||36<x)throw Error("radix out of range: "+x);if(T.charAt(0)=="-")return R(m(T.substring(1),x));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=u(Math.pow(x,8)),I=p,A=0;A<T.length;A+=8){var C=Math.min(8,T.length-A),w=parseInt(T.substring(A,A+C),x);8>C?(C=u(Math.pow(x,C)),I=I.j(C).add(u(w))):(I=I.j(y),I=I.add(u(w)))}return I}var p=d(0),b=d(1),E=d(16777216);n=a.prototype,n.m=function(){if(F(this))return-R(this).m();for(var T=0,x=1,y=0;y<this.g.length;y++){var I=this.i(y);T+=(0<=I?I:4294967296+I)*x,x*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(_(this))return"0";if(F(this))return"-"+R(this).toString(T);for(var x=u(Math.pow(T,6)),y=this,I="";;){var A=H(y,x).g;y=M(y,A.j(x));var C=((0<y.g.length?y.g[0]:y.h)>>>0).toString(T);if(y=A,_(y))return C+I;for(;6>C.length;)C="0"+C;I=C+I}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function _(T){if(T.h!=0)return!1;for(var x=0;x<T.g.length;x++)if(T.g[x]!=0)return!1;return!0}function F(T){return T.h==-1}n.l=function(T){return T=M(this,T),F(T)?-1:_(T)?0:1};function R(T){for(var x=T.g.length,y=[],I=0;I<x;I++)y[I]=~T.g[I];return new a(y,~T.h).add(b)}n.abs=function(){return F(this)?R(this):this},n.add=function(T){for(var x=Math.max(this.g.length,T.g.length),y=[],I=0,A=0;A<=x;A++){var C=I+(this.i(A)&65535)+(T.i(A)&65535),w=(C>>>16)+(this.i(A)>>>16)+(T.i(A)>>>16);I=w>>>16,C&=65535,w&=65535,y[A]=w<<16|C}return new a(y,y[y.length-1]&-2147483648?-1:0)};function M(T,x){return T.add(R(x))}n.j=function(T){if(_(this)||_(T))return p;if(F(this))return F(T)?R(this).j(R(T)):R(R(this).j(T));if(F(T))return R(this.j(R(T)));if(0>this.l(E)&&0>T.l(E))return u(this.m()*T.m());for(var x=this.g.length+T.g.length,y=[],I=0;I<2*x;I++)y[I]=0;for(I=0;I<this.g.length;I++)for(var A=0;A<T.g.length;A++){var C=this.i(I)>>>16,w=this.i(I)&65535,rt=T.i(A)>>>16,Gn=T.i(A)&65535;y[2*I+2*A]+=w*Gn,L(y,2*I+2*A),y[2*I+2*A+1]+=C*Gn,L(y,2*I+2*A+1),y[2*I+2*A+1]+=w*rt,L(y,2*I+2*A+1),y[2*I+2*A+2]+=C*rt,L(y,2*I+2*A+2)}for(I=0;I<x;I++)y[I]=y[2*I+1]<<16|y[2*I];for(I=x;I<2*x;I++)y[I]=0;return new a(y,0)};function L(T,x){for(;(T[x]&65535)!=T[x];)T[x+1]+=T[x]>>>16,T[x]&=65535,x++}function j(T,x){this.g=T,this.h=x}function H(T,x){if(_(x))throw Error("division by zero");if(_(T))return new j(p,p);if(F(T))return x=H(R(T),x),new j(R(x.g),R(x.h));if(F(x))return x=H(T,R(x)),new j(R(x.g),x.h);if(30<T.g.length){if(F(T)||F(x))throw Error("slowDivide_ only works with positive integers.");for(var y=b,I=x;0>=I.l(T);)y=ce(y),I=ce(I);var A=J(y,1),C=J(I,1);for(I=J(I,2),y=J(y,2);!_(I);){var w=C.add(I);0>=w.l(T)&&(A=A.add(y),C=w),I=J(I,1),y=J(y,1)}return x=M(T,A.j(x)),new j(A,x)}for(A=p;0<=T.l(x);){for(y=Math.max(1,Math.floor(T.m()/x.m())),I=Math.ceil(Math.log(y)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),C=u(y),w=C.j(x);F(w)||0<w.l(T);)y-=I,C=u(y),w=C.j(x);_(C)&&(C=b),A=A.add(C),T=M(T,w)}return new j(A,T)}n.A=function(T){return H(this,T).h},n.and=function(T){for(var x=Math.max(this.g.length,T.g.length),y=[],I=0;I<x;I++)y[I]=this.i(I)&T.i(I);return new a(y,this.h&T.h)},n.or=function(T){for(var x=Math.max(this.g.length,T.g.length),y=[],I=0;I<x;I++)y[I]=this.i(I)|T.i(I);return new a(y,this.h|T.h)},n.xor=function(T){for(var x=Math.max(this.g.length,T.g.length),y=[],I=0;I<x;I++)y[I]=this.i(I)^T.i(I);return new a(y,this.h^T.h)};function ce(T){for(var x=T.g.length+1,y=[],I=0;I<x;I++)y[I]=T.i(I)<<1|T.i(I-1)>>>31;return new a(y,T.h)}function J(T,x){var y=x>>5;x%=32;for(var I=T.g.length-y,A=[],C=0;C<I;C++)A[C]=0<x?T.i(C+y)>>>x|T.i(C+y+1)<<32-x:T.i(C+y);return new a(A,T.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Al=Hp.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=u,a.fromString=m,Ft=Hp.Integer=a}).apply(typeof Kp<"u"?Kp:typeof self<"u"?self:typeof window<"u"?window:{});var Ys=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},St={};var Tl,Ox,er,Fl,mi,Qs,Sl,Cl,kl;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,c,h){return o==Array.prototype||o==Object.prototype||(o[c]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ys=="object"&&Ys];for(var c=0;c<o.length;++c){var h=o[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var r=t(this);function i(o,c){if(c)e:{var h=r;o=o.split(".");for(var g=0;g<o.length-1;g++){var S=o[g];if(!(S in h))break e;h=h[S]}o=o[o.length-1],g=h[o],c=c(g),c!=g&&c!=null&&e(h,o,{configurable:!0,writable:!0,value:c})}}function s(o,c){o instanceof String&&(o+="");var h=0,g=!1,S={next:function(){if(!g&&h<o.length){var P=h++;return{value:c(P,o[P]),done:!1}}return g=!0,{done:!0,value:void 0}}};return S[Symbol.iterator]=function(){return S},S}i("Array.prototype.values",function(o){return o||function(){return s(this,function(c,h){return h})}});var a=a||{},l=this||self;function d(o){var c=typeof o;return c=c!="object"?c:o?Array.isArray(o)?"array":c:"null",c=="array"||c=="object"&&typeof o.length=="number"}function u(o){var c=typeof o;return c=="object"&&o!=null||c=="function"}function m(o,c,h){return o.call.apply(o.bind,arguments)}function p(o,c,h){if(!o)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var S=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(S,g),o.apply(c,S)}}return function(){return o.apply(c,arguments)}}function b(o,c,h){return b=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?m:p,b.apply(null,arguments)}function E(o,c){var h=Array.prototype.slice.call(arguments,1);return function(){var g=h.slice();return g.push.apply(g,arguments),o.apply(this,g)}}function _(o,c){function h(){}h.prototype=c.prototype,o.aa=c.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(g,S,P){for(var V=Array(arguments.length-2),ue=2;ue<arguments.length;ue++)V[ue-2]=arguments[ue];return c.prototype[S].apply(g,V)}}function F(o){let c=o.length;if(0<c){let h=Array(c);for(let g=0;g<c;g++)h[g]=o[g];return h}return[]}function R(o,c){for(let h=1;h<arguments.length;h++){let g=arguments[h];if(d(g)){let S=o.length||0,P=g.length||0;o.length=S+P;for(let V=0;V<P;V++)o[S+V]=g[V]}else o.push(g)}}class M{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function L(o){return/^[\s\xa0]*$/.test(o)}function j(){var o=l.navigator;return o&&(o=o.userAgent)?o:""}function H(o){return H[" "](o),o}H[" "]=function(){};var ce=j().indexOf("Gecko")!=-1&&!(j().toLowerCase().indexOf("webkit")!=-1&&j().indexOf("Edge")==-1)&&!(j().indexOf("Trident")!=-1||j().indexOf("MSIE")!=-1)&&j().indexOf("Edge")==-1;function J(o,c,h){for(let g in o)c.call(h,o[g],g,o)}function T(o,c){for(let h in o)c.call(void 0,o[h],h,o)}function x(o){let c={};for(let h in o)c[h]=o[h];return c}let y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(o,c){let h,g;for(let S=1;S<arguments.length;S++){g=arguments[S];for(h in g)o[h]=g[h];for(let P=0;P<y.length;P++)h=y[P],Object.prototype.hasOwnProperty.call(g,h)&&(o[h]=g[h])}}function A(o){var c=1;o=o.split(":");let h=[];for(;0<c&&o.length;)h.push(o.shift()),c--;return o.length&&h.push(o.join(":")),h}function C(o){l.setTimeout(()=>{throw o},0)}function w(){var o=De;let c=null;return o.g&&(c=o.g,o.g=o.g.next,o.g||(o.h=null),c.next=null),c}class rt{constructor(){this.h=this.g=null}add(c,h){let g=Gn.get();g.set(c,h),this.h?this.h.next=g:this.g=g,this.h=g}}var Gn=new M(()=>new Zo,o=>o.reset());class Zo{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let k,de=!1,De=new rt,Ge=()=>{let o=l.Promise.resolve(void 0);k=()=>{o.then(dt)}};var dt=()=>{for(var o;o=w();){try{o.h.call(o.g)}catch(h){C(h)}var c=Gn;c.j(o),100>c.h&&(c.h++,o.next=c.g,c.g=o)}de=!1};function Ne(){this.s=this.s,this.C=this.C}Ne.prototype.s=!1,Ne.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ne.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Ae(o,c){this.type=o,this.g=this.target=c,this.defaultPrevented=!1}Ae.prototype.h=function(){this.defaultPrevented=!0};var se=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var o=!1,c=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let h=()=>{};l.addEventListener("test",h,c),l.removeEventListener("test",h,c)}catch{}return o})();function We(o,c){if(Ae.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,g=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=c,c=o.relatedTarget){if(ce){e:{try{H(c.nodeName);var S=!0;break e}catch{}S=!1}S||(c=null)}}else h=="mouseover"?c=o.fromElement:h=="mouseout"&&(c=o.toElement);this.relatedTarget=c,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Qg[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&We.aa.h.call(this)}}_(We,Ae);var Qg={2:"touch",3:"pen",4:"mouse"};We.prototype.h=function(){We.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Dr="closure_listenable_"+(1e6*Math.random()|0),Jg=0;function Xg(o,c,h,g,S){this.listener=o,this.proxy=null,this.src=c,this.type=h,this.capture=!!g,this.ha=S,this.key=++Jg,this.da=this.fa=!1}function ji(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function qi(o){this.src=o,this.g={},this.h=0}qi.prototype.add=function(o,c,h,g,S){var P=o.toString();o=this.g[P],o||(o=this.g[P]=[],this.h++);var V=ta(o,c,g,S);return-1<V?(c=o[V],h||(c.fa=!1)):(c=new Xg(c,this.src,P,!!g,S),c.fa=h,o.push(c)),c};function ea(o,c){var h=c.type;if(h in o.g){var g=o.g[h],S=Array.prototype.indexOf.call(g,c,void 0),P;(P=0<=S)&&Array.prototype.splice.call(g,S,1),P&&(ji(c),o.g[h].length==0&&(delete o.g[h],o.h--))}}function ta(o,c,h,g){for(var S=0;S<o.length;++S){var P=o[S];if(!P.da&&P.listener==c&&P.capture==!!h&&P.ha==g)return S}return-1}var na="closure_lm_"+(1e6*Math.random()|0),ra={};function gu(o,c,h,g,S){if(g&&g.once)return yu(o,c,h,g,S);if(Array.isArray(c)){for(var P=0;P<c.length;P++)gu(o,c[P],h,g,S);return null}return h=aa(h),o&&o[Dr]?o.K(c,h,u(g)?!!g.capture:!!g,S):bu(o,c,h,!1,g,S)}function bu(o,c,h,g,S,P){if(!c)throw Error("Invalid event type");var V=u(S)?!!S.capture:!!S,ue=sa(o);if(ue||(o[na]=ue=new qi(o)),h=ue.add(c,h,g,V,P),h.proxy)return h;if(g=Zg(),h.proxy=g,g.src=o,g.listener=h,o.addEventListener)se||(S=V),S===void 0&&(S=!1),o.addEventListener(c.toString(),g,S);else if(o.attachEvent)o.attachEvent(xu(c.toString()),g);else if(o.addListener&&o.removeListener)o.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Zg(){function o(h){return c.call(o.src,o.listener,h)}let c=eb;return o}function yu(o,c,h,g,S){if(Array.isArray(c)){for(var P=0;P<c.length;P++)yu(o,c[P],h,g,S);return null}return h=aa(h),o&&o[Dr]?o.L(c,h,u(g)?!!g.capture:!!g,S):bu(o,c,h,!0,g,S)}function vu(o,c,h,g,S){if(Array.isArray(c))for(var P=0;P<c.length;P++)vu(o,c[P],h,g,S);else g=u(g)?!!g.capture:!!g,h=aa(h),o&&o[Dr]?(o=o.i,c=String(c).toString(),c in o.g&&(P=o.g[c],h=ta(P,h,g,S),-1<h&&(ji(P[h]),Array.prototype.splice.call(P,h,1),P.length==0&&(delete o.g[c],o.h--)))):o&&(o=sa(o))&&(c=o.g[c.toString()],o=-1,c&&(o=ta(c,h,g,S)),(h=-1<o?c[o]:null)&&ia(h))}function ia(o){if(typeof o!="number"&&o&&!o.da){var c=o.src;if(c&&c[Dr])ea(c.i,o);else{var h=o.type,g=o.proxy;c.removeEventListener?c.removeEventListener(h,g,o.capture):c.detachEvent?c.detachEvent(xu(h),g):c.addListener&&c.removeListener&&c.removeListener(g),(h=sa(c))?(ea(h,o),h.h==0&&(h.src=null,c[na]=null)):ji(o)}}}function xu(o){return o in ra?ra[o]:ra[o]="on"+o}function eb(o,c){if(o.da)o=!0;else{c=new We(c,this);var h=o.listener,g=o.ha||o.src;o.fa&&ia(o),o=h.call(g,c)}return o}function sa(o){return o=o[na],o instanceof qi?o:null}var oa="__closure_events_fn_"+(1e9*Math.random()>>>0);function aa(o){return typeof o=="function"?o:(o[oa]||(o[oa]=function(c){return o.handleEvent(c)}),o[oa])}function Oe(){Ne.call(this),this.i=new qi(this),this.M=this,this.F=null}_(Oe,Ne),Oe.prototype[Dr]=!0,Oe.prototype.removeEventListener=function(o,c,h,g){vu(this,o,c,h,g)};function Ue(o,c){var h,g=o.F;if(g)for(h=[];g;g=g.F)h.push(g);if(o=o.M,g=c.type||c,typeof c=="string")c=new Ae(c,o);else if(c instanceof Ae)c.target=c.target||o;else{var S=c;c=new Ae(g,o),I(c,S)}if(S=!0,h)for(var P=h.length-1;0<=P;P--){var V=c.g=h[P];S=zi(V,g,!0,c)&&S}if(V=c.g=o,S=zi(V,g,!0,c)&&S,S=zi(V,g,!1,c)&&S,h)for(P=0;P<h.length;P++)V=c.g=h[P],S=zi(V,g,!1,c)&&S}Oe.prototype.N=function(){if(Oe.aa.N.call(this),this.i){var o=this.i,c;for(c in o.g){for(var h=o.g[c],g=0;g<h.length;g++)ji(h[g]);delete o.g[c],o.h--}}this.F=null},Oe.prototype.K=function(o,c,h,g){return this.i.add(String(o),c,!1,h,g)},Oe.prototype.L=function(o,c,h,g){return this.i.add(String(o),c,!0,h,g)};function zi(o,c,h,g){if(c=o.i.g[String(c)],!c)return!0;c=c.concat();for(var S=!0,P=0;P<c.length;++P){var V=c[P];if(V&&!V.da&&V.capture==h){var ue=V.listener,ke=V.ha||V.src;V.fa&&ea(o.i,V),S=ue.call(ke,g)!==!1&&S}}return S&&!g.defaultPrevented}function Eu(o,c,h){if(typeof o=="function")h&&(o=b(o,h));else if(o&&typeof o.handleEvent=="function")o=b(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(o,c||0)}function wu(o){o.g=Eu(()=>{o.g=null,o.i&&(o.i=!1,wu(o))},o.l);let c=o.h;o.h=null,o.m.apply(null,c)}class tb extends Ne{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:wu(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Nr(o){Ne.call(this),this.h=o,this.g={}}_(Nr,Ne);var _u=[];function Iu(o){J(o.g,function(c,h){this.g.hasOwnProperty(h)&&ia(c)},o),o.g={}}Nr.prototype.N=function(){Nr.aa.N.call(this),Iu(this)},Nr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var la=l.JSON.stringify,nb=l.JSON.parse,rb=class{stringify(o){return l.JSON.stringify(o,void 0)}parse(o){return l.JSON.parse(o,void 0)}};function ca(){}ca.prototype.h=null;function Au(o){return o.h||(o.h=o.i())}function Tu(){}var Or={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function da(){Ae.call(this,"d")}_(da,Ae);function ua(){Ae.call(this,"c")}_(ua,Ae);var dn={},Fu=null;function Gi(){return Fu=Fu||new Oe}dn.La="serverreachability";function Su(o){Ae.call(this,dn.La,o)}_(Su,Ae);function Vr(o){let c=Gi();Ue(c,new Su(c))}dn.STAT_EVENT="statevent";function Cu(o,c){Ae.call(this,dn.STAT_EVENT,o),this.stat=c}_(Cu,Ae);function je(o){let c=Gi();Ue(c,new Cu(c,o))}dn.Ma="timingevent";function ku(o,c){Ae.call(this,dn.Ma,o),this.size=c}_(ku,Ae);function Lr(o,c){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){o()},c)}function $r(){this.g=!0}$r.prototype.xa=function(){this.g=!1};function ib(o,c,h,g,S,P){o.info(function(){if(o.g)if(P)for(var V="",ue=P.split("&"),ke=0;ke<ue.length;ke++){var oe=ue[ke].split("=");if(1<oe.length){var Ve=oe[0];oe=oe[1];var Le=Ve.split("_");V=2<=Le.length&&Le[1]=="type"?V+(Ve+"="+oe+"&"):V+(Ve+"=redacted&")}}else V=null;else V=P;return"XMLHTTP REQ ("+g+") [attempt "+S+"]: "+c+`
`+h+`
`+V})}function sb(o,c,h,g,S,P,V){o.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+S+"]: "+c+`
`+h+`
`+P+" "+V})}function Wn(o,c,h,g){o.info(function(){return"XMLHTTP TEXT ("+c+"): "+ab(o,h)+(g?" "+g:"")})}function ob(o,c){o.info(function(){return"TIMEOUT: "+c})}$r.prototype.info=function(){};function ab(o,c){if(!o.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var g=h[o];if(!(2>g.length)){var S=g[1];if(Array.isArray(S)&&!(1>S.length)){var P=S[0];if(P!="noop"&&P!="stop"&&P!="close")for(var V=1;V<S.length;V++)S[V]=""}}}}return la(h)}catch{return c}}var Wi={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Pu={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ha;function Ki(){}_(Ki,ca),Ki.prototype.g=function(){return new XMLHttpRequest},Ki.prototype.i=function(){return{}},ha=new Ki;function $t(o,c,h,g){this.j=o,this.i=c,this.l=h,this.R=g||1,this.U=new Nr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Ru}function Ru(){this.i=null,this.g="",this.h=!1}var Du={},pa={};function fa(o,c,h){o.L=1,o.v=Ji(Et(c)),o.m=h,o.P=!0,Nu(o,null)}function Nu(o,c){o.F=Date.now(),Hi(o),o.A=Et(o.v);var h=o.A,g=o.R;Array.isArray(g)||(g=[String(g)]),Hu(h.i,"t",g),o.C=0,h=o.j.J,o.h=new Ru,o.g=hh(o.j,h?c:null,!o.m),0<o.O&&(o.M=new tb(b(o.Y,o,o.g),o.O)),c=o.U,h=o.g,g=o.ca;var S="readystatechange";Array.isArray(S)||(S&&(_u[0]=S.toString()),S=_u);for(var P=0;P<S.length;P++){var V=gu(h,S[P],g||c.handleEvent,!1,c.h||c);if(!V)break;c.g[V.key]=V}c=o.H?x(o.H):{},o.m?(o.u||(o.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,c)):(o.u="GET",o.g.ea(o.A,o.u,null,c)),Vr(),ib(o.i,o.u,o.A,o.l,o.R,o.m)}$t.prototype.ca=function(o){o=o.target;let c=this.M;c&&wt(o)==3?c.j():this.Y(o)},$t.prototype.Y=function(o){try{if(o==this.g)e:{let Le=wt(this.g);var c=this.g.Ba();let Yn=this.g.Z();if(!(3>Le)&&(Le!=3||this.g&&(this.h.h||this.g.oa()||th(this.g)))){this.J||Le!=4||c==7||(c==8||0>=Yn?Vr(3):Vr(2)),ma(this);var h=this.g.Z();this.X=h;t:if(Ou(this)){var g=th(this.g);o="";var S=g.length,P=wt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){un(this),Mr(this);var V="";break t}this.h.i=new l.TextDecoder}for(c=0;c<S;c++)this.h.h=!0,o+=this.h.i.decode(g[c],{stream:!(P&&c==S-1)});g.length=0,this.h.g+=o,this.C=0,V=this.h.g}else V=this.g.oa();if(this.o=h==200,sb(this.i,this.u,this.A,this.l,this.R,Le,h),this.o){if(this.T&&!this.K){t:{if(this.g){var ue,ke=this.g;if((ue=ke.g?ke.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!L(ue)){var oe=ue;break t}}oe=null}if(h=oe)Wn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,ga(this,h);else{this.o=!1,this.s=3,je(12),un(this),Mr(this);break e}}if(this.P){h=!0;let it;for(;!this.J&&this.C<V.length;)if(it=lb(this,V),it==pa){Le==4&&(this.s=4,je(14),h=!1),Wn(this.i,this.l,null,"[Incomplete Response]");break}else if(it==Du){this.s=4,je(15),Wn(this.i,this.l,V,"[Invalid Chunk]"),h=!1;break}else Wn(this.i,this.l,it,null),ga(this,it);if(Ou(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Le!=4||V.length!=0||this.h.h||(this.s=1,je(16),h=!1),this.o=this.o&&h,!h)Wn(this.i,this.l,V,"[Invalid Chunked Response]"),un(this),Mr(this);else if(0<V.length&&!this.W){this.W=!0;var Ve=this.j;Ve.g==this&&Ve.ba&&!Ve.M&&(Ve.j.info("Great, no buffering proxy detected. Bytes received: "+V.length),wa(Ve),Ve.M=!0,je(11))}}else Wn(this.i,this.l,V,null),ga(this,V);Le==4&&un(this),this.o&&!this.J&&(Le==4?lh(this.j,this):(this.o=!1,Hi(this)))}else Ab(this.g),h==400&&0<V.indexOf("Unknown SID")?(this.s=3,je(12)):(this.s=0,je(13)),un(this),Mr(this)}}}catch{}finally{}};function Ou(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function lb(o,c){var h=o.C,g=c.indexOf(`
`,h);return g==-1?pa:(h=Number(c.substring(h,g)),isNaN(h)?Du:(g+=1,g+h>c.length?pa:(c=c.slice(g,g+h),o.C=g+h,c)))}$t.prototype.cancel=function(){this.J=!0,un(this)};function Hi(o){o.S=Date.now()+o.I,Vu(o,o.I)}function Vu(o,c){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Lr(b(o.ba,o),c)}function ma(o){o.B&&(l.clearTimeout(o.B),o.B=null)}$t.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(ob(this.i,this.A),this.L!=2&&(Vr(),je(17)),un(this),this.s=2,Mr(this)):Vu(this,this.S-o)};function Mr(o){o.j.G==0||o.J||lh(o.j,o)}function un(o){ma(o);var c=o.M;c&&typeof c.ma=="function"&&c.ma(),o.M=null,Iu(o.U),o.g&&(c=o.g,o.g=null,c.abort(),c.ma())}function ga(o,c){try{var h=o.j;if(h.G!=0&&(h.g==o||ba(h.h,o))){if(!o.K&&ba(h.h,o)&&h.G==3){try{var g=h.Da.g.parse(c)}catch{g=null}if(Array.isArray(g)&&g.length==3){var S=g;if(S[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)ns(h),es(h);else break e;Ea(h),je(18)}}else h.za=S[1],0<h.za-h.T&&37500>S[2]&&h.F&&h.v==0&&!h.C&&(h.C=Lr(b(h.Za,h),6e3));if(1>=Mu(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else pn(h,11)}else if((o.K||h.g==o)&&ns(h),!L(c))for(S=h.Da.g.parse(c),c=0;c<S.length;c++){let oe=S[c];if(h.T=oe[0],oe=oe[1],h.G==2)if(oe[0]=="c"){h.K=oe[1],h.ia=oe[2];let Ve=oe[3];Ve!=null&&(h.la=Ve,h.j.info("VER="+h.la));let Le=oe[4];Le!=null&&(h.Aa=Le,h.j.info("SVER="+h.Aa));let Yn=oe[5];Yn!=null&&typeof Yn=="number"&&0<Yn&&(g=1.5*Yn,h.L=g,h.j.info("backChannelRequestTimeoutMs_="+g)),g=h;let it=o.g;if(it){let is=it.g?it.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(is){var P=g.h;P.g||is.indexOf("spdy")==-1&&is.indexOf("quic")==-1&&is.indexOf("h2")==-1||(P.j=P.l,P.g=new Set,P.h&&(ya(P,P.h),P.h=null))}if(g.D){let _a=it.g?it.g.getResponseHeader("X-HTTP-Session-Id"):null;_a&&(g.ya=_a,pe(g.I,g.D,_a))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),g=h;var V=o;if(g.qa=uh(g,g.J?g.ia:null,g.W),V.K){Bu(g.h,V);var ue=V,ke=g.L;ke&&(ue.I=ke),ue.B&&(ma(ue),Hi(ue)),g.g=V}else oh(g);0<h.i.length&&ts(h)}else oe[0]!="stop"&&oe[0]!="close"||pn(h,7);else h.G==3&&(oe[0]=="stop"||oe[0]=="close"?oe[0]=="stop"?pn(h,7):xa(h):oe[0]!="noop"&&h.l&&h.l.ta(oe),h.v=0)}}Vr(4)}catch{}}var cb=class{constructor(o,c){this.g=o,this.map=c}};function Lu(o){this.l=o||10,l.PerformanceNavigationTiming?(o=l.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function $u(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Mu(o){return o.h?1:o.g?o.g.size:0}function ba(o,c){return o.h?o.h==c:o.g?o.g.has(c):!1}function ya(o,c){o.g?o.g.add(c):o.h=c}function Bu(o,c){o.h&&o.h==c?o.h=null:o.g&&o.g.has(c)&&o.g.delete(c)}Lu.prototype.cancel=function(){if(this.i=Uu(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Uu(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let c=o.i;for(let h of o.g.values())c=c.concat(h.D);return c}return F(o.i)}function db(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(d(o)){for(var c=[],h=o.length,g=0;g<h;g++)c.push(o[g]);return c}c=[],h=0;for(g in o)c[h++]=o[g];return c}function ub(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(d(o)||typeof o=="string"){var c=[];o=o.length;for(var h=0;h<o;h++)c.push(h);return c}c=[],h=0;for(let g in o)c[h++]=g;return c}}}function ju(o,c){if(o.forEach&&typeof o.forEach=="function")o.forEach(c,void 0);else if(d(o)||typeof o=="string")Array.prototype.forEach.call(o,c,void 0);else for(var h=ub(o),g=db(o),S=g.length,P=0;P<S;P++)c.call(void 0,g[P],h&&h[P],o)}var qu=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function hb(o,c){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var g=o[h].indexOf("="),S=null;if(0<=g){var P=o[h].substring(0,g);S=o[h].substring(g+1)}else P=o[h];c(P,S?decodeURIComponent(S.replace(/\+/g," ")):"")}}}function hn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof hn){this.h=o.h,Yi(this,o.j),this.o=o.o,this.g=o.g,Qi(this,o.s),this.l=o.l;var c=o.i,h=new jr;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),zu(this,h),this.m=o.m}else o&&(c=String(o).match(qu))?(this.h=!1,Yi(this,c[1]||"",!0),this.o=Br(c[2]||""),this.g=Br(c[3]||"",!0),Qi(this,c[4]),this.l=Br(c[5]||"",!0),zu(this,c[6]||"",!0),this.m=Br(c[7]||"")):(this.h=!1,this.i=new jr(null,this.h))}hn.prototype.toString=function(){var o=[],c=this.j;c&&o.push(Ur(c,Gu,!0),":");var h=this.g;return(h||c=="file")&&(o.push("//"),(c=this.o)&&o.push(Ur(c,Gu,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(Ur(h,h.charAt(0)=="/"?mb:fb,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",Ur(h,bb)),o.join("")};function Et(o){return new hn(o)}function Yi(o,c,h){o.j=h?Br(c,!0):c,o.j&&(o.j=o.j.replace(/:$/,""))}function Qi(o,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);o.s=c}else o.s=null}function zu(o,c,h){c instanceof jr?(o.i=c,yb(o.i,o.h)):(h||(c=Ur(c,gb)),o.i=new jr(c,o.h))}function pe(o,c,h){o.i.set(c,h)}function Ji(o){return pe(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Br(o,c){return o?c?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ur(o,c,h){return typeof o=="string"?(o=encodeURI(o).replace(c,pb),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function pb(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Gu=/[#\/\?@]/g,fb=/[#\?:]/g,mb=/[#\?]/g,gb=/[#\?@]/g,bb=/#/g;function jr(o,c){this.h=this.g=null,this.i=o||null,this.j=!!c}function Mt(o){o.g||(o.g=new Map,o.h=0,o.i&&hb(o.i,function(c,h){o.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}n=jr.prototype,n.add=function(o,c){Mt(this),this.i=null,o=Kn(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(c),this.h+=1,this};function Wu(o,c){Mt(o),c=Kn(o,c),o.g.has(c)&&(o.i=null,o.h-=o.g.get(c).length,o.g.delete(c))}function Ku(o,c){return Mt(o),c=Kn(o,c),o.g.has(c)}n.forEach=function(o,c){Mt(this),this.g.forEach(function(h,g){h.forEach(function(S){o.call(c,S,g,this)},this)},this)},n.na=function(){Mt(this);let o=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let g=0;g<c.length;g++){let S=o[g];for(let P=0;P<S.length;P++)h.push(c[g])}return h},n.V=function(o){Mt(this);let c=[];if(typeof o=="string")Ku(this,o)&&(c=c.concat(this.g.get(Kn(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)c=c.concat(o[h])}return c},n.set=function(o,c){return Mt(this),this.i=null,o=Kn(this,o),Ku(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[c]),this.h+=1,this},n.get=function(o,c){return o?(o=this.V(o),0<o.length?String(o[0]):c):c};function Hu(o,c,h){Wu(o,c),0<h.length&&(o.i=null,o.g.set(Kn(o,c),F(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var g=c[h];let P=encodeURIComponent(String(g)),V=this.V(g);for(g=0;g<V.length;g++){var S=P;V[g]!==""&&(S+="="+encodeURIComponent(String(V[g]))),o.push(S)}}return this.i=o.join("&")};function Kn(o,c){return c=String(c),o.j&&(c=c.toLowerCase()),c}function yb(o,c){c&&!o.j&&(Mt(o),o.i=null,o.g.forEach(function(h,g){var S=g.toLowerCase();g!=S&&(Wu(this,g),Hu(this,S,h))},o)),o.j=c}function vb(o,c){let h=new $r;if(l.Image){let g=new Image;g.onload=E(Bt,h,"TestLoadImage: loaded",!0,c,g),g.onerror=E(Bt,h,"TestLoadImage: error",!1,c,g),g.onabort=E(Bt,h,"TestLoadImage: abort",!1,c,g),g.ontimeout=E(Bt,h,"TestLoadImage: timeout",!1,c,g),l.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=o}else c(!1)}function xb(o,c){let h=new $r,g=new AbortController,S=setTimeout(()=>{g.abort(),Bt(h,"TestPingServer: timeout",!1,c)},1e4);fetch(o,{signal:g.signal}).then(P=>{clearTimeout(S),P.ok?Bt(h,"TestPingServer: ok",!0,c):Bt(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(S),Bt(h,"TestPingServer: error",!1,c)})}function Bt(o,c,h,g,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),g(h)}catch{}}function Eb(){this.g=new rb}function wb(o,c,h){let g=h||"";try{ju(o,function(S,P){let V=S;u(S)&&(V=la(S)),c.push(g+P+"="+encodeURIComponent(V))})}catch(S){throw c.push(g+"type="+encodeURIComponent("_badmap")),S}}function qr(o){this.l=o.Ub||null,this.j=o.eb||!1}_(qr,ca),qr.prototype.g=function(){return new Xi(this.l,this.j)},qr.prototype.i=(function(o){return function(){return o}})({});function Xi(o,c){Oe.call(this),this.D=o,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}_(Xi,Oe),n=Xi.prototype,n.open=function(o,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=c,this.readyState=1,Gr(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(c.body=o),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,zr(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Gr(this)),this.g&&(this.readyState=3,Gr(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Yu(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Yu(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var c=o.value?o.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!o.done}))&&(this.response=this.responseText+=c)}o.done?zr(this):Gr(this),this.readyState==3&&Yu(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,zr(this))},n.Qa=function(o){this.g&&(this.response=o,zr(this))},n.ga=function(){this.g&&zr(this)};function zr(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Gr(o)}n.setRequestHeader=function(o,c){this.u.append(o,c)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=c.next();return o.join(`\r
`)};function Gr(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Xi.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Qu(o){let c="";return J(o,function(h,g){c+=g,c+=":",c+=h,c+=`\r
`}),c}function va(o,c,h){e:{for(g in h){var g=!1;break e}g=!0}g||(h=Qu(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):pe(o,c,h))}function be(o){Oe.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}_(be,Oe);var _b=/^https?$/i,Ib=["POST","PUT"];n=be.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,c,h,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);c=c?c.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ha.g(),this.v=this.o?Au(this.o):Au(ha),this.g.onreadystatechange=b(this.Ea,this);try{this.B=!0,this.g.open(c,String(o),!0),this.B=!1}catch(P){Ju(this,P);return}if(o=h||"",h=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var S in g)h.set(S,g[S]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let P of g.keys())h.set(P,g.get(P));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(h.keys()).find(P=>P.toLowerCase()=="content-type"),S=l.FormData&&o instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Ib,c,void 0))||g||S||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[P,V]of h)this.g.setRequestHeader(P,V);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{eh(this),this.u=!0,this.g.send(o),this.u=!1}catch(P){Ju(this,P)}};function Ju(o,c){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=c,o.m=5,Xu(o),Zi(o)}function Xu(o){o.A||(o.A=!0,Ue(o,"complete"),Ue(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Ue(this,"complete"),Ue(this,"abort"),Zi(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Zi(this,!0)),be.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Zu(this):this.bb())},n.bb=function(){Zu(this)};function Zu(o){if(o.h&&typeof a<"u"&&(!o.v[1]||wt(o)!=4||o.Z()!=2)){if(o.u&&wt(o)==4)Eu(o.Ea,0,o);else if(Ue(o,"readystatechange"),wt(o)==4){o.h=!1;try{let V=o.Z();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var h;if(!(h=c)){var g;if(g=V===0){var S=String(o.D).match(qu)[1]||null;!S&&l.self&&l.self.location&&(S=l.self.location.protocol.slice(0,-1)),g=!_b.test(S?S.toLowerCase():"")}h=g}if(h)Ue(o,"complete"),Ue(o,"success");else{o.m=6;try{var P=2<wt(o)?o.g.statusText:""}catch{P=""}o.l=P+" ["+o.Z()+"]",Xu(o)}}finally{Zi(o)}}}}function Zi(o,c){if(o.g){eh(o);let h=o.g,g=o.v[0]?()=>{}:null;o.g=null,o.v=null,c||Ue(o,"ready");try{h.onreadystatechange=g}catch{}}}function eh(o){o.I&&(l.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function wt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<wt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var c=this.g.responseText;return o&&c.indexOf(o)==0&&(c=c.substring(o.length)),nb(c)}};function th(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Ab(o){let c={};o=(o.g&&2<=wt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<o.length;g++){if(L(o[g]))continue;var h=A(o[g]);let S=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let P=c[S]||[];c[S]=P,P.push(h)}T(c,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Wr(o,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||c}function nh(o){this.Aa=0,this.i=[],this.j=new $r,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Wr("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Wr("baseRetryDelayMs",5e3,o),this.cb=Wr("retryDelaySeedMs",1e4,o),this.Wa=Wr("forwardChannelMaxRetries",2,o),this.wa=Wr("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Lu(o&&o.concurrentRequestLimit),this.Da=new Eb,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=nh.prototype,n.la=8,n.G=1,n.connect=function(o,c,h,g){je(0),this.W=o,this.H=c||{},h&&g!==void 0&&(this.H.OSID=h,this.H.OAID=g),this.F=this.X,this.I=uh(this,null,this.W),ts(this)};function xa(o){if(rh(o),o.G==3){var c=o.U++,h=Et(o.I);if(pe(h,"SID",o.K),pe(h,"RID",c),pe(h,"TYPE","terminate"),Kr(o,h),c=new $t(o,o.j,c),c.L=2,c.v=Ji(Et(h)),h=!1,l.navigator&&l.navigator.sendBeacon)try{h=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&l.Image&&(new Image().src=c.v,h=!0),h||(c.g=hh(c.j,null),c.g.ea(c.v)),c.F=Date.now(),Hi(c)}dh(o)}function es(o){o.g&&(wa(o),o.g.cancel(),o.g=null)}function rh(o){es(o),o.u&&(l.clearTimeout(o.u),o.u=null),ns(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&l.clearTimeout(o.s),o.s=null)}function ts(o){if(!$u(o.h)&&!o.s){o.s=!0;var c=o.Ga;k||Ge(),de||(k(),de=!0),De.add(c,o),o.B=0}}function Tb(o,c){return Mu(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=c.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Lr(b(o.Ga,o,c),ch(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let S=new $t(this,this.j,o),P=this.o;if(this.S&&(P?(P=x(P),I(P,this.S)):P=this.S),this.m!==null||this.O||(S.H=P,P=null),this.P)e:{for(var c=0,h=0;h<this.i.length;h++){t:{var g=this.i[h];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(c+=g,4096<c){c=h;break e}if(c===4096||h===this.i.length-1){c=h+1;break e}}c=1e3}else c=1e3;c=sh(this,S,c),h=Et(this.I),pe(h,"RID",o),pe(h,"CVER",22),this.D&&pe(h,"X-HTTP-Session-Id",this.D),Kr(this,h),P&&(this.O?c="headers="+encodeURIComponent(String(Qu(P)))+"&"+c:this.m&&va(h,this.m,P)),ya(this.h,S),this.Ua&&pe(h,"TYPE","init"),this.P?(pe(h,"$req",c),pe(h,"SID","null"),S.T=!0,fa(S,h,null)):fa(S,h,c),this.G=2}}else this.G==3&&(o?ih(this,o):this.i.length==0||$u(this.h)||ih(this))};function ih(o,c){var h;c?h=c.l:h=o.U++;let g=Et(o.I);pe(g,"SID",o.K),pe(g,"RID",h),pe(g,"AID",o.T),Kr(o,g),o.m&&o.o&&va(g,o.m,o.o),h=new $t(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),c&&(o.i=c.D.concat(o.i)),c=sh(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),ya(o.h,h),fa(h,g,c)}function Kr(o,c){o.H&&J(o.H,function(h,g){pe(c,g,h)}),o.l&&ju({},function(h,g){pe(c,g,h)})}function sh(o,c,h){h=Math.min(o.i.length,h);var g=o.l?b(o.l.Na,o.l,o):null;e:{var S=o.i;let P=-1;for(;;){let V=["count="+h];P==-1?0<h?(P=S[0].g,V.push("ofs="+P)):P=0:V.push("ofs="+P);let ue=!0;for(let ke=0;ke<h;ke++){let oe=S[ke].g,Ve=S[ke].map;if(oe-=P,0>oe)P=Math.max(0,S[ke].g-100),ue=!1;else try{wb(Ve,V,"req"+oe+"_")}catch{g&&g(Ve)}}if(ue){g=V.join("&");break e}}}return o=o.i.splice(0,h),c.D=o,g}function oh(o){if(!o.g&&!o.u){o.Y=1;var c=o.Fa;k||Ge(),de||(k(),de=!0),De.add(c,o),o.v=0}}function Ea(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Lr(b(o.Fa,o),ch(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,ah(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Lr(b(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,je(10),es(this),ah(this))};function wa(o){o.A!=null&&(l.clearTimeout(o.A),o.A=null)}function ah(o){o.g=new $t(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var c=Et(o.qa);pe(c,"RID","rpc"),pe(c,"SID",o.K),pe(c,"AID",o.T),pe(c,"CI",o.F?"0":"1"),!o.F&&o.ja&&pe(c,"TO",o.ja),pe(c,"TYPE","xmlhttp"),Kr(o,c),o.m&&o.o&&va(c,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=Ji(Et(c)),h.m=null,h.P=!0,Nu(h,o)}n.Za=function(){this.C!=null&&(this.C=null,es(this),Ea(this),je(19))};function ns(o){o.C!=null&&(l.clearTimeout(o.C),o.C=null)}function lh(o,c){var h=null;if(o.g==c){ns(o),wa(o),o.g=null;var g=2}else if(ba(o.h,c))h=c.D,Bu(o.h,c),g=1;else return;if(o.G!=0){if(c.o)if(g==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var S=o.B;g=Gi(),Ue(g,new ku(g,h)),ts(o)}else oh(o);else if(S=c.s,S==3||S==0&&0<c.X||!(g==1&&Tb(o,c)||g==2&&Ea(o)))switch(h&&0<h.length&&(c=o.h,c.i=c.i.concat(h)),S){case 1:pn(o,5);break;case 4:pn(o,10);break;case 3:pn(o,6);break;default:pn(o,2)}}}function ch(o,c){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*c}function pn(o,c){if(o.j.info("Error code "+c),c==2){var h=b(o.fb,o),g=o.Xa;let S=!g;g=new hn(g||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Yi(g,"https"),Ji(g),S?vb(g.toString(),h):xb(g.toString(),h)}else je(2);o.G=0,o.l&&o.l.sa(c),dh(o),rh(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),je(2)):(this.j.info("Failed to ping google.com"),je(1))};function dh(o){if(o.G=0,o.ka=[],o.l){let c=Uu(o.h);(c.length!=0||o.i.length!=0)&&(R(o.ka,c),R(o.ka,o.i),o.h.i.length=0,F(o.i),o.i.length=0),o.l.ra()}}function uh(o,c,h){var g=h instanceof hn?Et(h):new hn(h);if(g.g!="")c&&(g.g=c+"."+g.g),Qi(g,g.s);else{var S=l.location;g=S.protocol,c=c?c+"."+S.hostname:S.hostname,S=+S.port;var P=new hn(null);g&&Yi(P,g),c&&(P.g=c),S&&Qi(P,S),h&&(P.l=h),g=P}return h=o.D,c=o.ya,h&&c&&pe(g,h,c),pe(g,"VER",o.la),Kr(o,g),g}function hh(o,c,h){if(c&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=o.Ca&&!o.pa?new be(new qr({eb:h})):new be(o.pa),c.Ha(o.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function ph(){}n=ph.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function rs(){}rs.prototype.g=function(o,c){return new Ke(o,c)};function Ke(o,c){Oe.call(this),this.g=new nh(c),this.l=o,this.h=c&&c.messageUrlParams||null,o=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(o?o["X-WebChannel-Content-Type"]=c.messageContentType:o={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(o?o["X-WebChannel-Client-Profile"]=c.va:o={"X-WebChannel-Client-Profile":c.va}),this.g.S=o,(o=c&&c.Sb)&&!L(o)&&(this.g.m=o),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!L(c)&&(this.g.D=c,o=this.h,o!==null&&c in o&&(o=this.h,c in o&&delete o[c])),this.j=new Hn(this)}_(Ke,Oe),Ke.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Ke.prototype.close=function(){xa(this.g)},Ke.prototype.o=function(o){var c=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=la(o),o=h);c.i.push(new cb(c.Ya++,o)),c.G==3&&ts(c)},Ke.prototype.N=function(){this.g.l=null,delete this.j,xa(this.g),delete this.g,Ke.aa.N.call(this)};function fh(o){da.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var c=o.__sm__;if(c){e:{for(let h in c){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,c=c!==null&&o in c?c[o]:void 0),this.data=c}else this.data=o}_(fh,da);function mh(){ua.call(this),this.status=1}_(mh,ua);function Hn(o){this.g=o}_(Hn,ph),Hn.prototype.ua=function(){Ue(this.g,"a")},Hn.prototype.ta=function(o){Ue(this.g,new fh(o))},Hn.prototype.sa=function(o){Ue(this.g,new mh)},Hn.prototype.ra=function(){Ue(this.g,"b")},rs.prototype.createWebChannel=rs.prototype.g,Ke.prototype.send=Ke.prototype.o,Ke.prototype.open=Ke.prototype.m,Ke.prototype.close=Ke.prototype.close,kl=St.createWebChannelTransport=function(){return new rs},Cl=St.getStatEventTarget=function(){return Gi()},Sl=St.Event=dn,Qs=St.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Wi.NO_ERROR=0,Wi.TIMEOUT=8,Wi.HTTP_ERROR=6,mi=St.ErrorCode=Wi,Pu.COMPLETE="complete",Fl=St.EventType=Pu,Tu.EventType=Or,Or.OPEN="a",Or.CLOSE="b",Or.ERROR="c",Or.MESSAGE="d",Oe.prototype.listen=Oe.prototype.K,er=St.WebChannel=Tu,Ox=St.FetchXmlHttpFactory=qr,be.prototype.listenOnce=be.prototype.L,be.prototype.getLastError=be.prototype.Ka,be.prototype.getLastErrorCode=be.prototype.Ba,be.prototype.getStatus=be.prototype.Z,be.prototype.getResponseJson=be.prototype.Oa,be.prototype.getResponseText=be.prototype.oa,be.prototype.send=be.prototype.ea,be.prototype.setWithCredentials=be.prototype.Ha,Tl=St.XhrIo=be}).apply(typeof Ys<"u"?Ys:typeof self<"u"?self:typeof window<"u"?window:{});var Yp="@firebase/firestore",Qp="4.8.0";var Se=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Se.UNAUTHENTICATED=new Se(null),Se.GOOGLE_CREDENTIALS=new Se("google-credentials-uid"),Se.FIRST_PARTY=new Se("first-party-uid"),Se.MOCK_USER=new Se("mock-user");var Ar="11.10.0";var Tn=new jt("@firebase/firestore");function tr(){return Tn.logLevel}function B(n,...e){if(Tn.logLevel<=ee.DEBUG){let t=e.map(Id);Tn.debug(`Firestore (${Ar}): ${n}`,...t)}}function Pt(n,...e){if(Tn.logLevel<=ee.ERROR){let t=e.map(Id);Tn.error(`Firestore (${Ar}): ${n}`,...t)}}function en(n,...e){if(Tn.logLevel<=ee.WARN){let t=e.map(Id);Tn.warn(`Firestore (${Ar}): ${n}`,...t)}}function Id(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function W(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,zf(n,r,t)}function zf(n,e,t){let r=`FIRESTORE (${Ar}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Pt(r),new Error(r)}function le(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||zf(e,i,r)}function Y(n,e){return n}var D={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},$=class extends He{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var Ct=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var ro=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Vl=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Se.UNAUTHENTICATED)))}shutdown(){}},Ll=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},$l=class{constructor(e){this.t=e,this.currentUser=Se.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){le(this.o===void 0,42304);let r=this.i,i=d=>this.i!==r?(r=this.i,t(d)):Promise.resolve(),s=new Ct;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Ct,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let d=s;e.enqueueRetryable((async()=>{await d.promise,await i(this.currentUser)}))},l=d=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=d,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((d=>l(d))),setTimeout((()=>{if(!this.auth){let d=this.t.getImmediate({optional:!0});d?l(d):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Ct)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(le(typeof r.accessToken=="string",31837,{l:r}),new ro(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return le(e===null||typeof e=="string",2055,{h:e}),new Se(e)}},Ml=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Se.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Bl=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Ml(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Se.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},io=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ul=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ye(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){le(this.o===void 0,3512);let r=s=>{s.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,B("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new io(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(le(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new io(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Vx(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}function Gf(){return new TextEncoder}var Ei=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=Vx(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function Z(n,e){return n<e?-1:n>e?1:0}function jl(n,e){let t=0;for(;t<n.length&&t<e.length;){let r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return Z(r,i);{let s=Gf(),a=Lx(s.encode(Jp(n,t)),s.encode(Jp(e,t)));return a!==0?a:Z(r,i)}}t+=r>65535?2:1}return Z(n.length,e.length)}function Jp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Lx(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Z(n[t],e[t]);return Z(n.length,e.length)}function cr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}var Xp="__name__",so=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&W(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&W(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return Z(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):jl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Ft.fromString(e.substring(4,e.length-2))}},ge=class n extends so{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new $(D.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},$x=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Je=class n extends so{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return $x.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Xp}static keyField(){return new n([Xp])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new $(D.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let l=e[i];if(l==="\\"){if(i+1===e.length)throw new $(D.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let d=e[i+1];if(d!=="\\"&&d!=="."&&d!=="`")throw new $(D.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=d,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(s(),i++)}if(s(),a)throw new $(D.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var z=class n{constructor(e){this.path=e}static fromPath(e){return new n(ge.fromString(e))}static fromName(e){return new n(ge.fromString(e).popFirst(5))}static empty(){return new n(ge.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ge.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ge.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ge(e.slice()))}};function Wf(n,e,t){if(!t)throw new $(D.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Mx(n,e,t,r){if(e===!0&&r===!0)throw new $(D.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Zp(n){if(!z.isDocumentKey(n))throw new $(D.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function ef(n){if(z.isDocumentKey(n))throw new $(D.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Kf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Lo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":W(12329,{type:typeof n})}function kt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new $(D.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Lo(n);throw new $(D.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function _e(n,e){let t={typeString:n};return e&&(t.value=e),t}function Ri(n,e){if(!Kf(n))throw new $(D.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new $(D.INVALID_ARGUMENT,t);return!0}var tf=-62135596800,nf=1e6,Ie=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*nf);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new $(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new $(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<tf)throw new $(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new $(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/nf}_compareTo(e){return this.seconds===e.seconds?Z(this.nanoseconds,e.nanoseconds):Z(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ri(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-tf;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Ie._jsonSchemaVersion="firestore/timestamp/1.0",Ie._jsonSchema={type:_e("string",Ie._jsonSchemaVersion),seconds:_e("number"),nanoseconds:_e("number")};var Q=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Ie(0,0))}static max(){return new n(new Ie(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var wi=-1,ql=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};ql.UNKNOWN_ID=-1;function Bx(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=Q.fromTimestamp(r===1e9?new Ie(t+1,0):new Ie(t,r));return new Fn(i,z.empty(),e)}function Ux(n){return new Fn(n.readTime,n.key,wi)}var Fn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(Q.min(),z.empty(),wi)}static max(){return new n(Q.max(),z.empty(),wi)}};function jx(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=z.comparator(n.documentKey,e.documentKey),t!==0?t:Z(n.largestBatchId,e.largestBatchId))}var qx="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",zl=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function Tr(n){if(n.code!==D.FAILED_PRECONDITION||n.message!==qx)throw n;B("LocalStore","Unexpectedly lost primary lease")}var N=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&W(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((l=>{++i,l.next((()=>{++s,a&&s===i&&t()}),(d=>r(d)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),l=0;for(let d=0;d<s;d++){let u=d;t(e[u]).next((m=>{a[u]=m,++l,l===s&&r(a)}),(m=>i(m)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};function zx(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Fr(n){return n.name==="IndexedDbTransactionError"}var dr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};dr.ue=-1;var Ad=-1;function $o(n){return n==null}function _i(n){return n===0&&1/n==-1/0}function Gx(n){return typeof n=="number"&&Number.isInteger(n)&&!_i(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Hf="";function Wx(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=rf(e)),e=Kx(n.get(t),e);return rf(e)}function Kx(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Hf:t+="";break;default:t+=s}}return t}function rf(n){return n+Hf+""}var Hx="remoteDocuments",Yf="owner";var Qf="mutationQueues";var Jf="mutations";var Xf="documentMutations",Yx="remoteDocumentsV14";var Zf="remoteDocumentGlobal";var em="targets";var tm="targetDocuments";var nm="targetGlobal",rm="collectionParents";var im="clientMetadata";var sm="bundles";var om="namedQueries";var Qx="indexConfiguration";var Jx="indexState";var Xx="indexEntries";var am="documentOverlays";var Zx="globals";var eE=[Qf,Jf,Xf,Hx,em,Yf,nm,tm,im,Zf,rm,sm,om],UI=[...eE,am],tE=[Qf,Jf,Xf,Yx,em,Yf,nm,tm,im,Zf,rm,sm,om,am],nE=tE,rE=[...nE,Qx,Jx,Xx];var jI=[...rE,Zx];function sf(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function sn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function lm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var ye=class n{constructor(e,t){this.comparator=e,this.root=t||gt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,gt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,gt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new sr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new sr(this.root,e,this.comparator,!1)}getReverseIterator(){return new sr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new sr(this.root,e,this.comparator,!0)}},sr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},gt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw W(43730,{key:this.key,value:this.value});if(this.right.isRed())throw W(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw W(27949);return e+(this.isRed()?0:1)}};gt.EMPTY=null,gt.RED=!0,gt.BLACK=!1;gt.EMPTY=new class{constructor(){this.size=0}get key(){throw W(57766)}get value(){throw W(16141)}get color(){throw W(16727)}get left(){throw W(29726)}get right(){throw W(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new gt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Ce=class n{constructor(e){this.comparator=e,this.data=new ye(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new oo(this.data.getIterator())}getIteratorFrom(e){return new oo(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},oo=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var tt=class n{constructor(e){this.fields=e,e.sort(Je.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ce(Je.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return cr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};var ao=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Be=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new ao("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Z(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Be.EMPTY_BYTE_STRING=new Be("");var iE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Rt(n){if(le(!!n,39018),typeof n=="string"){let e=0,t=iE.exec(n);if(le(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:me(n.seconds),nanos:me(n.nanos)}}function me(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Dt(n){return typeof n=="string"?Be.fromBase64String(n):Be.fromUint8Array(n)}var cm="server_timestamp",dm="__type__",um="__previous_value__",hm="__local_write_time__";function Td(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[dm])===null||t===void 0?void 0:t.stringValue)===cm}function Mo(n){let e=n.mapValue.fields[um];return Td(e)?Mo(e):e}function Ii(n){let e=Rt(n.mapValue.fields[hm].timestampValue);return new Ie(e.seconds,e.nanos)}var Gl=class{constructor(e,t,r,i,s,a,l,d,u,m){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=d,this.useFetchStreams=u,this.isUsingEmulator=m}},lo="(default)",co=class n{constructor(e,t){this.projectId=e,this.database=t||lo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===lo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Fd="__type__",pm="__max__",Js={mapValue:{fields:{__type__:{stringValue:pm}}}},Sd="__vector__",ur="value";function tn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Td(n)?4:mm(n)?9007199254740991:fm(n)?10:11:W(28295,{value:n})}function vt(n,e){if(n===e)return!0;let t=tn(n);if(t!==tn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Ii(n).isEqual(Ii(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=Rt(i.timestampValue),l=Rt(s.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return Dt(i.bytesValue).isEqual(Dt(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return me(i.geoPointValue.latitude)===me(s.geoPointValue.latitude)&&me(i.geoPointValue.longitude)===me(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return me(i.integerValue)===me(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=me(i.doubleValue),l=me(s.doubleValue);return a===l?_i(a)===_i(l):isNaN(a)&&isNaN(l)}return!1})(n,e);case 9:return cr(n.arrayValue.values||[],e.arrayValue.values||[],vt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},l=s.mapValue.fields||{};if(sf(a)!==sf(l))return!1;for(let d in a)if(a.hasOwnProperty(d)&&(l[d]===void 0||!vt(a[d],l[d])))return!1;return!0})(n,e);default:return W(52216,{left:n})}}function Ai(n,e){return(n.values||[]).find((t=>vt(t,e)))!==void 0}function hr(n,e){if(n===e)return 0;let t=tn(n),r=tn(e);if(t!==r)return Z(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return Z(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let l=me(s.integerValue||s.doubleValue),d=me(a.integerValue||a.doubleValue);return l<d?-1:l>d?1:l===d?0:isNaN(l)?isNaN(d)?0:-1:1})(n,e);case 3:return of(n.timestampValue,e.timestampValue);case 4:return of(Ii(n),Ii(e));case 5:return jl(n.stringValue,e.stringValue);case 6:return(function(s,a){let l=Dt(s),d=Dt(a);return l.compareTo(d)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let l=s.split("/"),d=a.split("/");for(let u=0;u<l.length&&u<d.length;u++){let m=Z(l[u],d[u]);if(m!==0)return m}return Z(l.length,d.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let l=Z(me(s.latitude),me(a.latitude));return l!==0?l:Z(me(s.longitude),me(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return af(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var l,d,u,m;let p=s.fields||{},b=a.fields||{},E=(l=p[ur])===null||l===void 0?void 0:l.arrayValue,_=(d=b[ur])===null||d===void 0?void 0:d.arrayValue,F=Z(((u=E?.values)===null||u===void 0?void 0:u.length)||0,((m=_?.values)===null||m===void 0?void 0:m.length)||0);return F!==0?F:af(E,_)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===Js.mapValue&&a===Js.mapValue)return 0;if(s===Js.mapValue)return 1;if(a===Js.mapValue)return-1;let l=s.fields||{},d=Object.keys(l),u=a.fields||{},m=Object.keys(u);d.sort(),m.sort();for(let p=0;p<d.length&&p<m.length;++p){let b=jl(d[p],m[p]);if(b!==0)return b;let E=hr(l[d[p]],u[m[p]]);if(E!==0)return E}return Z(d.length,m.length)})(n.mapValue,e.mapValue);default:throw W(23264,{le:t})}}function of(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Z(n,e);let t=Rt(n),r=Rt(e),i=Z(t.seconds,r.seconds);return i!==0?i:Z(t.nanos,r.nanos)}function af(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=hr(t[i],r[i]);if(s)return s}return Z(t.length,r.length)}function pr(n){return Wl(n)}function Wl(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=Rt(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Dt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return z.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=Wl(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${Wl(t.fields[a])}`;return i+"}"})(n.mapValue):W(61005,{value:n})}function eo(n){switch(tn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Mo(n);return e?16+eo(e):16;case 5:return 2*n.stringValue.length;case 6:return Dt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+eo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return sn(r.fields,((s,a)=>{i+=s.length+eo(a)})),i})(n.mapValue);default:throw W(13486,{value:n})}}function lf(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Kl(n){return!!n&&"integerValue"in n}function Cd(n){return!!n&&"arrayValue"in n}function cf(n){return!!n&&"nullValue"in n}function df(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function to(n){return!!n&&"mapValue"in n}function fm(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Fd])===null||t===void 0?void 0:t.stringValue)===Sd}function bi(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return sn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=bi(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=bi(n.arrayValue.values[t]);return e}return Object.assign({},n)}function mm(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===pm}var zI={mapValue:{fields:{[Fd]:{stringValue:Sd},[ur]:{arrayValue:{}}}}};var Qe=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!to(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=bi(t)}setAll(e){let t=Je.emptyPath(),r={},i=[];e.forEach(((a,l)=>{if(!t.isImmediateParentOf(l)){let d=this.getFieldsMap(t);this.applyChanges(d,r,i),r={},i=[],t=l.popLast()}a?r[l.lastSegment()]=bi(a):i.push(l.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());to(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return vt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];to(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){sn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(bi(this.value))}};function gm(n){let e=[];return sn(n.fields,((t,r)=>{let i=new Je([t]);if(to(r)){let s=gm(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new tt(e)}var at=class n{constructor(e,t,r,i,s,a,l){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=l}static newInvalidDocument(e){return new n(e,0,Q.min(),Q.min(),Q.min(),Qe.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,Q.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,Q.min(),Q.min(),Qe.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,Q.min(),Q.min(),Qe.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Q.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Qe.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Qe.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Q.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var fr=class{constructor(e,t){this.position=e,this.inclusive=t}};function uf(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=z.comparator(z.fromName(a.referenceValue),t.key):r=hr(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function hf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!vt(n.position[t],e.position[t]))return!1;return!0}var mr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function sE(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var uo=class{},we=class n extends uo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Yl(e,t,r):t==="array-contains"?new Xl(e,r):t==="in"?new Zl(e,r):t==="not-in"?new ec(e,r):t==="array-contains-any"?new tc(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Ql(e,r):new Jl(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(hr(t,this.value)):t!==null&&tn(this.value)===tn(t)&&this.matchesComparison(hr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return W(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},lt=class n extends uo{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return bm(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function bm(n){return n.op==="and"}function ym(n){return oE(n)&&bm(n)}function oE(n){for(let e of n.filters)if(e instanceof lt)return!1;return!0}function Hl(n){if(n instanceof we)return n.field.canonicalString()+n.op.toString()+pr(n.value);if(ym(n))return n.filters.map((e=>Hl(e))).join(",");{let e=n.filters.map((t=>Hl(t))).join(",");return`${n.op}(${e})`}}function vm(n,e){return n instanceof we?(function(r,i){return i instanceof we&&r.op===i.op&&r.field.isEqual(i.field)&&vt(r.value,i.value)})(n,e):n instanceof lt?(function(r,i){return i instanceof lt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,l)=>s&&vm(a,i.filters[l])),!0):!1})(n,e):void W(19439)}function xm(n){return n instanceof we?(function(t){return`${t.field.canonicalString()} ${t.op} ${pr(t.value)}`})(n):n instanceof lt?(function(t){return t.op.toString()+" {"+t.getFilters().map(xm).join(" ,")+"}"})(n):"Filter"}var Yl=class extends we{constructor(e,t,r){super(e,t,r),this.key=z.fromName(r.referenceValue)}matches(e){let t=z.comparator(e.key,this.key);return this.matchesComparison(t)}},Ql=class extends we{constructor(e,t){super(e,"in",t),this.keys=Em("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Jl=class extends we{constructor(e,t){super(e,"not-in",t),this.keys=Em("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function Em(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>z.fromName(r.referenceValue)))}var Xl=class extends we{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Cd(t)&&Ai(t.arrayValue,this.value)}},Zl=class extends we{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Ai(this.value.arrayValue,t)}},ec=class extends we{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ai(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ai(this.value.arrayValue,t)}},tc=class extends we{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Cd(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Ai(this.value.arrayValue,r)))}};var nc=class{constructor(e,t=null,r=[],i=[],s=null,a=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=l,this.Pe=null}};function pf(n,e=null,t=[],r=[],i=null,s=null,a=null){return new nc(n,e,t,r,i,s,a)}function kd(n){let e=Y(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Hl(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),$o(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>pr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>pr(r))).join(",")),e.Pe=t}return e.Pe}function Pd(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!sE(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!vm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!hf(n.startAt,e.startAt)&&hf(n.endAt,e.endAt)}function rc(n){return z.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var Sn=class{constructor(e,t=null,r=[],i=[],s=null,a="F",l=null,d=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=l,this.endAt=d,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function aE(n,e,t,r,i,s,a,l){return new Sn(n,e,t,r,i,s,a,l)}function Rd(n){return new Sn(n)}function ff(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function wm(n){return n.collectionGroup!==null}function yi(n){let e=Y(n);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new Ce(Je.comparator);return a.filters.forEach((d=>{d.getFlattenedFilters().forEach((u=>{u.isInequality()&&(l=l.add(u.field))}))})),l})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new mr(s,r))})),t.has(Je.keyField().canonicalString())||e.Te.push(new mr(Je.keyField(),r))}return e.Te}function bt(n){let e=Y(n);return e.Ie||(e.Ie=lE(e,yi(n))),e.Ie}function lE(n,e){if(n.limitType==="F")return pf(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new mr(i.field,s)}));let t=n.endAt?new fr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new fr(n.startAt.position,n.startAt.inclusive):null;return pf(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function ic(n,e){let t=n.filters.concat([e]);return new Sn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function sc(n,e,t){return new Sn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Bo(n,e){return Pd(bt(n),bt(e))&&n.limitType===e.limitType}function _m(n){return`${kd(bt(n))}|lt:${n.limitType}`}function nr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>xm(i))).join(", ")}]`),$o(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>pr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>pr(i))).join(",")),`Target(${r})`})(bt(n))}; limitType=${n.limitType})`}function Uo(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):z.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of yi(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,l,d){let u=uf(a,l,d);return a.inclusive?u<=0:u<0})(r.startAt,yi(r),i)||r.endAt&&!(function(a,l,d){let u=uf(a,l,d);return a.inclusive?u>=0:u>0})(r.endAt,yi(r),i))})(n,e)}function cE(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Im(n){return(e,t)=>{let r=!1;for(let i of yi(n)){let s=dE(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function dE(n,e,t){let r=n.field.isKeyField()?z.comparator(e.key,t.key):(function(s,a,l){let d=a.data.field(s),u=l.data.field(s);return d!==null&&u!==null?hr(d,u):W(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return W(19790,{direction:n.dir})}}var Nt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){sn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return lm(this.inner)}size(){return this.innerSize}};var uE=new ye(z.comparator);function Ot(){return uE}var Am=new ye(z.comparator);function gi(...n){let e=Am;for(let t of n)e=e.insert(t.key,t);return e}function Tm(n){let e=Am;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function wn(){return vi()}function Fm(){return vi()}function vi(){return new Nt((n=>n.toString()),((n,e)=>n.isEqual(e)))}var hE=new ye(z.comparator),pE=new Ce(z.comparator);function te(...n){let e=pE;for(let t of n)e=e.add(t);return e}var fE=new Ce(Z);function mE(){return fE}function Dd(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:_i(e)?"-0":e}}function Sm(n){return{integerValue:""+n}}function gE(n,e){return Gx(e)?Sm(e):Dd(n,e)}var gr=class{constructor(){this._=void 0}};function bE(n,e,t){return n instanceof Cn?(function(i,s){let a={fields:{[dm]:{stringValue:cm},[hm]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Td(s)&&(s=Mo(s)),s&&(a.fields[um]=s),{mapValue:a}})(t,e):n instanceof kn?km(n,e):n instanceof Pn?Pm(n,e):(function(i,s){let a=Cm(i,s),l=mf(a)+mf(i.Ee);return Kl(a)&&Kl(i.Ee)?Sm(l):Dd(i.serializer,l)})(n,e)}function yE(n,e,t){return n instanceof kn?km(n,e):n instanceof Pn?Pm(n,e):t}function Cm(n,e){return n instanceof br?(function(r){return Kl(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var Cn=class extends gr{},kn=class extends gr{constructor(e){super(),this.elements=e}};function km(n,e){let t=Rm(e);for(let r of n.elements)t.some((i=>vt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var Pn=class extends gr{constructor(e){super(),this.elements=e}};function Pm(n,e){let t=Rm(e);for(let r of n.elements)t=t.filter((i=>!vt(i,r)));return{arrayValue:{values:t}}}var br=class extends gr{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function mf(n){return me(n.integerValue||n.doubleValue)}function Rm(n){return Cd(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var oc=class{constructor(e,t){this.field=e,this.transform=t}};function vE(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof kn&&i instanceof kn||r instanceof Pn&&i instanceof Pn?cr(r.elements,i.elements,vt):r instanceof br&&i instanceof br?vt(r.Ee,i.Ee):r instanceof Cn&&i instanceof Cn})(n.transform,e.transform)}var ac=class{constructor(e,t){this.version=e,this.transformResults=t}},nt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function no(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var yr=class{};function Dm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new vr(n.key,nt.none()):new Rn(n.key,n.data,nt.none());{let t=n.data,r=Qe.empty(),i=new Ce(Je.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new xt(n.key,r,new tt(i.toArray()),nt.none())}}function xE(n,e,t){n instanceof Rn?(function(i,s,a){let l=i.value.clone(),d=bf(i.fieldTransforms,s,a.transformResults);l.setAll(d),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):n instanceof xt?(function(i,s,a){if(!no(i.precondition,s))return void s.convertToUnknownDocument(a.version);let l=bf(i.fieldTransforms,s,a.transformResults),d=s.data;d.setAll(Nm(i)),d.setAll(l),s.convertToFoundDocument(a.version,d).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function xi(n,e,t,r){return n instanceof Rn?(function(s,a,l,d){if(!no(s.precondition,a))return l;let u=s.value.clone(),m=yf(s.fieldTransforms,d,a);return u.setAll(m),a.convertToFoundDocument(a.version,u).setHasLocalMutations(),null})(n,e,t,r):n instanceof xt?(function(s,a,l,d){if(!no(s.precondition,a))return l;let u=yf(s.fieldTransforms,d,a),m=a.data;return m.setAll(Nm(s)),m.setAll(u),a.convertToFoundDocument(a.version,m).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((p=>p.field)))})(n,e,t,r):(function(s,a,l){return no(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l})(n,e,t)}function EE(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=Cm(r.transform,i||null);s!=null&&(t===null&&(t=Qe.empty()),t.set(r.field,s))}return t||null}function gf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&cr(r,i,((s,a)=>vE(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Rn=class extends yr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},xt=class extends yr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function Nm(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function bf(n,e,t){let r=new Map;le(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,l=e.data.field(s.field);r.set(s.field,yE(a,l,t[i]))}return r}function yf(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,bE(s,a,e))}return r}var vr=class extends yr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},lc=class extends yr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var cc=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&xE(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=xi(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=xi(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Fm();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,l=this.applyToLocalView(a,s.mutatedFields);l=t.has(i.key)?null:l;let d=Dm(a,l);d!==null&&r.set(i.key,d),a.isValidDocument()||a.convertToNoDocument(Q.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),te())}isEqual(e){return this.batchId===e.batchId&&cr(this.mutations,e.mutations,((t,r)=>gf(t,r)))&&cr(this.baseMutations,e.baseMutations,((t,r)=>gf(t,r)))}},dc=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){le(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=(function(){return hE})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};var uc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var hc=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var xe,ie;function wE(n){switch(n){case D.OK:return W(64938);case D.CANCELLED:case D.UNKNOWN:case D.DEADLINE_EXCEEDED:case D.RESOURCE_EXHAUSTED:case D.INTERNAL:case D.UNAVAILABLE:case D.UNAUTHENTICATED:return!1;case D.INVALID_ARGUMENT:case D.NOT_FOUND:case D.ALREADY_EXISTS:case D.PERMISSION_DENIED:case D.FAILED_PRECONDITION:case D.ABORTED:case D.OUT_OF_RANGE:case D.UNIMPLEMENTED:case D.DATA_LOSS:return!0;default:return W(15467,{code:n})}}function Om(n){if(n===void 0)return Pt("GRPC error has no .code"),D.UNKNOWN;switch(n){case xe.OK:return D.OK;case xe.CANCELLED:return D.CANCELLED;case xe.UNKNOWN:return D.UNKNOWN;case xe.DEADLINE_EXCEEDED:return D.DEADLINE_EXCEEDED;case xe.RESOURCE_EXHAUSTED:return D.RESOURCE_EXHAUSTED;case xe.INTERNAL:return D.INTERNAL;case xe.UNAVAILABLE:return D.UNAVAILABLE;case xe.UNAUTHENTICATED:return D.UNAUTHENTICATED;case xe.INVALID_ARGUMENT:return D.INVALID_ARGUMENT;case xe.NOT_FOUND:return D.NOT_FOUND;case xe.ALREADY_EXISTS:return D.ALREADY_EXISTS;case xe.PERMISSION_DENIED:return D.PERMISSION_DENIED;case xe.FAILED_PRECONDITION:return D.FAILED_PRECONDITION;case xe.ABORTED:return D.ABORTED;case xe.OUT_OF_RANGE:return D.OUT_OF_RANGE;case xe.UNIMPLEMENTED:return D.UNIMPLEMENTED;case xe.DATA_LOSS:return D.DATA_LOSS;default:return W(39323,{code:n})}}(ie=xe||(xe={}))[ie.OK=0]="OK",ie[ie.CANCELLED=1]="CANCELLED",ie[ie.UNKNOWN=2]="UNKNOWN",ie[ie.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ie[ie.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ie[ie.NOT_FOUND=5]="NOT_FOUND",ie[ie.ALREADY_EXISTS=6]="ALREADY_EXISTS",ie[ie.PERMISSION_DENIED=7]="PERMISSION_DENIED",ie[ie.UNAUTHENTICATED=16]="UNAUTHENTICATED",ie[ie.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ie[ie.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ie[ie.ABORTED=10]="ABORTED",ie[ie.OUT_OF_RANGE=11]="OUT_OF_RANGE",ie[ie.UNIMPLEMENTED=12]="UNIMPLEMENTED",ie[ie.INTERNAL=13]="INTERNAL",ie[ie.UNAVAILABLE=14]="UNAVAILABLE",ie[ie.DATA_LOSS=15]="DATA_LOSS";var vf=null;var _E=new Ft([4294967295,4294967295],0);function xf(n){let e=Gf().encode(n),t=new Al;return t.update(e),new Uint8Array(t.digest())}function Ef(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Ft([t,r],0),new Ft([i,s],0)]}var pc=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new _n(`Invalid padding: ${t}`);if(r<0)throw new _n(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new _n(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new _n(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Ft.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(Ft.fromNumber(r)));return i.compare(_E)===1&&(i=new Ft([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=xf(e),[r,i]=Ef(t);for(let s=0;s<this.hashCount;s++){let a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((l=>a.insert(l))),a}insert(e){if(this.fe===0)return;let t=xf(e),[r,i]=Ef(t);for(let s=0;s<this.hashCount;s++){let a=this.pe(r,i,s);this.we(a)}}we(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},_n=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var ho=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,Ti.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(Q.min(),i,new ye(Z),Ot(),te())}},Ti=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,te(),te(),te())}};var or=class{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}},po=class{constructor(e,t){this.targetId=e,this.De=t}},fo=class{constructor(e,t,r=Be.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},mo=class{constructor(){this.ve=0,this.Ce=wf(),this.Fe=Be.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=te(),t=te(),r=te();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:W(38017,{changeType:s})}})),new Ti(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=wf()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,le(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},fc=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=Ot(),this.je=Xs(),this.Je=Xs(),this.He=new ye(Z)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:W(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){let t=e.targetId,r=e.De.count,i=this.st(t);if(i){let s=i.target;if(rc(s))if(r===0){let a=new z(s.path);this.Xe(t,a,at.newNoDocument(a,Q.min()))}else le(r===1,20013,{expectedCount:r});else{let a=this.ot(t);if(a!==r){let l=this._t(e),d=l?this.ut(l,e,a):1;if(d!==0){this.rt(t);let u=d===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,u)}vf?.ct((function(m,p,b,E,_){var F,R,M,L,j,H;let ce={localCacheCount:m,existenceFilterCount:p.count,databaseId:b.database,projectId:b.projectId},J=p.unchangedNames;return J&&(ce.bloomFilter={applied:_===0,hashCount:(F=J?.hashCount)!==null&&F!==void 0?F:0,bitmapLength:(L=(M=(R=J?.bits)===null||R===void 0?void 0:R.bitmap)===null||M===void 0?void 0:M.length)!==null&&L!==void 0?L:0,padding:(H=(j=J?.bits)===null||j===void 0?void 0:j.padding)!==null&&H!==void 0?H:0,mightContain:T=>{var x;return(x=E?.mightContain(T))!==null&&x!==void 0&&x}}),ce})(a,e.De,this.We.lt(),l,d))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,l;try{a=Dt(r).toUint8Array()}catch(d){if(d instanceof ao)return en("Decoding the base64 bloom filter in existence filter failed ("+d.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw d}try{l=new pc(a,i,s)}catch(d){return en(d instanceof _n?"BloomFilter error: ":"Applying bloom filter failed: ",d),null}return l.fe===0?null:l}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){let r=this.We.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.We.lt(),l=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,s,null),i++)})),i}Pt(e){let t=new Map;this.Ge.forEach(((s,a)=>{let l=this.st(a);if(l){if(s.current&&rc(l.target)){let d=new z(l.target.path);this.Tt(d).has(a)||this.It(a,d)||this.Xe(a,d,at.newNoDocument(d,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=te();this.Je.forEach(((s,a)=>{let l=!0;a.forEachWhile((d=>{let u=this.st(d);return!u||u.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));let i=new ho(e,t,this.He,this.ze,r);return this.ze=Ot(),this.je=Xs(),this.Je=Xs(),this.He=new ye(Z),i}Ze(e,t){if(!this.nt(e))return;let r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new mo,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ce(Z),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ce(Z),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new mo),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Xs(){return new ye(z.comparator)}function wf(){return new ye(z.comparator)}var IE={asc:"ASCENDING",desc:"DESCENDING"},AE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},TE={and:"AND",or:"OR"},mc=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function gc(n,e){return n.useProto3Json||$o(e)?e:{value:e}}function go(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Vm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function FE(n,e){return go(n,e.toTimestamp())}function yt(n){return le(!!n,49232),Q.fromTimestamp((function(t){let r=Rt(t);return new Ie(r.seconds,r.nanos)})(n))}function Nd(n,e){return bc(n,e).canonicalString()}function bc(n,e){let t=(function(i){return new ge(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Lm(n){let e=ge.fromString(n);return le(jm(e),10190,{key:e.toString()}),e}function yc(n,e){return Nd(n.databaseId,e.path)}function Pl(n,e){let t=Lm(e);if(t.get(1)!==n.databaseId.projectId)throw new $(D.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new $(D.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new z(Mm(t))}function $m(n,e){return Nd(n.databaseId,e)}function SE(n){let e=Lm(n);return e.length===4?ge.emptyPath():Mm(e)}function vc(n){return new ge(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Mm(n){return le(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function _f(n,e,t){return{name:yc(n,e),fields:t.value.mapValue.fields}}function CE(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:W(39313,{state:u})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(u,m){return u.useProto3Json?(le(m===void 0||typeof m=="string",58123),Be.fromBase64String(m||"")):(le(m===void 0||m instanceof Buffer||m instanceof Uint8Array,16193),Be.fromUint8Array(m||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,l=a&&(function(u){let m=u.code===void 0?D.UNKNOWN:Om(u.code);return new $(m,u.message||"")})(a);t=new fo(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Pl(n,r.document.name),s=yt(r.document.updateTime),a=r.document.createTime?yt(r.document.createTime):Q.min(),l=new Qe({mapValue:{fields:r.document.fields}}),d=at.newFoundDocument(i,s,a,l),u=r.targetIds||[],m=r.removedTargetIds||[];t=new or(u,m,d.key,d)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Pl(n,r.document),s=r.readTime?yt(r.readTime):Q.min(),a=at.newNoDocument(i,s),l=r.removedTargetIds||[];t=new or([],l,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Pl(n,r.document),s=r.removedTargetIds||[];t=new or([],s,i,null)}else{if(!("filter"in e))return W(11601,{At:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new hc(i,s),l=r.targetId;t=new po(l,a)}}return t}function kE(n,e){let t;if(e instanceof Rn)t={update:_f(n,e.key,e.value)};else if(e instanceof vr)t={delete:yc(n,e.key)};else if(e instanceof xt)t={update:_f(n,e.key,e.data),updateMask:ME(e.fieldMask)};else{if(!(e instanceof lc))return W(16599,{Rt:e.type});t={verify:yc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let l=a.transform;if(l instanceof Cn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof kn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Pn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof br)return{fieldPath:a.field.canonicalString(),increment:l.Ee};throw W(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:FE(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:W(27497)})(n,e.precondition)),t}function PE(n,e){return n&&n.length>0?(le(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?yt(i.updateTime):yt(s);return a.isEqual(Q.min())&&(a=yt(s)),new ac(a,i.transformResults||[])})(t,e)))):[]}function RE(n,e){return{documents:[$m(n,e.path)]}}function DE(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=$m(n,i);let s=(function(u){if(u.length!==0)return Um(lt.create(u,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(u){if(u.length!==0)return u.map((m=>(function(b){return{field:rr(b.field),direction:VE(b.dir)}})(m)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let l=gc(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{Vt:t,parent:i}}function NE(n){let e=SE(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){le(r===1,65062);let m=t.from[0];m.allDescendants?i=m.collectionId:e=e.child(m.collectionId)}let s=[];t.where&&(s=(function(p){let b=Bm(p);return b instanceof lt&&ym(b)?b.getFilters():[b]})(t.where));let a=[];t.orderBy&&(a=(function(p){return p.map((b=>(function(_){return new mr(ir(_.field),(function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(_.direction))})(b)))})(t.orderBy));let l=null;t.limit&&(l=(function(p){let b;return b=typeof p=="object"?p.value:p,$o(b)?null:b})(t.limit));let d=null;t.startAt&&(d=(function(p){let b=!!p.before,E=p.values||[];return new fr(E,b)})(t.startAt));let u=null;return t.endAt&&(u=(function(p){let b=!p.before,E=p.values||[];return new fr(E,b)})(t.endAt)),aE(e,i,a,s,l,"F",d,u)}function OE(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return W(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Bm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=ir(t.unaryFilter.field);return we.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=ir(t.unaryFilter.field);return we.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=ir(t.unaryFilter.field);return we.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=ir(t.unaryFilter.field);return we.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return W(61313);default:return W(60726)}})(n):n.fieldFilter!==void 0?(function(t){return we.create(ir(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return W(58110);default:return W(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return lt.create(t.compositeFilter.filters.map((r=>Bm(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return W(1026)}})(t.compositeFilter.op))})(n):W(30097,{filter:n})}function VE(n){return IE[n]}function LE(n){return AE[n]}function $E(n){return TE[n]}function rr(n){return{fieldPath:n.canonicalString()}}function ir(n){return Je.fromServerFormat(n.fieldPath)}function Um(n){return n instanceof we?(function(t){if(t.op==="=="){if(df(t.value))return{unaryFilter:{field:rr(t.field),op:"IS_NAN"}};if(cf(t.value))return{unaryFilter:{field:rr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(df(t.value))return{unaryFilter:{field:rr(t.field),op:"IS_NOT_NAN"}};if(cf(t.value))return{unaryFilter:{field:rr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:rr(t.field),op:LE(t.op),value:t.value}}})(n):n instanceof lt?(function(t){let r=t.getFilters().map((i=>Um(i)));return r.length===1?r[0]:{compositeFilter:{op:$E(t.op),filters:r}}})(n):W(54877,{filter:n})}function ME(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function jm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Fi=class n{constructor(e,t,r,i,s=Q.min(),a=Q.min(),l=Be.EMPTY_BYTE_STRING,d=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=d}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var xc=class{constructor(e){this.gt=e}};function BE(n){let e=NE({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?sc(e,e.limit,"L"):e}var bo=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(me(e.integerValue));else if("doubleValue"in e){let r=me(e.doubleValue);isNaN(r)?this.Ct(t,13):(this.Ct(t,15),_i(r)?t.Ft(0):t.Ft(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ct(t,20),typeof r=="string"&&(r=Rt(r)),t.Mt(`${r.seconds||""}`),t.Ft(r.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Dt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ct(t,45),t.Ft(r.latitude||0),t.Ft(r.longitude||0)}else"mapValue"in e?mm(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):fm(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):W(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let r=e.fields||{};this.Ct(t,55);for(let i of Object.keys(r))this.xt(i,t),this.Dt(r[i],t)}Lt(e,t){var r,i;let s=e.fields||{};this.Ct(t,53);let a=ur,l=((i=(r=s[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(me(l)),this.xt(a,t),this.Dt(s[a],t)}qt(e,t){let r=e.values||[];this.Ct(t,50);for(let i of r)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),z.fromName(e).path.forEach((r=>{this.Ct(t,60),this.$t(r,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};bo.Ut=new bo;var Ec=class{constructor(){this.Dn=new wc}addToCollectionParentIndex(e,t){return this.Dn.add(t),N.resolve()}getCollectionParents(e,t){return N.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return N.resolve()}deleteFieldIndex(e,t){return N.resolve()}deleteAllFieldIndexes(e){return N.resolve()}createTargetIndexes(e,t){return N.resolve()}getDocumentsMatchingTarget(e,t){return N.resolve(null)}getIndexType(e,t){return N.resolve(0)}getFieldIndexes(e,t){return N.resolve([])}getNextCollectionGroupToUpdate(e){return N.resolve(null)}getMinOffset(e,t){return N.resolve(Fn.min())}getMinOffsetFromCollectionGroup(e,t){return N.resolve(Fn.min())}updateCollectionGroup(e,t,r){return N.resolve()}updateIndexEntries(e,t){return N.resolve()}},wc=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Ce(ge.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Ce(ge.comparator)).toArray()}};var GI=new Uint8Array(0);var If={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},qm=41943040,et=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};et.DEFAULT_COLLECTION_PERCENTILE=10,et.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,et.DEFAULT=new et(qm,et.DEFAULT_COLLECTION_PERCENTILE,et.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),et.DISABLED=new et(-1,0,0);var Si=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var Af="LruGarbageCollector",UE=1048576;function Tf([n,e],[t,r]){let i=Z(n,t);return i===0?Z(e,r):i}var _c=class{constructor(e){this.Tr=e,this.buffer=new Ce(Tf),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();Tf(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Ic=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){B(Af,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Fr(t)?B(Af,"Ignoring IndexedDB error during garbage collection: ",t):await Tr(t)}await this.Rr(3e5)}))}},Ac=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return N.resolve(dr.ue);let r=new _c(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),N.resolve(If)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),If):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,l,d,u,m=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((p=>(p>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),i=this.params.maximumSequenceNumbersToCollect):i=p,a=Date.now(),this.nthSequenceNumber(e,i)))).next((p=>(r=p,l=Date.now(),this.removeTargets(e,r,t)))).next((p=>(s=p,d=Date.now(),this.removeOrphanedDocuments(e,r)))).next((p=>(u=Date.now(),tr()<=ee.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-m}ms
	Determined least recently used ${i} in `+(l-a)+`ms
	Removed ${s} targets in `+(d-l)+`ms
	Removed ${p} documents in `+(u-d)+`ms
Total Duration: ${u-m}ms`),N.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:p}))))}};function jE(n,e){return new Ac(n,e)}var Tc=class{constructor(){this.changes=new Nt((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,at.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?N.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Fc=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Sc=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&xi(r.mutation,i,tt.empty(),Ie.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,te()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=te()){let i=wn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=gi();return s.forEach(((l,d)=>{a=a.insert(l,d.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=wn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,te())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,l)=>{t.set(a,l)}))}))}computeViews(e,t,r,i){let s=Ot(),a=vi(),l=(function(){return vi()})();return t.forEach(((d,u)=>{let m=r.get(u.key);i.has(u.key)&&(m===void 0||m.mutation instanceof xt)?s=s.insert(u.key,u):m!==void 0?(a.set(u.key,m.mutation.getFieldMask()),xi(m.mutation,u,m.mutation.getFieldMask(),Ie.now())):a.set(u.key,tt.empty())})),this.recalculateAndSaveOverlays(e,s).next((d=>(d.forEach(((u,m)=>a.set(u,m))),t.forEach(((u,m)=>{var p;return l.set(u,new Fc(m,(p=a.get(u))!==null&&p!==void 0?p:null))})),l)))}recalculateAndSaveOverlays(e,t){let r=vi(),i=new ye(((a,l)=>a-l)),s=te();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let l of a)l.keys().forEach((d=>{let u=t.get(d);if(u===null)return;let m=r.get(d)||tt.empty();m=l.applyToLocalView(u,m),r.set(d,m);let p=(i.get(l.batchId)||te()).add(d);i=i.insert(l.batchId,p)}))})).next((()=>{let a=[],l=i.getReverseIterator();for(;l.hasNext();){let d=l.getNext(),u=d.key,m=d.value,p=Fm();m.forEach((b=>{if(!s.has(b)){let E=Dm(t.get(b),r.get(b));E!==null&&p.set(b,E),s=s.add(b)}})),a.push(this.documentOverlayCache.saveOverlays(e,u,p))}return N.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return z.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):wm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):N.resolve(wn()),l=wi,d=s;return a.next((u=>N.forEach(u,((m,p)=>(l<p.largestBatchId&&(l=p.largestBatchId),s.get(m)?N.resolve():this.remoteDocumentCache.getEntry(e,m).next((b=>{d=d.insert(m,b)}))))).next((()=>this.populateOverlays(e,u,s))).next((()=>this.computeViews(e,d,u,te()))).next((m=>({batchId:l,changes:Tm(m)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new z(t)).next((r=>{let i=gi();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=gi();return this.indexManager.getCollectionParents(e,s).next((l=>N.forEach(l,(d=>{let u=(function(p,b){return new Sn(b,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)})(t,d.child(s));return this.getDocumentsMatchingCollectionQuery(e,u,r,i).next((m=>{m.forEach(((p,b)=>{a=a.insert(p,b)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((d,u)=>{let m=u.getKey();a.get(m)===null&&(a=a.insert(m,at.newInvalidDocument(m)))}));let l=gi();return a.forEach(((d,u)=>{let m=s.get(d);m!==void 0&&xi(m.mutation,u,tt.empty(),Ie.now()),Uo(t,u)&&(l=l.insert(d,u))})),l}))}};var Cc=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return N.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:yt(i.createTime)}})(t)),N.resolve()}getNamedQuery(e,t){return N.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:BE(i.bundledQuery),readTime:yt(i.readTime)}})(t)),N.resolve()}};var kc=class{constructor(){this.overlays=new ye(z.comparator),this.kr=new Map}getOverlay(e,t){return N.resolve(this.overlays.get(t))}getOverlays(e,t){let r=wn();return N.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),N.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),N.resolve()}getOverlaysForCollection(e,t,r){let i=wn(),s=t.length+1,a=new z(t.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){let d=l.getNext().value,u=d.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===s&&d.largestBatchId>r&&i.set(d.getKey(),d)}return N.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new ye(((u,m)=>u-m)),a=this.overlays.getIterator();for(;a.hasNext();){let u=a.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>r){let m=s.get(u.largestBatchId);m===null&&(m=wn(),s=s.insert(u.largestBatchId,m)),m.set(u.getKey(),u)}}let l=wn(),d=s.getIterator();for(;d.hasNext()&&(d.getNext().value.forEach(((u,m)=>l.set(u,m))),!(l.size()>=i)););return N.resolve(l)}wt(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new uc(t,r));let s=this.kr.get(t);s===void 0&&(s=te(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}};var Pc=class{constructor(){this.sessionToken=Be.EMPTY_BYTE_STRING}getSessionToken(e){return N.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,N.resolve()}};var Ci=class{constructor(){this.qr=new Ce(Ee.Qr),this.$r=new Ce(Ee.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let r=new Ee(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new Ee(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){let t=new z(new ge([])),r=new Ee(t,e),i=new Ee(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new z(new ge([])),r=new Ee(t,e),i=new Ee(t,e+1),s=te();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Ee(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Ee=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return z.comparator(e.key,t.key)||Z(e.Hr,t.Hr)}static Ur(e,t){return Z(e.Hr,t.Hr)||z.comparator(e.key,t.key)}};var Rc=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ce(Ee.Qr)}checkEmpty(e){return N.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new cc(s,t,r,i);this.mutationQueue.push(a);for(let l of i)this.Yr=this.Yr.add(new Ee(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return N.resolve(a)}lookupMutationBatch(e,t){return N.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.Xr(r),s=i<0?0:i;return N.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return N.resolve(this.mutationQueue.length===0?Ad:this.er-1)}getAllMutationBatches(e){return N.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Ee(t,0),i=new Ee(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{let l=this.Zr(a.Hr);s.push(l)})),N.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ce(Z);return t.forEach((i=>{let s=new Ee(i,0),a=new Ee(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(l=>{r=r.add(l.Hr)}))})),N.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;z.isDocumentKey(s)||(s=s.child(""));let a=new Ee(new z(s),0),l=new Ce(Z);return this.Yr.forEachWhile((d=>{let u=d.key.path;return!!r.isPrefixOf(u)&&(u.length===i&&(l=l.add(d.Hr)),!0)}),a),N.resolve(this.ei(l))}ei(e){let t=[];return e.forEach((r=>{let i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){le(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return N.forEach(t.mutations,(i=>{let s=new Ee(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){let r=new Ee(t,0),i=this.Yr.firstAfterOrEqual(r);return N.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,N.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Dc=class{constructor(e){this.ni=e,this.docs=(function(){return new ye(z.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return N.resolve(r?r.document.mutableCopy():at.newInvalidDocument(t))}getEntries(e,t){let r=Ot();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():at.newInvalidDocument(i))})),N.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=Ot(),a=t.path,l=new z(a.child("__id-9223372036854775808__")),d=this.docs.getIteratorFrom(l);for(;d.hasNext();){let{key:u,value:{document:m}}=d.getNext();if(!a.isPrefixOf(u.path))break;u.path.length>a.length+1||jx(Ux(m),r)<=0||(i.has(m.key)||Uo(t,m))&&(s=s.insert(m.key,m.mutableCopy()))}return N.resolve(s)}getAllFromCollectionGroup(e,t,r,i){W(9500)}ri(e,t){return N.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new Nc(this)}getSize(e){return N.resolve(this.size)}},Nc=class extends Tc{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),N.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Oc=class{constructor(e){this.persistence=e,this.ii=new Nt((t=>kd(t)),Pd),this.lastRemoteSnapshotVersion=Q.min(),this.highestTargetId=0,this.si=0,this.oi=new Ci,this.targetCount=0,this._i=Si.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),N.resolve()}getLastRemoteSnapshotVersion(e){return N.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return N.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),N.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),N.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new Si(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,N.resolve()}updateTargetData(e,t){return this.hr(t),N.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,N.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.ii.forEach(((a,l)=>{l.sequenceNumber<=t&&r.get(l.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),N.waitFor(s).next((()=>i))}getTargetCount(e){return N.resolve(this.targetCount)}getTargetData(e,t){let r=this.ii.get(t)||null;return N.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),N.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),N.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),N.resolve()}getMatchingKeysForTargetId(e,t){let r=this.oi.Jr(t);return N.resolve(r)}containsKey(e,t){return N.resolve(this.oi.containsKey(t))}};var yo=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new dr(0),this.ci=!1,this.ci=!0,this.li=new Pc,this.referenceDelegate=e(this),this.hi=new Oc(this),this.indexManager=new Ec,this.remoteDocumentCache=(function(i){return new Dc(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new xc(t),this.Ti=new Cc(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new kc,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new Rc(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){B("MemoryPersistence","Starting transaction:",e);let i=new Vc(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return N.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}},Vc=class extends zl{constructor(e){super(),this.currentSequenceNumber=e}},Lc=class n{constructor(e){this.persistence=e,this.Ai=new Ci,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw W(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),N.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),N.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),N.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return N.forEach(this.mi,(r=>{let i=z.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,Q.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return N.or([()=>N.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},vo=class n{constructor(e,t){this.persistence=e,this.gi=new Nt((r=>Wx(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=jE(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return N.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return N.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?N.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((l=>{l||(r++,s.removeEntry(a,Q.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),N.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),N.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),N.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),N.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=eo(e.data.value)),t}Sr(e,t,r){return N.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return N.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var $c=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=te(),i=te();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};var Mc=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Bc=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return Ch()?8:zx(Te())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new Mc;return this.ws(e,t,a).next((l=>{if(s.result=l,this.Rs)return this.Ss(e,t,a,l.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(tr()<=ee.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",nr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),N.resolve()):(tr()<=ee.DEBUG&&B("QueryEngine","Query:",nr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(tr()<=ee.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",nr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,bt(t))):N.resolve())}ps(e,t){if(ff(t))return N.resolve(null);let r=bt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=sc(t,null,"F"),r=bt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=te(...s);return this.gs.getDocuments(e,a).next((l=>this.indexManager.getMinOffset(e,r).next((d=>{let u=this.bs(t,l);return this.Ds(t,u,a,d.readTime)?this.ps(e,sc(t,null,"F")):this.vs(e,u,t,d)}))))})))))}ys(e,t,r,i){return ff(t)||i.isEqual(Q.min())?N.resolve(null):this.gs.getDocuments(e,r).next((s=>{let a=this.bs(t,s);return this.Ds(t,a,r,i)?N.resolve(null):(tr()<=ee.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),nr(t)),this.vs(e,a,t,Bx(i,wi)).next((l=>l)))}))}bs(e,t){let r=new Ce(Im(e));return t.forEach(((i,s)=>{Uo(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return tr()<=ee.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",nr(t)),this.gs.getDocumentsMatchingQuery(e,t,Fn.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};var Od="LocalStore",qE=3e8,Uc=class{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new ye(Z),this.Ms=new Nt((s=>kd(s)),Pd),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Sc(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function zE(n,e,t,r){return new Uc(n,e,t,r)}async function zm(n,e){let t=Y(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],l=[],d=te();for(let u of i){a.push(u.batchId);for(let m of u.mutations)d=d.add(m.key)}for(let u of s){l.push(u.batchId);for(let m of u.mutations)d=d.add(m.key)}return t.localDocuments.getDocuments(r,d).next((u=>({Bs:u,removedBatchIds:a,addedBatchIds:l})))}))}))}function GE(n,e){let t=Y(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return(function(l,d,u,m){let p=u.batch,b=p.keys(),E=N.resolve();return b.forEach((_=>{E=E.next((()=>m.getEntry(d,_))).next((F=>{let R=u.docVersions.get(_);le(R!==null,48541),F.version.compareTo(R)<0&&(p.applyToRemoteDocument(F,u),F.isValidDocument()&&(F.setReadTime(u.commitVersion),m.addEntry(F)))}))})),E.next((()=>l.mutationQueue.removeMutationBatch(d,p)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(l){let d=te();for(let u=0;u<l.mutationResults.length;++u)l.mutationResults[u].transformResults.length>0&&(d=d.add(l.batch.mutations[u].key));return d})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function Gm(n){let e=Y(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function WE(n,e){let t=Y(n),r=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let l=[];e.targetChanges.forEach(((m,p)=>{let b=i.get(p);if(!b)return;l.push(t.hi.removeMatchingKeys(s,m.removedDocuments,p).next((()=>t.hi.addMatchingKeys(s,m.addedDocuments,p))));let E=b.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(p)!==null?E=E.withResumeToken(Be.EMPTY_BYTE_STRING,Q.min()).withLastLimboFreeSnapshotVersion(Q.min()):m.resumeToken.approximateByteSize()>0&&(E=E.withResumeToken(m.resumeToken,r)),i=i.insert(p,E),(function(F,R,M){return F.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-F.snapshotVersion.toMicroseconds()>=qE?!0:M.addedDocuments.size+M.modifiedDocuments.size+M.removedDocuments.size>0})(b,E,m)&&l.push(t.hi.updateTargetData(s,E))}));let d=Ot(),u=te();if(e.documentUpdates.forEach((m=>{e.resolvedLimboDocuments.has(m)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(s,m))})),l.push(KE(s,a,e.documentUpdates).next((m=>{d=m.Ls,u=m.ks}))),!r.isEqual(Q.min())){let m=t.hi.getLastRemoteSnapshotVersion(s).next((p=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));l.push(m)}return N.waitFor(l).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,d,u))).next((()=>d))})).then((s=>(t.Fs=i,s)))}function KE(n,e,t){let r=te(),i=te();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=Ot();return t.forEach(((l,d)=>{let u=s.get(l);d.isFoundDocument()!==u.isFoundDocument()&&(i=i.add(l)),d.isNoDocument()&&d.version.isEqual(Q.min())?(e.removeEntry(l,d.readTime),a=a.insert(l,d)):!u.isValidDocument()||d.version.compareTo(u.version)>0||d.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(d),a=a.insert(l,d)):B(Od,"Ignoring outdated watch update for ",l,". Current version:",u.version," Watch version:",d.version)})),{Ls:a,ks:i}}))}function HE(n,e){let t=Y(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=Ad),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function YE(n,e){let t=Y(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,N.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new Fi(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function jc(n,e,t){let r=Y(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!Fr(a))throw a;B(Od,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function Ff(n,e,t){let r=Y(n),i=Q.min(),s=te();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(d,u,m){let p=Y(d),b=p.Ms.get(m);return b!==void 0?N.resolve(p.Fs.get(b)):p.hi.getTargetData(u,m)})(r,a,bt(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next((d=>{s=d}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:Q.min(),t?s:te()))).next((l=>(QE(r,cE(e),l),{documents:l,qs:s})))))}function QE(n,e,t){let r=n.xs.get(e)||Q.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}var xo=class{constructor(){this.activeTargetIds=mE()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var qc=class{constructor(){this.Fo=new xo,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new xo,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var zc=class{xo(e){}shutdown(){}};var Sf="ConnectivityMonitor",Eo=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){B(Sf,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){B(Sf,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Zs=null;function Gc(){return Zs===null?Zs=(function(){return 268435456+Math.round(2147483648*Math.random())})():Zs++,"0x"+Zs.toString(16)}var Rl="RestConnection",JE={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Wc=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===lo?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){let a=Gc(),l=this.Go(e,t.toUriEncodedString());B(Rl,`Sending RPC '${e}' ${a}:`,l,r);let d={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(d,i,s);let{host:u}=new URL(l),m=Ut(u);return this.jo(e,l,d,r,m).then((p=>(B(Rl,`Received RPC '${e}' ${a}: `,p),p)),(p=>{throw en(Rl,`RPC '${e}' ${a} failed with error: `,p,"url: ",l,"request:",r),p}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ar})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){let r=JE[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}};var Kc=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var Me="WebChannelConnection",Hc=class extends Wc{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){let a=Gc();return new Promise(((l,d)=>{let u=new Tl;u.setWithCredentials(!0),u.listenOnce(Fl.COMPLETE,(()=>{try{switch(u.getLastErrorCode()){case mi.NO_ERROR:let p=u.getResponseJson();B(Me,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(p)),l(p);break;case mi.TIMEOUT:B(Me,`RPC '${e}' ${a} timed out`),d(new $(D.DEADLINE_EXCEEDED,"Request time out"));break;case mi.HTTP_ERROR:let b=u.getStatus();if(B(Me,`RPC '${e}' ${a} failed with status:`,b,"response text:",u.getResponseText()),b>0){let E=u.getResponseJson();Array.isArray(E)&&(E=E[0]);let _=E?.error;if(_&&_.status&&_.message){let F=(function(M){let L=M.toLowerCase().replace(/_/g,"-");return Object.values(D).indexOf(L)>=0?L:D.UNKNOWN})(_.status);d(new $(F,_.message))}else d(new $(D.UNKNOWN,"Server responded with status "+u.getStatus()))}else d(new $(D.UNAVAILABLE,"Connection failed."));break;default:W(9055,{c_:e,streamId:a,l_:u.getLastErrorCode(),h_:u.getLastError()})}}finally{B(Me,`RPC '${e}' ${a} completed.`)}}));let m=JSON.stringify(i);B(Me,`RPC '${e}' ${a} sending request:`,i),u.send(t,"POST",m,r,15)}))}P_(e,t,r){let i=Gc(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=kl(),l=Cl(),d={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(d.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(d.useFetchStreams=!0),this.zo(d.initMessageHeaders,t,r),d.encodeInitMessageHeaders=!0;let m=s.join("");B(Me,`Creating RPC '${e}' stream ${i}: ${m}`,d);let p=a.createWebChannel(m,d);this.T_(p);let b=!1,E=!1,_=new Kc({Ho:R=>{E?B(Me,`Not sending because RPC '${e}' stream ${i} is closed:`,R):(b||(B(Me,`Opening RPC '${e}' stream ${i} transport.`),p.open(),b=!0),B(Me,`RPC '${e}' stream ${i} sending:`,R),p.send(R))},Yo:()=>p.close()}),F=(R,M,L)=>{R.listen(M,(j=>{try{L(j)}catch(H){setTimeout((()=>{throw H}),0)}}))};return F(p,er.EventType.OPEN,(()=>{E||(B(Me,`RPC '${e}' stream ${i} transport opened.`),_.s_())})),F(p,er.EventType.CLOSE,(()=>{E||(E=!0,B(Me,`RPC '${e}' stream ${i} transport closed`),_.__(),this.I_(p))})),F(p,er.EventType.ERROR,(R=>{E||(E=!0,en(Me,`RPC '${e}' stream ${i} transport errored. Name:`,R.name,"Message:",R.message),_.__(new $(D.UNAVAILABLE,"The operation could not be completed")))})),F(p,er.EventType.MESSAGE,(R=>{var M;if(!E){let L=R.data[0];le(!!L,16349);let j=L,H=j?.error||((M=j[0])===null||M===void 0?void 0:M.error);if(H){B(Me,`RPC '${e}' stream ${i} received error:`,H);let ce=H.status,J=(function(y){let I=xe[y];if(I!==void 0)return Om(I)})(ce),T=H.message;J===void 0&&(J=D.INTERNAL,T="Unknown error status: "+ce+" with message "+H.message),E=!0,_.__(new $(J,T)),p.close()}else B(Me,`RPC '${e}' stream ${i} received:`,L),_.a_(L)}})),F(l,Sl.STAT_EVENT,(R=>{R.stat===Qs.PROXY?B(Me,`RPC '${e}' stream ${i} detected buffering proxy`):R.stat===Qs.NOPROXY&&B(Me,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{_.o_()}),0),_}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function Dl(){return typeof document<"u"?document:null}function jo(n){return new mc(n,!0)}var wo=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&B("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var Cf="PersistentStream",_o=class{constructor(e,t,r,i,s,a,l,d){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=d,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new wo(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===D.RESOURCE_EXHAUSTED?(Pt(t.toString()),Pt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===D.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{let i=new $(D.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){let r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return B(Cf,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(B(Cf,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Yc=class extends _o{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=CE(this.serializer,e),r=(function(s){if(!("targetChange"in s))return Q.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?Q.min():a.readTime?yt(a.readTime):Q.min()})(e);return this.listener.J_(t,r)}H_(e){let t={};t.database=vc(this.serializer),t.addTarget=(function(s,a){let l,d=a.target;if(l=rc(d)?{documents:RE(s,d)}:{query:DE(s,d).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=Vm(s,a.resumeToken);let u=gc(s,a.expectedCount);u!==null&&(l.expectedCount=u)}else if(a.snapshotVersion.compareTo(Q.min())>0){l.readTime=go(s,a.snapshotVersion.toTimestamp());let u=gc(s,a.expectedCount);u!==null&&(l.expectedCount=u)}return l})(this.serializer,e);let r=OE(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){let t={};t.database=vc(this.serializer),t.removeTarget=e,this.k_(t)}},Qc=class extends _o{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return le(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,le(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){le(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=PE(e.writeResults,e.commitTime),r=yt(e.commitTime);return this.listener.ta(r,t)}na(){let e={};e.database=vc(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>kE(this.serializer,r)))};this.k_(t)}};var Jc=class{},Xc=class extends Jc{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new $(D.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,bc(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new $(D.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,l])=>this.connection.Jo(e,bc(t,r),i,a,l,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new $(D.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},Zc=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Pt(t),this._a=!1):B("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var Dn="RemoteStore",ed=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{On(this)&&(B(Dn,"Restarting streams for network reachability change."),await(async function(d){let u=Y(d);u.Ia.add(4),await Di(u),u.Aa.set("Unknown"),u.Ia.delete(4),await qo(u)})(this))}))})),this.Aa=new Zc(r,i)}};async function qo(n){if(On(n))for(let e of n.da)await e(!0)}async function Di(n){for(let e of n.da)await e(!1)}function Wm(n,e){let t=Y(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Md(t)?$d(t):Sr(t).x_()&&Ld(t,e))}function Vd(n,e){let t=Y(n),r=Sr(t);t.Ta.delete(e),r.x_()&&Km(t,e),t.Ta.size===0&&(r.x_()?r.B_():On(t)&&t.Aa.set("Unknown"))}function Ld(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Q.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Sr(n).H_(e)}function Km(n,e){n.Ra.$e(e),Sr(n).Y_(e)}function $d(n){n.Ra=new fc({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),Sr(n).start(),n.Aa.aa()}function Md(n){return On(n)&&!Sr(n).M_()&&n.Ta.size>0}function On(n){return Y(n).Ia.size===0}function Hm(n){n.Ra=void 0}async function XE(n){n.Aa.set("Online")}async function ZE(n){n.Ta.forEach(((e,t)=>{Ld(n,e)}))}async function ew(n,e){Hm(n),Md(n)?(n.Aa.la(e),$d(n)):n.Aa.set("Unknown")}async function tw(n,e,t){if(n.Aa.set("Online"),e instanceof fo&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let l of s.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))})(n,e)}catch(r){B(Dn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Io(n,r)}else if(e instanceof or?n.Ra.Ye(e):e instanceof po?n.Ra.it(e):n.Ra.et(e),!t.isEqual(Q.min()))try{let r=await Gm(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let l=s.Ra.Pt(a);return l.targetChanges.forEach(((d,u)=>{if(d.resumeToken.approximateByteSize()>0){let m=s.Ta.get(u);m&&s.Ta.set(u,m.withResumeToken(d.resumeToken,a))}})),l.targetMismatches.forEach(((d,u)=>{let m=s.Ta.get(d);if(!m)return;s.Ta.set(d,m.withResumeToken(Be.EMPTY_BYTE_STRING,m.snapshotVersion)),Km(s,d);let p=new Fi(m.target,d,u,m.sequenceNumber);Ld(s,p)})),s.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(r){B(Dn,"Failed to raise snapshot:",r),await Io(n,r)}}async function Io(n,e,t){if(!Fr(e))throw e;n.Ia.add(1),await Di(n),n.Aa.set("Offline"),t||(t=()=>Gm(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B(Dn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await qo(n)}))}function Ym(n,e){return e().catch((t=>Io(n,t,e)))}async function zo(n){let e=Y(n),t=nn(e),r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Ad;for(;nw(e);)try{let i=await HE(e.localStore,r);if(i===null){e.Pa.length===0&&t.B_();break}r=i.batchId,rw(e,i)}catch(i){await Io(e,i)}Qm(e)&&Jm(e)}function nw(n){return On(n)&&n.Pa.length<10}function rw(n,e){n.Pa.push(e);let t=nn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Qm(n){return On(n)&&!nn(n).M_()&&n.Pa.length>0}function Jm(n){nn(n).start()}async function iw(n){nn(n).na()}async function sw(n){let e=nn(n);for(let t of n.Pa)e.X_(t.mutations)}async function ow(n,e,t){let r=n.Pa.shift(),i=dc.from(r,e,t);await Ym(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await zo(n)}async function aw(n,e){e&&nn(n).Z_&&await(async function(r,i){if((function(a){return wE(a)&&a!==D.ABORTED})(i.code)){let s=r.Pa.shift();nn(r).N_(),await Ym(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await zo(r)}})(n,e),Qm(n)&&Jm(n)}async function kf(n,e){let t=Y(n);t.asyncQueue.verifyOperationInProgress(),B(Dn,"RemoteStore received new credentials");let r=On(t);t.Ia.add(3),await Di(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await qo(t)}async function lw(n,e){let t=Y(n);e?(t.Ia.delete(2),await qo(t)):e||(t.Ia.add(2),await Di(t),t.Aa.set("Unknown"))}function Sr(n){return n.Va||(n.Va=(function(t,r,i){let s=Y(t);return s.ia(),new Yc(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:XE.bind(null,n),e_:ZE.bind(null,n),n_:ew.bind(null,n),J_:tw.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Md(n)?$d(n):n.Aa.set("Unknown")):(await n.Va.stop(),Hm(n))}))),n.Va}function nn(n){return n.ma||(n.ma=(function(t,r,i){let s=Y(t);return s.ia(),new Qc(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:iw.bind(null,n),n_:aw.bind(null,n),ea:sw.bind(null,n),ta:ow.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await zo(n)):(await n.ma.stop(),n.Pa.length>0&&(B(Dn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var td=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new Ct,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,l=new n(e,t,a,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new $(D.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Bd(n,e){if(Pt("AsyncQueue",`${e}: ${n}`),Fr(n))return new $(D.UNAVAILABLE,`${e}: ${n}`);throw n}var Ao=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||z.comparator(t.key,r.key):(t,r)=>z.comparator(t.key,r.key),this.keyedMap=gi(),this.sortedSet=new ye(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var To=class{constructor(){this.fa=new ye(z.comparator)}track(e){let t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):W(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}},xr=class n{constructor(e,t,r,i,s,a,l,d,u){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=d,this.hasCachedResults=u}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((l=>{a.push({type:0,doc:l})})),new n(e,t,Ao.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Bo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var nd=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},rd=class{constructor(){this.queries=Pf(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){let i=Y(t),s=i.queries;i.queries=Pf(),s.forEach(((a,l)=>{for(let d of l.wa)d.onError(r)}))})(this,new $(D.ABORTED,"Firestore shutting down"))}};function Pf(){return new Nt((n=>_m(n)),Bo)}async function cw(n,e){let t=Y(n),r=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new nd,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let l=Bd(a,`Initialization of query '${nr(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&Ud(t)}async function dw(n,e){let t=Y(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function uw(n,e){let t=Y(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&Ud(t)}function hw(n,e,t){let r=Y(n),i=r.queries.get(e);if(i)for(let s of i.wa)s.onError(t);r.queries.delete(e)}function Ud(n){n.Da.forEach((e=>{e.next()}))}var id,Rf;(Rf=id||(id={})).Fa="default",Rf.Cache="cache";var sd=class{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new xr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=xr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==id.Cache}};var Fo=class{constructor(e){this.key=e}},So=class{constructor(e){this.key=e}},od=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=te(),this.mutatedKeys=te(),this.Xa=Im(e),this.eu=new Ao(this.Xa)}get tu(){return this.Ha}nu(e,t){let r=t?t.ru:new To,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,l=!1,d=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,u=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((m,p)=>{let b=i.get(m),E=Uo(this.query,p)?p:null,_=!!b&&this.mutatedKeys.has(b.key),F=!!E&&(E.hasLocalMutations||this.mutatedKeys.has(E.key)&&E.hasCommittedMutations),R=!1;b&&E?b.data.isEqual(E.data)?_!==F&&(r.track({type:3,doc:E}),R=!0):this.iu(b,E)||(r.track({type:2,doc:E}),R=!0,(d&&this.Xa(E,d)>0||u&&this.Xa(E,u)<0)&&(l=!0)):!b&&E?(r.track({type:0,doc:E}),R=!0):b&&!E&&(r.track({type:1,doc:b}),R=!0,(d||u)&&(l=!0)),R&&(E?(a=a.add(E),s=F?s.add(m):s.delete(m)):(a=a.delete(m),s=s.delete(m)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let m=this.query.limitType==="F"?a.last():a.first();a=a.delete(m.key),s=s.delete(m.key),r.track({type:1,doc:m})}return{eu:a,ru:r,Ds:l,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((m,p)=>(function(E,_){let F=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return W(20277,{At:R})}};return F(E)-F(_)})(m.type,p.type)||this.Xa(m.doc,p.doc))),this.su(r),i=i!=null&&i;let l=t&&!i?this.ou():[],d=this.Za.size===0&&this.current&&!i?1:0,u=d!==this.Ya;return this.Ya=d,a.length!==0||u?{snapshot:new xr(this.query,e.eu,s,a,e.mutatedKeys,d===0,u,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new To,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=te(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));let t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new So(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new Fo(r))})),t}uu(e){this.Ha=e.qs,this.Za=te();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return xr.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},jd="SyncEngine",ad=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},ld=class{constructor(e){this.key=e,this.lu=!1}},cd=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Nt((l=>_m(l)),Bo),this.Tu=new Map,this.Iu=new Set,this.du=new ye(z.comparator),this.Eu=new Map,this.Au=new Ci,this.Ru={},this.Vu=new Map,this.mu=Si.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function pw(n,e,t=!0){let r=rg(n),i,s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Xm(r,e,t,!0),i}async function fw(n,e){let t=rg(n);await Xm(t,e,!0,!1)}async function Xm(n,e,t,r){let i=await YE(n.localStore,bt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),l;return r&&(l=await mw(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Wm(n.remoteStore,i),l}async function mw(n,e,t,r,i){n.gu=(p,b,E)=>(async function(F,R,M,L){let j=R.view.nu(M);j.Ds&&(j=await Ff(F.localStore,R.query,!1).then((({documents:T})=>R.view.nu(T,j))));let H=L&&L.targetChanges.get(R.targetId),ce=L&&L.targetMismatches.get(R.targetId)!=null,J=R.view.applyChanges(j,F.isPrimaryClient,H,ce);return Nf(F,R.targetId,J._u),J.snapshot})(n,p,b,E);let s=await Ff(n.localStore,e,!0),a=new od(e,s.qs),l=a.nu(s.documents),d=Ti.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),u=a.applyChanges(l,n.isPrimaryClient,d);Nf(n,t,u._u);let m=new ad(e,t,a);return n.Pu.set(e,m),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),u.snapshot}async function gw(n,e,t){let r=Y(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!Bo(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await jc(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Vd(r.remoteStore,i.targetId),dd(r,i.targetId)})).catch(Tr)):(dd(r,i.targetId),await jc(r.localStore,i.targetId,!0))}async function bw(n,e){let t=Y(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Vd(t.remoteStore,r.targetId))}async function yw(n,e,t){let r=Aw(n);try{let i=await(function(a,l){let d=Y(a),u=Ie.now(),m=l.reduce(((E,_)=>E.add(_.key)),te()),p,b;return d.persistence.runTransaction("Locally write mutations","readwrite",(E=>{let _=Ot(),F=te();return d.Os.getEntries(E,m).next((R=>{_=R,_.forEach(((M,L)=>{L.isValidDocument()||(F=F.add(M))}))})).next((()=>d.localDocuments.getOverlayedDocuments(E,_))).next((R=>{p=R;let M=[];for(let L of l){let j=EE(L,p.get(L.key).overlayedDocument);j!=null&&M.push(new xt(L.key,j,gm(j.value.mapValue),nt.exists(!0)))}return d.mutationQueue.addMutationBatch(E,u,M,l)})).next((R=>{b=R;let M=R.applyToLocalDocumentSet(p,F);return d.documentOverlayCache.saveOverlays(E,R.batchId,M)}))})).then((()=>({batchId:b.batchId,changes:Tm(p)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,l,d){let u=a.Ru[a.currentUser.toKey()];u||(u=new ye(Z)),u=u.insert(l,d),a.Ru[a.currentUser.toKey()]=u})(r,i.batchId,t),await Ni(r,i.changes),await zo(r.remoteStore)}catch(i){let s=Bd(i,"Failed to persist write");t.reject(s)}}async function Zm(n,e){let t=Y(n);try{let r=await WE(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Eu.get(s);a&&(le(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?le(a.lu,14607):i.removedDocuments.size>0&&(le(a.lu,42227),a.lu=!1))})),await Ni(t,r,e)}catch(r){await Tr(r)}}function Df(n,e,t){let r=Y(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Pu.forEach(((s,a)=>{let l=a.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(a,l){let d=Y(a);d.onlineState=l;let u=!1;d.queries.forEach(((m,p)=>{for(let b of p.wa)b.va(l)&&(u=!0)})),u&&Ud(d)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function vw(n,e,t){let r=Y(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Eu.get(e),s=i&&i.key;if(s){let a=new ye(z.comparator);a=a.insert(s,at.newNoDocument(s,Q.min()));let l=te().add(s),d=new ho(Q.min(),new Map,new ye(Z),a,l);await Zm(r,d),r.du=r.du.remove(s),r.Eu.delete(e),qd(r)}else await jc(r.localStore,e,!1).then((()=>dd(r,e,t))).catch(Tr)}async function xw(n,e){let t=Y(n),r=e.batch.batchId;try{let i=await GE(t.localStore,e);tg(t,r,null),eg(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Ni(t,i)}catch(i){await Tr(i)}}async function Ew(n,e,t){let r=Y(n);try{let i=await(function(a,l){let d=Y(a);return d.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let m;return d.mutationQueue.lookupMutationBatch(u,l).next((p=>(le(p!==null,37113),m=p.keys(),d.mutationQueue.removeMutationBatch(u,p)))).next((()=>d.mutationQueue.performConsistencyCheck(u))).next((()=>d.documentOverlayCache.removeOverlaysForBatchId(u,m,l))).next((()=>d.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,m))).next((()=>d.localDocuments.getDocuments(u,m)))}))})(r.localStore,e);tg(r,e,t),eg(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Ni(r,i)}catch(i){await Tr(i)}}function eg(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function tg(n,e,t){let r=Y(n),i=r.Ru[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function dd(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||ng(n,r)}))}function ng(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Vd(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),qd(n))}function Nf(n,e,t){for(let r of t)r instanceof Fo?(n.Au.addReference(r.key,e),ww(n,r)):r instanceof So?(B(jd,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||ng(n,r.key)):W(19791,{yu:r})}function ww(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(B(jd,"New document in limbo: "+t),n.Iu.add(r),qd(n))}function qd(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new z(ge.fromString(e)),r=n.mu.next();n.Eu.set(r,new ld(t)),n.du=n.du.insert(t,r),Wm(n.remoteStore,new Fi(bt(Rd(t.path)),r,"TargetPurposeLimboResolution",dr.ue))}}async function Ni(n,e,t){let r=Y(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((l,d)=>{a.push(r.gu(d,e,t).then((u=>{var m;if((u||t)&&r.isPrimaryClient){let p=u?!u.fromCache:(m=t?.targetChanges.get(d.targetId))===null||m===void 0?void 0:m.current;r.sharedClientState.updateQueryState(d.targetId,p?"current":"not-current")}if(u){i.push(u);let p=$c.Es(d.targetId,u);s.push(p)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(d,u){let m=Y(d);try{await m.persistence.runTransaction("notifyLocalViewChanges","readwrite",(p=>N.forEach(u,(b=>N.forEach(b.Is,(E=>m.persistence.referenceDelegate.addReference(p,b.targetId,E))).next((()=>N.forEach(b.ds,(E=>m.persistence.referenceDelegate.removeReference(p,b.targetId,E)))))))))}catch(p){if(!Fr(p))throw p;B(Od,"Failed to update sequence numbers: "+p)}for(let p of u){let b=p.targetId;if(!p.fromCache){let E=m.Fs.get(b),_=E.snapshotVersion,F=E.withLastLimboFreeSnapshotVersion(_);m.Fs=m.Fs.insert(b,F)}}})(r.localStore,s))}async function _w(n,e){let t=Y(n);if(!t.currentUser.isEqual(e)){B(jd,"User change. New user:",e.toKey());let r=await zm(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((l=>{l.forEach((d=>{d.reject(new $(D.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ni(t,r.Bs)}}function Iw(n,e){let t=Y(n),r=t.Eu.get(e);if(r&&r.lu)return te().add(r.key);{let i=te(),s=t.Tu.get(e);if(!s)return i;for(let a of s){let l=t.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function rg(n){let e=Y(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Zm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Iw.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=vw.bind(null,e),e.hu.J_=uw.bind(null,e.eventManager),e.hu.pu=hw.bind(null,e.eventManager),e}function Aw(n){let e=Y(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=xw.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Ew.bind(null,e),e}var Er=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=jo(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return zE(this.persistence,new Bc,e.initialUser,this.serializer)}Du(e){return new yo(Lc.Vi,this.serializer)}bu(e){return new qc}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Er.provider={build:()=>new Er};var ud=class extends Er{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){le(this.persistence.referenceDelegate instanceof vo,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new Ic(r,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?et.withCacheSize(this.cacheSizeBytes):et.DEFAULT;return new yo((r=>vo.Vi(r,t)),this.serializer)}};var ki=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Df(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=_w.bind(null,this.syncEngine),await lw(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new rd})()}createDatastore(e){let t=jo(e.databaseInfo.databaseId),r=(function(s){return new Hc(s)})(e.databaseInfo);return(function(s,a,l,d){return new Xc(s,a,l,d)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,l){return new ed(r,i,s,a,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>Df(this.syncEngine,t,0)),(function(){return Eo.C()?new Eo:new zc})())}createSyncEngine(e,t){return(function(i,s,a,l,d,u,m){let p=new cd(i,s,a,l,d,u);return m&&(p.fu=!0),p})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){let s=Y(i);B(Dn,"RemoteStore shutting down."),s.Ia.add(5),await Di(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};ki.provider={build:()=>new ki};var hd=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Pt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var rn="FirestoreClient",pd=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Se.UNAUTHENTICATED,this.clientId=Ei.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{B(rn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(B(rn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Ct;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Bd(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Nl(n,e){n.asyncQueue.verifyOperationInProgress(),B(rn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await zm(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{en("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{B("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{en("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function Of(n,e){n.asyncQueue.verifyOperationInProgress();let t=await Tw(n);B(rn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>kf(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>kf(e.remoteStore,i))),n._onlineComponents=e}async function Tw(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B(rn,"Using user provided OfflineComponentProvider");try{await Nl(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===D.FAILED_PRECONDITION||i.code===D.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;en("Error using user provided cache. Falling back to memory cache: "+t),await Nl(n,new Er)}}else B(rn,"Using default OfflineComponentProvider"),await Nl(n,new ud(void 0));return n._offlineComponents}async function ig(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B(rn,"Using user provided OnlineComponentProvider"),await Of(n,n._uninitializedComponentsProvider._online)):(B(rn,"Using default OnlineComponentProvider"),await Of(n,new ki))),n._onlineComponents}function Fw(n){return ig(n).then((e=>e.syncEngine))}async function Vf(n){let e=await ig(n),t=e.eventManager;return t.onListen=pw.bind(null,e.syncEngine),t.onUnlisten=gw.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=fw.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=bw.bind(null,e.syncEngine),t}function sg(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Lf=new Map;var og="firestore.googleapis.com",$f=!0,Co=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new $(D.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=og,this.ssl=$f}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:$f;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=qm;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<UE)throw new $(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Mx("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=sg((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new $(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new $(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new $(D.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},wr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Co({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new $(D.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new $(D.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Co(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Vl;switch(r.type){case"firstParty":return new Bl(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new $(D.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=Lf.get(t);r&&(B("ComponentProvider","Removing Datastore"),Lf.delete(t),r.terminate())})(this),Promise.resolve()}};function Sw(n,e,t,r={}){var i;n=kt(n,wr);let s=Ut(e),a=n._getSettings(),l=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),d=`${e}:${t}`;s&&(ls(`https://${d}`),cs("Firestore",!0)),a.host!==og&&a.host!==d&&en("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u=Object.assign(Object.assign({},a),{host:d,ssl:s,emulatorOptions:r});if(!ut(u,l)&&(n._setSettings(u),r.mockUserToken)){let m,p;if(typeof r.mockUserToken=="string")m=r.mockUserToken,p=Se.MOCK_USER;else{m=_h(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let b=r.mockUserToken.sub||r.mockUserToken.user_id;if(!b)throw new $(D.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new Se(b)}n._authCredentials=new Ll(new ro(m,p))}}var _r=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Pe=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Qt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Ri(t,n._jsonSchema))return new n(e,r||null,new z(ge.fromString(t.referencePath)))}};Pe._jsonSchemaVersion="firestore/documentReference/1.0",Pe._jsonSchema={type:_e("string",Pe._jsonSchemaVersion),referencePath:_e("string")};var Qt=class n extends _r{constructor(e,t,r){super(e,t,Rd(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Pe(this.firestore,null,new z(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function he(n,e,...t){if(n=fe(n),Wf("collection","path",e),n instanceof wr){let r=ge.fromString(e,...t);return ef(r),new Qt(n,null,r)}{if(!(n instanceof Pe||n instanceof Qt))throw new $(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ge.fromString(e,...t));return ef(r),new Qt(n.firestore,null,r)}}function ne(n,e,...t){if(n=fe(n),arguments.length===1&&(e=Ei.newId()),Wf("doc","path",e),n instanceof wr){let r=ge.fromString(e,...t);return Zp(r),new Pe(n,null,new z(r))}{if(!(n instanceof Pe||n instanceof Qt))throw new $(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ge.fromString(e,...t));return Zp(r),new Pe(n.firestore,n instanceof Qt?n.converter:null,new z(r))}}var Mf="AsyncQueue",ko=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new wo(this,"async_queue_retry"),this.oc=()=>{let r=Dl();r&&B(Mf,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;let t=Dl();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=Dl();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new Ct;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Fr(e))throw e;B(Mf,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,Pt("INTERNAL UNHANDLED ERROR: ",Bf(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=td.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&W(47125,{hc:Bf(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function Bf(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function Uf(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}var Vt=class extends wr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new ko,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new ko(e),this._firestoreClient=void 0,await e}}};function ag(n,e){let t=typeof n=="object"?n:ps(),r=typeof n=="string"?n:e||lo,i=Jr(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=wh("firestore");s&&Sw(i,...s)}return i}function zd(n){if(n._terminated)throw new $(D.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Cw(n),n._firestoreClient}function Cw(n){var e,t,r;let i=n._freezeSettings(),s=(function(l,d,u,m){return new Gl(l,d,u,m.host,m.ssl,m.experimentalForceLongPolling,m.experimentalAutoDetectLongPolling,sg(m.experimentalLongPollingOptions),m.useFetchStreams,m.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new pd(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(l){let d=l?._online.build();return{_offline:l?._offline.build(d),_online:d}})(n._componentsProvider))}var Jt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Be.fromBase64String(e))}catch(t){throw new $(D.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Be.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Ri(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Jt._jsonSchemaVersion="firestore/bytes/1.0",Jt._jsonSchema={type:_e("string",Jt._jsonSchemaVersion),bytes:_e("string")};var Nn=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new $(D.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Je(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Ir=class{constructor(e){this._methodName=e}};var Xt=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new $(D.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new $(D.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Z(this._lat,e._lat)||Z(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Ri(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Xt._jsonSchemaVersion="firestore/geoPoint/1.0",Xt._jsonSchema={type:_e("string",Xt._jsonSchemaVersion),latitude:_e("number"),longitude:_e("number")};var Zt=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ri(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new $(D.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Zt._jsonSchemaVersion="firestore/vectorValue/1.0",Zt._jsonSchema={type:_e("string",Zt._jsonSchemaVersion),vectorValues:_e("object")};var kw=/^__.*__$/,fd=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new xt(e,this.data,this.fieldMask,t,this.fieldTransforms):new Rn(e,this.data,t,this.fieldTransforms)}},Po=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new xt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function lg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw W(40011,{Ec:n})}}var md=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Do(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(lg(this.Ec)&&kw.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},gd=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||jo(e)}Dc(e,t,r,i=!1){return new md({Ec:e,methodName:t,bc:r,path:Je.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Go(n){let e=n._freezeSettings(),t=jo(n._databaseId);return new gd(n._databaseId,!!e.ignoreUndefinedProperties,t)}function cg(n,e,t,r,i,s={}){let a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);Gd("Data must be an object, but it was:",a,r);let l=hg(r,a),d,u;if(s.merge)d=new tt(a.fieldMask),u=a.fieldTransforms;else if(s.mergeFields){let m=[];for(let p of s.mergeFields){let b=yd(e,p,t);if(!a.contains(b))throw new $(D.INVALID_ARGUMENT,`Field '${b}' is specified in your field mask but missing from your input data.`);fg(m,b)||m.push(b)}d=new tt(m),u=a.fieldTransforms.filter((p=>d.covers(p.field)))}else d=null,u=a.fieldTransforms;return new fd(new Qe(l),d,u)}var Ro=class n extends Ir{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var bd=class n extends Ir{_toFieldTransform(e){return new oc(e.path,new Cn)}isEqual(e){return e instanceof n}};function dg(n,e,t,r){let i=n.Dc(1,e,t);Gd("Data must be an object, but it was:",i,r);let s=[],a=Qe.empty();sn(r,((d,u)=>{let m=Wd(e,d,t);u=fe(u);let p=i.gc(m);if(u instanceof Ro)s.push(m);else{let b=Oi(u,p);b!=null&&(s.push(m),a.set(m,b))}}));let l=new tt(s);return new Po(a,l,i.fieldTransforms)}function ug(n,e,t,r,i,s){let a=n.Dc(1,e,t),l=[yd(e,r,t)],d=[i];if(s.length%2!=0)throw new $(D.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let b=0;b<s.length;b+=2)l.push(yd(e,s[b])),d.push(s[b+1]);let u=[],m=Qe.empty();for(let b=l.length-1;b>=0;--b)if(!fg(u,l[b])){let E=l[b],_=d[b];_=fe(_);let F=a.gc(E);if(_ instanceof Ro)u.push(E);else{let R=Oi(_,F);R!=null&&(u.push(E),m.set(E,R))}}let p=new tt(u);return new Po(m,p,a.fieldTransforms)}function Pw(n,e,t,r=!1){return Oi(t,n.Dc(r?4:3,e))}function Oi(n,e){if(pg(n=fe(n)))return Gd("Unsupported field value:",e,n),hg(n,e);if(n instanceof Ir)return(function(r,i){if(!lg(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let l of r){let d=Oi(l,i.yc(a));d==null&&(d={nullValue:"NULL_VALUE"}),s.push(d),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=fe(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return gE(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Ie.fromDate(r);return{timestampValue:go(i.serializer,s)}}if(r instanceof Ie){let s=new Ie(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:go(i.serializer,s)}}if(r instanceof Xt)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Jt)return{bytesValue:Vm(i.serializer,r._byteString)};if(r instanceof Pe){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Nd(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Zt)return(function(a,l){return{mapValue:{fields:{[Fd]:{stringValue:Sd},[ur]:{arrayValue:{values:a.toArray().map((u=>{if(typeof u!="number")throw l.wc("VectorValues must only contain numeric values.");return Dd(l.serializer,u)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${Lo(r)}`)})(n,e)}function hg(n,e){let t={};return lm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):sn(n,((r,i)=>{let s=Oi(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function pg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Ie||n instanceof Xt||n instanceof Jt||n instanceof Pe||n instanceof Ir||n instanceof Zt)}function Gd(n,e,t){if(!pg(t)||!Kf(t)){let r=Lo(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function yd(n,e,t){if((e=fe(e))instanceof Nn)return e._internalPath;if(typeof e=="string")return Wd(n,e);throw Do("Field path arguments must be of type string or ",n,!1,void 0,t)}var Rw=new RegExp("[~\\*/\\[\\]]");function Wd(n,e,t){if(e.search(Rw)>=0)throw Do(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Nn(...e.split("."))._internalPath}catch{throw Do(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Do(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let d="";return(s||a)&&(d+=" (found",s&&(d+=` in field ${r}`),a&&(d+=` in document ${i}`),d+=")"),new $(D.INVALID_ARGUMENT,l+n+d)}function fg(n,e){return n.some((t=>t.isEqual(e)))}var No=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Pe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new vd(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Kd("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},vd=class extends No{data(){return super.data()}};function Kd(n,e){return typeof e=="string"?Wd(n,e):e instanceof Nn?e._internalPath:e._delegate._internalPath}function Dw(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new $(D.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Pi=class{},xd=class extends Pi{};function Vn(n,e,...t){let r=[];e instanceof Pi&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((d=>d instanceof Ed)).length,l=s.filter((d=>d instanceof Oo)).length;if(a>1||a>0&&l>0)throw new $(D.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var Oo=class n extends xd{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return mg(e._query,t),new _r(e.firestore,e.converter,ic(e._query,t))}_parse(e){let t=Go(e.firestore);return(function(s,a,l,d,u,m,p){let b;if(u.isKeyField()){if(m==="array-contains"||m==="array-contains-any")throw new $(D.INVALID_ARGUMENT,`Invalid Query. You can't perform '${m}' queries on documentId().`);if(m==="in"||m==="not-in"){qf(p,m);let _=[];for(let F of p)_.push(jf(d,s,F));b={arrayValue:{values:_}}}else b=jf(d,s,p)}else m!=="in"&&m!=="not-in"&&m!=="array-contains-any"||qf(p,m),b=Pw(l,a,p,m==="in"||m==="not-in");return we.create(u,m,b)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Ln(n,e,t){let r=e,i=Kd("where",n);return Oo._create(i,r,t)}var Ed=class n extends Pi{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:lt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,l=s.getFlattenedFilters();for(let d of l)mg(a,d),a=ic(a,d)})(e._query,t),new _r(e.firestore,e.converter,ic(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function jf(n,e,t){if(typeof(t=fe(t))=="string"){if(t==="")throw new $(D.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!wm(e)&&t.indexOf("/")!==-1)throw new $(D.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(ge.fromString(t));if(!z.isDocumentKey(r))throw new $(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return lf(n,new z(r))}if(t instanceof Pe)return lf(n,t._key);throw new $(D.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Lo(t)}.`)}function qf(n,e){if(!Array.isArray(n)||n.length===0)throw new $(D.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function mg(n,e){let t=(function(i,s){for(let a of i)for(let l of a.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new $(D.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new $(D.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var wd=class{convertValue(e,t="none"){switch(tn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return me(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Dt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw W(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return sn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;let s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[ur].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>me(a.doubleValue)));return new Zt(s)}convertGeoPoint(e){return new Xt(me(e.latitude),me(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Mo(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Ii(e));default:return null}}convertTimestamp(e){let t=Rt(e);return new Ie(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ge.fromString(e);le(jm(r),9688,{name:e});let i=new co(r.get(1),r.get(3)),s=new z(r.popFirst(5));return i.isEqual(t)||Pt(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function gg(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var In=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},An=class n extends No{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new ar(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Kd("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new $(D.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};An._jsonSchemaVersion="firestore/documentSnapshot/1.0",An._jsonSchema={type:_e("string",An._jsonSchemaVersion),bundleSource:_e("string","DocumentSnapshot"),bundleName:_e("string"),bundle:_e("string")};var ar=class extends An{data(e={}){return super.data(e)}},lr=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new In(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new ar(this._firestore,this._userDataWriter,r.key,r,new In(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new $(D.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((l=>{let d=new ar(i._firestore,i._userDataWriter,l.doc.key,l.doc,new In(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:d,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>s||l.type!==3)).map((l=>{let d=new ar(i._firestore,i._userDataWriter,l.doc.key,l.doc,new In(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter),u=-1,m=-1;return l.type!==0&&(u=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),m=a.indexOf(l.doc.key)),{type:Nw(l.type),doc:d,oldIndex:u,newIndex:m}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new $(D.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ei.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Nw(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return W(61501,{type:n})}}lr._jsonSchemaVersion="firestore/querySnapshot/1.0",lr._jsonSchema={type:_e("string",lr._jsonSchemaVersion),bundleSource:_e("string","QuerySnapshot"),bundleName:_e("string"),bundle:_e("string")};var Vo=class extends wd{constructor(e){super(),this.firestore=e}convertBytes(e){return new Jt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Pe(this.firestore,null,t)}};function ve(n,e,t,...r){n=kt(n,Pe);let i=kt(n.firestore,Vt),s=Go(i),a;return a=typeof(e=fe(e))=="string"||e instanceof Nn?ug(s,"updateDoc",n._key,e,t,r):dg(s,"updateDoc",n._key,e),Wo(i,[a.toMutation(n._key,nt.exists(!0))])}function Cr(n){return Wo(kt(n.firestore,Vt),[new vr(n._key,nt.none())])}function qe(n,e){let t=kt(n.firestore,Vt),r=ne(n),i=gg(n.converter,e);return Wo(t,[cg(Go(n.firestore),"addDoc",r._key,i,n.converter!==null,{}).toMutation(r._key,nt.exists(!1))]).then((()=>r))}function on(n,...e){var t,r,i;n=fe(n);let s={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||Uf(e[a])||(s=e[a++]);let l={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(Uf(e[a])){let p=e[a];e[a]=(t=p.next)===null||t===void 0?void 0:t.bind(p),e[a+1]=(r=p.error)===null||r===void 0?void 0:r.bind(p),e[a+2]=(i=p.complete)===null||i===void 0?void 0:i.bind(p)}let d,u,m;if(n instanceof Pe)u=kt(n.firestore,Vt),m=Rd(n._key.path),d={next:p=>{e[a]&&e[a](Ow(u,n,p))},error:e[a+1],complete:e[a+2]};else{let p=kt(n,_r);u=kt(p.firestore,Vt),m=p._query;let b=new Vo(u);d={next:E=>{e[a]&&e[a](new lr(u,b,p,E))},error:e[a+1],complete:e[a+2]},Dw(n._query)}return(function(b,E,_,F){let R=new hd(F),M=new sd(E,R,_);return b.asyncQueue.enqueueAndForget((async()=>cw(await Vf(b),M))),()=>{R.Ou(),b.asyncQueue.enqueueAndForget((async()=>dw(await Vf(b),M)))}})(zd(u),m,l,d)}function Wo(n,e){return(function(r,i){let s=new Ct;return r.asyncQueue.enqueueAndForget((async()=>yw(await Fw(r),i,s))),s.promise})(zd(n),e)}function Ow(n,e,t){let r=t.docs.get(e._key),i=new Vo(n);return new An(n,i,e._key,r,new In(t.hasPendingWrites,t.fromCache),e.converter)}var _d=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Go(e)}set(e,t,r){this._verifyNotCommitted();let i=Ol(e,this._firestore),s=gg(i.converter,t,r),a=cg(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(a.toMutation(i._key,nt.none())),this}update(e,t,r,...i){this._verifyNotCommitted();let s=Ol(e,this._firestore),a;return a=typeof(t=fe(t))=="string"||t instanceof Nn?ug(this._dataReader,"WriteBatch.update",s._key,t,r,i):dg(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(a.toMutation(s._key,nt.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Ol(e,this._firestore);return this._mutations=this._mutations.concat(new vr(t._key,nt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new $(D.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Ol(n,e){if((n=fe(n)).firestore!==e)throw new $(D.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function K(){return new bd("serverTimestamp")}function Hd(n){return zd(n=kt(n,Vt)),new _d(n,(e=>Wo(n,e)))}(function(e,t=!0){(function(i){Ar=i})(Gt),zt(new Ze("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),l=new Vt(new $l(r.getProvider("auth-internal")),new Ul(a,r.getProvider("app-check-internal")),(function(u,m){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new $(D.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new co(u.options.projectId,m)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),l._setSettings(s),l}),"PUBLIC").setMultipleInstances(!0)),st(Yp,Qp,e),st(Yp,Qp,"esm2017")})();var Vw="firebase",Lw="11.10.0";st(Vw,Lw,"app");var Yd={apiKey:"AIzaSyBfkKRMlEWtw6AvaDvwC8lT71BHhRV7MZY",appId:"1:166693765891:web:50b2893bdb114da5b19f36",authDomain:"elated-stacker-tc43l.firebaseapp.com",messagingSenderId:"166693765891",projectId:"elated-stacker-tc43l",projectNumber:"166693765891",storageBucket:"elated-stacker-tc43l.firebasestorage.app",version:"2",firestoreDatabaseId:"agencia-yuuki-db"};var bg=Ga(Yd),$n=Il(bg),U=ag(bg,Yd.firestoreDatabaseId),re=Object.freeze({CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"});function ae(n,e,t){let r=$n.currentUser,i={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:r?.uid??null,email:r?.email??null,emailVerified:r?.emailVerified??null,isAnonymous:r?.isAnonymous??null,tenantId:r?.tenantId??null,providerInfo:r?.providerData?.map(s=>({providerId:s.providerId,email:s.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(i)),new Error(JSON.stringify(i))}var Vi={enviado:{label:"Novo (Bruto enviado)",step:1,cls:"bg-sky-50 text-sky-700 border-sky-200"},em_edicao:{label:"Em edi\xE7\xE3o",step:2,cls:"bg-violet-50 text-violet-800 border-violet-200"},aguardando_pagamento:{label:"Aguardando Pix",step:3,cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},pagamento_em_analise:{label:"Comprovante p/ conferir",step:3,cls:"bg-amber-50 text-amber-800 border-amber-200"},liberado:{label:"Liberado em HD",step:4,cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},cancelado:{label:"Cancelado",step:0,cls:"bg-slate-100 text-slate-600 border-slate-200"}},yg={pendente:{label:"Pendente",cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},aguardando_confirmacao:{label:"Comprovante enviado",cls:"bg-amber-50 text-amber-800 border-amber-200"},pago:{label:"Pago",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},isento:{label:"Cortesia",cls:"bg-teal-50 text-teal-700 border-teal-200"}},Mw={matriculas:"Capta\xE7\xE3o de Matr\xEDculas",vendas:"Vendas / Capta\xE7\xE3o",autoridade:"Autoridade",evento:"Evento / Cobertura",institucional:"Institucional",anuncio:"Criativo Ads"},Bw={reels:"Reels / Shorts (9:16)",youtube:"YouTube (16:9)",stories:"Stories",ads:"An\xFAncio"},Uw={dinamico:"Din\xE2mico c/ legendas",cinematografico:"Cinematogr\xE1fico",direto:"Direto ao ponto",trend:"Trend / Viral"},vg=[{id:"prev-studio-1",trackingCode:"YUK-4821AB",organizationName:"Col\xE9gio Horizonte SP",contactName:"Fernanda Costa",segment:"Escola / Col\xE9gio",whatsapp:"(11) 98888-1122",email:"fernanda@colegiohorizonte.com.br",title:"Reel Feira de Ci\xEAncias & Rob\xF3tica (Avulso)",objective:"matriculas",format:"reels",editStyle:"dinamico",briefingNotes:"Cortar pausas, destacar alunos no laborat\xF3rio e colocar legenda chamativa convidando pais para agendar visita.",captionsRequested:!0,musicPreference:"Animada moderna",desiredDate:"2027-01-09",urgency:"alta",rawSourceType:"upload",rawFileName:"feira_robotica_bruto.mp4",rawSizeBytes:152e5,rawDurationSec:54,hasFinalVideo:!0,finalSourceType:"upload",finalFileName:"Horizonte_Feira_Final_HD.mp4",finalSizeBytes:112e5,hasPreviewVideo:!0,adminNotes:"Edi\xE7\xE3o pronta! Veja a pr\xE9via e fa\xE7a o Pix para liberar o download em HD.",status:"pagamento_em_analise",priceCents:18e3,paymentStatus:"aguardando_confirmacao",paymentLink:"",pixTxId:"YUK4821AB",receiptNote:"Pix enviado via Nubank \xE0s 16:40.",hasReceiptFile:!1},{id:"prev-studio-2",trackingCode:"YUK-7319KL",organizationName:"Cl\xEDnica Odonto Sorriso",contactName:"Dr. Rafael Mendes",segment:"Empresa / Neg\xF3cio",whatsapp:"(11) 97777-3344",email:"contato@odontosorriso.com.br",title:"V\xEDdeo Institucional Apresenta\xE7\xE3o da Cl\xEDnica",objective:"vendas",format:"reels",editStyle:"cinematografico",briefingNotes:"Mostrar recep\xE7\xE3o, consult\xF3rio e depoimento r\xE1pido com chamada para avalia\xE7\xE3o no WhatsApp.",captionsRequested:!0,musicPreference:"Clean corporativa",desiredDate:"2027-01-11",urgency:"urgente",rawSourceType:"link",rawExternalUrl:"https://drive.google.com",hasFinalVideo:!1,status:"enviado",priceCents:26e3,paymentStatus:"pendente",paymentLink:"",pixTxId:"YUK7319KL",receiptNote:"",hasReceiptFile:!1}];function kr(n){return(Number(n||0)/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function Qd(n){let e=String(n??"").replace(/[R$\s]/g,"").replace(/\./g,"").replace(",","."),t=Number(e);return!Number.isFinite(t)||t<0?0:Math.min(1e7,Math.round(t*100))}function xg(n){let e=Number(n||0);return e?e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`:""}function Eg({orders:n,billingSettings:e,filterStatus:t="all",escapeHtml:r,formatDateBr:i}){let s=t==="all"?n:n.filter(b=>b.status===t),a=n.filter(b=>b.status==="enviado").length,l=n.filter(b=>b.status==="em_edicao").length,d=n.filter(b=>b.status==="pagamento_em_analise").length,u=n.filter(b=>b.status==="liberado").length,m=n.filter(b=>b.paymentStatus==="pago").reduce((b,E)=>b+Number(E.priceCents||0),0),p=n.filter(b=>b.status!=="cancelado"&&b.paymentStatus!=="pago"&&b.paymentStatus!=="isento").reduce((b,E)=>b+Number(E.priceCents||0),0);return`
    <section class="space-y-5">
      <div class="relative overflow-hidden rounded-3xl bg-white border border-[#FFD7BA] shadow-sm p-5 sm:p-6 space-y-5">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
        <img src="/logo-yuuki.png" alt="" aria-hidden="true"
             class="hidden md:block pointer-events-none select-none absolute -right-8 -top-6 w-48 opacity-[0.06] rotate-12" />

        <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[11px] font-bold uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-[#FF7314]"></span>
              Est\xFAdio de Edi\xE7\xF5es (Avulsos / Freelance)
            </span>
            <h1 class="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Pedidos Avulsos &amp; Recebimentos
            </h1>
            <p class="mt-1 text-xs sm:text-sm text-[#475569] max-w-2xl">
              Pedidos enviados pela aba p\xFAblica <a href="/estudio" target="_blank" class="font-bold text-[#FF7314] hover:underline">/estudio</a>. Baixe o v\xEDdeo bruto, envie a edi\xE7\xE3o final, confirme o Pix para liberar o download em HD e converta clientes avulsos em contrato mensal.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <a href="/estudio" target="_blank" rel="noopener noreferrer"
              class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors">
              Abrir p\xE1gina /estudio \u2197
            </a>
            <button type="button" data-action="open-studio-billing"
              class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
              \u2699 Configurar Pix &amp; Pre\xE7os
            </button>
          </div>
        </div>

        <div class="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p class="text-[11px] font-semibold text-[#64748B]">Novos / Em edi\xE7\xE3o</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${a+l}</p>
          </div>
          <div class="p-3.5 rounded-2xl ${d>0?"bg-amber-50 border-amber-300":"bg-[#FFF5EE] border-[#FFD7BA]"} border">
            <p class="text-[11px] font-semibold ${d>0?"text-amber-800":"text-[#C2410C]"}">Comprovantes p/ conferir</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold ${d>0?"text-amber-700":"text-[#FF7314]"}">${d}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <p class="text-[11px] font-semibold text-emerald-700">V\xEDdeos liberados</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold text-emerald-800">${u}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p class="text-[11px] font-semibold text-[#64748B]">Recebido (Avulsos)</p>
            <p class="mt-1 font-display text-base sm:text-lg font-extrabold text-[#0F172A]">
              ${r(kr(m))}
              ${p>0?`<span class="block text-[11px] font-bold text-[#FF7314]">+ ${r(kr(p))} a receber</span>`:""}
            </p>
          </div>
        </div>

        <div class="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            ${[["all",`Todos (${n.length})`],["enviado",`Novos (${a})`],["em_edicao",`Em edi\xE7\xE3o (${l})`],["aguardando_pagamento","Aguardando Pix"],["pagamento_em_analise",`Comprovantes (${d})`],["liberado",`Liberados (${u})`]].map(([b,E])=>`
                  <button type="button" data-studio-admin-filter="${b}"
                    class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${t===b?"bg-[#FF7314] text-white border-[#FF7314]":"bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
                    ${E}
                  </button>
                `).join("")}
          </div>
          ${e?.pixKey?`<span class="text-[11px] text-[#64748B] font-medium">Chave Pix: <strong class="text-[#0F172A]">${r(e.pixKey)}</strong> \u2022 Padr\xE3o: <strong class="text-[#FF7314]">${r(kr(e.defaultPriceCents))}</strong></span>`:""}
        </div>
      </div>

      ${s.length===0?`<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center space-y-2">
               <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Nenhum pedido freelance nesta etapa</h2>
               <p class="text-sm text-[#64748B]">Assim que uma escola ou empresa subir um v\xEDdeo em <strong>/estudio</strong>, o pedido aparecer\xE1 aqui em tempo real.</p>
             </div>`:`<div class="space-y-4">
               ${s.map(b=>jw(b,{escapeHtml:r,formatDateBr:i})).join("")}
             </div>`}
    </section>
  `}function jw(n,{escapeHtml:e,formatDateBr:t}){let r=Vi[n.status]||Vi.enviado,i=yg[n.paymentStatus]||yg.pendente,s=n.status==="liberado"&&(n.paymentStatus==="pago"||n.paymentStatus==="isento"),a=(Number(n.priceCents||0)/100).toFixed(2).replace(".",",");return`
    <article class="bg-white rounded-3xl border ${n.status==="pagamento_em_analise"?"border-amber-300 shadow-md":s?"border-emerald-200 shadow-sm":"border-[#E2E8F0] shadow-sm"} p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div class="space-y-2 min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white text-[11px] font-mono font-extrabold">${e(n.trackingCode)}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${r.cls}">${r.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${i.cls}">${i.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${e(n.segment||"Avulso")}</span>
          </div>
          <h2 class="font-display text-lg sm:text-xl font-extrabold text-[#0F172A] leading-snug break-words">${e(n.title)}</h2>
          <p class="text-xs text-[#475569]">
            <strong>${e(n.organizationName)}</strong> &bull; ${e(n.contactName)}
            &bull; WhatsApp: <strong>${e(n.whatsapp)}</strong> &bull; ${e(n.email)}
          </p>
          <p class="text-[11px] text-[#64748B]">
            ${e(Mw[n.objective]||n.objective)} &bull; ${e(Bw[n.format]||n.format)} &bull; ${e(Uw[n.editStyle]||n.editStyle)}
            ${n.captionsRequested?" \u2022 Com legendas":""}
            ${n.desiredDate?` \u2022 Prazo: <strong>${e(t(n.desiredDate))}</strong>`:""}
          </p>
        </div>

        <div class="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0 p-3 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA]">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">Valor avulso</span>
          <strong class="font-display text-lg font-extrabold text-[#FF7314]">${e(kr(n.priceCents))}</strong>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-7 space-y-3">
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
            <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Mini-briefing do contratante</p>
            <p class="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${e(n.briefingNotes)}</p>
            ${n.musicPreference?`<p class="text-[11px] text-[#64748B] pt-1"><strong>M\xFAsica / Ref.:</strong> ${e(n.musicPreference)}</p>`:""}
          </div>

          <div class="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2.5">
            <div class="min-w-0">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">V\xEDdeo bruto recebido</p>
              <p class="text-xs font-bold text-[#0F172A] mt-0.5 break-all">
                ${n.rawSourceType==="link"?"Link externo (Drive / WeTransfer)":`${e(n.rawFileName||"video-bruto.mp4")}${n.rawSizeBytes?` \u2022 ${xg(n.rawSizeBytes)}`:""}`}
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              ${n.rawSourceType==="link"?`<a href="${e(n.rawExternalUrl)}" target="_blank" rel="noopener noreferrer"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]">
                       Abrir link bruto \u2197
                     </a>`:`<button type="button" data-studio-admin-dl="${e(n.id)}" data-kind="raw"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">
                       \u2193 Baixar v\xEDdeo bruto
                     </button>`}
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button type="button" data-studio-admin-magic="${e(n.id)}"
              class="px-3 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
              \u{1F517} Copiar link do cliente
            </button>
            <button type="button" data-studio-admin-wa="${e(n.id)}"
              class="px-3 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer">
              Enviar link &amp; status no WhatsApp \u2192
            </button>
            <button type="button" data-studio-admin-convert="${e(n.id)}"
              class="px-3 py-2 rounded-xl text-xs font-bold text-[#C2410C] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
              + Converter em Cliente Mensal
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="h-full p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div class="flex items-center justify-between gap-2">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#FF7314]">Entrega &amp; Libera\xE7\xE3o</p>
              ${n.hasFinalVideo?'<span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">\u2713 Final anexado</span>':'<span class="px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600 text-[10px] font-bold">Sem final</span>'}
            </div>

            ${n.receiptNote||n.hasReceiptFile?`<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                     <p class="text-[11px] font-extrabold text-amber-900">Aviso / Comprovante do cliente:</p>
                     ${n.receiptNote?`<p class="text-xs text-[#0F172A]">${e(n.receiptNote)}</p>`:""}
                     ${n.hasReceiptFile?`<button type="button" data-studio-admin-receipt="${e(n.id)}"
                              class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 text-[11px] font-bold hover:bg-amber-100 cursor-pointer">
                              \u{1F4CE} Abrir comprovante
                            </button>`:""}
                   </div>`:""}

            <form data-form="admin-studio-order" data-id="${e(n.id)}" class="space-y-2.5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Etapa</label>
                  <select name="status" class="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A]">
                    ${Object.entries(Vi).map(([l,d])=>`<option value="${l}" ${n.status===l?"selected":""}>${d.label}</option>`).join("")}
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Valor (R$)</label>
                  <input name="priceBrl" type="text" value="${e(a)}"
                    class="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
                </div>
              </div>

              <div>
                <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Link de pagamento opcional (Cart\xE3o / Checkout)</label>
                <input name="paymentLink" type="url" value="${e(n.paymentLink||"")}" placeholder="https://... (opcional al\xE9m do Pix)"
                  class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
              </div>

              <div>
                <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Mensagem para o cliente</label>
                <textarea name="adminNotes" rows="2" maxlength="1200" placeholder="Ex: Edi\xE7\xE3o pronta! Assista \xE0 pr\xE9via e fa\xE7a o Pix para baixar em HD."
                  class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] focus:border-[#FF7314] focus:outline-none">${e(n.adminNotes||"")}</textarea>
              </div>

              <button type="submit" class="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#FF7314] hover:text-[#FF7314] cursor-pointer">
                Salvar altera\xE7\xF5es
              </button>
            </form>

            <div class="pt-2 border-t border-[#E2E8F0] space-y-2">
              <button type="button" data-studio-admin-upload-final="${e(n.id)}"
                class="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
                ${n.hasFinalVideo?"\u2191 Substituir V\xEDdeo Final Editado":"\u2191 Enviar V\xEDdeo Final Editado"}
              </button>

              ${s?`<button type="button" data-studio-admin-reopen="${e(n.id)}"
                       class="w-full py-2 px-3 rounded-xl text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 cursor-pointer">
                       \u{1F512} Bloquear download novamente
                     </button>`:`<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                       <button type="button" data-studio-admin-confirm="${e(n.id)}"
                         class="btn-shine py-2.5 px-3 rounded-xl text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">
                         \u2713 Confirmar Pago e Liberar
                       </button>
                       <button type="button" data-studio-admin-waive="${e(n.id)}"
                         class="py-2.5 px-3 rounded-xl text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 cursor-pointer">
                         Liberar Cortesia
                       </button>
                     </div>`}
            </div>
          </div>
        </div>
      </div>

      <div class="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
        <span class="text-[#94A3B8]">Ref Pix: ${e(n.pixTxId||n.trackingCode)}</span>
        <button type="button" data-studio-admin-delete="${e(n.id)}" data-title="${e(n.title)}"
          class="font-semibold text-red-600 hover:text-red-800 cursor-pointer">
          Excluir pedido
        </button>
      </div>
    </article>
  `}async function Xe(n,e,t={}){if(!n)throw new Error("Fa\xE7a login como administrador.");let r=await n.getIdToken(),i=await fetch(e,{...t,headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`,...t.headers||{}}}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`Erro (${i.status}).`);return s}async function qw({user:n,orderId:e,file:t,onProgress:r}){let i=await n.getIdToken(),s=Math.ceil(t.size/563200);for(let a=0;a<s;a+=1){let l=a*563200,d=Math.min(t.size,l+563200),u=await t.slice(l,d).arrayBuffer(),m=await fetch(`/api/studio/orders/${encodeURIComponent(e)}/chunk?kind=final&index=${a}&total=${s}`,{method:"POST",headers:{"Content-Type":"application/octet-stream",Authorization:`Bearer ${i}`},body:u}),p=await m.json().catch(()=>({}));if(!m.ok)throw new Error(p.error||`Falha no bloco ${a+1}/${s}.`);r&&r(Math.round((a+1)/s*100),a+1,s)}return Xe(n,`/api/studio/orders/${encodeURIComponent(e)}/complete-upload`,{method:"POST",body:JSON.stringify({kind:"final",fileName:t.name,mimeType:t.type||"video/mp4"})})}function wg({getState:n,requireAuth:e,showToast:t,closeModal:r,escapeHtml:i,onBillingUpdated:s,onConvertToMonthlyClient:a}){async function l(){let p=n();if(!p.user||!p.isAdmin)return null;try{let b=await Xe(p.user,"/api/studio/admin/billing",{method:"GET"});return b.settings&&s&&s(b.settings),b.settings}catch{return null}}async function d(){let p=n();if(!e()||!p.isAdmin)return;let b=document.getElementById("modal-root");if(!b)return;document.body.style.overflow="hidden";let E=await l()||p.billingSettings||{pixKey:"65564010000103",pixKeyType:"cnpj",merchantName:"YUUKI MARKETING EDUC",merchantCity:"GUARULHOS",defaultPriceCents:18e3,expressPriceCents:26e3,paymentInstructions:"",defaultPaymentLink:"",sandboxInstantPayEnabled:!0},_=(Number(E.defaultPriceCents||0)/100).toFixed(2).replace(".",","),F=(Number(E.expressPriceCents||0)/100).toFixed(2).replace(".",",");b.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">Est\xFAdio de Edi\xE7\xF5es</span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Pix &amp; Pre\xE7os das Edi\xE7\xF5es Avulsas</h2>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">\u2715</button>
          </div>
          <form id="modal-studio-billing-form" class="mt-5 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold mb-1">Tipo da Chave Pix</label>
                <select name="pixKeyType" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">
                  <option value="cnpj" ${E.pixKeyType==="cnpj"?"selected":""}>CNPJ</option>
                  <option value="cpf" ${E.pixKeyType==="cpf"?"selected":""}>CPF</option>
                  <option value="telefone" ${E.pixKeyType==="telefone"?"selected":""}>Telefone</option>
                  <option value="email" ${E.pixKeyType==="email"?"selected":""}>E-mail</option>
                  <option value="aleatoria" ${E.pixKeyType==="aleatoria"?"selected":""}>Aleat\xF3ria</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Chave Pix *</label>
                <input name="pixKey" type="text" required value="${i(E.pixKey||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold mb-1">Nome no Pix (at\xE9 25)</label>
                <input name="merchantName" type="text" maxlength="25" value="${i(E.merchantName||"YUUKI MARKETING EDUC")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Cidade (at\xE9 15)</label>
                <input name="merchantCity" type="text" maxlength="15" value="${i(E.merchantCity||"GUARULHOS")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold mb-1">Pre\xE7o Padr\xE3o Avulso (R$)</label>
                <input name="defaultPriceBrl" type="text" value="${i(_)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-bold" />
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Pre\xE7o Urgente / Express (R$)</label>
                <input name="expressPriceBrl" type="text" value="${i(F)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-bold" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Link de pagamento padr\xE3o (opcional \u2014 Mercado Pago / Stripe)</label>
              <input name="defaultPaymentLink" type="url" value="${i(E.defaultPaymentLink||"")}" placeholder="https://..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Instru\xE7\xF5es na tela do Pix</label>
              <textarea name="paymentInstructions" rows="2" maxlength="500" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${i(E.paymentInstructions||"")}</textarea>
            </div>
            <label class="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] cursor-pointer">
              <input name="sandboxInstantPayEnabled" type="checkbox" ${E.sandboxInstantPayEnabled?"checked":""} class="mt-0.5 w-4 h-4 accent-[#FF7314]" />
              <span class="text-xs text-[#0F172A] leading-relaxed"><strong>Modo Teste:</strong> exibir bot\xE3o "Simular pagamento aprovado" no checkout (desmarque quando for cobrar clientes reais).</span>
            </label>
            <div class="pt-2 flex justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar</button>
            </div>
          </form>
        </div>
      </div>
    `,b.querySelector("[data-modal-backdrop]")?.addEventListener("click",R=>{(R.target===R.currentTarget||R.target.closest("[data-close-modal]"))&&r()}),b.querySelector("#modal-studio-billing-form")?.addEventListener("submit",async R=>{R.preventDefault();let M=new FormData(R.currentTarget);try{let L=await Xe(p.user,"/api/studio/admin/billing",{method:"PUT",body:JSON.stringify({pixKeyType:String(M.get("pixKeyType")||"cnpj"),pixKey:String(M.get("pixKey")||"").trim(),merchantName:String(M.get("merchantName")||"").trim(),merchantCity:String(M.get("merchantCity")||"").trim(),defaultPriceCents:Qd(M.get("defaultPriceBrl")),expressPriceCents:Qd(M.get("expressPriceBrl")),defaultPaymentLink:String(M.get("defaultPaymentLink")||"").trim(),paymentInstructions:String(M.get("paymentInstructions")||"").trim(),sandboxInstantPayEnabled:M.get("sandboxInstantPayEnabled")==="on"})});L.settings&&s&&s(L.settings),t("Configura\xE7\xF5es do Est\xFAdio de Edi\xE7\xF5es salvas!"),r()}catch(L){t(L?.message||"Erro ao salvar.","error")}})}function u(p){let b=n();if(!e()||!b.isAdmin)return;let E=document.getElementById("modal-root");if(!E)return;document.body.style.overflow="hidden";let _="upload",F=null;E.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-xl p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">Entrega Protegida por Pix</span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Enviar V\xEDdeo Final Editado</h2>
              <p class="text-xs text-[#64748B] mt-0.5">${i(p.trackingCode)} &bull; ${i(p.title)} (${i(p.organizationName)})</p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">\u2715</button>
          </div>

          <form id="modal-studio-final-form" class="mt-5 space-y-4">
            <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <button type="button" data-fm="upload" class="py-2 px-3 rounded-xl text-xs font-bold bg-[#FF7314] text-white cursor-pointer">\u2191 Subir v\xEDdeo final (25 MB)</button>
              <button type="button" data-fm="link" class="py-2 px-3 rounded-xl text-xs font-bold text-[#475569] cursor-pointer">\u{1F512} Link HD protegido</button>
            </div>

            <div id="sf-upload-box">
              <label class="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl border-2 border-dashed border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE] cursor-pointer text-center">
                <input id="sf-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
                <span class="w-10 h-10 rounded-xl bg-white border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center font-extrabold text-lg">\u2191</span>
                <p class="text-sm font-bold text-[#0F172A]">Escolher v\xEDdeo final editado</p>
                <p class="text-xs text-[#64748B]">Libera pr\xE9via com marca d'\xE1gua e download HD somente ap\xF3s o Pix.</p>
                <p id="sf-meta" class="text-xs font-bold text-[#FF7314] hidden"></p>
              </label>
            </div>

            <div id="sf-link-box" class="hidden space-y-3">
              <div>
                <label class="block text-xs font-bold mb-1">Link HD protegido (s\xF3 libera ao cliente ap\xF3s pago) *</label>
                <input name="finalExternalUrl" type="url" placeholder="https://drive.google.com/..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Nome do arquivo exibido</label>
                <input name="finalFileName" type="text" value="${i(`${p.title} \u2014 Final HD.mp4`)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>

            <div id="sf-prog" class="hidden p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
              <div class="flex justify-between text-xs font-bold text-[#C2410C]">
                <span id="sf-prog-lbl">Enviando v\xEDdeo final...</span>
                <span id="sf-prog-pct">0%</span>
              </div>
              <div class="h-2 rounded-full bg-white overflow-hidden"><div id="sf-prog-bar" class="h-full bg-[#FF7314]" style="width:0%"></div></div>
            </div>

            <div class="pt-2 flex justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button id="sf-submit" type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar Arquivo Final</button>
            </div>
          </form>
        </div>
      </div>
    `,E.querySelector("[data-modal-backdrop]")?.addEventListener("click",L=>{(L.target===L.currentTarget||L.target.closest("[data-close-modal]"))&&r()});let R=E.querySelector("#sf-upload-box"),M=E.querySelector("#sf-link-box");E.querySelectorAll("[data-fm]").forEach(L=>{L.addEventListener("click",()=>{_=L.dataset.fm,E.querySelectorAll("[data-fm]").forEach(j=>{j.className=j.dataset.fm===_?"py-2 px-3 rounded-xl text-xs font-bold bg-[#FF7314] text-white cursor-pointer":"py-2 px-3 rounded-xl text-xs font-bold text-[#475569] cursor-pointer"}),R.classList.toggle("hidden",_!=="upload"),M.classList.toggle("hidden",_!=="link")})}),E.querySelector("#sf-file")?.addEventListener("change",L=>{let j=L.target.files?.[0];if(!j)return;if(j.size>26214400){t('Arquivo acima de 25 MB. Use a aba "Link HD protegido"!',"error");return}F=j;let H=E.querySelector("#sf-meta");H.textContent=`\u2713 ${j.name} (${xg(j.size)})`,H.classList.remove("hidden")}),E.querySelector("#modal-studio-final-form")?.addEventListener("submit",async L=>{L.preventDefault();let j=new FormData(L.currentTarget),H=E.querySelector("#sf-submit");H.disabled=!0,H.textContent="Salvando...";try{if(_==="upload"){if(!F)throw new Error("Selecione o v\xEDdeo final.");E.querySelector("#sf-prog").classList.remove("hidden"),await qw({user:b.user,orderId:p.id,file:F,onProgress:(ce,J,T)=>{E.querySelector("#sf-prog-lbl").textContent=`Subindo arquivo final (${J}/${T})...`,E.querySelector("#sf-prog-pct").textContent=`${ce}%`,E.querySelector("#sf-prog-bar").style.width=`${ce}%`}})}else{let ce=String(j.get("finalExternalUrl")||"").trim(),J=String(j.get("finalFileName")||"").trim();if(!ce)throw new Error("Informe o link protegido do arquivo final.");await Xe(b.user,`/api/studio/admin/orders/${encodeURIComponent(p.id)}`,{method:"PATCH",body:JSON.stringify({finalExternalUrl:ce,finalFileName:J})})}t("V\xEDdeo final salvo! Agora voc\xEA pode enviar o link no WhatsApp do cliente para pagamento."),r()}catch(ce){t(ce?.message||"Erro ao enviar arquivo final.","error"),H.disabled=!1,H.textContent="Salvar Arquivo Final"}})}function m({setFilter:p,getOrders:b}){let E=n();document.querySelectorAll("[data-studio-admin-filter]").forEach(_=>{_.addEventListener("click",()=>p(_.dataset.studioAdminFilter||"all"))}),document.querySelectorAll('[data-action="open-studio-billing"]').forEach(_=>{_.addEventListener("click",()=>d())}),document.querySelectorAll("[data-studio-admin-upload-final]").forEach(_=>{_.addEventListener("click",()=>{let F=b().find(R=>R.id===_.dataset.studioAdminUploadFinal);F&&u(F)})}),document.querySelectorAll("[data-studio-admin-dl]").forEach(_=>{_.addEventListener("click",async()=>{if(!(!e()||!E.isAdmin))try{let F=await Xe(E.user,`/api/studio/orders/${encodeURIComponent(_.dataset.studioAdminDl)}/access-token`,{method:"POST",body:JSON.stringify({kind:_.dataset.kind||"raw",download:!0})});if(F.sourceType==="link"&&F.externalUrl){window.open(F.externalUrl,"_blank","noopener,noreferrer");return}let R=document.createElement("a");R.href=F.url,R.download=F.fileName||"video.mp4",document.body.appendChild(R),R.click(),R.remove(),t("Download iniciado!")}catch(F){t(F?.message||"Erro ao baixar.","error")}})}),document.querySelectorAll("[data-studio-admin-receipt]").forEach(_=>{_.addEventListener("click",async()=>{if(!(!e()||!E.isAdmin))try{let F=await Xe(E.user,`/api/studio/orders/${encodeURIComponent(_.dataset.studioAdminReceipt)}/access-token`,{method:"POST",body:JSON.stringify({kind:"receipt",download:!1})});window.open(F.url,"_blank","noopener,noreferrer")}catch(F){t(F?.message||"Comprovante indispon\xEDvel.","error")}})}),document.querySelectorAll("[data-studio-admin-magic]").forEach(_=>{_.addEventListener("click",async()=>{if(!(!e()||!E.isAdmin))try{let F=await Xe(E.user,`/api/studio/admin/orders/${encodeURIComponent(_.dataset.studioAdminMagic)}/magic-link`,{method:"GET"}),R=`${window.location.origin}${F.path}`;await navigator.clipboard.writeText(R),t("Link direto do cliente copiado!")}catch(F){t(F?.message||"Erro ao gerar link.","error")}})}),document.querySelectorAll("[data-studio-admin-wa]").forEach(_=>{_.addEventListener("click",async()=>{if(!e()||!E.isAdmin)return;let F=b().find(R=>R.id===_.dataset.studioAdminWa);if(F)try{let R=await Xe(E.user,`/api/studio/admin/orders/${encodeURIComponent(F.id)}/magic-link`,{method:"GET"}),M=`${window.location.origin}${R.path}`,L=String(F.whatsapp||"").replace(/\D/g,""),j=L.startsWith("55")?L:`55${L}`,H=(Vi[F.status]||Vi.enviado).label,ce=`Ol\xE1 ${F.contactName||""}! Aqui \xE9 o Gabriel da Yuuki. Atualiza\xE7\xE3o do seu v\xEDdeo "${F.title}" (${F.trackingCode}): ${H}.

Acesse a pr\xE9via, Pix ou download em HD direto por aqui:
${M}`;window.open(`https://wa.me/${j}?text=${encodeURIComponent(ce)}`,"_blank","noopener,noreferrer")}catch(R){t(R?.message||"Erro ao montar mensagem WhatsApp.","error")}})}),document.querySelectorAll("[data-studio-admin-convert]").forEach(_=>{_.addEventListener("click",()=>{let F=b().find(R=>R.id===_.dataset.studioAdminConvert);F&&a&&a(F)})}),document.querySelectorAll('[data-form="admin-studio-order"]').forEach(_=>{_.addEventListener("submit",async F=>{if(F.preventDefault(),!e()||!E.isAdmin)return;let R=new FormData(_);try{await Xe(E.user,`/api/studio/admin/orders/${encodeURIComponent(_.dataset.id)}`,{method:"PATCH",body:JSON.stringify({status:String(R.get("status")||""),priceCents:Qd(R.get("priceBrl")),paymentLink:String(R.get("paymentLink")||"").trim(),adminNotes:String(R.get("adminNotes")||"").trim()})}),t("Pedido avulso atualizado!")}catch(M){t(M?.message||"Erro ao salvar.","error")}})}),document.querySelectorAll("[data-studio-admin-confirm]").forEach(_=>{_.addEventListener("click",async()=>{if(!(!e()||!E.isAdmin)&&window.confirm("Confirmar pagamento e liberar o v\xEDdeo final em HD + CTA de contrato mensal?"))try{await Xe(E.user,`/api/studio/admin/orders/${encodeURIComponent(_.dataset.studioAdminConfirm)}/confirm-payment`,{method:"POST",body:JSON.stringify({waive:!1})}),t("Pago! Download em HD liberado para o cliente.")}catch(F){t(F?.message||"Erro ao confirmar.","error")}})}),document.querySelectorAll("[data-studio-admin-waive]").forEach(_=>{_.addEventListener("click",async()=>{if(!(!e()||!E.isAdmin)&&window.confirm("Liberar este v\xEDdeo avulso como cortesia?"))try{await Xe(E.user,`/api/studio/admin/orders/${encodeURIComponent(_.dataset.studioAdminWaive)}/confirm-payment`,{method:"POST",body:JSON.stringify({waive:!0})}),t("V\xEDdeo liberado como cortesia!")}catch(F){t(F?.message||"Erro ao liberar.","error")}})}),document.querySelectorAll("[data-studio-admin-reopen]").forEach(_=>{_.addEventListener("click",async()=>{if(!(!e()||!E.isAdmin)&&window.confirm("Bloquear novamente o download final?"))try{await Xe(E.user,`/api/studio/admin/orders/${encodeURIComponent(_.dataset.studioAdminReopen)}/reopen-payment`,{method:"POST",body:JSON.stringify({})}),t("Download bloqueado novamente.")}catch(F){t(F?.message||"Erro ao bloquear.","error")}})}),document.querySelectorAll("[data-studio-admin-delete]").forEach(_=>{_.addEventListener("click",async()=>{if(!(!e()||!E.isAdmin)&&window.confirm(`Excluir o pedido avulso "${_.dataset.title||""}"?`))try{await Xe(E.user,`/api/studio/admin/orders/${encodeURIComponent(_.dataset.studioAdminDelete)}`,{method:"DELETE"}),t("Pedido exclu\xEDdo.")}catch(F){t(F?.message||"Erro ao excluir.","error")}})})}return{loadBillingSettings:l,openBillingModal:d,wireEvents:m}}var Rr="gabriel.yuuki.okuno@gmail.com",Og="clientes.yuukimarketing.com",pu="https://wa.me/5511989594217";function Vg(n){let e=String(n||"").trim();if(!e)return"";if(e.includes("@"))return e.toLowerCase();let t=e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");return t?`${t}@${Og}`:""}function Lt(n,e=""){let t=String(n||"").trim().toLowerCase();return t.endsWith(`@${Og}`)?e||t.split("@")[0]:t}(function(){let e=new URL(window.location.href);e.hostname==="127.0.0.1"&&(e.hostname="localhost",window.location.replace(e.toString()))})();var an=()=>{let n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`},Bn=()=>{let n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`},Un=n=>{let e=new Date;return e.setDate(e.getDate()+n),`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},jn=[{id:"preview-colegio-canada",name:"Col\xE9gio Canad\xE1",segment:"Escola Particular",clientEmail:"colegio-canada@clientes.yuukimarketing.com",status:"ativo",plan:"Gest\xE3o Completa + Reels",monthlyReelsGoal:8,contactName:"Coordena\xE7\xE3o Col\xE9gio Canad\xE1",whatsapp:"(11) 99999-0001",instagram:"@colegiocanada",logoUrl:"/logo-colegio-canada.png",notes:"Login: Col\xE9gio Canad\xE1 | Campanha de matr\xEDculas e produ\xE7\xE3o recorrente de Reels institucionais.",driveUrl:"https://drive.google.com",canvaUrl:"https://www.canva.com",adsReportUrl:"https://lookerstudio.google.com",brandGuidelines:"Tom acolhedor, foco em resultados acad\xEAmicos, seguran\xE7a e rotina dos laborat\xF3rios."},{id:"preview-poliedro-guarulhos",name:"Curso Poliedro Guarulhos",segment:"Pr\xE9-Vestibular",clientEmail:"curso-poliedro-guarulhos@clientes.yuukimarketing.com",status:"ativo",plan:"Capta\xE7\xE3o + Produ\xE7\xE3o de Reels",monthlyReelsGoal:10,contactName:"Equipe Poliedro Guarulhos",whatsapp:"(11) 99999-0002",instagram:"@poliedroguarulhos",logoUrl:"/logo-poliedro-guarulhos.png",notes:"Login: Curso Poliedro Guarulhos | Foco em aprova\xE7\xF5es, vestibulares e aulas abertas.",driveUrl:"https://drive.google.com",canvaUrl:"",adsReportUrl:"https://lookerstudio.google.com",brandGuidelines:"Tom de alta performance, foco em aprova\xE7\xF5es USP/Unicamp/ITA e simulados."},{id:"preview-prof-almir",name:"Almir Vieira",segment:"Professor Independente",clientEmail:"almir-vieira@clientes.yuukimarketing.com",status:"ativo",plan:"Posicionamento & Reels de Qu\xEDmica",monthlyReelsGoal:12,contactName:"Prof. Almir Vieira",whatsapp:"(11) 99999-0004",instagram:"@profalmirvieira",logoUrl:"/foto-almir-vieira.png",notes:"Login: Almir Vieira | S\xE9rie de Reels de Qu\xEDmica para ENEM e Fuvest.",driveUrl:"",canvaUrl:"",adsReportUrl:"",brandGuidelines:"Did\xE1tica direta, experimentos r\xE1pidos e dicas certeiras de vestibular."}],zw=[{id:"prev-brief-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"contato@colegiocanada.com.br",createdByUid:"preview",title:"Campanha Matr\xEDculas 2027 \u2014 Ensino M\xE9dio",objective:"matriculas",format:"reels",targetAudience:"Pais de alunos do 9\xBA ano e 1\xBA ano em Guarulhos",coreMessage:"Mostrar os diferenciais dos laborat\xF3rios de ci\xEAncias, orienta\xE7\xE3o vocacional e aprova\xE7\xF5es nos principais vestibulares.",cta:"Agendar visita presencial pelo WhatsApp",referenceUrl:"https://instagram.com/agencia.yuuki",desiredDate:Un(5),urgency:"campanha_critica",status:"em_analise",agencyVerdict:"viavel",agencyAnalysis:"Excelente pauta! Sugiro abrirmos os primeiros 3 segundos dentro do laborat\xF3rio com um aluno apresentando o experimento, e fecharmos com convite direto da coordena\xE7\xE3o para visita.",linkedDeliverableId:""},{id:"prev-brief-2",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"marketing@poliedroguarulhos.com.br",createdByUid:"preview",title:"Aul\xE3o Aberto de Revis\xE3o Fuvest & ENEM",objective:"evento",format:"ads",targetAudience:"Vestibulandos de Guarulhos e regi\xE3o (16 a 21 anos)",coreMessage:"Divulgar inscri\xE7\xF5es gratuitas para o aul\xE3o presencial com professores especialistas e material incluso.",cta:"Garantir vaga gratuita no link da bio",referenceUrl:"",desiredDate:Un(8),urgency:"alta",status:"recebido",agencyVerdict:"pendente",agencyAnalysis:"",linkedDeliverableId:""}],Gw=[{id:"prev-idea-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"contato@colegiocanada.com.br",title:'Reel: "3 perguntas que todo pai faz na visita \xE0 escola"',hook:"Come\xE7ar no port\xE3o com a coordenadora respondendo de forma objetiva sobre acolhimento, seguran\xE7a e ensino m\xE9dio.",category:"reels",status:"aprovada_calendario",priority:"alta",authorRole:"agencia",authorUid:"preview-admin",authorName:"Gabriel Yuuki",authorEmail:Rr,upvoterIds:["u1","u2"],upvoteCount:2,targetMonth:an(),referenceUrl:"",agencyNotes:"Grava\xE7\xE3o r\xE1pida de 15 min com microfone lapela \u2014 \xF3timo para rodar em tr\xE1fego local."},{id:"prev-idea-2",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"contato@colegiocanada.com.br",title:"Bastidores da Feira de Ci\xEAncias com depoimento dos pais",hook:"Captar rea\xE7\xF5es espont\xE2neas das fam\xEDlias visitando os estandes dos alunos do Ensino Fundamental II.",category:"bastidores",status:"ideia",priority:"media",authorRole:"cliente",authorUid:"preview-client",authorName:"Coordena\xE7\xE3o Col\xE9gio Canad\xE1",authorEmail:"contato@colegiocanada.com.br",upvoterIds:["u1"],upvoteCount:1,targetMonth:an(),referenceUrl:"",agencyNotes:""},{id:"prev-idea-3",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"marketing@poliedroguarulhos.com.br",title:'S\xE9rie "1 minuto de aprova\xE7\xE3o" com ex-alunos na USP',hook:"Entrevistas curtas contando a rotina de simulados e qual conselho dariam para quem est\xE1 estudando agora.",category:"depoimento",status:"em_producao",priority:"alta",authorRole:"agencia",authorUid:"preview-admin",authorName:"Gabriel Yuuki",authorEmail:Rr,upvoterIds:["u1","u2","u3"],upvoteCount:3,targetMonth:an(),referenceUrl:"",agencyNotes:"Formato com maior reten\xE7\xE3o e compartilhamento entre estudantes."}],Ww=[{id:"prev-del-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"contato@colegiocanada.com.br",title:"Reel \u2014 Tour pelos laborat\xF3rios e rotina escolar",category:"reels",status:"aguardando_cliente",dueDate:Un(3),previewUrl:"https://instagram.com/agencia.yuuki",description:"Edi\xE7\xE3o finalizada com legenda din\xE2mica e chamada para agendamento de visita.",clientFeedback:""},{id:"prev-del-2",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"marketing@poliedroguarulhos.com.br",title:"Relat\xF3rio Mensal de Capta\xE7\xE3o e Reels",category:"relatorio",status:"aprovado",dueDate:Un(1),previewUrl:"https://instagram.com/agencia.yuuki",description:"Consolidado de alcance org\xE2nico, leads qualificados e custo por matr\xEDcula.",clientFeedback:"Aprovado pela dire\xE7\xE3o!"}],Kw=[{id:"prev-task-1",clientId:"preview-colegio-canada",clientName:"Col\xE9gio Canad\xE1",clientEmail:"colegio-canada@clientes.yuukimarketing.com",title:"Gravar v\xEDdeo tour nos laborat\xF3rios",date:Un(2),done:!1},{id:"prev-task-2",clientId:"preview-poliedro-guarulhos",clientName:"Curso Poliedro Guarulhos",clientEmail:"curso-poliedro-guarulhos@clientes.yuukimarketing.com",title:"Publicar Reel de depoimento de ex-aluno",date:Un(4),done:!1}];function Lg(){return(window.location.pathname||"/").replace(/\/+$/,"").toLowerCase()||"/"}function Hw(){return new URLSearchParams(window.location.search).get("preview")==="1"}function $g(){let n=Lg(),e=Hw();return n==="/admin"&&e?"open-admin":(n==="/portal"||n==="/clientes")&&e?"open-client":"login"}var f={authReady:!1,user:null,isAdmin:!1,view:$g(),openClientId:jn[0].id,loginInput:"",showPassword:!1,signingIn:!1,authSwitching:!1,unverifiedAuthError:!1,authError:null,adminTab:"briefings",adminSelectedClientId:null,adminClientTab:"calendar",adminShowRequests:!1,adminShowStudioHub:!1,studioFilterStatus:"all",clientTab:"calendar",previewClientId:null,searchQuery:"",filterClient:"all",deliverableFilterStatus:"all",briefingFilterStatus:"all",ideaFilterStatus:"all",ideaFilterAuthor:"all",ideaSort:"votes",ideaShowDeleted:!1,calendarMonth:an(),selectedCalendarDate:Bn(),calendarShowHolidays:!0,editingCalTaskId:null,clients:[],deliverables:[],briefings:[],ideas:[],calendarTasks:[],accessRequests:[],studioOrders:[],billingSettings:null,loadingData:!1,editingProfile:!1,revisionTargetId:null},tu=null,nu=null,ru=null,iu=null,su=null,ou=null,au=null;function Xo(){[tu,nu,ru,iu,su,ou,au].forEach(n=>{n&&n()}),tu=null,nu=null,ru=null,iu=null,su=null,ou=null,au=null}function Mi(n,e=null){f.view=n,f.authError=null,e&&`${window.location.pathname}${window.location.search}`!==e&&window.history.pushState({},"",e),G()}window.addEventListener("popstate",()=>{f.view=$g(),f.authError=null,G()});function v(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ln(n){let e=String(n||"").trim();if(!e)return"";try{let t=new URL(e);if(t.protocol==="https:"||t.protocol==="http:")return t.toString()}catch{return""}return""}function fu(n){let e=String(n||"").trim();return e?e.startsWith("/")&&!e.startsWith("//")?e:ln(e):""}function Re(n){if(!n)return 0;if(typeof n.toMillis=="function")return n.toMillis();if(typeof n.seconds=="number")return n.seconds*1e3;let e=Date.parse(String(n));return Number.isNaN(e)?0:e}function ct(n){if(!n)return"Sem prazo";if(/^\d{4}-\d{2}-\d{2}$/.test(n)){let[t,r,i]=n.split("-");return`${i}/${r}/${t}`}let e=Re(n);return e?new Date(e).toLocaleDateString("pt-BR"):v(n)}function mu(n){if(!/^\d{4}-\d{2}$/.test(n||""))return n||"";let[e,t]=n.split("-").map(Number);return`${["Janeiro","Fevereiro","Mar\xE7o","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"][(t-1)%12]} ${e}`}function _g(n,e){let[t,r]=n.split("-").map(Number),i=new Date(t,r-1+e,1);return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}`}function Yw(n){if(!/^\d{4}-\d{2}-\d{2}$/.test(n||""))return ct(n);let[e,t,r]=n.split("-").map(Number);return new Date(e,t-1,r).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}function Mg(n){return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}function Qw(n){let e=n%19,t=Math.floor(n/100),r=n%100,i=Math.floor(t/4),s=t%4,a=Math.floor((t+8)/25),l=Math.floor((t-a+1)/3),d=(19*e+t-i-l+15)%30,u=Math.floor(r/4),m=r%4,p=(32+2*s+2*u-d-m)%7,b=Math.floor((e+11*d+22*p)/451),E=Math.floor((d+p-7*b+114)/31),_=(d+p-7*b+114)%31+1;return new Date(n,E-1,_)}function Jd(n,e){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()+e);return Mg(t)}function Ig(n,e,t,r){let i=new Date(n,e-1,1),a=1+(t-i.getDay()+7)%7+(r-1)*7;return`${n}-${String(e).padStart(2,"0")}-${String(a).padStart(2,"0")}`}function Jw(n,e,t){let r=new Date(n,e,0),i=(r.getDay()-t+7)%7,s=r.getDate()-i;return`${n}-${String(e).padStart(2,"0")}-${String(s).padStart(2,"0")}`}function Bg(n,e){let t=`${n}-${String(e).padStart(2,"0")}`,r=(a,l)=>`${n}-${String(a).padStart(2,"0")}-${String(l).padStart(2,"0")}`,i=Qw(n);return[{date:r(1,1),title:"Confraterniza\xE7\xE3o Universal",shortTitle:"Ano Novo",kind:"feriado",tip:"Mensagem de boas-vindas ao novo ano letivo para fam\xEDlias e alunos."},{date:r(1,24),title:"Dia Internacional da Educa\xE7\xE3o",shortTitle:"Dia da Educa\xE7\xE3o",kind:"educacao",tip:"Reel posicionando os diferenciais pedag\xF3gicos da institui\xE7\xE3o."},{date:r(1,25),title:"Anivers\xE1rio de S\xE3o Paulo",shortTitle:"Aniv. SP",kind:"comemorativa",tip:"Conte\xFAdo regional e prepara\xE7\xE3o para a volta \xE0s aulas."},{date:r(3,8),title:"Dia Internacional da Mulher",shortTitle:"Dia da Mulher",kind:"comemorativa",tip:"Homenagem \xE0s educadoras, coordenadoras, alunas e m\xE3es."},{date:r(3,15),title:"Dia da Escola",shortTitle:"Dia da Escola",kind:"educacao",tip:"Tour din\xE2mico pelos espa\xE7os da escola e bastidores do dia a dia."},{date:r(3,22),title:"Dia Mundial da \xC1gua",shortTitle:"Dia da \xC1gua",kind:"comemorativa",tip:"Mostrar projetos de sustentabilidade e ci\xEAncias dos alunos."},{date:r(4,2),title:"Conscientiza\xE7\xE3o do Autismo",shortTitle:"Autismo",kind:"educacao",tip:"Conte\xFAdo de inclus\xE3o e acolhimento escolar."},{date:r(4,18),title:"Dia Nacional do Livro Infantil",shortTitle:"Livro Infantil",kind:"educacao",tip:"Gravar alunos na biblioteca falando do livro favorito."},{date:r(4,19),title:"Dia dos Povos Ind\xEDgenas",shortTitle:"Povos Ind\xEDgenas",kind:"educacao",tip:"Cobertura de atividades culturais realizadas em sala."},{date:r(4,21),title:"Tiradentes",shortTitle:"Tiradentes",kind:"feriado",tip:"Aviso de feriado + dica r\xE1pida de hist\xF3ria para vestibulandos."},{date:r(4,28),title:"Dia da Educa\xE7\xE3o",shortTitle:"Dia da Educa\xE7\xE3o",kind:"educacao",tip:"Depoimento curto de professores ou ex-alunos sobre transforma\xE7\xE3o pela educa\xE7\xE3o."},{date:r(5,1),title:"Dia do Trabalho",shortTitle:"Dia do Trabalho",kind:"feriado",tip:"Homenagem \xE0 equipe escolar e aviso de funcionamento."},{date:Ig(n,5,0,2),title:"Dia das M\xE3es",shortTitle:"Dia das M\xE3es",kind:"comemorativa",tip:"Reel emocionante com recados espont\xE2neos dos alunos para as m\xE3es."},{date:r(5,15),title:"Dia Internacional da Fam\xEDlia",shortTitle:"Dia da Fam\xEDlia",kind:"educacao",tip:"Fortalecer v\xEDnculo escola-fam\xEDlia com fotos e bastidores de eventos."},{date:r(6,5),title:"Dia Mundial do Meio Ambiente",shortTitle:"Meio Ambiente",kind:"educacao",tip:"Mostrar projetos ecol\xF3gicos, hortas ou experimentos de ci\xEAncias."},{date:r(6,12),title:"Dia dos Namorados",shortTitle:"Namorados",kind:"comemorativa",tip:"Pauta leve para engajamento org\xE2nico nos Stories."},{date:r(6,24),title:"S\xE3o Jo\xE3o / Festa Junina",shortTitle:"Festa Junina",kind:"comemorativa",tip:"Cobertura em Reels dos bastidores, quadrilha e participa\xE7\xE3o das fam\xEDlias."},{date:r(7,20),title:"Dia do Amigo",shortTitle:"Dia do Amigo",kind:"comemorativa",tip:"V\xEDdeo leve de amizades constru\xEDdas na escola e no cursinho."},{date:r(7,26),title:"Dia dos Av\xF3s",shortTitle:"Dia dos Av\xF3s",kind:"comemorativa",tip:"Homenagem afetiva que gera alto compartilhamento entre fam\xEDlias."},{date:r(8,11),title:"Dia do Estudante",shortTitle:"Dia do Estudante",kind:"educacao",tip:"Reel protagonista com alunos contando rotina, sonhos e conquistas!"},{date:Ig(n,8,0,2),title:"Dia dos Pais",shortTitle:"Dia dos Pais",kind:"comemorativa",tip:"V\xEDdeo curto com depoimentos surpresa dos alunos para os pais."},{date:r(8,22),title:"Dia do Folclore",shortTitle:"Folclore",kind:"educacao",tip:"Cobertura das atividades culturais e apresenta\xE7\xF5es em sala."},{date:r(9,7),title:"Independ\xEAncia do Brasil",shortTitle:"Independ\xEAncia",kind:"feriado",tip:"Aviso de feriado e in\xEDcio do aquecimento para matr\xEDculas do pr\xF3ximo ano."},{date:r(9,15),title:"Dia do Cliente",shortTitle:"Dia do Cliente",kind:"comemorativa",tip:"Agradecimento \xE0s fam\xEDlias parceiras + prova social."},{date:r(9,21),title:"Dia da \xC1rvore",shortTitle:"Dia da \xC1rvore",kind:"educacao",tip:"Atividades ao ar livre e projetos ambientais da institui\xE7\xE3o."},{date:r(9,22),title:"In\xEDcio da Primavera",shortTitle:"Primavera",kind:"comemorativa",tip:"Abertura visual da temporada de matr\xEDculas e visitas guiadas."},{date:r(10,12),title:"N. Sra. Aparecida & Dia das Crian\xE7as",shortTitle:"Dia das Crian\xE7as",kind:"feriado",tip:"Semana da Crian\xE7a: Reels divertidos com brincadeiras e depoimentos."},{date:r(10,15),title:"Dia do Professor",shortTitle:"Dia do Professor",kind:"educacao",tip:"Uma das datas mais fortes do ano: homenagem real aos professores da casa!"},{date:r(10,29),title:"Dia Nacional do Livro",shortTitle:"Dia do Livro",kind:"educacao",tip:"Indica\xE7\xF5es de leitura de professores para ENEM e vestibulares."},{date:r(10,31),title:"Halloween",shortTitle:"Halloween",kind:"comemorativa",tip:"Cobertura criativa das aulas de ingl\xEAs e fantasias."},{date:r(11,2),title:"Finados",shortTitle:"Finados",kind:"feriado",tip:"Comunicado institucional s\xF3brio sobre funcionamento."},{date:r(11,15),title:"Proclama\xE7\xE3o da Rep\xFAblica",shortTitle:"Proclama\xE7\xE3o",kind:"feriado",tip:"Aviso de feriado + pauta de revis\xE3o de reta final de vestibulares."},{date:r(11,20),title:"Dia da Consci\xEAncia Negra",shortTitle:"Consci\xEAncia Negra",kind:"feriado",tip:"Destacar projetos pedag\xF3gicos, debates e mostras culturais da escola."},{date:Jw(n,11,5),title:"Black Friday / Condi\xE7\xF5es Especiais",shortTitle:"Black Friday",kind:"comemorativa",tip:"Campanha de rematr\xEDcula antecipada ou bolsas de estudo."},{date:r(12,8),title:"Anivers\xE1rio de Guarulhos",shortTitle:"Aniv. Guarulhos",kind:"feriado",tip:"Feriado municipal em Guarulhos \u2014 \xF3timo gancho local de pertencimento!"},{date:r(12,21),title:"In\xEDcio do Ver\xE3o",shortTitle:"Ver\xE3o",kind:"comemorativa",tip:"Clima de f\xE9rias + retrospectiva dos melhores momentos do ano letivo."},{date:r(12,24),title:"V\xE9spera de Natal",shortTitle:"V\xE9spera Natal",kind:"comemorativa",tip:"Mensagem calorosa da dire\xE7\xE3o e equipe para todas as fam\xEDlias."},{date:r(12,25),title:"Natal",shortTitle:"Natal",kind:"feriado",tip:"Post institucional de Feliz Natal."},{date:r(12,31),title:"R\xE9veillon / Virada de Ano",shortTitle:"R\xE9veillon",kind:"comemorativa",tip:"Retrospectiva em Reel das conquistas, eventos e aprova\xE7\xF5es do ano!"},{date:Jd(i,-47),title:"Carnaval",shortTitle:"Carnaval",kind:"feriado",tip:"Aviso de recesso escolar + atividades l\xFAdicas de carnaval na escola."},{date:Jd(i,-2),title:"Sexta-feira Santa",shortTitle:"Sexta Santa",kind:"feriado",tip:"Comunicado de feriado prolongado para pais e alunos."},{date:Mg(i),title:"P\xE1scoa",shortTitle:"P\xE1scoa",kind:"comemorativa",tip:"Mensagem de P\xE1scoa e cobertura das atividades da semana."},{date:Jd(i,60),title:"Corpus Christi",shortTitle:"Corpus Christi",kind:"feriado",tip:"Aviso de feriado e calend\xE1rio de provas/simulados."}].filter(a=>a.date.startsWith(t)).sort((a,l)=>a.date.localeCompare(l.date))}function Xw(n){let e=String(n||"").replace(/\D/g,"").slice(0,11);return e.length<=2?e:e.length<=6?`(${e.slice(0,2)}) ${e.slice(2)}`:e.length<=10?`(${e.slice(0,2)}) ${e.slice(2,6)}-${e.slice(6)}`:`(${e.slice(0,2)}) ${e.slice(2,7)}-${e.slice(7)}`}function O(n,e="success"){let t=document.getElementById("toast-root");if(!t)return;let r=document.createElement("div"),i=e==="error"?"bg-red-50 text-red-800 border-red-200":e==="info"?"bg-[#FFF5EE] text-[#0F172A] border-[#FFD7BA]":"bg-[#131316] text-white border-[#27272A]";r.className=`pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-sm font-medium flex items-center justify-between gap-3 transition-all ${i}`,r.innerHTML=`<span>${v(n)}</span>`,t.appendChild(r),setTimeout(()=>{r.style.opacity="0",r.style.transform="translateY(8px)",setTimeout(()=>r.remove(),250)},3800)}function cn(){return!f.user}function Bi(){return cn()?{clients:jn,deliverables:Ww,briefings:zw,ideas:Gw,calendarTasks:Kw,accessRequests:[],studioOrders:vg}:{clients:f.clients,deliverables:f.deliverables,briefings:f.briefings,ideas:f.ideas,calendarTasks:f.calendarTasks,accessRequests:f.accessRequests,studioOrders:f.studioOrders}}function X(){return f.user?!0:(O("Fa\xE7a login para salvar altera\xE7\xF5es no portal.","info"),Mi("login","/login"),!1)}var Jo={ativo:{label:"Ativo",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},onboarding:{label:"Onboarding",cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},pausado:{label:"Pausado",cls:"bg-slate-100 text-slate-600 border-slate-200"}},qn={em_producao:{label:"Em produ\xE7\xE3o",cls:"bg-sky-50 text-sky-700 border-sky-200"},aguardando_cliente:{label:"Aguardando voc\xEA",cls:"bg-amber-50 text-amber-800 border-amber-200"},ajustes:{label:"Ajustes solicitados",cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},aprovado:{label:"Aprovado",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"}},Ui={reels:"Reels",campanha:"Campanha / Ads",relatorio:"Relat\xF3rio Mensal",arte:"Design / Arte"},lu={matriculas:"Capta\xE7\xE3o de Matr\xEDculas",autoridade:"Autoridade & Posicionamento",evento:"Evento / Feira / Aula Aberta",lancamento:"Lan\xE7amento / Curso Novo",institucional:"Institucional / Aviso"},$i={reels:"Reels / V\xEDdeo Curto",ads:"Campanha de Tr\xE1fego (Ads)",carrossel:"Carrossel / Artes",youtube:"V\xEDdeo Longo / YouTube",cobertura:"Cobertura Presencial"},cu={normal:{label:"Normal",cls:"bg-slate-100 text-slate-700 border-slate-200"},alta:{label:"Alta prioridade",cls:"bg-amber-50 text-amber-800 border-amber-200"},campanha_critica:{label:"Campanha cr\xEDtica",cls:"bg-red-50 text-red-700 border-red-200"}},Mn={recebido:{label:"Recebido",step:1,cls:"bg-amber-50 text-amber-800 border-amber-200"},em_analise:{label:"Em an\xE1lise",step:2,cls:"bg-sky-50 text-sky-700 border-sky-200"},precisa_info:{label:"Precisa de info",step:2,cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},aprovado_producao:{label:"Aprovado p/ produ\xE7\xE3o",step:4,cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},arquivado:{label:"Arquivado",step:0,cls:"bg-slate-100 text-slate-600 border-slate-200"}},Ho={pendente:{label:"Aguardando parecer",cls:"bg-slate-100 text-slate-600"},viavel:{label:"Vi\xE1vel \u2014 pronto p/ produzir",cls:"bg-emerald-100 text-emerald-800"},ajustar_escopo:{label:"Ajustar escopo / gancho",cls:"bg-amber-100 text-amber-900"},aguardar_calendario:{label:"Encaixar no pr\xF3ximo ciclo",cls:"bg-sky-100 text-sky-800"}},du={reels:"Reels",ads:"Campanha / Ads",institucional:"Institucional",bastidores:"Bastidores da Escola",depoimento:"Depoimento / Prova Social"},Li={ideia:{label:"Nova ideia",cls:"bg-slate-100 text-slate-700 border-slate-200"},aprovada_calendario:{label:"Aprovada p/ pauta",cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},em_producao:{label:"Em produ\xE7\xE3o",cls:"bg-sky-50 text-sky-700 border-sky-200"},publicada:{label:"Publicada",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},descartada:{label:"Arquivada",cls:"bg-slate-100 text-slate-500 border-slate-200"}},Ag={baixa:{label:"Baixa",cls:"text-slate-500"},media:{label:"M\xE9dia",cls:"text-amber-700"},alta:{label:"Alta",cls:"text-[#FF7314]"}},Tg={pendente:{label:"Pendente",cls:"bg-amber-50 text-amber-800 border-amber-200"},aprovado:{label:"Aprovado",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},recusado:{label:"Recusado",cls:"bg-red-50 text-red-700 border-red-200"}},Zw=new Set(["admin","gabriel","yuuki","gabriel yuuki","administrador",Rr]);function e_(n){let e=String(n||"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();return Zw.has(e)?Rr:""}function t_(n){let e=e_(n);return e||Vg(n)}function n_(n){let e=n?.code||"";return e==="auth/operation-not-allowed"?"Login por senha temporariamente indispon\xEDvel. Fale com a equipe Yuuki.":e==="auth/invalid-credential"||e==="auth/wrong-password"||e==="auth/user-not-found"?"Login ou senha incorretos. Verifique os dados e tente novamente.":e==="auth/user-disabled"?"Este acesso foi desativado. Fale com a equipe Yuuki.":e==="auth/too-many-requests"?"Muitas tentativas em sequ\xEAncia. Aguarde alguns instantes e tente novamente.":e==="auth/network-request-failed"?"Sem conex\xE3o com a internet. Verifique sua rede e tente novamente.":"N\xE3o foi poss\xEDvel concluir o login agora. Tente novamente em instantes."}async function r_(n,e){let t=String(n||"").trim();f.loginInput=t;let r=t_(t);if(!r){f.authError="Informe seu login para entrar.",G();return}if(!e||e.length<6){f.authError="A senha precisa ter no m\xEDnimo 6 caracteres.",G();return}f.signingIn=!0,f.authSwitching=!0,f.authError=null,G();try{$n.currentUser&&(Xo(),await Ks($n));let i=await xl($n,r,e),s=(i.user.email||"").trim().toLowerCase();f.user=i.user,f.isAdmin=!!(i.user.emailVerified&&s===Rr),f.previewClientId=null,f.adminSelectedClientId=null,f.clientTab="calendar",window.history.replaceState({},"",f.isAdmin?"/admin":"/portal"),qg(i.user)}catch(i){f.authError=n_(i)}finally{f.authSwitching=!1,f.signingIn=!1,G()}}async function Ug(n,e,t){if(!f.user)throw new Error("Fa\xE7a login como administrador primeiro.");let r=await f.user.getIdToken(),i=await fetch("/api/admin/provision-client-auth",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},body:JSON.stringify({email:n,password:e,displayName:t})}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"Erro ao configurar senha no servidor.");return s}var jg=wg({getState:()=>f,requireAuth:()=>X(),showToast:(n,e)=>O(n,e),closeModal:()=>ze(),escapeHtml:n=>v(n),onBillingUpdated:n=>{f.billingSettings=n,G()},onConvertToMonthlyClient:n=>{hu(null,{name:n.organizationName||"",contactName:n.contactName||"",whatsapp:n.whatsapp||"",notes:`Convertido do Est\xFAdio de Edi\xE7\xF5es (Pedido ${n.trackingCode}: "${n.title}"). E-mail: ${n.email||""}`})}});async function Yo(){Xo(),f.clients=[],f.deliverables=[],f.briefings=[],f.ideas=[],f.calendarTasks=[],f.accessRequests=[],f.studioOrders=[],f.billingSettings=null,f.previewClientId=null,f.adminSelectedClientId=null,f.adminShowRequests=!1,f.adminShowStudioHub=!1,f.editingCalTaskId=null,f.unverifiedAuthError=!1,f.authError=null,f.user=null,f.isAdmin=!1,await Ks($n),Mi("login","/login")}function qg(n){if(Xo(),!n)return;let e=(n.email||"").trim().toLowerCase(),t=!!(n.emailVerified&&e===Rr);if(f.isAdmin=t,f.unverifiedAuthError=!1,!n.emailVerified){f.unverifiedAuthError=!0,f.loadingData=!1,G();return}f.loadingData=!0,G();let r=t?he(U,"clients"):Vn(he(U,"clients"),Ln("clientEmail","==",e)),i=t?he(U,"deliverables"):Vn(he(U,"deliverables"),Ln("clientEmail","==",e)),s=t?he(U,"briefings"):Vn(he(U,"briefings"),Ln("clientEmail","==",e)),a=t?he(U,"ideas"):Vn(he(U,"ideas"),Ln("clientEmail","==",e)),l=t?he(U,"calendarTasks"):Vn(he(U,"calendarTasks"),Ln("clientEmail","==",e)),d=t?he(U,"accessRequests"):Vn(he(U,"accessRequests"),Ln("ownerId","==",n.uid)),u=new Set,m=b=>{u.add(b),u.has("clients")&&u.size>=4&&(f.loadingData=!1),G()},p=(b,E)=>{console.error(`Firestore listener error (${E}):`,b),u.add(E),(u.has("clients")||u.size>=4)&&(f.loadingData=!1),G()};tu=on(r,b=>{f.clients=b.docs.map(E=>({id:E.id,...E.data()})).sort((E,_)=>(E.name||"").localeCompare(_.name||"","pt-BR")),m("clients")},b=>p(b,"clients")),nu=on(i,b=>{f.deliverables=b.docs.map(E=>({id:E.id,...E.data()})).sort((E,_)=>Re(_.updatedAt)-Re(E.updatedAt)),m("deliverables")},b=>p(b,"deliverables")),ru=on(s,b=>{f.briefings=b.docs.map(E=>({id:E.id,...E.data()})).sort((E,_)=>Re(_.updatedAt)-Re(E.updatedAt)),m("briefings")},b=>p(b,"briefings")),iu=on(a,b=>{f.ideas=b.docs.map(E=>({id:E.id,...E.data()})).sort((E,_)=>Re(_.updatedAt)-Re(E.updatedAt)),m("ideas")},b=>p(b,"ideas")),su=on(l,b=>{f.calendarTasks=b.docs.map(E=>({id:E.id,...E.data()})).sort((E,_)=>(E.date||"").localeCompare(_.date||"")||Re(E.createdAt)-Re(_.createdAt)),G()},b=>p(b,"calendarTasks")),ou=on(d,b=>{f.accessRequests=b.docs.map(E=>({id:E.id,...E.data()})).sort((E,_)=>Re(_.createdAt)-Re(E.createdAt)),G()},b=>p(b,"accessRequests")),t&&(au=on(he(U,"studioOrders"),b=>{f.studioOrders=b.docs.map(E=>({id:E.id,...E.data()})).sort((E,_)=>Re(_.updatedAt)-Re(E.updatedAt)),G()},b=>p(b,"studioOrders")),jg.loadBillingSettings())}El($n,n=>{f.authSwitching||(f.authReady=!0,f.user=n,n?qg(n):(Xo(),f.isAdmin=!1,f.clients=[],f.deliverables=[],f.briefings=[],f.ideas=[],f.calendarTasks=[],f.accessRequests=[],f.studioOrders=[],f.billingSettings=null,f.previewClientId=null,f.adminSelectedClientId=null,f.adminShowStudioHub=!1,f.unverifiedAuthError=!1,f.loadingData=!1,G()))});async function i_(){if(!X(!0))return;let n=jn.map(({id:r,...i})=>i),e=new Set(f.clients.map(r=>(r.clientEmail||"").toLowerCase())),t=0;try{for(let r of n){if(e.has(r.clientEmail.toLowerCase()))continue;let i=await qe(he(U,"clients"),{...r,createdAt:K(),updatedAt:K()});t+=1,t===1&&(await qe(he(U,"deliverables"),{clientId:i.id,clientName:r.name,clientEmail:r.clientEmail,title:"Reel \u2014 Tour pelos laborat\xF3rios e rotina escolar",category:"reels",status:"aguardando_cliente",dueDate:Un(3),previewUrl:"https://instagram.com/agencia.yuuki",description:"Edi\xE7\xE3o finalizada com legenda din\xE2mica e chamada para agendamento de visita.",clientFeedback:"",createdAt:K(),updatedAt:K()}),await qe(he(U,"ideas"),{clientId:i.id,clientName:r.name,clientEmail:r.clientEmail,title:'Reel: "3 perguntas que todo pai faz na visita \xE0 escola"',hook:"Come\xE7ar no port\xE3o da escola com a coordenadora respondendo de forma direta sobre acolhimento, seguran\xE7a e ensino m\xE9dio.",category:"reels",status:"aprovada_calendario",priority:"alta",authorRole:"agencia",authorUid:f.user.uid,authorName:f.user.displayName||"Gabriel Yuuki",authorEmail:(f.user.email||"").toLowerCase(),upvoterIds:[],upvoteCount:0,targetMonth:an(),referenceUrl:"",agencyNotes:"Grava\xE7\xE3o r\xE1pida de 15 min com microfone lapela \u2014 \xF3timo para rodar em tr\xE1fego local.",createdAt:K(),updatedAt:K()}))}O(t>0?`${t} perfis carregados (Col\xE9gio Canad\xE1, Curso Poliedro Guarulhos e Almir Vieira)! Clique em "Definir Senha" em cada card.`:"Os 3 perfis j\xE1 est\xE3o cadastrados.")}catch(r){O("Erro ao carregar clientes base.","error"),ae(r,re.CREATE,"clients")}}async function s_(n,e=null){if(!X(!0))return;let t=Vg(n.clientEmail||n.name);if(!t){O("Informe o login (nome da escola ou professor).","error");return}let r=String(n.clientPassword||"");if(r&&r.length<6){O("A senha do cliente precisa ter no m\xEDnimo 6 caracteres.","error");return}let i={name:n.name.trim(),segment:n.segment.trim(),clientEmail:t,status:n.status,plan:n.plan.trim()||"Gest\xE3o de Marketing Educacional",monthlyReelsGoal:Math.max(0,Math.min(100,Number.parseInt(n.monthlyReelsGoal,10)||0)),contactName:(n.contactName||"").trim(),whatsapp:(n.whatsapp||"").trim(),instagram:(n.instagram||"").trim(),logoUrl:(n.logoUrl||"").trim(),notes:(n.notes||"").trim(),driveUrl:(n.driveUrl||"").trim(),canvaUrl:(n.canvaUrl||"").trim(),adsReportUrl:(n.adsReportUrl||"").trim(),brandGuidelines:(n.brandGuidelines||"").trim(),updatedAt:K()};try{if(e){let s=Hd(U);s.update(ne(U,"clients",e),i);let a=[["deliverables",f.deliverables],["briefings",f.briefings],["ideas",f.ideas],["calendarTasks",f.calendarTasks]];for(let[l,d]of a)for(let u of d.filter(m=>m.clientId===e))(u.clientEmail!==i.clientEmail||u.clientName!==i.name)&&s.update(ne(U,l,u.id),{clientEmail:i.clientEmail,clientName:i.name,updatedAt:K()});await s.commit()}else await qe(he(U,"clients"),{...i,createdAt:K()});if(r)try{await Ug(i.clientEmail,r,i.name),O(e?"Cliente e senha atualizados com sucesso!":"Cliente cadastrado e senha criada!")}catch(s){O(`Cliente salvo, mas a senha falhou: ${s.message}`,"error")}else O(e?"Cliente atualizado com sucesso.":"Novo cliente cadastrado!");ze()}catch(s){O("N\xE3o foi poss\xEDvel salvar os dados do cliente. Verifique os links (https://).","error"),ae(s,e?re.UPDATE:re.CREATE,"clients")}}async function o_(n,e){if(X(!0)&&window.confirm(`Remover "${e}" junto com entregas, briefings, tarefas e ideias vinculadas?`))try{let t=Hd(U);f.deliverables.filter(r=>r.clientId===n).forEach(r=>t.delete(ne(U,"deliverables",r.id))),f.briefings.filter(r=>r.clientId===n).forEach(r=>t.delete(ne(U,"briefings",r.id))),f.ideas.filter(r=>r.clientId===n).forEach(r=>t.delete(ne(U,"ideas",r.id))),f.calendarTasks.filter(r=>r.clientId===n).forEach(r=>t.delete(ne(U,"calendarTasks",r.id))),t.delete(ne(U,"clients",n)),await t.commit(),f.previewClientId===n&&(f.previewClientId=null),f.adminSelectedClientId===n&&(f.adminSelectedClientId=null),O("Cliente e dados vinculados removidos.")}catch(t){O("Erro ao remover cliente.","error"),ae(t,re.DELETE,`clients/${n}`)}}async function a_(n,e){if(X(!0))try{await ve(ne(U,"clients",n),{status:e,updatedAt:K()}),O("Status do cliente atualizado.")}catch(t){O("Erro ao atualizar status do cliente.","error"),ae(t,re.UPDATE,`clients/${n}`)}}async function l_(n,e=null){if(!X(!0))return;let t=f.clients.find(i=>i.id===n.clientId);if(!t){O("Selecione um cliente v\xE1lido.","error");return}let r={clientId:t.id,clientName:t.name,clientEmail:t.clientEmail.toLowerCase(),title:n.title.trim(),category:n.category,status:n.status,dueDate:(n.dueDate||"").trim(),previewUrl:(n.previewUrl||"").trim(),description:(n.description||"").trim(),clientFeedback:(n.clientFeedback||"").trim(),updatedAt:K()};try{e?(await ve(ne(U,"deliverables",e),r),O("Entrega atualizada.")):(await qe(he(U,"deliverables"),{...r,createdAt:K()}),O("Entrega criada para o cliente.")),ze()}catch(i){O("Erro ao salvar entrega.","error"),ae(i,e?re.UPDATE:re.CREATE,"deliverables")}}async function c_(n){if(X(!0)&&window.confirm("Excluir esta entrega permanentemente?"))try{await Cr(ne(U,"deliverables",n)),O("Entrega exclu\xEDda.")}catch(e){O("Erro ao excluir entrega.","error"),ae(e,re.DELETE,`deliverables/${n}`)}}async function Fg(n,e,t="Entrega atualizada."){if(X(!0))try{await ve(ne(U,"deliverables",n),{...e,updatedAt:K()}),O(t)}catch(r){O("Erro ao atualizar entrega.","error"),ae(r,re.UPDATE,`deliverables/${n}`)}}async function Sg(n,e,t=""){if(X(!1))try{await ve(ne(U,"deliverables",n),{status:e,clientFeedback:t.trim(),updatedAt:K()}),f.revisionTargetId=null,O(e==="aprovado"?"Entrega aprovada!":"Pedido de ajuste enviado!"),G()}catch(r){O("N\xE3o foi poss\xEDvel registrar sua revis\xE3o.","error"),ae(r,re.UPDATE,`deliverables/${n}`)}}async function d_(n,e,t=null){if(!X(f.isAdmin))return;let r=f.user;if(!r||!e)return;let i=String(n.coreMessage??t?.coreMessage??"").trim();try{t&&!f.isAdmin?(await ve(ne(U,"briefings",t.id),{title:n.title.trim(),objective:n.objective,format:n.format,targetAudience:n.targetAudience.trim(),coreMessage:i,cta:(n.cta||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),desiredDate:(n.desiredDate||"").trim(),urgency:n.urgency,status:"recebido",updatedAt:K()}),O("Briefing atualizado e reenviado para an\xE1lise!")):t&&f.isAdmin?(await ve(ne(U,"briefings",t.id),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),title:n.title.trim(),objective:n.objective,format:n.format,targetAudience:n.targetAudience.trim(),coreMessage:i,cta:(n.cta||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),desiredDate:(n.desiredDate||"").trim(),urgency:n.urgency,status:n.status,agencyVerdict:n.agencyVerdict,agencyAnalysis:(n.agencyAnalysis||"").trim(),linkedDeliverableId:t.linkedDeliverableId||"",updatedAt:K()}),O("An\xE1lise de briefing salva!")):(await qe(he(U,"briefings"),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),createdByUid:r.uid,title:n.title.trim(),objective:n.objective,format:n.format,targetAudience:n.targetAudience.trim(),coreMessage:i,cta:(n.cta||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),desiredDate:(n.desiredDate||"").trim(),urgency:n.urgency,status:f.isAdmin?n.status||"em_analise":"recebido",agencyVerdict:f.isAdmin&&n.agencyVerdict||"pendente",agencyAnalysis:f.isAdmin?(n.agencyAnalysis||"").trim():"",linkedDeliverableId:"",createdAt:K(),updatedAt:K()}),O(n.desiredDate?"Briefing enviado e marcado no calend\xE1rio!":"Solicita\xE7\xE3o de briefing enviada!")),ze()}catch(s){O("Erro ao salvar briefing. Verifique os campos.","error"),ae(s,t?re.UPDATE:re.CREATE,"briefings")}}async function u_(n){if(X(f.isAdmin)&&window.confirm("Excluir esta solicita\xE7\xE3o de briefing?"))try{await Cr(ne(U,"briefings",n)),O("Briefing exclu\xEDdo.")}catch(e){O("Erro ao excluir briefing.","error"),ae(e,re.DELETE,`briefings/${n}`)}}async function Xd(n,e,t="Briefing atualizado."){if(X(!0))try{await ve(ne(U,"briefings",n),{...e,updatedAt:K()}),O(t)}catch(r){O("Erro ao atualizar briefing.","error"),ae(r,re.UPDATE,`briefings/${n}`)}}async function h_(n){if(!X(!0))return;let e={reels:"reels",ads:"campanha",carrossel:"arte",youtube:"reels",cobertura:"reels"},t=[n.coreMessage,n.targetAudience?`P\xFAblico: ${n.targetAudience}`:"",n.cta?`CTA: ${n.cta}`:""].filter(Boolean);try{let r=await qe(he(U,"deliverables"),{clientId:n.clientId,clientName:n.clientName,clientEmail:n.clientEmail.toLowerCase(),title:n.title.slice(0,140),category:e[n.format]||"reels",status:"em_producao",dueDate:n.desiredDate||"",previewUrl:n.referenceUrl||"",description:t.join(" | ").slice(0,1e3),clientFeedback:"",createdAt:K(),updatedAt:K()});await ve(ne(U,"briefings",n.id),{status:"aprovado_producao",agencyVerdict:n.agencyVerdict==="pendente"?"viavel":n.agencyVerdict,linkedDeliverableId:r.id,updatedAt:K()}),O("Briefing promovido para Entregas!")}catch(r){O("Erro ao promover briefing.","error"),ae(r,re.CREATE,"deliverables")}}async function zg(n,e){if(!X(f.isAdmin))return;let t=f.user;if(!t||!e)return;let r=String(n.title||"").trim(),i=String(n.date||"").trim();if(!r||!/^\d{4}-\d{2}-\d{2}$/.test(i)){O("Informe o t\xEDtulo e a data da tarefa.","error");return}try{await qe(he(U,"calendarTasks"),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),createdByUid:t.uid,title:r.slice(0,140),date:i,done:!1,createdAt:K(),updatedAt:K()}),f.calendarMonth=i.slice(0,7),f.selectedCalendarDate=i,O("Tarefa adicionada ao calend\xE1rio!"),G()}catch(s){O("Erro ao adicionar tarefa.","error"),ae(s,re.CREATE,"calendarTasks")}}async function p_(n){if(X(f.isAdmin))try{await ve(ne(U,"calendarTasks",n.id),{done:!n.done,updatedAt:K()})}catch(e){O("Erro ao atualizar tarefa.","error"),ae(e,re.UPDATE,`calendarTasks/${n.id}`)}}async function f_(n){if(X(f.isAdmin))try{await Cr(ne(U,"calendarTasks",n)),f.editingCalTaskId===n&&(f.editingCalTaskId=null),O("Tarefa removida.")}catch(e){O("Erro ao remover tarefa.","error"),ae(e,re.DELETE,`calendarTasks/${n}`)}}async function m_(n,e,t){if(!X(f.isAdmin))return;let r=String(e||"").trim(),i=String(t||"").trim();if(!r||!/^\d{4}-\d{2}-\d{2}$/.test(i)){O("Informe o t\xEDtulo e uma data v\xE1lida.","error");return}try{await ve(ne(U,"calendarTasks",n),{title:r.slice(0,140),date:i,updatedAt:K()}),f.editingCalTaskId=null,f.calendarMonth=i.slice(0,7),f.selectedCalendarDate=i,O("Tarefa atualizada!"),G()}catch(s){O("Erro ao editar tarefa.","error"),ae(s,re.UPDATE,`calendarTasks/${n}`)}}async function g_(n,e,t=null){if(!X(f.isAdmin))return;let r=f.user;if(!(!r||!e))try{t&&!f.isAdmin?(await ve(ne(U,"ideas",t.id),{title:n.title.trim(),hook:(n.hook||"").trim(),category:n.category,priority:n.priority,targetMonth:(n.targetMonth||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),updatedAt:K()}),O("Ideia atualizada!")):t&&f.isAdmin?(await ve(ne(U,"ideas",t.id),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),title:n.title.trim(),hook:(n.hook||"").trim(),category:n.category,status:n.status,priority:n.priority,targetMonth:(n.targetMonth||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),agencyNotes:(n.agencyNotes||"").trim(),updatedAt:K()}),O("Ideia atualizada no banco!")):(await qe(he(U,"ideas"),{clientId:e.id,clientName:e.name,clientEmail:e.clientEmail.toLowerCase(),title:n.title.trim(),hook:(n.hook||"").trim(),category:n.category,status:f.isAdmin&&n.status||"ideia",priority:n.priority||"media",authorRole:f.isAdmin?"agencia":"cliente",authorUid:r.uid,authorName:(r.displayName||(f.isAdmin?"Equipe Yuuki":e.contactName||e.name)).slice(0,120),authorEmail:(r.email||"").trim().toLowerCase(),upvoterIds:[],upvoteCount:0,targetMonth:(n.targetMonth||"").trim(),referenceUrl:(n.referenceUrl||"").trim(),agencyNotes:f.isAdmin?(n.agencyNotes||"").trim():"",createdAt:K(),updatedAt:K()}),O("Nova ideia adicionada!")),ze()}catch(i){O("Erro ao salvar ideia.","error"),ae(i,t?re.UPDATE:re.CREATE,"ideas")}}async function b_(n){if(!X(f.isAdmin))return;let e=f.user?.uid;if(!e)return;let t=Array.isArray(n.upvoterIds)?n.upvoterIds:[],r=t.includes(e),i=r?t.filter(a=>a!==e):[...t,e],s=r?Math.max(0,(n.upvoteCount||0)-1):(n.upvoteCount||0)+1;try{await ve(ne(U,"ideas",n.id),{upvoterIds:i,upvoteCount:s,updatedAt:K()})}catch(a){O("N\xE3o foi poss\xEDvel registrar seu voto agora.","error"),ae(a,re.UPDATE,`ideas/${n.id}`)}}async function y_(n,e){if(X(!0))try{await ve(ne(U,"ideas",n),{status:e,updatedAt:K()}),O("Status da ideia atualizado.")}catch(t){O("Erro ao atualizar status.","error"),ae(t,re.UPDATE,`ideas/${n}`)}}async function v_(n,e,t="Ideia atualizada."){if(X(!0))try{await ve(ne(U,"ideas",n),{...e,updatedAt:K()}),O(t)}catch(r){O("Erro ao atualizar ideia.","error"),ae(r,re.UPDATE,`ideas/${n}`)}}async function x_(n,e,t){if(!X(!0))return;let r=f.user,i=String(n||"").trim();if(!(!r||!t||!i))try{await qe(he(U,"ideas"),{clientId:t.id,clientName:t.name,clientEmail:t.clientEmail.toLowerCase(),title:i.slice(0,140),hook:"",category:e||"reels",status:"ideia",priority:"media",authorRole:"agencia",authorUid:r.uid,authorName:(r.displayName||"Equipe Yuuki").slice(0,120),authorEmail:(r.email||"").trim().toLowerCase(),upvoterIds:[],upvoteCount:0,targetMonth:an(),referenceUrl:"",agencyNotes:"",createdAt:K(),updatedAt:K()}),O("Ideia adicionada!")}catch(s){O("Erro ao adicionar ideia.","error"),ae(s,re.CREATE,"ideas")}}async function E_(n){if(!X(!0))return;let e={reels:"reels",ads:"campanha",institucional:"reels",bastidores:"reels",depoimento:"reels"};try{await qe(he(U,"deliverables"),{clientId:n.clientId,clientName:n.clientName,clientEmail:n.clientEmail.toLowerCase(),title:n.title.slice(0,140),category:e[n.category]||"reels",status:"em_producao",dueDate:"",previewUrl:n.referenceUrl||"",description:`${n.hook||""}${n.agencyNotes?` | Nota Yuuki: ${n.agencyNotes}`:""}`.trim().slice(0,1e3),clientFeedback:"",createdAt:K(),updatedAt:K()}),await ve(ne(U,"ideas",n.id),{status:"em_producao",updatedAt:K()}),O("Ideia enviada para produ\xE7\xE3o (Entregas)!")}catch(t){O("Erro ao enviar ideia para produ\xE7\xE3o.","error"),ae(t,re.CREATE,"deliverables")}}async function w_(n){if(!X(f.isAdmin))return;let e=f.user;if(!e||!n)return;let t=f.isAdmin?"Mover esta ideia para a aba Apagadas? Voc\xEA poder\xE1 restaur\xE1-la depois.":"Apagar esta ideia do seu Banco de Ideias?";if(!window.confirm(t))return;let r=(e.displayName||(f.isAdmin?"Equipe Yuuki":n.clientName||"Cliente")).slice(0,120);try{await ve(ne(U,"ideas",n.id),{deleted:!0,deletedAt:K(),deletedByUid:e.uid,deletedByName:r,deletedByRole:f.isAdmin?"agencia":"cliente",updatedAt:K()}),O(f.isAdmin?"Ideia movida para Apagadas.":"Ideia apagada do Banco de Ideias.")}catch(i){O("Erro ao apagar ideia.","error"),ae(i,re.UPDATE,`ideas/${n.id}`)}}async function __(n){if(X(!0)&&n)try{await ve(ne(U,"ideas",n.id),{deleted:!1,deletedAt:null,deletedByUid:"",deletedByName:"",deletedByRole:"",updatedAt:K()}),O("Ideia restaurada para o Banco de Ideias!")}catch(e){O("Erro ao restaurar ideia.","error"),ae(e,re.UPDATE,`ideas/${n.id}`)}}async function I_(n){if(X(!0)&&window.confirm("Excluir esta ideia DEFINITIVAMENTE? Essa a\xE7\xE3o n\xE3o pode ser desfeita."))try{await Cr(ne(U,"ideas",n)),O("Ideia exclu\xEDda definitivamente.")}catch(e){O("Erro ao excluir ideia.","error"),ae(e,re.DELETE,`ideas/${n}`)}}async function A_(n,e,t,r){if(X(!1))try{await ve(ne(U,"clients",n),{contactName:e.trim(),whatsapp:t.trim(),instagram:r.trim(),updatedAt:K()}),f.editingProfile=!1,O("Dados de contato atualizados."),G()}catch(i){O("Erro ao atualizar contato.","error"),ae(i,re.UPDATE,`clients/${n}`)}}async function T_(n){if(!X(!1))return;let e=f.user;try{await qe(he(U,"accessRequests"),{ownerId:e.uid,name:n.name.trim(),email:(e.email||"").trim().toLowerCase(),institution:n.institution.trim(),roleTitle:n.roleTitle.trim(),whatsapp:n.whatsapp.trim(),message:(n.message||"").trim(),status:"pendente",createdAt:K(),updatedAt:K()}),O("Solicita\xE7\xE3o enviada! A equipe Yuuki vai liberar seu acesso em breve.")}catch(t){O("N\xE3o foi poss\xEDvel enviar a solicita\xE7\xE3o.","error"),ae(t,re.CREATE,"accessRequests")}}async function F_(n){if(X(!0))try{let e=n.email.toLowerCase();f.clients.some(r=>r.clientEmail?.toLowerCase()===e)||await qe(he(U,"clients"),{name:n.institution,segment:"Escola Particular",clientEmail:e,status:"ativo",plan:"Gest\xE3o de Marketing Educacional",monthlyReelsGoal:8,contactName:n.name,whatsapp:n.whatsapp,instagram:"",logoUrl:"",notes:n.message||`Vinculado via solicita\xE7\xE3o (${n.roleTitle}).`,driveUrl:"",canvaUrl:"",adsReportUrl:"",brandGuidelines:"",createdAt:K(),updatedAt:K()}),await ve(ne(U,"accessRequests",n.id),{status:"aprovado",updatedAt:K()}),O(`Acesso aprovado e cliente "${n.institution}" vinculado!`)}catch(e){O("Erro ao aprovar solicita\xE7\xE3o.","error"),ae(e,re.UPDATE,`accessRequests/${n.id}`)}}async function S_(n){if(X(!0))try{await ve(ne(U,"accessRequests",n),{status:"recusado",updatedAt:K()}),O("Solicita\xE7\xE3o recusada.")}catch(e){O("Erro ao atualizar solicita\xE7\xE3o.","error"),ae(e,re.UPDATE,`accessRequests/${n}`)}}async function C_(n){if(X(!1))try{await Cr(ne(U,"accessRequests",n)),O("Solicita\xE7\xE3o cancelada.")}catch(e){O("Erro ao cancelar solicita\xE7\xE3o.","error"),ae(e,re.DELETE,`accessRequests/${n}`)}}function k_(){let n=Lt(f.user?.email||"",f.user?.displayName||"");return`
    ${zn()}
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
  `}function Cg(){let n=`${pu}?text=${encodeURIComponent("Ol\xE1! Preciso de ajuda para acessar o portal da Yuuki.")}`,e=!!f.user,t=e?f.isAdmin?"Admin":Lt(f.user.email,f.user.displayName||"Cliente"):"";return`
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
                     ${f.isAdmin?"Ir para o Admin \u2192":"Voltar ao Portal \u2192"}
                   </button>
                 </div>`:""}

          ${f.authError?`<div id="login-error-box" role="alert" class="mt-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">${v(f.authError)}</div>`:""}

          <form id="form-unified-login" class="mt-6 space-y-4" novalidate>
            <div>
              <label for="input-login" class="block text-xs font-bold text-[#0F172A] mb-1.5">Login *</label>
              <input id="input-login" name="login" type="text" autocomplete="username" required maxlength="160"
                value="${v(f.loginInput)}"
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

            <button type="submit" ${f.signingIn?"disabled":""}
              class="btn-shine w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] disabled:opacity-60 text-white font-bold text-base shadow-md shadow-[#FF7314]/25 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2.5">
              ${f.signingIn?'<span class="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span><span>Entrando...</span>':"<span>Entrar na Plataforma</span>"}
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
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Calend\xE1rio Editorial &amp; Datas Comemorativas</h3>
                <p class="text-xs text-[#475569] mt-0.5">Feriados, datas da educa\xE7\xE3o, tarefas e prazos dos seus briefings no m\xEAs.</p>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-[#FFD7BA]/80 shadow-xs flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center shrink-0 font-display font-extrabold">2</div>
              <div>
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Solicita\xE7\xE3o e An\xE1lise de Briefings</h3>
                <p class="text-xs text-[#475569] mt-0.5">Envie novas demandas de campanhas e Reels e receba o gancho estrat\xE9gico da Yuuki.</p>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-[#FFD7BA]/80 shadow-xs flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 font-display font-extrabold">3</div>
              <div>
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Banco de Ideias &amp; Aprova\xE7\xF5es</h3>
                <p class="text-xs text-[#475569] mt-0.5">Sugira temas, vote nas prioridades e aprove suas entregas sem confus\xE3o no WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}function zn(){let n=cn(),e=f.user;if(n){let r=f.view==="open-admin";return`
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
                     ${jn.map(i=>`<option value="${i.id}" ${f.openClientId===i.id?"selected":""}>Cliente: ${v(i.name)}</option>`).join("")}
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
          ${(()=>{if(!f.isAdmin)return'<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold">\xC1rea do Cliente</span>';let r=!f.previewClientId&&f.adminSelectedClientId?f.clients.find(i=>i.id===f.adminSelectedClientId):null;return r?`<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold max-w-[260px] truncate">Admin \u2022 ${v(r.name)}</span>`:'<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold">Painel Admin</span>'})()}
          ${f.isAdmin&&f.previewClientId?`<button id="btn-exit-preview" type="button"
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
              <p class="text-[11px] text-[#475569] truncate">${v(f.isAdmin?"Administrador Yuuki":"Portal do Cliente")}</p>
            </div>
          </div>
          <button id="btn-signout" type="button"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#0F172A] bg-white border border-slate-200 hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer">
            <span>Sair</span>
          </button>
        </div>
      </div>
    </header>
  `}function Gg(n,e=!1){let t=ln(n.driveUrl),r=ln(n.canvaUrl),i=ln(n.adsReportUrl),s=(n.brandGuidelines||"").trim();return!t&&!r&&!i&&!s?e?`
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
  `}function Wg({list:n,isAdminMode:e,isPreview:t,activeClient:r,allClients:i,scopedToClient:s=!1}){return`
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
                   ${i.map(a=>`<option value="${v(a.id)}" ${f.filterClient===a.id?"selected":""}>${v(a.name)}</option>`).join("")}
                 </select>`:""}
          <select id="select-briefing-status" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
            <option value="all">Todos os status</option>
            ${Object.entries(Mn).map(([a,l])=>`<option value="${a}" ${f.briefingFilterStatus===a?"selected":""}>${l.label}</option>`).join("")}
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
              ${n.map(a=>{let l=Mn[a.status]||Mn.recebido,d=cu[a.urgency]||cu.normal,u=Ho[a.agencyVerdict]||Ho.pendente,m=ln(a.referenceUrl),p=!e&&!t&&(a.status==="recebido"||a.status==="precisa_info"),b=!e&&!t&&a.status==="recebido"&&(!f.user||a.createdByUid===f.user.uid),E=l.step===4?100:l.step===2?55:l.step===1?25:0;return e?`
                      <article class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 space-y-4 hover:border-[#FFD7BA] transition-colors">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                          <div class="space-y-1.5 min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${d.cls}">${d.label}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${v($i[a.format]||a.format)}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C]">${v(lu[a.objective]||a.objective)}</span>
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
                                     <span>${ct(a.desiredDate)}</span>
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
                                ${Object.entries(Mn).map(([_,F])=>`<option value="${_}" ${a.status===_?"selected":""}>Status: ${F.label}</option>`).join("")}
                              </select>
                              <select data-action="quick-briefing-verdict" data-id="${v(a.id)}" aria-label="Veredito do briefing"
                                class="px-2.5 py-1.5 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                                ${Object.entries(Ho).map(([_,F])=>`<option value="${_}" ${a.agencyVerdict===_?"selected":""}>${F.label}</option>`).join("")}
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
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${v($i[a.format]||a.format)}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C]">${v(lu[a.objective]||a.objective)}</span>
                          </div>
                          <h3 class="font-display text-lg font-extrabold text-[#0F172A]">${v(a.title)}</h3>
                        </div>

                        <div class="flex flex-wrap items-center gap-2 shrink-0">
                          ${m?`<a href="${v(m)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Refer\xEAncia \u2197</a>`:""}
                          ${p?`<button type="button" data-action="edit-briefing" data-id="${v(a.id)}" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">${a.status==="precisa_info"?"Complementar briefing":"Editar"}</button>`:""}
                          ${b?`<button type="button" data-action="delete-briefing" data-id="${v(a.id)}" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>`:""}
                        </div>
                      </div>

                      ${a.status!=="arquivado"?`<div class="space-y-1.5">
                               <div class="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                 <div class="h-full rounded-full bg-gradient-to-r from-[#FF7314] to-[#FB923C]" style="width: ${E}%"></div>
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
                                   <span>${ct(a.desiredDate)}</span>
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
  `}function Kg({list:n,isAdminMode:e,isPreview:t,activeClient:r,allClients:i,activeCount:s=0,deletedCount:a=0,scopedToClient:l=!1}){let d=f.user?.uid||"",u=e&&f.ideaShowDeleted,m=[...n].sort((p,b)=>{if(u)return Re(b.deletedAt||b.updatedAt)-Re(p.deletedAt||p.updatedAt);if(f.ideaSort==="votes"){let E=(b.upvoteCount||0)-(p.upvoteCount||0);if(E!==0)return E}return Re(b.updatedAt)-Re(p.updatedAt)});return`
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
                   ${Object.entries(du).map(([p,b])=>`<option value="${p}">${b}</option>`).join("")}
                 </select>
                 <button type="submit" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-xs cursor-pointer">
                   + Adicionar
                 </button>
               </div>
             </form>`:""}

      <div class="flex flex-wrap items-center gap-2.5">
        ${e&&!l?`<select id="select-filter-client" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="all">Todos os clientes</option>
                 ${i.map(p=>`<option value="${v(p.id)}" ${f.filterClient===p.id?"selected":""}>${v(p.name)}</option>`).join("")}
               </select>`:""}
        ${u?"":`<select id="select-idea-status" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="all">Todos os status</option>
                 ${Object.entries(Li).map(([p,b])=>`<option value="${p}" ${f.ideaFilterStatus===p?"selected":""}>${b.label}</option>`).join("")}
               </select>`}
        <select id="select-idea-author" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
          <option value="all" ${f.ideaFilterAuthor==="all"?"selected":""}>Autor: Todos</option>
          <option value="agencia" ${f.ideaFilterAuthor==="agencia"?"selected":""}>Sugest\xF5es da Yuuki</option>
          <option value="cliente" ${f.ideaFilterAuthor==="cliente"?"selected":""}>Ideias do Cliente</option>
        </select>
        ${u?"":`<select id="select-idea-sort" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="votes" ${f.ideaSort==="votes"?"selected":""}>Ordenar: Mais votadas</option>
                 <option value="recent" ${f.ideaSort==="recent"?"selected":""}>Ordenar: Mais recentes</option>
               </select>`}
      </div>

      ${m.length===0?`<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center">
               <h3 class="font-display text-lg font-bold text-[#0F172A]">${u?"Nenhuma ideia apagada":"Nenhuma ideia cadastrada"}</h3>
               <p class="text-sm text-[#475569] mt-1">${u?"Quando um cliente ou voc\xEA apagar uma ideia do banco, ela aparecer\xE1 aqui.":"Lance a primeira ideia para priorizar junto com a equipe!"}</p>
             </div>`:`<div class="space-y-3">
              ${m.map(p=>{let b=Li[p.status]||Li.ideia,E=Ag[p.priority]||Ag.media,_=d&&Array.isArray(p.upvoterIds)&&p.upvoterIds.includes(d),F=p.authorRole==="agencia",R=ln(p.referenceUrl),M=!e&&!t&&d&&p.authorUid===d&&p.status==="ideia",L=!e&&!t;return`
                    <article class="bg-white rounded-2xl border ${u?"border-rose-200 bg-rose-50/20":"border-[#E2E8F0] hover:border-[#FFD7BA]"} p-4 sm:p-5 flex items-start gap-4 transition-colors">
                      ${u?'<div class="w-12 h-12 rounded-2xl bg-rose-100 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0 text-sm font-extrabold">\u2715</div>':`<button type="button" ${t?"disabled":""} data-action="upvote-idea" data-id="${v(p.id)}"
                               class="w-14 py-2.5 rounded-2xl border flex flex-col items-center justify-center shrink-0 transition-all ${t?"opacity-60 cursor-default":"cursor-pointer"} ${_?"bg-[#FFF5EE] border-[#FF7314] text-[#FF7314] shadow-sm":"bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
                               <svg class="w-4 h-4" fill="${_?"currentColor":"none"}" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>
                               <span class="font-display text-sm font-extrabold mt-0.5">${Number(p.upvoteCount||0)}</span>
                             </button>`}

                      <div class="flex-1 min-w-0 space-y-2">
                        ${u?`<div class="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-xs font-bold">
                                 <span>Apagada por ${v(p.deletedByName||(p.deletedByRole==="cliente"?"Cliente":"Admin"))}</span>
                                 ${p.deletedByRole?`<span class="opacity-75">(${p.deletedByRole==="cliente"?"Cliente":"Ag\xEAncia"})</span>`:""}
                                 ${p.deletedAt?`<span>\u2022 ${ct(p.deletedAt)}</span>`:""}
                               </div>`:""}
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <div class="flex flex-wrap items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${F?"bg-[#FFF5EE] text-[#FF7314] border-[#FFD7BA]":"bg-cyan-50 text-cyan-800 border-cyan-200"}">
                              ${F?"Sugest\xE3o Yuuki":"Ideia do Cliente"}
                            </span>
                            ${!e||u?`<span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${b.cls}">${b.label}</span>`:""}
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${v(du[p.category]||p.category)}</span>
                            ${!e||u?`<span class="text-xs font-bold ${E.cls}">Prioridade ${E.label}</span>`:""}
                            ${p.targetMonth?`<span class="text-xs text-[#64748B]">\u2022 Pauta: ${v(mu(p.targetMonth))}</span>`:""}
                            ${e&&!l?`<span class="text-xs font-bold text-[#0F172A]">\u2022 ${v(p.clientName)}</span>`:""}
                          </div>

                          <div class="flex flex-wrap items-center gap-1.5">
                            ${R?`<a href="${v(R)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200">Ref \u2197</a>`:""}
                            ${u?`<button type="button" data-action="restore-idea" data-id="${v(p.id)}" class="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">Restaurar</button>
                                   <button type="button" data-action="hard-delete-idea" data-id="${v(p.id)}" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir definitivo</button>`:e?`<select data-action="quick-idea-status" data-id="${v(p.id)}" aria-label="Status da ideia" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#F8FAFC] border border-slate-200 text-[#0F172A]">
                                       ${Object.entries(Li).map(([j,H])=>`<option value="${j}" ${p.status===j?"selected":""}>${H.label}</option>`).join("")}
                                     </select>
                                     <select data-action="quick-idea-priority" data-id="${v(p.id)}" aria-label="Prioridade da ideia" class="px-2 py-1 rounded-lg text-xs font-bold bg-[#F8FAFC] border border-slate-200 text-[#0F172A]">
                                       <option value="alta" ${p.priority==="alta"?"selected":""}>Alta</option>
                                       <option value="media" ${(p.priority||"media")==="media"?"selected":""}>M\xE9dia</option>
                                       <option value="baixa" ${p.priority==="baixa"?"selected":""}>Baixa</option>
                                     </select>
                                     ${p.status!=="em_producao"&&p.status!=="publicada"?`<button type="button" data-action="promote-idea" data-id="${v(p.id)}" class="px-2.5 py-1 rounded-lg text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Virar Entrega</button>`:""}
                                     <button type="button" data-action="edit-idea" data-id="${v(p.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 cursor-pointer">Editar</button>
                                     <button type="button" data-action="delete-idea" data-id="${v(p.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Apagar</button>`:`${M?`<button type="button" data-action="edit-idea" data-id="${v(p.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 cursor-pointer">Editar</button>`:""}
                                     ${L?`<button type="button" data-action="delete-idea" data-id="${v(p.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Apagar</button>`:""}`}
                          </div>
                        </div>

                        <h3 class="font-display text-base sm:text-lg font-bold ${u?"text-[#475569] line-through":"text-[#0F172A]"}">${v(p.title)}</h3>
                        ${p.hook?`<p class="text-xs sm:text-sm text-[#475569] leading-relaxed">${v(p.hook)}</p>`:""}
                        ${p.agencyNotes?`<div class="p-3 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]"><span class="font-bold text-[#C2410C]">Nota da Yuuki:</span> ${v(p.agencyNotes)}</div>`:""}
                        <p class="text-[11px] text-[#64748B]">Enviada por <strong>${v(p.authorName)}</strong></p>
                      </div>
                    </article>
                  `}).join("")}
             </div>`}
    </section>
  `}function Hg({deliverables:n,briefings:e,calendarTasks:t,activeClient:r,allClients:i,isAdminMode:s,isPreview:a,scopedToClient:l=!1}){let d=f.calendarMonth,[u,m]=d.split("-").map(Number),p=new Date(u,m-1,1).getDay(),b=new Date(u,m,0).getDate(),E=Bn(),_=(f.selectedCalendarDate||E).startsWith(d)?f.selectedCalendarDate:E.startsWith(d)?E:`${d}-01`,F=Bg(u,m),R={};F.forEach(k=>{R[k.date]||(R[k.date]=[]),R[k.date].push(k)});let M={},L=(k,de)=>{!k||!/^\d{4}-\d{2}-\d{2}$/.test(k)||(M[k]||(M[k]=[]),M[k].push(de))};t.forEach(k=>{L(k.date,{type:"task",id:k.id,title:k.title,done:!!k.done,clientName:k.clientName,raw:k})}),e.forEach(k=>{k.desiredDate&&L(k.desiredDate,{type:"briefing",id:k.id,title:k.title,sub:`${$i[k.format]||k.format} \u2022 ${(Mn[k.status]||{}).label||k.status}`,clientName:k.clientName,raw:k})}),n.forEach(k=>{k.dueDate&&L(k.dueDate,{type:"deliverable",id:k.id,title:k.title,sub:`${Ui[k.category]||k.category} \u2022 ${(qn[k.status]||{}).label||k.status}`,clientName:k.clientName,raw:k})});let j=t.filter(k=>(k.date||"").startsWith(d)).length,H=e.filter(k=>(k.desiredDate||"").startsWith(d)).length,ce=n.filter(k=>(k.dueDate||"").startsWith(d)).length,J=[];for(let k=0;k<p;k+=1)J.push({empty:!0});for(let k=1;k<=b;k+=1){let de=`${d}-${String(k).padStart(2,"0")}`,De=(p+k-1)%7,Ge=f.calendarShowHolidays?R[de]||[]:[];J.push({empty:!1,day:k,iso:de,isWeekend:De===0||De===6,isToday:de===E,isSelected:de===_,holidays:Ge,hasFeriado:Ge.some(dt=>dt.kind==="feriado"),hasEduDate:Ge.some(dt=>dt.kind==="educacao"),items:M[de]||[]})}for(;J.length%7!==0;)J.push({empty:!0});let T=M[_]||[],x=R[_]||[],y=r?.id||(f.filterClient!=="all"?f.filterClient:i[0]?.id||""),I=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],A={feriado:{label:"Feriado",pillCls:"bg-rose-50 border-rose-200 text-rose-700",dotCls:"bg-rose-500"},educacao:{label:"Educa\xE7\xE3o",pillCls:"bg-violet-50 border-violet-200 text-violet-800",dotCls:"bg-violet-500"},comemorativa:{label:"Data especial",pillCls:"bg-amber-50 border-amber-200 text-amber-800",dotCls:"bg-amber-500"}},C=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],w=new Set;t.forEach(k=>{(k.date||"").startsWith(`${u}-`)&&w.add(k.date.slice(0,7))}),e.forEach(k=>{(k.desiredDate||"").startsWith(`${u}-`)&&w.add(k.desiredDate.slice(0,7))}),n.forEach(k=>{(k.dueDate||"").startsWith(`${u}-`)&&w.add(k.dueDate.slice(0,7))});let[rt,Gn]=d.split("-"),Zo=mu(d).replace(/\s+\d{4}$/,"");return`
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
                  ${v(Zo)} <span class="text-[#FF7314]">${v(rt)}</span>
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
              class="px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${f.calendarShowHolidays?"bg-[#FFF5EE] text-[#FF7314] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white":"bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
              ${f.calendarShowHolidays?"\u2605 Feriados e datas: ON":"\u2606 Feriados e datas: OFF"}
            </button>
            <button type="button" data-action="export-calendar-month" data-client-id="${v(r?.id||y)}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-[#FFD7BA] hover:bg-[#FFF5EE] hover:text-[#FF7314] transition-all cursor-pointer shadow-xs">
              <svg class="w-4 h-4 text-[#FF7314]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/></svg>
              <span>Exportar m\xEAs</span>
            </button>
            ${s&&!l?`<select id="select-filter-client" class="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                     <option value="all">Todos os clientes</option>
                     ${i.map(k=>`<option value="${v(k.id)}" ${f.filterClient===k.id?"selected":""}>${v(k.name)}</option>`).join("")}
                   </select>`:""}
            ${a?"":`${s?`<button type="button" data-action="new-deliverable-for-date" data-date="${v(_)}" data-client-id="${v(y)}"
                            class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer">
                            + Entrega
                          </button>`:""}
                   <button type="button" data-action="new-briefing-for-date" data-date="${v(_)}" data-client-id="${v(y)}"
                     class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:bg-[#FFF5EE] hover:text-[#FF7314] transition-colors cursor-pointer shadow-xs">
                     + Briefing
                   </button>
                   <button type="button" data-action="new-cal-task" data-date="${v(_)}" data-client-id="${v(y)}"
                     class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
                     + Nova tarefa
                   </button>`}
          </div>
        </div>

        <div class="relative z-10 grid grid-cols-6 sm:grid-cols-12 gap-1.5 p-1.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
          ${C.map((k,de)=>{let De=`${u}-${String(de+1).padStart(2,"0")}`,Ge=De===d,dt=De===an(),Ne=w.has(De);return`
                <button type="button" data-action="cal-set-month" data-ym="${De}"
                  class="relative py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col items-center justify-center ${Ge?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/30":dt?"bg-[#FFF5EE] text-[#FF7314] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white":"bg-white text-[#475569] hover:bg-[#FFF5EE] hover:text-[#FF7314]"}">
                  <span>${k}</span>
                  ${Ne?`<span class="w-1.5 h-1.5 rounded-full mt-0.5 ${Ge?"bg-white":"bg-[#FF7314]"}"></span>`:""}
                </button>
              `}).join("")}
        </div>

        <div class="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#00B4DF]"></span>Tarefas</span>
            <strong class="font-display text-base font-extrabold text-[#0F172A]">${j}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#C2410C] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#FF7314]"></span>Briefings</span>
            <strong class="font-display text-base font-extrabold text-[#FF7314]">${H}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Entregas</span>
            <strong class="font-display text-base font-extrabold text-[#0F172A]">${ce}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>Datas do m\xEAs</span>
            <strong class="font-display text-base font-extrabold text-[#FF7314]">${F.length}</strong>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div class="xl:col-span-8 bg-white rounded-3xl border border-[#FFD7BA]/80 overflow-hidden shadow-sm">
          <div class="grid grid-cols-7 border-b border-[#E55F06] bg-gradient-to-r from-[#FF7314] to-[#E55F06] text-white">
            ${I.map((k,de)=>`<div class="py-3 text-center text-[11px] font-extrabold uppercase tracking-wider ${de===0||de===6?"text-[#FFF5EE]/85":"text-white"}">${k}</div>`).join("")}
          </div>

          <div class="grid grid-cols-7 divide-x divide-y divide-[#E2E8F0]">
            ${J.map(k=>{if(k.empty)return'<div class="min-h-[60px] sm:min-h-[118px] bg-slate-50/60"></div>';let de=k.isSelected?"bg-[#FFF5EE]/80 ring-2 ring-inset ring-[#FF7314]":k.hasFeriado?"bg-rose-50/35 hover:bg-rose-50/60":k.hasEduDate?"bg-violet-50/30 hover:bg-violet-50/55":k.isWeekend?"bg-[#FFF5EE]/25 hover:bg-[#FFF5EE]/50":"bg-white hover:bg-[#FFF5EE]/35",De=k.holidays.length>0?2:3,Ge=k.items.slice(0,De),dt=Math.max(0,k.items.length-De),Ne=[];k.holidays.slice(0,1).forEach(se=>{let We=A[se.kind]||A.comemorativa;Ne.push({cls:We.dotCls,label:`${se.title} (${We.label})`})}),k.items.slice(0,3).forEach(se=>{let We=se.type==="briefing"?"bg-[#FF7314]":se.type==="deliverable"?"bg-emerald-500":se.done?"bg-slate-300":"bg-[#00B4DF]";Ne.push({cls:We,label:se.title})});let Ae=k.holidays.length+k.items.length;return`
                  <div data-action="select-cal-day" data-date="${k.iso}"
                    class="group min-h-[60px] sm:min-h-[118px] p-1 sm:p-2 cursor-pointer transition-colors flex flex-col justify-between sm:block ${de}">
                    <div class="flex items-center justify-center sm:justify-between gap-1 mb-1">
                      <span class="w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center ${k.isToday?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/35":k.isSelected?"bg-[#C2410C] text-white":k.hasFeriado?"text-rose-700":k.isWeekend?"text-[#9A3412]/70":"text-[#1E293B]"}">${k.day}</span>
                      ${a?"":`<button type="button" data-action="new-cal-task" data-date="${k.iso}" data-client-id="${v(y)}" title="Adicionar tarefa em ${ct(k.iso)}"
                               class="hidden sm:flex opacity-0 group-hover:opacity-100 focus:opacity-100 w-5 h-5 rounded-md bg-[#FFF5EE] text-[#FF7314] hover:bg-[#FF7314] hover:text-white text-xs font-extrabold items-center justify-center transition-all cursor-pointer">+</button>`}
                    </div>

                    <div class="sm:hidden flex items-center justify-center flex-wrap gap-1 min-h-[16px] pb-0.5">
                      ${Ne.map(se=>`<span title="${v(se.label)}" class="w-2 h-2 rounded-full ${se.cls} shrink-0"></span>`).join("")}
                      ${Ae>Ne.length?`<span class="text-[9px] font-extrabold text-[#64748B] leading-none">+${Ae-Ne.length}</span>`:""}
                    </div>

                    <div class="hidden sm:block space-y-1">
                      ${k.holidays.slice(0,1).map(se=>{let We=A[se.kind]||A.comemorativa;return`<div title="${v(se.title)} (${We.label})"
                            class="px-1.5 py-0.5 rounded-md border ${We.pillCls} text-[10px] font-bold truncate">
                            \u2605 ${v(se.shortTitle||se.title)}
                          </div>`}).join("")}
                      ${Ge.map(se=>se.type==="briefing"?`<button type="button" data-action="jump-to-briefing" data-id="${v(se.id)}" title="Briefing: ${v(se.title)}"
                              class="w-full text-left px-1.5 py-0.5 rounded-md bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C] text-[10px] sm:text-[11px] font-bold truncate block hover:bg-[#FF7314] hover:text-white cursor-pointer">
                              ${v(se.title)}
                            </button>`:se.type==="deliverable"?s?`<button type="button" data-action="edit-deliverable" data-id="${v(se.id)}" title="Editar entrega: ${v(se.title)}"
                                class="w-full text-left px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-600 hover:text-white text-[10px] sm:text-[11px] font-bold truncate block cursor-pointer">
                                ${v(se.title)}
                              </button>`:`<div title="Entrega: ${v(se.title)}"
                              class="px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] sm:text-[11px] font-bold truncate">
                              ${v(se.title)}
                            </div>`:`<div title="Tarefa: ${v(se.title)}"
                            class="px-1.5 py-0.5 rounded-md ${se.done?"bg-slate-100 border-slate-200 text-slate-400 line-through":"bg-cyan-50 border-cyan-200 text-cyan-900"} border text-[10px] sm:text-[11px] font-semibold truncate">
                            ${se.done?"\u2713 ":""}${v(se.title)}
                          </div>`).join("")}
                      ${dt>0?`<p class="text-[10px] font-bold text-[#64748B] px-1">+${dt} mais</p>`:""}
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
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#FF7314]">${_===E?"Hoje":"Dia selecionado"}</p>
                <h3 class="font-display text-base sm:text-lg font-extrabold text-[#0F172A] mt-0.5 capitalize">${v(Yw(_))}</h3>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[11px] font-bold text-[#C2410C] shrink-0">${T.length} ${T.length===1?"item":"itens"}</span>
            </div>

            ${x.length>0?`<div class="space-y-2">
                    ${x.map(k=>{let de=A[k.kind]||A.comemorativa;return`
                          <div class="p-3.5 rounded-2xl border ${de.pillCls} space-y-2">
                            <div class="flex items-center justify-between gap-2">
                              <span class="text-[10px] font-extrabold uppercase tracking-wider">\u2605 ${de.label}</span>
                            </div>
                            <p class="font-display text-sm font-extrabold text-[#0F172A]">${v(k.title)}</p>
                            ${k.tip?`<p class="text-xs text-[#475569] leading-relaxed">${v(k.tip)}</p>`:""}
                            ${a?"":`<button type="button" data-action="new-briefing-for-date" data-date="${v(k.date)}" data-title="${v(`Conte\xFAdo especial \u2014 ${k.title}`)}" data-client-id="${v(y)}"
                                     class="w-full py-2 px-3 rounded-xl bg-white border border-current/20 text-xs font-bold hover:bg-[#FF7314] hover:border-[#FF7314] hover:text-white transition-colors cursor-pointer">
                                     + Criar briefing para esta data
                                   </button>`}
                          </div>
                        `}).join("")}
                   </div>`:""}

            ${a?"":`<form id="form-quick-cal-task" class="space-y-2">
                     <input type="hidden" name="date" value="${v(_)}" />
                     ${s&&!l?`<select name="clientId" required class="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                              ${i.map(k=>`<option value="${v(k.id)}" ${y===k.id?"selected":""}>${v(k.name)}</option>`).join("")}
                            </select>`:`<input type="hidden" name="clientId" value="${v(y)}" />`}
                     <div class="flex gap-2">
                       <input name="title" type="text" required maxlength="140"
                         placeholder="Adicionar tarefa (ex: V\xEDdeo matr\xEDculas)..."
                         class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
                       <button type="submit" class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/25 cursor-pointer shrink-0">
                         +
                       </button>
                     </div>
                   </form>`}

            ${T.length===0?'<p class="text-xs text-[#64748B] py-4 text-center bg-[#F8FAFC] rounded-2xl border border-dashed border-[#E2E8F0]">Sem tarefas, briefings ou entregas neste dia.</p>':`<div class="space-y-2">
                    ${T.map(k=>k.type==="task"?!a&&f.editingCalTaskId===k.id?`
                              <form data-form="inline-edit-cal-task" data-id="${v(k.id)}" class="p-3 rounded-2xl bg-[#FFF5EE]/70 border border-[#FF7314] space-y-2">
                                <input name="title" type="text" required maxlength="140" value="${v(k.title)}"
                                  class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs sm:text-sm font-semibold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
                                <div class="flex items-center gap-2">
                                  <input name="date" type="date" required value="${v(k.raw?.date||_)}"
                                    class="flex-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#FFD7BA] text-xs font-semibold text-[#0F172A]" />
                                  <button type="submit" class="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar</button>
                                  <button type="button" data-action="cancel-edit-cal-task" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer">Cancelar</button>
                                </div>
                              </form>
                            `:`
                            <div class="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2.5">
                              <div class="flex items-center gap-2.5 min-w-0">
                                <button type="button" ${a?"disabled":""} data-action="toggle-cal-task" data-id="${v(k.id)}"
                                  class="w-5 h-5 rounded-md border flex items-center justify-center shrink-0 text-xs transition-colors ${a?"opacity-60":"cursor-pointer"} ${k.done?"bg-emerald-500 border-emerald-500 text-white":"bg-white border-slate-300 hover:border-[#FF7314]"}">${k.done?"\u2713":""}</button>
                                <div class="min-w-0">
                                  <p class="text-xs sm:text-sm font-bold truncate ${k.done?"line-through text-[#94A3B8]":"text-[#0F172A]"}">${v(k.title)}</p>
                                  ${s&&!l?`<p class="text-[11px] font-semibold text-[#FF7314] truncate">${v(k.clientName)}</p>`:""}
                                </div>
                              </div>
                              ${a?"":`<div class="flex items-center gap-1 shrink-0">
                                       <button type="button" data-action="start-edit-cal-task" data-id="${v(k.id)}" title="Editar tarefa" class="px-2 py-1 rounded-lg text-[11px] font-semibold text-[#475569] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">\u270E</button>
                                       <button type="button" data-action="delete-cal-task" data-id="${v(k.id)}" title="Excluir tarefa" class="px-2 py-1 rounded-lg text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">\u2715</button>
                                     </div>`}
                            </div>
                          `:k.type==="briefing"?`
                            <div class="p-3 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] space-y-1.5">
                              <div class="flex items-center justify-between gap-2">
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FF7314] text-white">Briefing</span>
                                <button type="button" data-action="jump-to-briefing" data-id="${v(k.id)}" class="text-[11px] font-bold text-[#FF7314] hover:underline cursor-pointer">${s?"Editar \u2192":"Abrir \u2192"}</button>
                              </div>
                              <p class="text-xs sm:text-sm font-bold text-[#0F172A]">${v(k.title)}</p>
                              <p class="text-[11px] text-[#64748B]">${v(k.sub)}${s&&!l?` \u2022 ${v(k.clientName)}`:""}</p>
                            </div>
                          `:`
                          <div class="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1">
                            <div class="flex items-center justify-between gap-2">
                              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">Entrega</span>
                              ${s?`<button type="button" data-action="edit-deliverable" data-id="${v(k.id)}" class="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer">Editar \u2192</button>`:""}
                            </div>
                            <p class="text-xs sm:text-sm font-bold text-[#0F172A]">${v(k.title)}</p>
                            <p class="text-[11px] text-[#64748B]">${v(k.sub)}${s&&!l?` \u2022 ${v(k.clientName)}`:""}</p>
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
              <span class="px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-extrabold">${F.length}</span>
            </div>

            ${F.length===0?'<p class="text-xs text-[#64748B] py-3 text-center">Nenhuma data especial cadastrada neste m\xEAs.</p>':`<div class="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                    ${F.map(k=>{let de=A[k.kind]||A.comemorativa,De=k.date.slice(8,10),Ge=k.date===_;return`
                          <div data-action="select-cal-day" data-date="${k.date}"
                            class="p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 ${Ge?"bg-[#FFF5EE] border-[#FF7314]":"bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#FFD7BA]"}">
                            <div class="flex items-center gap-3 min-w-0">
                              <div class="w-9 h-9 rounded-xl bg-white border border-[#E2E8F0] flex flex-col items-center justify-center shrink-0">
                                <span class="font-display text-xs font-extrabold text-[#0F172A] leading-none">${De}</span>
                                <span class="w-1.5 h-1.5 rounded-full mt-1 ${de.dotCls}"></span>
                              </div>
                              <div class="min-w-0">
                                <p class="text-xs font-bold text-[#0F172A] leading-snug">${v(k.title)}</p>
                                <p class="text-[10px] font-semibold text-[#64748B]">${de.label}</p>
                              </div>
                            </div>
                            ${a?"":`<button type="button" data-action="new-briefing-for-date" data-date="${v(k.date)}" data-title="${v(`Conte\xFAdo \u2014 ${k.title}`)}" data-client-id="${v(y)}"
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
  `}function Zd(n,e=!1){let t=Bi(),r=(n.clientEmail||"").toLowerCase(),i=t.deliverables.filter(F=>F.clientId===n.id||(F.clientEmail||"").toLowerCase()===r),s=t.briefings.filter(F=>F.clientId===n.id||(F.clientEmail||"").toLowerCase()===r),a=s.filter(F=>f.briefingFilterStatus==="all"||F.status===f.briefingFilterStatus),l=t.ideas.filter(F=>!F.deleted&&(F.clientId===n.id||(F.clientEmail||"").toLowerCase()===r)),d=t.calendarTasks.filter(F=>F.clientId===n.id||(F.clientEmail||"").toLowerCase()===r),u=l.filter(F=>{let R=f.ideaFilterStatus==="all"||F.status===f.ideaFilterStatus,M=f.ideaFilterAuthor==="all"||F.authorRole===f.ideaFilterAuthor;return R&&M}),m=i.filter(F=>F.status==="aguardando_cliente").length,p=s.filter(F=>F.status==="recebido"||F.status==="em_analise"||F.status==="precisa_info").length,b=Jo[n.status]||Jo.ativo,E=fu(n.logoUrl),_=`${pu}?text=${encodeURIComponent(`Ol\xE1! Sou da equipe ${n.name} e estou falando pela \xC1rea do Cliente da Yuuki.`)}`;return`
    ${zn()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-8 sm:py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        ${cn()?`<div class="md:hidden">
                 <select id="select-open-client-mobile" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm font-bold text-[#0F172A]">
                   ${jn.map(F=>`<option value="${F.id}" ${f.openClientId===F.id?"selected":""}>Cliente: ${v(F.name)}</option>`).join("")}
                 </select>
               </div>`:""}

        ${e?`<div class="p-4 rounded-2xl bg-[#131316] border border-[#FF7314]/30 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 text-sm">
                  <span class="w-2 h-2 rounded-full bg-[#FF7314]"></span>
                  <span>Modo visualiza\xE7\xE3o: voc\xEA est\xE1 vendo o portal de <strong>${v(n.name)}</strong>.</span>
                </div>
                <button data-action="exit-preview" type="button" class="px-4 py-2 rounded-xl bg-[#FF7314] text-white text-xs font-bold hover:bg-[#E55F06] cursor-pointer shrink-0">Sair da visualiza\xE7\xE3o</button>
              </div>`:""}

        <section class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            ${E?`<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                     <img src="${v(E)}" alt="${v(n.name)}" class="max-h-full max-w-full object-contain" />
                   </div>`:`<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display text-xl font-extrabold flex items-center justify-center shrink-0">
                     ${v(n.name.slice(0,2).toUpperCase())}
                   </div>`}
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${b.cls}">${b.label}</span>
                <span class="text-xs font-semibold text-[#475569]">${v(n.segment||"Institui\xE7\xE3o")}</span>
              </div>
              <h1 class="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">${v(n.name)}</h1>
              <p class="text-xs sm:text-sm text-[#475569]">${v(n.plan||"Gest\xE3o de Marketing Educacional")}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <div class="hidden xl:flex items-center gap-2 text-xs">
              <div class="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"><span class="text-[#64748B]">Briefings:</span> <strong class="text-[#0F172A]">${s.length}</strong></div>
              <div class="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"><span class="text-[#64748B]">Ideias:</span> <strong class="text-[#00B4DF]">${l.length}</strong></div>
              <div class="px-3 py-2 rounded-xl ${m>0?"bg-amber-50 border-amber-300":"bg-[#F8FAFC] border-[#E2E8F0]"} border"><span class="text-[#64748B]">P/ aprovar:</span> <strong class="${m>0?"text-amber-700":"text-[#0F172A]"}">${m}</strong></div>
              <div class="px-3 py-2 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA]"><span class="text-[#C2410C]">Meta Reels:</span> <strong class="text-[#FF7314]">${Number(n.monthlyReelsGoal||0)}/m\xEAs</strong></div>
            </div>
            <a href="${_}" target="_blank" rel="noopener noreferrer"
               class="btn-shine inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/20">
              <span>Falar com a Yuuki</span>
            </a>
          </div>
        </section>

        ${Gg(n)}

        <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
          <button type="button" data-client-tab="calendar"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${f.clientTab==="calendar"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
            <span>Calend\xE1rio</span>
          </button>
          <button type="button" data-client-tab="briefings"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${f.clientTab==="briefings"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
            An\xE1lise de Briefings (${s.length})
          </button>
          <button type="button" data-client-tab="ideas"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${f.clientTab==="ideas"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
            Banco de Ideias (${l.length})
          </button>
          <button type="button" data-client-tab="deliverables"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${f.clientTab==="deliverables"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
            <span>Entregas (${i.length})</span>
            ${m>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${f.clientTab==="deliverables"?"bg-white text-[#FF7314]":"bg-[#FF7314] text-white"}">${m}</span>`:""}
          </button>
        </div>

        ${f.clientTab==="calendar"?Hg({deliverables:i,briefings:s,calendarTasks:d,activeClient:n,allClients:t.clients,isAdminMode:!1,isPreview:e}):f.clientTab==="briefings"?Wg({list:a,isAdminMode:!1,isPreview:e,activeClient:n,allClients:t.clients}):f.clientTab==="ideas"?Kg({list:u,isAdminMode:!1,isPreview:e,activeClient:n,allClients:t.clients}):P_(n,i,e)}
      </div>
    </main>
  `}function P_(n,e,t){return`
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
                ${e.map(r=>{let i=qn[r.status]||qn.em_producao,s=Ui[r.category]||"Entrega",a=ln(r.previewUrl),l=f.revisionTargetId===r.id;return`
                      <article class="p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/60 hover:border-[#FFD7BA]">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${i.cls}">${i.label}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white border border-[#E2E8F0] text-[#475569]">${s}</span>
                              <span class="text-xs text-[#64748B]">Prazo: ${ct(r.dueDate)}</span>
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
          ${t?"":`<button id="btn-toggle-profile" type="button" class="text-xs font-bold text-[#FF7314] cursor-pointer">${f.editingProfile?"Cancelar":"Editar"}</button>`}
        </div>
        ${f.editingProfile&&!t?`<form id="form-client-profile" data-id="${v(n.id)}" class="space-y-3.5">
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
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Login de acesso</dt><dd class="font-semibold text-[#0F172A] mt-0.5 break-all">${v(Lt(n.clientEmail,n.name))}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Respons\xE1vel</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.contactName||"N\xE3o informado")}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">WhatsApp</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.whatsapp||"N\xE3o informado")}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Instagram</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${v(n.instagram||"N\xE3o informado")}</dd></div>
                 ${n.notes?`<div><dt class="text-xs font-semibold text-[#64748B]">Observa\xE7\xF5es</dt><dd class="text-xs text-[#475569] mt-1">${v(n.notes)}</dd></div>`:""}
               </dl>`}
      </aside>
    </div>
  `}function R_(){let n=f.user,e=f.accessRequests[0]||null,t=Lt(n.email,n.displayName),r=`${pu}?text=${encodeURIComponent(`Ol\xE1! Acabei de entrar na \xC1rea do Cliente da Yuuki com o login ${t} e gostaria de vincular minha institui\xE7\xE3o.`)}`;return`
    ${zn()}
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
  `}function uu(n,e){let t=(n.clientEmail||"").toLowerCase(),r=_=>_.clientId===n.id||(_.clientEmail||"").toLowerCase()===t,i=e.briefings.filter(r),s=e.ideas.filter(_=>!_.deleted&&r(_)),a=e.ideas.filter(_=>!!_.deleted&&r(_)),l=e.deliverables.filter(r),d=e.calendarTasks.filter(r),u=i.filter(_=>_.status==="recebido").length,m=s.filter(_=>_.authorRole==="cliente"&&_.status==="ideia").length,p=l.filter(_=>_.status==="ajustes").length,b=d.filter(_=>(_.date||"").startsWith(f.calendarMonth)).length,E=u+m+p;return{briefings:i,activeIdeas:s,deletedIdeas:a,deliverables:l,calendarTasks:d,pendingBriefings:u,newClientIdeas:m,revisionDeliverables:p,monthTasks:b,totalAttention:E}}function kg(){let n=Bi(),e=f.adminSelectedClientId&&n.clients.find(p=>p.id===f.adminSelectedClientId)||null;if(e)return D_(e,n);let t=n.accessRequests.filter(p=>p.status==="pendente").length,r=n.studioOrders||[],i=r.filter(p=>p.status==="enviado"||p.status==="pagamento_em_analise").length,s=r.filter(p=>p.paymentStatus==="pago").reduce((p,b)=>p+Number(b.priceCents||0),0);if(f.adminShowStudioHub)return`
      ${zn()}
      <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-8 sm:py-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button type="button" data-action="toggle-admin-studio-hub"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] text-xs sm:text-sm font-bold text-[#0F172A] shadow-xs cursor-pointer">
              \u2190 Voltar para Clientes Mensais (${n.clients.length})
            </button>
          </div>
          ${Eg({orders:r,billingSettings:f.billingSettings,filterStatus:f.studioFilterStatus,escapeHtml:v,formatDateBr:ct})}
        </div>
      </main>
    `;let a=f.searchQuery.trim().toLowerCase(),l=n.clients.filter(p=>!a||(p.name||"").toLowerCase().includes(a)||(p.clientEmail||"").toLowerCase().includes(a)||(p.segment||"").toLowerCase().includes(a)||(p.plan||"").toLowerCase().includes(a)),d=n.briefings.filter(p=>p.status==="recebido").length,u=n.ideas.filter(p=>!p.deleted&&p.authorRole==="cliente"&&p.status==="ideia").length,m=n.deliverables.filter(p=>p.status==="ajustes").length;return`
    ${zn()}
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
                Clientes de contrato mensal abaixo. Para pedidos avulsos do site (<a href="/estudio" target="_blank" class="font-bold text-[#FF7314] hover:underline">/estudio</a>), abra o Est\xFAdio de Edi\xE7\xF5es.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              ${!cn()&&n.clients.length===0?'<button id="btn-seed-clients" type="button" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Importar 3 perfis base</button>':""}
              <button type="button" data-action="toggle-admin-studio-hub"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#FFD7BA] bg-[#FFF5EE] text-[#C2410C] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer flex items-center gap-2 shadow-xs">
                <span>\u{1F3AC} Est\xFAdio de Edi\xE7\xF5es (${r.length})</span>
                ${i>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#FF7314] text-white">${i}</span>`:""}
              </button>
              <button type="button" data-action="open-studio-billing"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors cursor-pointer">
                \u2699 Pix
              </button>
              <button type="button" data-action="toggle-admin-requests"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer flex items-center gap-2 ${f.adminShowRequests?"bg-[#0F172A] text-white border-[#0F172A]":t>0?"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white":"bg-white text-[#475569] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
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
            <input id="input-client-search" type="search" value="${v(f.searchQuery)}"
              placeholder="Buscar cliente por nome, segmento ou plano..."
              class="w-full sm:max-w-sm px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="px-3 py-1.5 rounded-xl border font-bold ${s>0?"bg-emerald-50 border-emerald-200 text-emerald-800":"bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]"}">
                Avulsos pagos: ${v(kr(s))}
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

        ${f.adminShowRequests?`<section class="space-y-3">
                 <div class="flex items-center justify-between">
                   <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Solicita\xE7\xF5es de V\xEDnculo</h2>
                   <button type="button" data-action="toggle-admin-requests" class="text-xs font-bold text-[#FF7314] hover:underline cursor-pointer">Fechar</button>
                 </div>
                 ${O_(n.accessRequests)}
               </section>`:""}

        ${l.length===0?`<div class="bg-white rounded-3xl border border-[#E2E8F0] p-12 text-center space-y-2">
                 <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Nenhum cliente encontrado</h2>
                 <p class="text-sm text-[#475569]">Cadastre um novo cliente ou limpe a busca acima.</p>
               </div>`:`<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                ${l.map(p=>{let b=Jo[p.status]||Jo.ativo,E=fu(p.logoUrl),_=Lt(p.clientEmail,p.name),F=uu(p,n);return`
                      <article class="group bg-white rounded-3xl border ${F.totalAttention>0?"border-[#FFD7BA]":"border-[#E2E8F0]"} shadow-sm hover:shadow-md hover:border-[#FF7314] transition-all p-5 sm:p-6 flex flex-col justify-between gap-5">
                        <div data-action="open-admin-client" data-id="${v(p.id)}" class="cursor-pointer space-y-4">
                          <div class="flex items-start justify-between gap-3">
                            <div class="flex items-center gap-3.5 min-w-0">
                              ${E?`<div class="w-14 h-14 rounded-2xl bg-white border border-[#E2E8F0] p-1.5 flex items-center justify-center shrink-0 group-hover:border-[#FFD7BA] transition-colors"><img src="${v(E)}" alt="" class="max-h-full max-w-full object-contain" /></div>`:`<div class="w-14 h-14 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display text-lg font-extrabold flex items-center justify-center shrink-0">${v((p.name||"CL").slice(0,2).toUpperCase())}</div>`}
                              <div class="min-w-0">
                                <h2 class="font-display text-base sm:text-lg font-extrabold text-[#0F172A] group-hover:text-[#FF7314] transition-colors leading-snug break-words">${v(p.name)}</h2>
                                <p class="text-xs font-semibold text-[#64748B] leading-snug">${v(p.segment||"Institui\xE7\xE3o")}</p>
                                <p class="text-[11px] text-[#64748B] leading-snug break-words mt-0.5">Login: <strong class="text-[#334155]">${v(_)}</strong></p>
                              </div>
                            </div>
                            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border shrink-0 ${b.cls}">${b.label}</span>
                          </div>

                          <div class="grid grid-cols-2 gap-2 text-xs">
                            <div class="px-3 py-2 rounded-2xl border ${F.pendingBriefings>0?"bg-[#FFF5EE] border-[#FFD7BA]":"bg-[#F8FAFC] border-[#E2E8F0]"} flex items-center justify-between">
                              <span class="${F.pendingBriefings>0?"text-[#C2410C] font-bold":"text-[#475569] font-medium"}">Briefings</span>
                              <strong class="font-display text-sm font-extrabold ${F.pendingBriefings>0?"text-[#FF7314]":"text-[#0F172A]"}">${F.briefings.length}${F.pendingBriefings>0?` (${F.pendingBriefings})`:""}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl border ${F.newClientIdeas>0?"bg-cyan-50/70 border-cyan-200":"bg-[#F8FAFC] border-[#E2E8F0]"} flex items-center justify-between">
                              <span class="${F.newClientIdeas>0?"text-cyan-900 font-bold":"text-[#475569] font-medium"}">Ideias</span>
                              <strong class="font-display text-sm font-extrabold ${F.newClientIdeas>0?"text-cyan-700":"text-[#0F172A]"}">${F.activeIdeas.length}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl border ${F.revisionDeliverables>0?"bg-amber-50 border-amber-200":"bg-[#F8FAFC] border-[#E2E8F0]"} flex items-center justify-between">
                              <span class="${F.revisionDeliverables>0?"text-amber-900 font-bold":"text-[#475569] font-medium"}">Entregas</span>
                              <strong class="font-display text-sm font-extrabold ${F.revisionDeliverables>0?"text-amber-700":"text-[#0F172A]"}">${F.deliverables.length}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                              <span class="text-[#475569] font-medium">Tarefas/m\xEAs</span>
                              <strong class="font-display text-sm font-extrabold text-[#0F172A]">${F.monthTasks}</strong>
                            </div>
                          </div>

                          ${F.deletedIdeas.length>0?`<p class="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5 inline-flex items-center gap-1.5">
                                   <span>${F.deletedIdeas.length} ${F.deletedIdeas.length===1?"ideia apagada":"ideias apagadas"} na lixeira</span>
                                 </p>`:""}
                        </div>

                        <div class="pt-4 border-t border-[#E2E8F0] space-y-2.5">
                          <button type="button" data-action="open-admin-client" data-id="${v(p.id)}"
                            class="btn-shine w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer flex items-center justify-center gap-2">
                            <span>Abrir espa\xE7o do cliente</span>
                            <span>\u2192</span>
                          </button>
                          <div class="flex flex-wrap items-center justify-between gap-1.5">
                            <div class="flex items-center gap-1.5">
                              <button type="button" data-action="set-client-password" data-id="${v(p.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Senha</button>
                              <button type="button" data-action="edit-client" data-id="${v(p.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#475569] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Editar</button>
                              <button type="button" data-action="preview-client" data-id="${v(p.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Ver como cliente</button>
                            </div>
                            <button type="button" data-action="delete-client" data-id="${v(p.id)}" data-name="${v(p.name)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>
                          </div>
                        </div>
                      </article>
                    `}).join("")}
               </div>`}
      </div>
    </main>
  `}function D_(n,e){let t=uu(n,e),r=fu(n.logoUrl),i=Lt(n.clientEmail,n.name),s=t.briefings.filter(u=>f.briefingFilterStatus==="all"||u.status===f.briefingFilterStatus),l=(f.ideaShowDeleted?t.deletedIdeas:t.activeIdeas).filter(u=>(f.ideaFilterStatus==="all"||u.status===f.ideaFilterStatus)&&(f.ideaFilterAuthor==="all"||u.authorRole===f.ideaFilterAuthor)),d=t.deliverables.filter(u=>f.deliverableFilterStatus==="all"||u.status===f.deliverableFilterStatus);return`
    ${zn()}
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
              ${e.clients.map(u=>{let m=u.id===n.id,p=uu(u,e);return`
                    <button type="button" data-action="open-admin-client" data-id="${v(u.id)}"
                      class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${m?"bg-[#FF7314] text-white shadow-xs shadow-[#FF7314]/30":"bg-[#FFF5EE]/60 text-[#475569] border border-[#FFD7BA]/60 hover:bg-[#FFF5EE] hover:text-[#FF7314]"}">
                      <span class="truncate max-w-[220px]">${v(u.name)}</span>
                      ${p.totalAttention>0?`<span class="w-2 h-2 rounded-full shrink-0 ${m?"bg-white":"bg-[#FF7314]"}"></span>`:""}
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

        ${Gg(n,!0)}

        <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
          ${[["calendar","Calend\xE1rio",0],["briefings",`Briefings (${t.briefings.length})`,t.pendingBriefings],["ideas",`Ideias (${t.activeIdeas.length})`,t.newClientIdeas],["deliverables",`Entregas (${t.deliverables.length})`,t.revisionDeliverables]].map(([u,m,p])=>`
                <button type="button" data-admin-client-tab="${u}"
                  class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${f.adminClientTab===u?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
                  <span>${m}</span>
                  ${p>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${f.adminClientTab===u?"bg-white text-[#FF7314]":"bg-[#FF7314] text-white"}">${p}</span>`:""}
                </button>
              `).join("")}
        </div>

        ${f.adminClientTab==="calendar"?Hg({deliverables:t.deliverables,briefings:t.briefings,calendarTasks:t.calendarTasks,activeClient:n,allClients:e.clients,isAdminMode:!0,isPreview:!1,scopedToClient:!0}):f.adminClientTab==="briefings"?Wg({list:s,isAdminMode:!0,isPreview:!1,activeClient:n,allClients:e.clients,scopedToClient:!0}):f.adminClientTab==="ideas"?Kg({list:l,isAdminMode:!0,isPreview:!1,activeClient:n,allClients:e.clients,activeCount:t.activeIdeas.length,deletedCount:t.deletedIdeas.length,scopedToClient:!0}):N_(n,d)}
      </div>
    </main>
  `}function N_(n,e){let t=Lt(n.clientEmail,n.name);return`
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
              ${Object.entries(qn).map(([r,i])=>`<option value="${r}" ${f.deliverableFilterStatus===r?"selected":""}>${i.label}</option>`).join("")}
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
                ${e.map(r=>{let i=Ui[r.category]||"Entrega",s=ln(r.previewUrl);return`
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
                            ${Object.entries(qn).map(([a,l])=>`<option value="${a}" ${r.status===a?"selected":""}>${l.label}</option>`).join("")}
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
  `}function O_(n){return n.length===0?`
      <div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center">
        <h3 class="font-display text-lg font-bold text-[#0F172A]">Nenhuma solicita\xE7\xE3o de acesso</h3>
        <p class="text-sm text-[#475569] mt-1">Quando um novo cliente entrar em <strong>/login</strong> e pedir v\xEDnculo, aparecer\xE1 aqui em tempo real.</p>
      </div>
    `:`
    <div class="space-y-3">
      ${n.map(e=>{let t=Tg[e.status]||Tg.pendente;return`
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
  `}function ze(){let n=document.getElementById("modal-root");n&&(n.innerHTML=""),document.body.style.overflow=""}function V_(n){if(!X(!0))return;let e=document.getElementById("modal-root");if(!e||!n)return;let t=Lt(n.clientEmail,n.name);e.innerHTML=`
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
  `,e.querySelector("[data-modal-backdrop]")?.addEventListener("click",r=>{(r.target===r.currentTarget||r.target.closest("[data-close-modal]"))&&ze()}),e.querySelector("#modal-set-password-form")?.addEventListener("submit",async r=>{r.preventDefault();let i=String(new FormData(r.currentTarget).get("password")||"");try{await Ug(n.clientEmail,i,n.name),O(`Senha definida para "${t}"!`),ze()}catch(s){O(s.message||"Erro ao definir senha.","error")}})}function hu(n=null,e=null){if(!X(!0))return;let t=document.getElementById("modal-root");if(!t)return;let r=!!n,i=n||e||{};t.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-2xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold text-[#0F172A]">${r?"Editar Cliente &amp; Brand Kit":e?"Converter Freelance em Cliente Mensal":"Cadastrar Novo Cliente"}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-client-form" class="mt-5 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Nome da institui\xE7\xE3o *</label><input name="name" type="text" required maxlength="120" value="${v(i.name||"")}" placeholder="Ex: Col\xE9gio Canad\xE1" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Segmento *</label><select name="segment" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${["Escola Particular","Pr\xE9-Vestibular","Sistema de Ensino","Professor Independente","Faculdade / Curso","Empresa / Neg\xF3cio"].map(s=>`<option value="${s}" ${i.segment===s?"selected":""}>${s}</option>`).join("")}</select></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Login (Nome da Escola ou Professor) *</label><input name="clientEmail" type="text" required maxlength="160" value="${v(n?Lt(n.clientEmail,n.name):i.name||"")}" placeholder="Ex: Col\xE9gio Canad\xE1" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Definir / alterar senha (opcional, m\xEDn. 6)</label><input name="clientPassword" type="text" minlength="6" maxlength="128" placeholder="Deixe vazio p/ manter atual" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold mb-1">Status *</label><select name="status" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"><option value="ativo" ${i.status==="ativo"?"selected":""}>Ativo</option><option value="onboarding" ${i.status==="onboarding"?"selected":""}>Onboarding</option><option value="pausado" ${i.status==="pausado"?"selected":""}>Pausado</option></select></div>
            <div><label class="block text-xs font-bold mb-1">Plano / Escopo</label><input name="plan" type="text" maxlength="80" value="${v(i.plan||"Gest\xE3o Completa + Reels")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Meta Reels/m\xEAs</label><input name="monthlyReelsGoal" type="number" min="0" max="100" value="${Number(i.monthlyReelsGoal??8)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold mb-1">Respons\xE1vel</label><input name="contactName" type="text" maxlength="120" value="${v(i.contactName||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">WhatsApp</label><input name="whatsapp" type="tel" maxlength="30" value="${v(i.whatsapp||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Instagram</label><input name="instagram" type="text" maxlength="60" value="${v(i.instagram||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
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
            <div><label class="block text-xs font-bold mb-1">Observa\xE7\xF5es</label><input name="notes" type="text" maxlength="1000" value="${v(i.notes||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">${r?"Salvar altera\xE7\xF5es":"Cadastrar cliente"}</button>
          </div>
        </form>
      </div>
    </div>
  `,t.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&ze()}),t.querySelector("#modal-client-form")?.addEventListener("submit",async s=>{s.preventDefault(),await s_(Object.fromEntries(new FormData(s.currentTarget).entries()),n?.id||null)})}function Qo(n=null,e="",t=""){if(!X(!0))return;if(f.clients.length===0){O("Cadastre ao menos um cliente primeiro.","info");return}let r=document.getElementById("modal-root");if(!r)return;let i=!!n,s=n?.clientId||e||f.adminSelectedClientId||f.clients[0].id,a=n?.dueDate||t||"";r.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${i?"Editar Entrega":"Nova Entrega"}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-deliverable-form" class="mt-5 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${f.clients.map(l=>`<option value="${v(l.id)}" ${s===l.id?"selected":""}>${v(l.name)}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Categoria *</label><select name="category" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(Ui).map(([l,d])=>`<option value="${l}" ${n?.category===l?"selected":""}>${d}</option>`).join("")}</select></div>
          </div>
          <div><label class="block text-xs font-bold mb-1">T\xEDtulo *</label><input name="title" type="text" required maxlength="140" value="${v(n?.title||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Status *</label><select name="status" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(qn).map(([l,d])=>`<option value="${l}" ${(n?.status||"aguardando_cliente")===l?"selected":""}>${d.label}</option>`).join("")}</select></div>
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
  `,r.querySelector("[data-modal-backdrop]")?.addEventListener("click",l=>{(l.target===l.currentTarget||l.target.closest("[data-close-modal]"))&&ze()}),r.querySelector("#modal-deliverable-form")?.addEventListener("submit",async l=>{l.preventDefault(),await l_(Object.fromEntries(new FormData(l.currentTarget).entries()),n?.id||null)})}function Ko(n=null,e="",t={}){if(!X(f.view==="open-admin"||f.isAdmin))return;if(f.clients.length===0){O("Cadastre ao menos um cliente primeiro.","info");return}let r=document.getElementById("modal-root");if(!r)return;let i=!!n,s=n?.clientId||e||f.adminSelectedClientId||(f.filterClient!=="all"?f.filterClient:f.clients[0].id),a=n?.title||t.title||"",l=n?.desiredDate||t.desiredDate||"";r.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-2xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${f.isAdmin&&i?"Analisar / Editar Briefing":i?"Complementar Briefing":"Solicitar An\xE1lise de Briefing"}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-briefing-form" class="mt-5 space-y-4">
          ${f.isAdmin?`<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${f.clients.map(d=>`<option value="${v(d.id)}" ${s===d.id?"selected":""}>${v(d.name)}</option>`).join("")}</select></div>`:`<input type="hidden" name="clientId" value="${v(s)}" />`}
          <div><label class="block text-xs font-bold mb-1">T\xEDtulo do briefing *</label><input name="title" type="text" required maxlength="140" value="${v(a)}" placeholder="Ex: Reel campanha de matr\xEDculas 2027" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div><label class="block text-xs font-bold mb-1">Objetivo *</label><select name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(lu).map(([d,u])=>`<option value="${d}" ${n?.objective===d?"selected":""}>${u}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Formato *</label><select name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries($i).map(([d,u])=>`<option value="${d}" ${n?.format===d?"selected":""}>${u}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Urg\xEAncia *</label><select name="urgency" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(cu).map(([d,u])=>`<option value="${d}" ${(n?.urgency||"normal")===d?"selected":""}>${u.label}</option>`).join("")}</select></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">P\xFAblico-alvo *</label><input name="targetAudience" type="text" required maxlength="160" value="${v(n?.targetAudience||"")}" placeholder="Ex: Pais de alunos do Ensino M\xE9dio" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">CTA desejado (opcional)</label><input name="cta" type="text" maxlength="160" value="${v(n?.cta||"")}" placeholder="Ex: Agendar visita pelo WhatsApp" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Link de refer\xEAncia (opcional)</label><input name="referenceUrl" type="url" maxlength="500" value="${v(n?.referenceUrl||"")}" placeholder="https://..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Data desejada (aparece no calend\xE1rio)</label><input name="desiredDate" type="date" value="${v(l)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          ${f.isAdmin?`<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-3">
                   <p class="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">Parecer &amp; Gancho da Yuuki</p>
                   <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                     <div><label class="block text-[11px] font-bold mb-1">Status</label><select name="status" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(Mn).map(([d,u])=>`<option value="${d}" ${(n?.status||"em_analise")===d?"selected":""}>${u.label}</option>`).join("")}</select></div>
                     <div><label class="block text-[11px] font-bold mb-1">Veredito</label><select name="agencyVerdict" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(Ho).map(([d,u])=>`<option value="${d}" ${(n?.agencyVerdict||"viavel")===d?"selected":""}>${u.label}</option>`).join("")}</select></div>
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
  `,r.querySelector("[data-modal-backdrop]")?.addEventListener("click",d=>{(d.target===d.currentTarget||d.target.closest("[data-close-modal]"))&&ze()}),r.querySelector("#modal-briefing-form")?.addEventListener("submit",async d=>{d.preventDefault();let u=Object.fromEntries(new FormData(d.currentTarget).entries()),m=f.clients.find(p=>p.id===u.clientId);await d_(u,m,n)})}function L_(n="",e=""){if(!X(f.view==="open-admin"||f.isAdmin))return;if(f.clients.length===0){O("Cadastre ao menos um cliente primeiro.","info");return}let t=document.getElementById("modal-root");if(!t)return;let r=e||f.adminSelectedClientId||(f.filterClient!=="all"?f.filterClient:f.clients[0].id),i=n||f.selectedCalendarDate||Bn();t.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-md p-6 sm:p-7 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Nova tarefa no calend\xE1rio</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-cal-task-form" class="mt-5 space-y-4">
          ${f.isAdmin?`<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${f.clients.map(s=>`<option value="${v(s.id)}" ${r===s.id?"selected":""}>${v(s.name)}</option>`).join("")}</select></div>`:`<input type="hidden" name="clientId" value="${v(r)}" />`}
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
  `,t.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&ze()}),t.querySelector("#modal-cal-task-form")?.addEventListener("submit",async s=>{s.preventDefault();let a=Object.fromEntries(new FormData(s.currentTarget).entries()),l=f.clients.find(d=>d.id===a.clientId);await zg(a,l),ze()})}function Yg(n,e,t){let r=new Blob([e],{type:t}),i=URL.createObjectURL(r),s=document.createElement("a");s.href=i,s.download=n,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function $_(n="",e=!0){let t=Bi(),r=f.calendarMonth,[i,s]=r.split("-").map(Number),a=mu(r),l=new Date(i,s,0).getDate(),d=new Date(i,s-1,1).getDay(),u=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],m=["Domingo","Segunda-feira","Ter\xE7a-feira","Quarta-feira","Quinta-feira","Sexta-feira","S\xE1bado"],p=(n?t.clients.find(y=>y.id===n):null)||(f.adminSelectedClientId?t.clients.find(y=>y.id===f.adminSelectedClientId):null)||(f.previewClientId?t.clients.find(y=>y.id===f.previewClientId):null)||(cn()&&f.view==="open-client"?t.clients.find(y=>y.id===f.openClientId)||t.clients[0]:null)||(f.isAdmin?null:t.clients[0])||null,b=y=>{if(!p)return y;let I=(p.clientEmail||"").toLowerCase();return y.filter(A=>A.clientId===p.id||I&&(A.clientEmail||"").toLowerCase()===I)},E=b(t.calendarTasks).filter(y=>(y.date||"").startsWith(r)),_=b(t.briefings).filter(y=>(y.desiredDate||"").startsWith(r)),F=b(t.deliverables).filter(y=>(y.dueDate||"").startsWith(r)),R=e?Bg(i,s):[],M={},L=[],j=y=>{let[I,A,C]=y.split("-").map(Number),w=new Date(I,A-1,C).getDay();return{short:u[w]||"",full:m[w]||""}},H=(y,I)=>{if(!y||!/^\d{4}-\d{2}-\d{2}$/.test(y))return;M[y]||(M[y]=[]);let A=j(y),C={...I,date:y,weekdayShort:A.short,weekdayFull:A.full};M[y].push(C),L.push(C)},ce={feriado:"Feriado",educacao:"Data da Educa\xE7\xE3o",comemorativa:"Data Comemorativa"};R.forEach(y=>{H(y.date,{kind:y.kind,kindLabel:ce[y.kind]||"Data especial",title:y.title,details:y.tip||"",clientName:p?.name||"Yuuki"})}),E.forEach(y=>{H(y.date,{kind:"task",kindLabel:"Tarefa",title:y.title,details:y.done?"Conclu\xEDda":"Pendente",done:!!y.done,clientName:y.clientName||p?.name||""})}),_.forEach(y=>{let I=(Mn[y.status]||{}).label||y.status||"",A=$i[y.format]||y.format||"";H(y.desiredDate,{kind:"briefing",kindLabel:"Briefing",title:y.title,details:[A,I].filter(Boolean).join(" \u2022 "),clientName:y.clientName||p?.name||""})}),F.forEach(y=>{let I=(qn[y.status]||{}).label||y.status||"",A=Ui[y.category]||y.category||"";H(y.dueDate,{kind:"deliverable",kindLabel:"Entrega",title:y.title,details:[A,I].filter(Boolean).join(" \u2022 "),clientName:y.clientName||p?.name||""})});let J={feriado:0,educacao:1,comemorativa:2,deliverable:3,briefing:4,task:5};L.sort((y,I)=>y.date.localeCompare(I.date)||(J[y.kind]??9)-(J[I.kind]??9));let T=p?.name||"Todos os clientes",x=T.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");return{ym:r,year:i,month:s,monthLabel:a,daysInMonth:l,firstDayOfWeek:d,clientName:T,fileBase:`calendario-yuuki-${x||"portal"}-${r}`,includeHolidays:e,counts:{tasks:E.length,briefings:_.length,deliverables:F.length,holidays:R.length,total:L.length},byDate:M,entries:L}}function M_(n){let e=i=>`"${String(i??"").replace(/"/g,'""')}"`,r=[["Data","Dia da Semana","Tipo","T\xEDtulo","Detalhes / Status","Cliente"].map(e).join(";")];n.entries.forEach(i=>{r.push([ct(i.date),i.weekdayFull,i.kindLabel,i.title,i.details,i.clientName].map(e).join(";"))}),Yg(`${n.fileBase}.csv`,`\uFEFF${r.join(`\r
`)}`,"text/csv;charset=utf-8"),O("Planilha do calend\xE1rio (.csv) baixada!")}function B_(n){let e=s=>String(s??"").replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;"),t=s=>{let[a,l,d]=s.split("-").map(Number),u=new Date(Date.UTC(a,l-1,d+1));return`${u.getUTCFullYear()}${String(u.getUTCMonth()+1).padStart(2,"0")}${String(u.getUTCDate()).padStart(2,"0")}`},r=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z"),i=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Yuuki Marketing Educacional//Calendario Editorial//PT-BR","CALSCALE:GREGORIAN","METHOD:PUBLISH",`X-WR-CALNAME:${e(`Calend\xE1rio Yuuki \u2014 ${n.clientName} (${n.monthLabel})`)}`];n.entries.forEach((s,a)=>{let l=s.date.replace(/-/g,""),d=t(s.date),u=`[${s.kindLabel}] ${s.title}`,m=[`Cliente: ${s.clientName}`];s.details&&m.push(s.details),i.push("BEGIN:VEVENT",`UID:yuuki-${n.ym}-${l}-${a}@yuukimarketing.com`,`DTSTAMP:${r}`,`DTSTART;VALUE=DATE:${l}`,`DTEND;VALUE=DATE:${d}`,`SUMMARY:${e(u)}`,`DESCRIPTION:${e(m.join(" | "))}`,"END:VEVENT")}),i.push("END:VCALENDAR"),Yg(`${n.fileBase}.ics`,`${i.join(`\r
`)}\r
`,"text/calendar;charset=utf-8"),O("Arquivo de agenda (.ics) baixado! Importe no Google Agenda, Apple ou Outlook.")}async function U_(n){let e=[`*Calend\xE1rio Editorial Yuuki \u2014 ${n.monthLabel}*`,`Cliente: *${n.clientName}*`,`Resumo: ${n.counts.tasks} tarefa(s) \u2022 ${n.counts.briefings} briefing(s) \u2022 ${n.counts.deliverables} entrega(s)${n.includeHolidays?` \u2022 ${n.counts.holidays} data(s) do m\xEAs`:""}`,""];n.entries.length===0?e.push("Nenhum item agendado neste m\xEAs."):Object.keys(n.byDate).sort().forEach(i=>{let s=n.byDate[i]||[];s.length!==0&&(e.push(`*${ct(i)} (${s[0].weekdayShort})*`),s.forEach(a=>{let l=a.kind==="task"&&a.done?" [Conclu\xEDda]":"",d=a.details&&a.kind!=="task"?` \u2014 ${a.details}`:"";e.push(`- [${a.kindLabel}] ${a.title}${l}${d}`)}),e.push(""))}),e.push("_Gerado pelo Portal Yuuki | Marketing Educacional_");let t=e.join(`
`).trim();try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(t);else{let r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select(),document.execCommand("copy"),r.remove()}O("Resumo do m\xEAs copiado! Agora \xE9 s\xF3 colar no WhatsApp.")}catch{O("N\xE3o foi poss\xEDvel copiar automaticamente. Tente baixar em PDF ou CSV.","error")}}function j_(n){let e=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],t=[];for(let m=0;m<n.firstDayOfWeek;m+=1)t.push({empty:!0});for(let m=1;m<=n.daysInMonth;m+=1){let p=`${n.ym}-${String(m).padStart(2,"0")}`,b=(n.firstDayOfWeek+m-1)%7;t.push({empty:!1,day:m,iso:p,isWeekend:b===0||b===6,items:n.byDate[p]||[]})}for(;t.length%7!==0;)t.push({empty:!0});let r={feriado:"background:#FFF1F2;border-color:#FECDD3;color:#BE123C;",educacao:"background:#F5F3FF;border-color:#DDD6FE;color:#5B21B6;",comemorativa:"background:#FFFBEB;border-color:#FDE68A;color:#92400E;",task:"background:#ECFEFF;border-color:#A5F3FC;color:#0E7490;",briefing:"background:#FFF5EE;border-color:#FFD7BA;color:#C2410C;",deliverable:"background:#ECFDF5;border-color:#A7F3D0;color:#047857;"},i=window.location.origin,s=`<!DOCTYPE html>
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
              ${m.items.map(p=>`<div class="pill ${p.done?"done":""}" style="${r[p.kind]||r.task}">${v(p.title)}</div>`).join("")}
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
                       <td><strong>${v(ct(m.date))}</strong><br /><span style="color:#64748B;font-size:10px;">${v(m.weekdayShort)}</span></td>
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
    <span>Gerado em ${v(ct(Bn()))}</span>
  </div>
</body>
</html>`,a=document.getElementById("yuuki-calendar-print-frame");a&&a.remove();let l=document.createElement("iframe");l.id="yuuki-calendar-print-frame",l.style.position="fixed",l.style.right="0",l.style.bottom="0",l.style.width="0",l.style.height="0",l.style.border="0",l.setAttribute("aria-hidden","true"),document.body.appendChild(l);let d=l.contentWindow?.document;if(!d){O("N\xE3o foi poss\xEDvel abrir a impress\xE3o agora. Tente baixar em CSV ou ICS.","error"),l.remove();return}d.open(),d.write(s),d.close(),setTimeout(()=>{try{l.contentWindow?.focus(),l.contentWindow?.print()}catch{O("N\xE3o foi poss\xEDvel abrir a janela de impress\xE3o/PDF.","error")}setTimeout(()=>l.remove(),6e4)},250),O("Abrindo visualiza\xE7\xE3o pronta para salvar em PDF ou imprimir!")}function q_(n=""){let e=document.getElementById("modal-root");if(!e)return;document.body.style.overflow="hidden";let t=!!f.calendarShowHolidays,r=()=>{let i=$_(n,t);e.innerHTML=`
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
    `,e.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&ze()}),e.querySelector("#chk-export-holidays")?.addEventListener("change",s=>{t=!!s.target.checked,r()}),e.querySelector("#btn-export-pdf")?.addEventListener("click",()=>{j_(i)}),e.querySelector("#btn-export-csv")?.addEventListener("click",()=>{M_(i)}),e.querySelector("#btn-export-ics")?.addEventListener("click",()=>{B_(i)}),e.querySelector("#btn-export-whatsapp")?.addEventListener("click",async()=>{await U_(i)})};r()}function Pg(n=null,e=""){if(!X(f.view==="open-admin"||f.isAdmin))return;if(f.clients.length===0){O("Cadastre ao menos um cliente primeiro.","info");return}let t=document.getElementById("modal-root");if(!t)return;let r=!!n,i=n?.clientId||e||f.adminSelectedClientId||(f.filterClient!=="all"?f.filterClient:f.clients[0].id);t.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${r?"Editar Ideia":"Lan\xE7ar Nova Ideia"}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">\u2715</button>
        </div>
        <form id="modal-idea-form" class="mt-5 space-y-4">
          ${f.isAdmin?`<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${f.clients.map(s=>`<option value="${v(s.id)}" ${i===s.id?"selected":""}>${v(s.name)}</option>`).join("")}</select></div>`:`<input type="hidden" name="clientId" value="${v(i)}" />`}
          <div><label class="block text-xs font-bold mb-1">T\xEDtulo da ideia *</label><input name="title" type="text" required maxlength="140" value="${v(n?.title||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div><label class="block text-xs font-bold mb-1">Gancho / Roteiro curto</label><textarea name="hook" rows="3" maxlength="600" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${v(n?.hook||"")}</textarea></div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div><label class="block text-xs font-bold mb-1">Categoria *</label><select name="category" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(du).map(([s,a])=>`<option value="${s}" ${n?.category===s?"selected":""}>${a}</option>`).join("")}</select></div>
            <div><label class="block text-xs font-bold mb-1">Prioridade *</label><select name="priority" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"><option value="media" ${(n?.priority||"media")==="media"?"selected":""}>M\xE9dia</option><option value="alta" ${n?.priority==="alta"?"selected":""}>Alta</option><option value="baixa" ${n?.priority==="baixa"?"selected":""}>Baixa</option></select></div>
            <div><label class="block text-xs font-bold mb-1">M\xEAs sugerido</label><input name="targetMonth" type="month" value="${v(n?.targetMonth||an())}" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div><label class="block text-xs font-bold mb-1">Link de inspira\xE7\xE3o (https://)</label><input name="referenceUrl" type="url" maxlength="500" value="${v(n?.referenceUrl||"")}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          ${f.isAdmin?`<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-3">
                   <div><label class="block text-[11px] font-bold mb-1">Status</label><select name="status" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(Li).map(([s,a])=>`<option value="${s}" ${(n?.status||"ideia")===s?"selected":""}>${a.label}</option>`).join("")}</select></div>
                   <div><label class="block text-[11px] font-bold mb-1">Nota da Yuuki</label><textarea name="agencyNotes" rows="2" maxlength="800" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-sm">${v(n?.agencyNotes||"")}</textarea></div>
                 </div>`:""}
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar ideia</button>
          </div>
        </form>
      </div>
    </div>
  `,t.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&ze()}),t.querySelector("#modal-idea-form")?.addEventListener("submit",async s=>{s.preventDefault();let a=Object.fromEntries(new FormData(s.currentTarget).entries()),l=f.clients.find(d=>d.id===a.clientId);await g_(a,l,n)})}function G(){let n=document.getElementById("app-root");if(!n||!f.authReady)return;let e=Lg();if(f.user){if(e==="/login"||e==="/login.html"||e==="/admin-login"||!f.isAdmin&&e==="/admin"){document.title="Login \u2014 Yuuki | Marketing Educacional",n.innerHTML=Cg(),Rg();return}if(f.unverifiedAuthError){document.title="Ativa\xE7\xE3o Pendente \u2014 Yuuki | Marketing Educacional",n.innerHTML=k_(),document.getElementById("btn-signout")?.addEventListener("click",()=>Yo()),document.getElementById("btn-signout-unverified")?.addEventListener("click",()=>Yo());return}if(f.loadingData){n.innerHTML=`
        ${zn()}
        <div class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] flex items-center justify-center px-4">
          <div class="flex items-center gap-3 text-sm font-semibold text-[#475569]">
            <span class="w-5 h-5 rounded-full border-2 border-[#FF7314] border-t-transparent animate-spin"></span>
            <span>Carregando dados do portal...</span>
          </div>
        </div>
      `,document.getElementById("btn-signout")?.addEventListener("click",()=>Yo());return}if(f.isAdmin){if(document.title="Painel Admin \u2014 Yuuki | Marketing Educacional",e!=="/admin"&&window.history.replaceState({},"","/admin"),f.previewClientId){let r=f.clients.find(i=>i.id===f.previewClientId);if(r){n.innerHTML=Zd(r,!0),Pr(),eu();return}f.previewClientId=null}n.innerHTML=kg(),Dg(),Pr();return}document.title="\xC1rea do Cliente \u2014 Yuuki | Marketing Educacional",e!=="/portal"&&window.history.replaceState({},"","/portal");let t=f.clients[0]||null;t?(n.innerHTML=Zd(t,!1),Ng(),eu(),Pr()):(n.innerHTML=R_(),z_(),Pr());return}if(f.view==="open-admin"){document.title="Pr\xE9via Admin \u2014 Yuuki | Marketing Educacional",n.innerHTML=kg(),Dg(),Pr();return}if(f.view==="open-client"){document.title="Pr\xE9via \xC1rea do Cliente \u2014 Yuuki | Marketing Educacional";let t=jn.find(r=>r.id===f.openClientId)||jn[0];n.innerHTML=Zd(t,!1),Ng(),eu(),Pr();return}document.title="Login \u2014 Yuuki | Marketing Educacional",n.innerHTML=Cg(),Rg()}function Rg(){document.querySelectorAll("[data-nav-view]").forEach(r=>{r.addEventListener("click",()=>{let[i,s]=r.dataset.navView.split(":");Mi(i,s)})}),document.querySelectorAll("[data-toggle-pass]").forEach(r=>{r.addEventListener("click",()=>{let i=r.dataset.togglePass,s=i?document.getElementById(i):r.parentElement?.querySelector("input");if(!s)return;let a=s.type==="password";s.type=a?"text":"password",r.textContent=a?"Ocultar":"Mostrar",s.focus()})});let n=()=>{f.authError&&(f.authError=null,document.getElementById("login-error-box")?.remove())},e=document.getElementById("input-login"),t=document.getElementById("input-password");e?.addEventListener("input",r=>{f.loginInput=r.target.value,n()}),t?.addEventListener("input",n),document.querySelector('[data-action="go-back-dashboard"]')?.addEventListener("click",()=>{window.history.pushState({},"",f.isAdmin?"/admin":"/portal"),f.authError=null,G()}),document.getElementById("form-unified-login")?.addEventListener("submit",async r=>{r.preventDefault();let i=new FormData(r.currentTarget);await r_(String(i.get("login")||""),String(i.get("password")||""))})}function Pr(){let n=Bi();document.getElementById("btn-signout")?.addEventListener("click",()=>Yo()),document.getElementById("btn-exit-preview")?.addEventListener("click",()=>{f.previewClientId=null,G()}),document.querySelectorAll('[data-action="exit-preview"]').forEach(e=>{e.addEventListener("click",()=>{f.previewClientId=null,G()})}),document.querySelectorAll("[data-nav-view]").forEach(e=>{e.addEventListener("click",()=>{let[t,r]=e.dataset.navView.split(":");Mi(t,r)})}),["select-open-client","select-open-client-mobile"].forEach(e=>{document.getElementById(e)?.addEventListener("change",t=>{f.openClientId=t.target.value,G()})}),document.querySelectorAll('[data-action="new-briefing"]').forEach(e=>{e.addEventListener("click",()=>Ko(null,e.dataset.clientId||""))}),document.querySelectorAll('[data-action="edit-briefing"], [data-action="analyze-briefing"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.briefings.find(r=>r.id===e.dataset.id);t&&Ko(t)})}),document.querySelectorAll('[data-action="delete-briefing"]').forEach(e=>{e.addEventListener("click",()=>u_(e.dataset.id))}),document.querySelectorAll('[data-action="promote-briefing"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.briefings.find(r=>r.id===e.dataset.id);t&&h_(t)})}),document.querySelectorAll('[data-action="new-idea"]').forEach(e=>{e.addEventListener("click",()=>Pg(null,e.dataset.clientId||""))}),document.querySelectorAll('[data-action="edit-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&Pg(t)})}),document.querySelectorAll('[data-action="delete-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&w_(t)})}),document.querySelectorAll('[data-action="restore-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&__(t)})}),document.querySelectorAll('[data-action="hard-delete-idea"]').forEach(e=>{e.addEventListener("click",()=>I_(e.dataset.id))}),document.querySelectorAll('[data-action="toggle-idea-trash"]').forEach(e=>{e.addEventListener("click",()=>{f.ideaShowDeleted=e.dataset.mode==="deleted",G()})}),document.querySelectorAll('[data-action="upvote-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&b_(t)})}),document.querySelectorAll('[data-action="quick-idea-status"]').forEach(e=>{e.addEventListener("change",t=>y_(e.dataset.id,t.target.value))}),document.querySelectorAll('[data-action="quick-idea-priority"]').forEach(e=>{e.addEventListener("change",t=>v_(e.dataset.id,{priority:t.target.value},"Prioridade atualizada."))}),document.getElementById("form-quick-admin-idea")?.addEventListener("submit",async e=>{e.preventDefault();let t=e.currentTarget,r=new FormData(t),i=String(r.get("title")||"").trim(),s=String(r.get("category")||"reels"),a=f.clients.find(l=>l.id===t.dataset.clientId);i&&(await x_(i,s,a),t.reset())}),document.querySelectorAll('[data-action="quick-briefing-status"]').forEach(e=>{e.addEventListener("change",t=>Xd(e.dataset.id,{status:t.target.value},"Status do briefing atualizado."))}),document.querySelectorAll('[data-action="quick-briefing-verdict"]').forEach(e=>{e.addEventListener("change",t=>Xd(e.dataset.id,{agencyVerdict:t.target.value},"Veredito atualizado."))}),document.querySelectorAll('[data-form="quick-briefing-analysis"]').forEach(e=>{e.addEventListener("submit",async t=>{t.preventDefault();let r=new FormData(e),i=String(r.get("agencyAnalysis")||"").trim();await Xd(e.dataset.id,{agencyAnalysis:i},"Parecer da Yuuki salvo!")})}),document.querySelectorAll('[data-action="promote-idea"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.ideas.find(r=>r.id===e.dataset.id);t&&E_(t)})}),document.getElementById("select-filter-client")?.addEventListener("change",e=>{f.filterClient=e.target.value,G()}),document.getElementById("select-briefing-status")?.addEventListener("change",e=>{f.briefingFilterStatus=e.target.value,G()}),document.getElementById("select-idea-status")?.addEventListener("change",e=>{f.ideaFilterStatus=e.target.value,G()}),document.getElementById("select-idea-author")?.addEventListener("change",e=>{f.ideaFilterAuthor=e.target.value,G()}),document.getElementById("select-idea-sort")?.addEventListener("change",e=>{f.ideaSort=e.target.value,G()}),document.querySelector('[data-action="cal-prev"]')?.addEventListener("click",()=>{f.calendarMonth=_g(f.calendarMonth,-1),G()}),document.querySelector('[data-action="cal-next"]')?.addEventListener("click",()=>{f.calendarMonth=_g(f.calendarMonth,1),G()}),document.querySelector('[data-action="cal-today"]')?.addEventListener("click",()=>{let e=Bn();f.calendarMonth=e.slice(0,7),f.selectedCalendarDate=e,G()}),document.querySelectorAll('[data-action="cal-set-month"]').forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.ym;t&&/^\d{4}-\d{2}$/.test(t)&&(f.calendarMonth=t,G())})}),document.querySelector('[data-action="toggle-cal-holidays"]')?.addEventListener("click",()=>{f.calendarShowHolidays=!f.calendarShowHolidays,G()}),document.querySelectorAll('[data-action="export-calendar-month"]').forEach(e=>{e.addEventListener("click",()=>{q_(e.dataset.clientId||"")})}),document.querySelectorAll('[data-action="new-briefing-for-date"]').forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),Ko(null,e.dataset.clientId||"",{title:e.dataset.title||"",desiredDate:e.dataset.date||""})})}),document.querySelectorAll('[data-action="new-deliverable-for-date"]').forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),Qo(null,e.dataset.clientId||"",e.dataset.date||"")})}),document.querySelectorAll('[data-action="select-cal-day"]').forEach(e=>{e.addEventListener("click",t=>{t.target.closest('button[data-action="new-cal-task"]')||t.target.closest('[data-action="jump-to-briefing"]')||t.target.closest('[data-action="edit-deliverable"]')||t.target.closest('[data-action="new-briefing-for-date"]')||(f.selectedCalendarDate=e.dataset.date,f.editingCalTaskId=null,G())})}),document.querySelectorAll('[data-action="new-cal-task"]').forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation(),L_(e.dataset.date||f.selectedCalendarDate,e.dataset.clientId||"")})}),document.getElementById("form-quick-cal-task")?.addEventListener("submit",async e=>{e.preventDefault();let t=new FormData(e.currentTarget),r=String(t.get("title")||"").trim(),i=String(t.get("date")||f.selectedCalendarDate||Bn()).trim(),s=String(t.get("clientId")||"").trim();if(!r)return;let a=f.clients.find(l=>l.id===s)||f.clients[0];await zg({title:r,date:i},a)}),document.querySelectorAll('[data-action="start-edit-cal-task"]').forEach(e=>{e.addEventListener("click",()=>{X(f.isAdmin)&&(f.editingCalTaskId=e.dataset.id,G())})}),document.querySelectorAll('[data-action="cancel-edit-cal-task"]').forEach(e=>{e.addEventListener("click",()=>{f.editingCalTaskId=null,G()})}),document.querySelectorAll('[data-form="inline-edit-cal-task"]').forEach(e=>{e.addEventListener("submit",async t=>{t.preventDefault();let r=new FormData(e);await m_(e.dataset.id,String(r.get("title")||""),String(r.get("date")||""))})}),document.querySelectorAll('[data-action="toggle-cal-task"]').forEach(e=>{e.addEventListener("click",()=>{let t=n.calendarTasks.find(r=>r.id===e.dataset.id);t&&p_(t)})}),document.querySelectorAll('[data-action="delete-cal-task"]').forEach(e=>{e.addEventListener("click",()=>f_(e.dataset.id))}),document.querySelectorAll('[data-action="jump-calendar-date"]').forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.date||Bn();f.calendarMonth=t.slice(0,7),f.selectedCalendarDate=t,f.isAdmin&&!f.previewClientId||cn()&&f.view==="open-admin"?f.adminClientTab="calendar":f.clientTab="calendar",G()})}),document.querySelectorAll('[data-action="jump-to-briefing"]').forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();let r=n.briefings.find(i=>i.id===e.dataset.id);if(f.isAdmin&&!f.previewClientId&&r){Ko(r);return}f.isAdmin&&!f.previewClientId||cn()&&f.view==="open-admin"?f.adminClientTab="briefings":f.clientTab="briefings",G()})})}function eu(){document.querySelectorAll("[data-client-tab]").forEach(n=>{n.addEventListener("click",()=>{f.clientTab=n.dataset.clientTab,G()})})}function Dg(){let n=Bi();document.getElementById("btn-seed-clients")?.addEventListener("click",i_),document.getElementById("btn-open-new-client")?.addEventListener("click",()=>hu(null)),document.getElementById("btn-open-new-deliverable")?.addEventListener("click",()=>Qo(null,f.adminSelectedClientId||"")),document.querySelectorAll('[data-action="open-admin-client"]').forEach(t=>{t.addEventListener("click",()=>{let r=t.dataset.id;r&&(f.adminSelectedClientId!==r&&(f.adminSelectedClientId=r,f.adminClientTab="calendar",f.ideaShowDeleted=!1,f.briefingFilterStatus="all",f.ideaFilterStatus="all",f.ideaFilterAuthor="all",f.deliverableFilterStatus="all",f.editingCalTaskId=null),G())})}),document.querySelectorAll('[data-action="back-admin-clients"]').forEach(t=>{t.addEventListener("click",()=>{f.adminSelectedClientId=null,f.adminShowStudioHub=!1,f.editingCalTaskId=null,G()})}),document.querySelectorAll('[data-action="toggle-admin-studio-hub"]').forEach(t=>{t.addEventListener("click",()=>{f.adminShowStudioHub=!f.adminShowStudioHub,f.adminShowRequests=!1,f.studioFilterStatus="all",G()})}),document.querySelectorAll('[data-action="toggle-admin-requests"]').forEach(t=>{t.addEventListener("click",()=>{f.adminShowRequests=!f.adminShowRequests,G()})}),document.querySelectorAll("[data-admin-client-tab]").forEach(t=>{t.addEventListener("click",()=>{f.adminClientTab=t.dataset.adminClientTab,f.editingCalTaskId=null,G()})}),jg.wireEvents({setFilter:t=>{f.studioFilterStatus=t,G()},getOrders:()=>n.studioOrders||[]}),document.querySelectorAll('[data-action="quick-client-status"]').forEach(t=>{t.addEventListener("change",r=>a_(t.dataset.id,r.target.value))}),document.querySelectorAll('[data-action="new-deliverable-for-client"]').forEach(t=>{t.addEventListener("click",()=>Qo(null,t.dataset.clientId||f.adminSelectedClientId||""))}),document.querySelectorAll('[data-action="quick-del-status"]').forEach(t=>{t.addEventListener("change",r=>Fg(t.dataset.id,{status:r.target.value},"Status da entrega atualizado."))}),document.querySelectorAll('[data-action="quick-del-date"]').forEach(t=>{t.addEventListener("change",r=>Fg(t.dataset.id,{dueDate:r.target.value},"Prazo atualizado no calend\xE1rio!"))});let e=document.getElementById("input-client-search");e&&e.addEventListener("input",t=>{f.searchQuery=t.target.value;let r=t.target.selectionStart;G();let i=document.getElementById("input-client-search");i&&(i.focus(),typeof r=="number"&&i.setSelectionRange(r,r))}),document.getElementById("select-del-status")?.addEventListener("change",t=>{f.deliverableFilterStatus=t.target.value,G()}),document.querySelectorAll('[data-action="preview-client"]').forEach(t=>{t.addEventListener("click",()=>{cn()?(f.openClientId=t.dataset.id,Mi("open-client","/portal")):(f.previewClientId=t.dataset.id,G())})}),document.querySelectorAll('[data-action="set-client-password"]').forEach(t=>{t.addEventListener("click",()=>{let r=n.clients.find(i=>i.id===t.dataset.id);r&&V_(r)})}),document.querySelectorAll('[data-action="edit-client"]').forEach(t=>{t.addEventListener("click",()=>{let r=n.clients.find(i=>i.id===t.dataset.id);r&&hu(r)})}),document.querySelectorAll('[data-action="delete-client"]').forEach(t=>{t.addEventListener("click",()=>o_(t.dataset.id,t.dataset.name))}),document.querySelectorAll('[data-action="edit-deliverable"]').forEach(t=>{t.addEventListener("click",r=>{r.stopPropagation();let i=n.deliverables.find(s=>s.id===t.dataset.id);i&&Qo(i)})}),document.querySelectorAll('[data-action="delete-deliverable"]').forEach(t=>{t.addEventListener("click",()=>c_(t.dataset.id))}),document.querySelectorAll('[data-action="approve-request"]').forEach(t=>{t.addEventListener("click",()=>{let r=n.accessRequests.find(i=>i.id===t.dataset.id);r&&F_(r)})}),document.querySelectorAll('[data-action="decline-request"]').forEach(t=>{t.addEventListener("click",()=>S_(t.dataset.id))})}function Ng(){document.getElementById("btn-toggle-profile")?.addEventListener("click",()=>{X(!1)&&(f.editingProfile=!f.editingProfile,G())}),document.getElementById("form-client-profile")?.addEventListener("submit",async n=>{n.preventDefault();let e=n.currentTarget,t=new FormData(e);await A_(e.dataset.id,String(t.get("contactName")||""),String(t.get("whatsapp")||""),String(t.get("instagram")||""))}),document.querySelectorAll('[data-action="client-approve"]').forEach(n=>{n.addEventListener("click",()=>Sg(n.dataset.id,"aprovado",""))}),document.querySelectorAll('[data-action="toggle-revision"]').forEach(n=>{n.addEventListener("click",()=>{X(!1)&&(f.revisionTargetId=f.revisionTargetId===n.dataset.id?null:n.dataset.id,G())})}),document.querySelectorAll('[data-action="cancel-revision"]').forEach(n=>{n.addEventListener("click",()=>{f.revisionTargetId=null,G()})}),document.querySelectorAll('[data-form="client-revision"]').forEach(n=>{n.addEventListener("submit",async e=>{e.preventDefault();let t=new FormData(n);await Sg(n.dataset.id,"ajustes",String(t.get("feedback")||""))})})}function z_(){let n=document.getElementById("form-access-request");n&&(n.querySelector('input[name="whatsapp"]')?.addEventListener("input",t=>{t.target.value=Xw(t.target.value)}),n.addEventListener("submit",async t=>{t.preventDefault(),await T_(Object.fromEntries(new FormData(t.currentTarget).entries()))})),document.querySelectorAll('[data-action="cancel-request"]').forEach(e=>{e.addEventListener("click",()=>C_(e.dataset.id))})}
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
