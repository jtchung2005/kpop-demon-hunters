var SongBG=(()=>{var Ad=Object.create;var qo=Object.defineProperty;var bd=Object.getOwnPropertyDescriptor;var Fd=Object.getOwnPropertyNames;var Nd=Object.getPrototypeOf,Dd=Object.prototype.hasOwnProperty;var hn=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Id=(e,t)=>{for(var n in t)qo(e,n,{get:t[n],enumerable:!0})},as=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Fd(t))!Dd.call(e,o)&&o!==n&&qo(e,o,{get:()=>t[o],enumerable:!(r=bd(t,o))||r.enumerable});return e};var Ve=(e,t,n)=>(n=e!=null?Ad(Nd(e)):{},as(t||!e||!e.__esModule?qo(n,"default",{value:e,enumerable:!0}):n,e)),zd=e=>as(qo({},"__esModule",{value:!0}),e);var ws=hn(Pe=>{"use strict";var Zr=Symbol.for("react.element"),Od=Symbol.for("react.portal"),Ud=Symbol.for("react.fragment"),Bd=Symbol.for("react.strict_mode"),Vd=Symbol.for("react.profiler"),Wd=Symbol.for("react.provider"),Gd=Symbol.for("react.context"),Xd=Symbol.for("react.forward_ref"),jd=Symbol.for("react.suspense"),Hd=Symbol.for("react.memo"),$d=Symbol.for("react.lazy"),ss=Symbol.iterator;function Yd(e){return e===null||typeof e!="object"?null:(e=ss&&e[ss]||e["@@iterator"],typeof e=="function"?e:null)}var ds={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ms=Object.assign,ps={};function Sr(e,t,n){this.props=e,this.context=t,this.refs=ps,this.updater=n||ds}Sr.prototype.isReactComponent={};Sr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Sr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function hs(){}hs.prototype=Sr.prototype;function kl(e,t,n){this.props=e,this.context=t,this.refs=ps,this.updater=n||ds}var Ml=kl.prototype=new hs;Ml.constructor=kl;ms(Ml,Sr.prototype);Ml.isPureReactComponent=!0;var cs=Array.isArray,vs=Object.prototype.hasOwnProperty,Tl={current:null},gs={key:!0,ref:!0,__self:!0,__source:!0};function ys(e,t,n){var r,o={},i=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(i=""+t.key),t)vs.call(t,r)&&!gs.hasOwnProperty(r)&&(o[r]=t[r]);var u=arguments.length-2;if(u===1)o.children=n;else if(1<u){for(var a=Array(u),m=0;m<u;m++)a[m]=arguments[m+2];o.children=a}if(e&&e.defaultProps)for(r in u=e.defaultProps,u)o[r]===void 0&&(o[r]=u[r]);return{$$typeof:Zr,type:e,key:i,ref:l,props:o,_owner:Tl.current}}function Qd(e,t){return{$$typeof:Zr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Cl(e){return typeof e=="object"&&e!==null&&e.$$typeof===Zr}function Kd(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var fs=/\/+/g;function Rl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Kd(""+e.key):t.toString(36)}function Jo(e,t,n,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Zr:case Od:l=!0}}if(l)return l=e,o=o(l),e=r===""?"."+Rl(l,0):r,cs(o)?(n="",e!=null&&(n=e.replace(fs,"$&/")+"/"),Jo(o,t,n,"",function(m){return m})):o!=null&&(Cl(o)&&(o=Qd(o,n+(!o.key||l&&l.key===o.key?"":(""+o.key).replace(fs,"$&/")+"/")+e)),t.push(o)),1;if(l=0,r=r===""?".":r+":",cs(e))for(var u=0;u<e.length;u++){i=e[u];var a=r+Rl(i,u);l+=Jo(i,t,n,a,o)}else if(a=Yd(e),typeof a=="function")for(e=a.call(e),u=0;!(i=e.next()).done;)i=i.value,a=r+Rl(i,u++),l+=Jo(i,t,n,a,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function Zo(e,t,n){if(e==null)return e;var r=[],o=0;return Jo(e,r,"","",function(i){return t.call(n,i,o++)}),r}function qd(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Rt={current:null},ei={transition:null},Zd={ReactCurrentDispatcher:Rt,ReactCurrentBatchConfig:ei,ReactCurrentOwner:Tl};function xs(){throw Error("act(...) is not supported in production builds of React.")}Pe.Children={map:Zo,forEach:function(e,t,n){Zo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Zo(e,function(){t++}),t},toArray:function(e){return Zo(e,function(t){return t})||[]},only:function(e){if(!Cl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Pe.Component=Sr;Pe.Fragment=Ud;Pe.Profiler=Vd;Pe.PureComponent=kl;Pe.StrictMode=Bd;Pe.Suspense=jd;Pe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Zd;Pe.act=xs;Pe.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ms({},e.props),o=e.key,i=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,l=Tl.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(a in t)vs.call(t,a)&&!gs.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&u!==void 0?u[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){u=Array(a);for(var m=0;m<a;m++)u[m]=arguments[m+2];r.children=u}return{$$typeof:Zr,type:e.type,key:o,ref:i,props:r,_owner:l}};Pe.createContext=function(e){return e={$$typeof:Gd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Wd,_context:e},e.Consumer=e};Pe.createElement=ys;Pe.createFactory=function(e){var t=ys.bind(null,e);return t.type=e,t};Pe.createRef=function(){return{current:null}};Pe.forwardRef=function(e){return{$$typeof:Xd,render:e}};Pe.isValidElement=Cl;Pe.lazy=function(e){return{$$typeof:$d,_payload:{_status:-1,_result:e},_init:qd}};Pe.memo=function(e,t){return{$$typeof:Hd,type:e,compare:t===void 0?null:t}};Pe.startTransition=function(e){var t=ei.transition;ei.transition={};try{e()}finally{ei.transition=t}};Pe.unstable_act=xs;Pe.useCallback=function(e,t){return Rt.current.useCallback(e,t)};Pe.useContext=function(e){return Rt.current.useContext(e)};Pe.useDebugValue=function(){};Pe.useDeferredValue=function(e){return Rt.current.useDeferredValue(e)};Pe.useEffect=function(e,t){return Rt.current.useEffect(e,t)};Pe.useId=function(){return Rt.current.useId()};Pe.useImperativeHandle=function(e,t,n){return Rt.current.useImperativeHandle(e,t,n)};Pe.useInsertionEffect=function(e,t){return Rt.current.useInsertionEffect(e,t)};Pe.useLayoutEffect=function(e,t){return Rt.current.useLayoutEffect(e,t)};Pe.useMemo=function(e,t){return Rt.current.useMemo(e,t)};Pe.useReducer=function(e,t,n){return Rt.current.useReducer(e,t,n)};Pe.useRef=function(e){return Rt.current.useRef(e)};Pe.useState=function(e){return Rt.current.useState(e)};Pe.useSyncExternalStore=function(e,t,n){return Rt.current.useSyncExternalStore(e,t,n)};Pe.useTransition=function(){return Rt.current.useTransition()};Pe.version="18.3.1"});var Vt=hn((lh,Ss)=>{"use strict";Ss.exports=ws()});var As=hn(We=>{"use strict";function bl(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<ti(o,t))e[r]=t,e[n]=o,n=r;else break e}}function Qt(e){return e.length===0?null:e[0]}function ri(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,i=o>>>1;r<i;){var l=2*(r+1)-1,u=e[l],a=l+1,m=e[a];if(0>ti(u,n))a<o&&0>ti(m,u)?(e[r]=m,e[a]=n,r=a):(e[r]=u,e[l]=n,r=l);else if(a<o&&0>ti(m,n))e[r]=m,e[a]=n,r=a;else break e}}return t}function ti(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Es=performance,We.unstable_now=function(){return Es.now()}):(_l=Date,Ps=_l.now(),We.unstable_now=function(){return _l.now()-Ps});var Es,_l,Ps,ln=[],_n=[],Jd=1,Wt=null,vt=3,oi=!1,or=!1,eo=!1,Ms=typeof setTimeout=="function"?setTimeout:null,Ts=typeof clearTimeout=="function"?clearTimeout:null,Rs=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Fl(e){for(var t=Qt(_n);t!==null;){if(t.callback===null)ri(_n);else if(t.startTime<=e)ri(_n),t.sortIndex=t.expirationTime,bl(ln,t);else break;t=Qt(_n)}}function Nl(e){if(eo=!1,Fl(e),!or)if(Qt(ln)!==null)or=!0,Il(Dl);else{var t=Qt(_n);t!==null&&zl(Nl,t.startTime-e)}}function Dl(e,t){or=!1,eo&&(eo=!1,Ts(to),to=-1),oi=!0;var n=vt;try{for(Fl(t),Wt=Qt(ln);Wt!==null&&(!(Wt.expirationTime>t)||e&&!Ls());){var r=Wt.callback;if(typeof r=="function"){Wt.callback=null,vt=Wt.priorityLevel;var o=r(Wt.expirationTime<=t);t=We.unstable_now(),typeof o=="function"?Wt.callback=o:Wt===Qt(ln)&&ri(ln),Fl(t)}else ri(ln);Wt=Qt(ln)}if(Wt!==null)var i=!0;else{var l=Qt(_n);l!==null&&zl(Nl,l.startTime-t),i=!1}return i}finally{Wt=null,vt=n,oi=!1}}var ii=!1,ni=null,to=-1,Cs=5,_s=-1;function Ls(){return!(We.unstable_now()-_s<Cs)}function Ll(){if(ni!==null){var e=We.unstable_now();_s=e;var t=!0;try{t=ni(!0,e)}finally{t?Jr():(ii=!1,ni=null)}}else ii=!1}var Jr;typeof Rs=="function"?Jr=function(){Rs(Ll)}:typeof MessageChannel<"u"?(Al=new MessageChannel,ks=Al.port2,Al.port1.onmessage=Ll,Jr=function(){ks.postMessage(null)}):Jr=function(){Ms(Ll,0)};var Al,ks;function Il(e){ni=e,ii||(ii=!0,Jr())}function zl(e,t){to=Ms(function(){e(We.unstable_now())},t)}We.unstable_IdlePriority=5;We.unstable_ImmediatePriority=1;We.unstable_LowPriority=4;We.unstable_NormalPriority=3;We.unstable_Profiling=null;We.unstable_UserBlockingPriority=2;We.unstable_cancelCallback=function(e){e.callback=null};We.unstable_continueExecution=function(){or||oi||(or=!0,Il(Dl))};We.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Cs=0<e?Math.floor(1e3/e):5};We.unstable_getCurrentPriorityLevel=function(){return vt};We.unstable_getFirstCallbackNode=function(){return Qt(ln)};We.unstable_next=function(e){switch(vt){case 1:case 2:case 3:var t=3;break;default:t=vt}var n=vt;vt=t;try{return e()}finally{vt=n}};We.unstable_pauseExecution=function(){};We.unstable_requestPaint=function(){};We.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=vt;vt=e;try{return t()}finally{vt=n}};We.unstable_scheduleCallback=function(e,t,n){var r=We.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:Jd++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,bl(_n,e),Qt(ln)===null&&e===Qt(_n)&&(eo?(Ts(to),to=-1):eo=!0,zl(Nl,n-r))):(e.sortIndex=o,bl(ln,e),or||oi||(or=!0,Il(Dl))),e};We.unstable_shouldYield=Ls;We.unstable_wrapCallback=function(e){var t=vt;return function(){var n=vt;vt=t;try{return e.apply(this,arguments)}finally{vt=n}}}});var Fs=hn((ah,bs)=>{"use strict";bs.exports=As()});var O0=hn(Ut=>{"use strict";var em=Vt(),zt=Fs();function _(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Bc=new Set,Ro={};function gr(e,t){Wr(e,t),Wr(e+"Capture",t)}function Wr(e,t){for(Ro[e]=t,e=0;e<t.length;e++)Bc.add(t[e])}var Sn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lu=Object.prototype.hasOwnProperty,tm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ns={},Ds={};function nm(e){return lu.call(Ds,e)?!0:lu.call(Ns,e)?!1:tm.test(e)?Ds[e]=!0:(Ns[e]=!0,!1)}function rm(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function om(e,t,n,r){if(t===null||typeof t>"u"||rm(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Tt(e,t,n,r,o,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var mt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){mt[e]=new Tt(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];mt[t]=new Tt(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){mt[e]=new Tt(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){mt[e]=new Tt(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){mt[e]=new Tt(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){mt[e]=new Tt(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){mt[e]=new Tt(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){mt[e]=new Tt(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){mt[e]=new Tt(e,5,!1,e.toLowerCase(),null,!1,!1)});var Zu=/[\-:]([a-z])/g;function Ju(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Zu,Ju);mt[t]=new Tt(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Zu,Ju);mt[t]=new Tt(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Zu,Ju);mt[t]=new Tt(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){mt[e]=new Tt(e,1,!1,e.toLowerCase(),null,!1,!1)});mt.xlinkHref=new Tt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){mt[e]=new Tt(e,1,!1,e.toLowerCase(),null,!0,!0)});function ea(e,t,n,r){var o=mt.hasOwnProperty(t)?mt[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(om(t,n,o,r)&&(n=null),r||o===null?nm(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var kn=em.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,li=Symbol.for("react.element"),Rr=Symbol.for("react.portal"),kr=Symbol.for("react.fragment"),ta=Symbol.for("react.strict_mode"),uu=Symbol.for("react.profiler"),Vc=Symbol.for("react.provider"),Wc=Symbol.for("react.context"),na=Symbol.for("react.forward_ref"),au=Symbol.for("react.suspense"),su=Symbol.for("react.suspense_list"),ra=Symbol.for("react.memo"),An=Symbol.for("react.lazy"),Gc=Symbol.for("react.offscreen"),Is=Symbol.iterator;function no(e){return e===null||typeof e!="object"?null:(e=Is&&e[Is]||e["@@iterator"],typeof e=="function"?e:null)}var Ke=Object.assign,Ol;function co(e){if(Ol===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ol=t&&t[1]||""}return`
`+Ol+e}var Ul=!1;function Bl(e,t){if(!e||Ul)return"";Ul=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(m){var r=m}Reflect.construct(e,[],t)}else{try{t.call()}catch(m){r=m}e.call(t.prototype)}else{try{throw Error()}catch(m){r=m}e()}}catch(m){if(m&&r&&typeof m.stack=="string"){for(var o=m.stack.split(`
`),i=r.stack.split(`
`),l=o.length-1,u=i.length-1;1<=l&&0<=u&&o[l]!==i[u];)u--;for(;1<=l&&0<=u;l--,u--)if(o[l]!==i[u]){if(l!==1||u!==1)do if(l--,u--,0>u||o[l]!==i[u]){var a=`
`+o[l].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=l&&0<=u);break}}}finally{Ul=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?co(e):""}function im(e){switch(e.tag){case 5:return co(e.type);case 16:return co("Lazy");case 13:return co("Suspense");case 19:return co("SuspenseList");case 0:case 2:case 15:return e=Bl(e.type,!1),e;case 11:return e=Bl(e.type.render,!1),e;case 1:return e=Bl(e.type,!0),e;default:return""}}function cu(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case kr:return"Fragment";case Rr:return"Portal";case uu:return"Profiler";case ta:return"StrictMode";case au:return"Suspense";case su:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Wc:return(e.displayName||"Context")+".Consumer";case Vc:return(e._context.displayName||"Context")+".Provider";case na:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ra:return t=e.displayName||null,t!==null?t:cu(e.type)||"Memo";case An:t=e._payload,e=e._init;try{return cu(e(t))}catch{}}return null}function lm(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return cu(t);case 8:return t===ta?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function jn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function um(e){var t=Xc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(l){r=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ui(e){e._valueTracker||(e._valueTracker=um(e))}function jc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Xc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Di(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function fu(e,t){var n=t.checked;return Ke({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function zs(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=jn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Hc(e,t){t=t.checked,t!=null&&ea(e,"checked",t,!1)}function du(e,t){Hc(e,t);var n=jn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?mu(e,t.type,n):t.hasOwnProperty("defaultValue")&&mu(e,t.type,jn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Os(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function mu(e,t,n){(t!=="number"||Di(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var fo=Array.isArray;function Ir(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+jn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function pu(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(_(91));return Ke({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Us(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(_(92));if(fo(n)){if(1<n.length)throw Error(_(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:jn(n)}}function $c(e,t){var n=jn(t.value),r=jn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Bs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Yc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function hu(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Yc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ai,Qc=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ai=ai||document.createElement("div"),ai.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ai.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ko(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ho={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},am=["Webkit","ms","Moz","O"];Object.keys(ho).forEach(function(e){am.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ho[t]=ho[e]})});function Kc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ho.hasOwnProperty(e)&&ho[e]?(""+t).trim():t+"px"}function qc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Kc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var sm=Ke({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function vu(e,t){if(t){if(sm[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(_(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(_(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(_(61))}if(t.style!=null&&typeof t.style!="object")throw Error(_(62))}}function gu(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yu=null;function oa(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var xu=null,zr=null,Or=null;function Vs(e){if(e=Go(e)){if(typeof xu!="function")throw Error(_(280));var t=e.stateNode;t&&(t=sl(t),xu(e.stateNode,e.type,t))}}function Zc(e){zr?Or?Or.push(e):Or=[e]:zr=e}function Jc(){if(zr){var e=zr,t=Or;if(Or=zr=null,Vs(e),t)for(e=0;e<t.length;e++)Vs(t[e])}}function ef(e,t){return e(t)}function tf(){}var Vl=!1;function nf(e,t,n){if(Vl)return e(t,n);Vl=!0;try{return ef(e,t,n)}finally{Vl=!1,(zr!==null||Or!==null)&&(tf(),Jc())}}function Mo(e,t){var n=e.stateNode;if(n===null)return null;var r=sl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(_(231,t,typeof n));return n}var wu=!1;if(Sn)try{Er={},Object.defineProperty(Er,"passive",{get:function(){wu=!0}}),window.addEventListener("test",Er,Er),window.removeEventListener("test",Er,Er)}catch{wu=!1}var Er;function cm(e,t,n,r,o,i,l,u,a){var m=Array.prototype.slice.call(arguments,3);try{t.apply(n,m)}catch(S){this.onError(S)}}var vo=!1,Ii=null,zi=!1,Su=null,fm={onError:function(e){vo=!0,Ii=e}};function dm(e,t,n,r,o,i,l,u,a){vo=!1,Ii=null,cm.apply(fm,arguments)}function mm(e,t,n,r,o,i,l,u,a){if(dm.apply(this,arguments),vo){if(vo){var m=Ii;vo=!1,Ii=null}else throw Error(_(198));zi||(zi=!0,Su=m)}}function yr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function rf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ws(e){if(yr(e)!==e)throw Error(_(188))}function pm(e){var t=e.alternate;if(!t){if(t=yr(e),t===null)throw Error(_(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return Ws(o),e;if(i===r)return Ws(o),t;i=i.sibling}throw Error(_(188))}if(n.return!==r.return)n=o,r=i;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=i;break}if(u===r){l=!0,r=o,n=i;break}u=u.sibling}if(!l){for(u=i.child;u;){if(u===n){l=!0,n=i,r=o;break}if(u===r){l=!0,r=i,n=o;break}u=u.sibling}if(!l)throw Error(_(189))}}if(n.alternate!==r)throw Error(_(190))}if(n.tag!==3)throw Error(_(188));return n.stateNode.current===n?e:t}function of(e){return e=pm(e),e!==null?lf(e):null}function lf(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=lf(e);if(t!==null)return t;e=e.sibling}return null}var uf=zt.unstable_scheduleCallback,Gs=zt.unstable_cancelCallback,hm=zt.unstable_shouldYield,vm=zt.unstable_requestPaint,Je=zt.unstable_now,gm=zt.unstable_getCurrentPriorityLevel,ia=zt.unstable_ImmediatePriority,af=zt.unstable_UserBlockingPriority,Oi=zt.unstable_NormalPriority,ym=zt.unstable_LowPriority,sf=zt.unstable_IdlePriority,il=null,cn=null;function xm(e){if(cn&&typeof cn.onCommitFiberRoot=="function")try{cn.onCommitFiberRoot(il,e,void 0,(e.current.flags&128)===128)}catch{}}var en=Math.clz32?Math.clz32:Em,wm=Math.log,Sm=Math.LN2;function Em(e){return e>>>=0,e===0?32:31-(wm(e)/Sm|0)|0}var si=64,ci=4194304;function mo(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ui(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,l=n&268435455;if(l!==0){var u=l&~o;u!==0?r=mo(u):(i&=l,i!==0&&(r=mo(i)))}else l=n&~o,l!==0?r=mo(l):i!==0&&(r=mo(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-en(t),o=1<<n,r|=e[n],t&=~o;return r}function Pm(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rm(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-en(i),u=1<<l,a=o[l];a===-1?((u&n)===0||(u&r)!==0)&&(o[l]=Pm(u,t)):a<=t&&(e.expiredLanes|=u),i&=~u}}function Eu(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function cf(){var e=si;return si<<=1,(si&4194240)===0&&(si=64),e}function Wl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Vo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-en(t),e[t]=n}function km(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-en(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function la(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-en(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var Ie=0;function ff(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var df,ua,mf,pf,hf,Pu=!1,fi=[],zn=null,On=null,Un=null,To=new Map,Co=new Map,Fn=[],Mm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xs(e,t){switch(e){case"focusin":case"focusout":zn=null;break;case"dragenter":case"dragleave":On=null;break;case"mouseover":case"mouseout":Un=null;break;case"pointerover":case"pointerout":To.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Co.delete(t.pointerId)}}function ro(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=Go(t),t!==null&&ua(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Tm(e,t,n,r,o){switch(t){case"focusin":return zn=ro(zn,e,t,n,r,o),!0;case"dragenter":return On=ro(On,e,t,n,r,o),!0;case"mouseover":return Un=ro(Un,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return To.set(i,ro(To.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,Co.set(i,ro(Co.get(i)||null,e,t,n,r,o)),!0}return!1}function vf(e){var t=ur(e.target);if(t!==null){var n=yr(t);if(n!==null){if(t=n.tag,t===13){if(t=rf(n),t!==null){e.blockedOn=t,hf(e.priority,function(){mf(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ki(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ru(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);yu=r,n.target.dispatchEvent(r),yu=null}else return t=Go(n),t!==null&&ua(t),e.blockedOn=n,!1;t.shift()}return!0}function js(e,t,n){ki(e)&&n.delete(t)}function Cm(){Pu=!1,zn!==null&&ki(zn)&&(zn=null),On!==null&&ki(On)&&(On=null),Un!==null&&ki(Un)&&(Un=null),To.forEach(js),Co.forEach(js)}function oo(e,t){e.blockedOn===t&&(e.blockedOn=null,Pu||(Pu=!0,zt.unstable_scheduleCallback(zt.unstable_NormalPriority,Cm)))}function _o(e){function t(o){return oo(o,e)}if(0<fi.length){oo(fi[0],e);for(var n=1;n<fi.length;n++){var r=fi[n];r.blockedOn===e&&(r.blockedOn=null)}}for(zn!==null&&oo(zn,e),On!==null&&oo(On,e),Un!==null&&oo(Un,e),To.forEach(t),Co.forEach(t),n=0;n<Fn.length;n++)r=Fn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Fn.length&&(n=Fn[0],n.blockedOn===null);)vf(n),n.blockedOn===null&&Fn.shift()}var Ur=kn.ReactCurrentBatchConfig,Bi=!0;function _m(e,t,n,r){var o=Ie,i=Ur.transition;Ur.transition=null;try{Ie=1,aa(e,t,n,r)}finally{Ie=o,Ur.transition=i}}function Lm(e,t,n,r){var o=Ie,i=Ur.transition;Ur.transition=null;try{Ie=4,aa(e,t,n,r)}finally{Ie=o,Ur.transition=i}}function aa(e,t,n,r){if(Bi){var o=Ru(e,t,n,r);if(o===null)Ql(e,t,r,Vi,n),Xs(e,r);else if(Tm(o,e,t,n,r))r.stopPropagation();else if(Xs(e,r),t&4&&-1<Mm.indexOf(e)){for(;o!==null;){var i=Go(o);if(i!==null&&df(i),i=Ru(e,t,n,r),i===null&&Ql(e,t,r,Vi,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else Ql(e,t,r,null,n)}}var Vi=null;function Ru(e,t,n,r){if(Vi=null,e=oa(r),e=ur(e),e!==null)if(t=yr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=rf(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Vi=e,null}function gf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(gm()){case ia:return 1;case af:return 4;case Oi:case ym:return 16;case sf:return 536870912;default:return 16}default:return 16}}var Dn=null,sa=null,Mi=null;function yf(){if(Mi)return Mi;var e,t=sa,n=t.length,r,o="value"in Dn?Dn.value:Dn.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===o[i-r];r++);return Mi=o.slice(e,1<r?1-r:void 0)}function Ti(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function di(){return!0}function Hs(){return!1}function Ot(e){function t(n,r,o,i,l){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(i):i[u]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?di:Hs,this.isPropagationStopped=Hs,this}return Ke(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=di)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=di)},persist:function(){},isPersistent:di}),t}var Qr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ca=Ot(Qr),Wo=Ke({},Qr,{view:0,detail:0}),Am=Ot(Wo),Gl,Xl,io,ll=Ke({},Wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==io&&(io&&e.type==="mousemove"?(Gl=e.screenX-io.screenX,Xl=e.screenY-io.screenY):Xl=Gl=0,io=e),Gl)},movementY:function(e){return"movementY"in e?e.movementY:Xl}}),$s=Ot(ll),bm=Ke({},ll,{dataTransfer:0}),Fm=Ot(bm),Nm=Ke({},Wo,{relatedTarget:0}),jl=Ot(Nm),Dm=Ke({},Qr,{animationName:0,elapsedTime:0,pseudoElement:0}),Im=Ot(Dm),zm=Ke({},Qr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Om=Ot(zm),Um=Ke({},Qr,{data:0}),Ys=Ot(Um),Bm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Wm[e])?!!t[e]:!1}function fa(){return Gm}var Xm=Ke({},Wo,{key:function(e){if(e.key){var t=Bm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ti(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Vm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fa,charCode:function(e){return e.type==="keypress"?Ti(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ti(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jm=Ot(Xm),Hm=Ke({},ll,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qs=Ot(Hm),$m=Ke({},Wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fa}),Ym=Ot($m),Qm=Ke({},Qr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Km=Ot(Qm),qm=Ke({},ll,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Zm=Ot(qm),Jm=[9,13,27,32],da=Sn&&"CompositionEvent"in window,go=null;Sn&&"documentMode"in document&&(go=document.documentMode);var ep=Sn&&"TextEvent"in window&&!go,xf=Sn&&(!da||go&&8<go&&11>=go),Ks=" ",qs=!1;function wf(e,t){switch(e){case"keyup":return Jm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Mr=!1;function tp(e,t){switch(e){case"compositionend":return Sf(t);case"keypress":return t.which!==32?null:(qs=!0,Ks);case"textInput":return e=t.data,e===Ks&&qs?null:e;default:return null}}function np(e,t){if(Mr)return e==="compositionend"||!da&&wf(e,t)?(e=yf(),Mi=sa=Dn=null,Mr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xf&&t.locale!=="ko"?null:t.data;default:return null}}var rp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!rp[e.type]:t==="textarea"}function Ef(e,t,n,r){Zc(r),t=Wi(t,"onChange"),0<t.length&&(n=new ca("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var yo=null,Lo=null;function op(e){Ff(e,0)}function ul(e){var t=_r(e);if(jc(t))return e}function ip(e,t){if(e==="change")return t}var Pf=!1;Sn&&(Sn?(pi="oninput"in document,pi||(Hl=document.createElement("div"),Hl.setAttribute("oninput","return;"),pi=typeof Hl.oninput=="function"),mi=pi):mi=!1,Pf=mi&&(!document.documentMode||9<document.documentMode));var mi,pi,Hl;function Js(){yo&&(yo.detachEvent("onpropertychange",Rf),Lo=yo=null)}function Rf(e){if(e.propertyName==="value"&&ul(Lo)){var t=[];Ef(t,Lo,e,oa(e)),nf(op,t)}}function lp(e,t,n){e==="focusin"?(Js(),yo=t,Lo=n,yo.attachEvent("onpropertychange",Rf)):e==="focusout"&&Js()}function up(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ul(Lo)}function ap(e,t){if(e==="click")return ul(t)}function sp(e,t){if(e==="input"||e==="change")return ul(t)}function cp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var nn=typeof Object.is=="function"?Object.is:cp;function Ao(e,t){if(nn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!lu.call(t,o)||!nn(e[o],t[o]))return!1}return!0}function ec(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function tc(e,t){var n=ec(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ec(n)}}function kf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?kf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Mf(){for(var e=window,t=Di();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Di(e.document)}return t}function ma(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function fp(e){var t=Mf(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&kf(n.ownerDocument.documentElement,n)){if(r!==null&&ma(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=tc(n,i);var l=tc(n,r);o&&l&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var dp=Sn&&"documentMode"in document&&11>=document.documentMode,Tr=null,ku=null,xo=null,Mu=!1;function nc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Mu||Tr==null||Tr!==Di(r)||(r=Tr,"selectionStart"in r&&ma(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),xo&&Ao(xo,r)||(xo=r,r=Wi(ku,"onSelect"),0<r.length&&(t=new ca("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Tr)))}function hi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Cr={animationend:hi("Animation","AnimationEnd"),animationiteration:hi("Animation","AnimationIteration"),animationstart:hi("Animation","AnimationStart"),transitionend:hi("Transition","TransitionEnd")},$l={},Tf={};Sn&&(Tf=document.createElement("div").style,"AnimationEvent"in window||(delete Cr.animationend.animation,delete Cr.animationiteration.animation,delete Cr.animationstart.animation),"TransitionEvent"in window||delete Cr.transitionend.transition);function al(e){if($l[e])return $l[e];if(!Cr[e])return e;var t=Cr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Tf)return $l[e]=t[n];return e}var Cf=al("animationend"),_f=al("animationiteration"),Lf=al("animationstart"),Af=al("transitionend"),bf=new Map,rc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $n(e,t){bf.set(e,t),gr(t,[e])}for(vi=0;vi<rc.length;vi++)gi=rc[vi],oc=gi.toLowerCase(),ic=gi[0].toUpperCase()+gi.slice(1),$n(oc,"on"+ic);var gi,oc,ic,vi;$n(Cf,"onAnimationEnd");$n(_f,"onAnimationIteration");$n(Lf,"onAnimationStart");$n("dblclick","onDoubleClick");$n("focusin","onFocus");$n("focusout","onBlur");$n(Af,"onTransitionEnd");Wr("onMouseEnter",["mouseout","mouseover"]);Wr("onMouseLeave",["mouseout","mouseover"]);Wr("onPointerEnter",["pointerout","pointerover"]);Wr("onPointerLeave",["pointerout","pointerover"]);gr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));gr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));gr("onBeforeInput",["compositionend","keypress","textInput","paste"]);gr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));gr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));gr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var po="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mp=new Set("cancel close invalid load scroll toggle".split(" ").concat(po));function lc(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,mm(r,t,void 0,e),e.currentTarget=null}function Ff(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var l=r.length-1;0<=l;l--){var u=r[l],a=u.instance,m=u.currentTarget;if(u=u.listener,a!==i&&o.isPropagationStopped())break e;lc(o,u,m),i=a}else for(l=0;l<r.length;l++){if(u=r[l],a=u.instance,m=u.currentTarget,u=u.listener,a!==i&&o.isPropagationStopped())break e;lc(o,u,m),i=a}}}if(zi)throw e=Su,zi=!1,Su=null,e}function Xe(e,t){var n=t[Au];n===void 0&&(n=t[Au]=new Set);var r=e+"__bubble";n.has(r)||(Nf(t,e,2,!1),n.add(r))}function Yl(e,t,n){var r=0;t&&(r|=4),Nf(n,e,r,t)}var yi="_reactListening"+Math.random().toString(36).slice(2);function bo(e){if(!e[yi]){e[yi]=!0,Bc.forEach(function(n){n!=="selectionchange"&&(mp.has(n)||Yl(n,!1,e),Yl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[yi]||(t[yi]=!0,Yl("selectionchange",!1,t))}}function Nf(e,t,n,r){switch(gf(t)){case 1:var o=_m;break;case 4:o=Lm;break;default:o=aa}n=o.bind(null,t,n,e),o=void 0,!wu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Ql(e,t,n,r,o){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var u=r.stateNode.containerInfo;if(u===o||u.nodeType===8&&u.parentNode===o)break;if(l===4)for(l=r.return;l!==null;){var a=l.tag;if((a===3||a===4)&&(a=l.stateNode.containerInfo,a===o||a.nodeType===8&&a.parentNode===o))return;l=l.return}for(;u!==null;){if(l=ur(u),l===null)return;if(a=l.tag,a===5||a===6){r=i=l;continue e}u=u.parentNode}}r=r.return}nf(function(){var m=i,S=oa(n),E=[];e:{var x=bf.get(e);if(x!==void 0){var N=ca,I=e;switch(e){case"keypress":if(Ti(n)===0)break e;case"keydown":case"keyup":N=jm;break;case"focusin":I="focus",N=jl;break;case"focusout":I="blur",N=jl;break;case"beforeblur":case"afterblur":N=jl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=$s;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=Fm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=Ym;break;case Cf:case _f:case Lf:N=Im;break;case Af:N=Km;break;case"scroll":N=Am;break;case"wheel":N=Zm;break;case"copy":case"cut":case"paste":N=Om;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=Qs}var O=(t&4)!==0,ye=!O&&e==="scroll",d=O?x!==null?x+"Capture":null:x;O=[];for(var f=m,p;f!==null;){p=f;var P=p.stateNode;if(p.tag===5&&P!==null&&(p=P,d!==null&&(P=Mo(f,d),P!=null&&O.push(Fo(f,P,p)))),ye)break;f=f.return}0<O.length&&(x=new N(x,I,null,n,S),E.push({event:x,listeners:O}))}}if((t&7)===0){e:{if(x=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",x&&n!==yu&&(I=n.relatedTarget||n.fromElement)&&(ur(I)||I[En]))break e;if((N||x)&&(x=S.window===S?S:(x=S.ownerDocument)?x.defaultView||x.parentWindow:window,N?(I=n.relatedTarget||n.toElement,N=m,I=I?ur(I):null,I!==null&&(ye=yr(I),I!==ye||I.tag!==5&&I.tag!==6)&&(I=null)):(N=null,I=m),N!==I)){if(O=$s,P="onMouseLeave",d="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(O=Qs,P="onPointerLeave",d="onPointerEnter",f="pointer"),ye=N==null?x:_r(N),p=I==null?x:_r(I),x=new O(P,f+"leave",N,n,S),x.target=ye,x.relatedTarget=p,P=null,ur(S)===m&&(O=new O(d,f+"enter",I,n,S),O.target=p,O.relatedTarget=ye,P=O),ye=P,N&&I)t:{for(O=N,d=I,f=0,p=O;p;p=Pr(p))f++;for(p=0,P=d;P;P=Pr(P))p++;for(;0<f-p;)O=Pr(O),f--;for(;0<p-f;)d=Pr(d),p--;for(;f--;){if(O===d||d!==null&&O===d.alternate)break t;O=Pr(O),d=Pr(d)}O=null}else O=null;N!==null&&uc(E,x,N,O,!1),I!==null&&ye!==null&&uc(E,ye,I,O,!0)}}e:{if(x=m?_r(m):window,N=x.nodeName&&x.nodeName.toLowerCase(),N==="select"||N==="input"&&x.type==="file")var U=ip;else if(Zs(x))if(Pf)U=sp;else{U=up;var W=lp}else(N=x.nodeName)&&N.toLowerCase()==="input"&&(x.type==="checkbox"||x.type==="radio")&&(U=ap);if(U&&(U=U(e,m))){Ef(E,U,n,S);break e}W&&W(e,x,m),e==="focusout"&&(W=x._wrapperState)&&W.controlled&&x.type==="number"&&mu(x,"number",x.value)}switch(W=m?_r(m):window,e){case"focusin":(Zs(W)||W.contentEditable==="true")&&(Tr=W,ku=m,xo=null);break;case"focusout":xo=ku=Tr=null;break;case"mousedown":Mu=!0;break;case"contextmenu":case"mouseup":case"dragend":Mu=!1,nc(E,n,S);break;case"selectionchange":if(dp)break;case"keydown":case"keyup":nc(E,n,S)}var V;if(da)e:{switch(e){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else Mr?wf(e,n)&&(B="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(B="onCompositionStart");B&&(xf&&n.locale!=="ko"&&(Mr||B!=="onCompositionStart"?B==="onCompositionEnd"&&Mr&&(V=yf()):(Dn=S,sa="value"in Dn?Dn.value:Dn.textContent,Mr=!0)),W=Wi(m,B),0<W.length&&(B=new Ys(B,e,null,n,S),E.push({event:B,listeners:W}),V?B.data=V:(V=Sf(n),V!==null&&(B.data=V)))),(V=ep?tp(e,n):np(e,n))&&(m=Wi(m,"onBeforeInput"),0<m.length&&(S=new Ys("onBeforeInput","beforeinput",null,n,S),E.push({event:S,listeners:m}),S.data=V))}Ff(E,t)})}function Fo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Wi(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=Mo(e,n),i!=null&&r.unshift(Fo(e,i,o)),i=Mo(e,t),i!=null&&r.push(Fo(e,i,o))),e=e.return}return r}function Pr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function uc(e,t,n,r,o){for(var i=t._reactName,l=[];n!==null&&n!==r;){var u=n,a=u.alternate,m=u.stateNode;if(a!==null&&a===r)break;u.tag===5&&m!==null&&(u=m,o?(a=Mo(n,i),a!=null&&l.unshift(Fo(n,a,u))):o||(a=Mo(n,i),a!=null&&l.push(Fo(n,a,u)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var pp=/\r\n?/g,hp=/\u0000|\uFFFD/g;function ac(e){return(typeof e=="string"?e:""+e).replace(pp,`
`).replace(hp,"")}function xi(e,t,n){if(t=ac(t),ac(e)!==t&&n)throw Error(_(425))}function Gi(){}var Tu=null,Cu=null;function _u(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Lu=typeof setTimeout=="function"?setTimeout:void 0,vp=typeof clearTimeout=="function"?clearTimeout:void 0,sc=typeof Promise=="function"?Promise:void 0,gp=typeof queueMicrotask=="function"?queueMicrotask:typeof sc<"u"?function(e){return sc.resolve(null).then(e).catch(yp)}:Lu;function yp(e){setTimeout(function(){throw e})}function Kl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),_o(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);_o(t)}function Bn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function cc(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Kr=Math.random().toString(36).slice(2),sn="__reactFiber$"+Kr,No="__reactProps$"+Kr,En="__reactContainer$"+Kr,Au="__reactEvents$"+Kr,xp="__reactListeners$"+Kr,wp="__reactHandles$"+Kr;function ur(e){var t=e[sn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[En]||n[sn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=cc(e);e!==null;){if(n=e[sn])return n;e=cc(e)}return t}e=n,n=e.parentNode}return null}function Go(e){return e=e[sn]||e[En],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function _r(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(_(33))}function sl(e){return e[No]||null}var bu=[],Lr=-1;function Yn(e){return{current:e}}function je(e){0>Lr||(e.current=bu[Lr],bu[Lr]=null,Lr--)}function Ge(e,t){Lr++,bu[Lr]=e.current,e.current=t}var Hn={},wt=Yn(Hn),Lt=Yn(!1),dr=Hn;function Gr(e,t){var n=e.type.contextTypes;if(!n)return Hn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function At(e){return e=e.childContextTypes,e!=null}function Xi(){je(Lt),je(wt)}function fc(e,t,n){if(wt.current!==Hn)throw Error(_(168));Ge(wt,t),Ge(Lt,n)}function Df(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(_(108,lm(e)||"Unknown",o));return Ke({},n,r)}function ji(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Hn,dr=wt.current,Ge(wt,e),Ge(Lt,Lt.current),!0}function dc(e,t,n){var r=e.stateNode;if(!r)throw Error(_(169));n?(e=Df(e,t,dr),r.__reactInternalMemoizedMergedChildContext=e,je(Lt),je(wt),Ge(wt,e)):je(Lt),Ge(Lt,n)}var gn=null,cl=!1,ql=!1;function If(e){gn===null?gn=[e]:gn.push(e)}function Sp(e){cl=!0,If(e)}function Qn(){if(!ql&&gn!==null){ql=!0;var e=0,t=Ie;try{var n=gn;for(Ie=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}gn=null,cl=!1}catch(o){throw gn!==null&&(gn=gn.slice(e+1)),uf(ia,Qn),o}finally{Ie=t,ql=!1}}return null}var Ar=[],br=0,Hi=null,$i=0,Gt=[],Xt=0,mr=null,yn=1,xn="";function ir(e,t){Ar[br++]=$i,Ar[br++]=Hi,Hi=e,$i=t}function zf(e,t,n){Gt[Xt++]=yn,Gt[Xt++]=xn,Gt[Xt++]=mr,mr=e;var r=yn;e=xn;var o=32-en(r)-1;r&=~(1<<o),n+=1;var i=32-en(t)+o;if(30<i){var l=o-o%5;i=(r&(1<<l)-1).toString(32),r>>=l,o-=l,yn=1<<32-en(t)+o|n<<o|r,xn=i+e}else yn=1<<i|n<<o|r,xn=e}function pa(e){e.return!==null&&(ir(e,1),zf(e,1,0))}function ha(e){for(;e===Hi;)Hi=Ar[--br],Ar[br]=null,$i=Ar[--br],Ar[br]=null;for(;e===mr;)mr=Gt[--Xt],Gt[Xt]=null,xn=Gt[--Xt],Gt[Xt]=null,yn=Gt[--Xt],Gt[Xt]=null}var It=null,Dt=null,He=!1,Jt=null;function Of(e,t){var n=jt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function mc(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,It=e,Dt=Bn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,It=e,Dt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=mr!==null?{id:yn,overflow:xn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=jt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,It=e,Dt=null,!0):!1;default:return!1}}function Fu(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Nu(e){if(He){var t=Dt;if(t){var n=t;if(!mc(e,t)){if(Fu(e))throw Error(_(418));t=Bn(n.nextSibling);var r=It;t&&mc(e,t)?Of(r,n):(e.flags=e.flags&-4097|2,He=!1,It=e)}}else{if(Fu(e))throw Error(_(418));e.flags=e.flags&-4097|2,He=!1,It=e}}}function pc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;It=e}function wi(e){if(e!==It)return!1;if(!He)return pc(e),He=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!_u(e.type,e.memoizedProps)),t&&(t=Dt)){if(Fu(e))throw Uf(),Error(_(418));for(;t;)Of(e,t),t=Bn(t.nextSibling)}if(pc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Dt=Bn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Dt=null}}else Dt=It?Bn(e.stateNode.nextSibling):null;return!0}function Uf(){for(var e=Dt;e;)e=Bn(e.nextSibling)}function Xr(){Dt=It=null,He=!1}function va(e){Jt===null?Jt=[e]:Jt.push(e)}var Ep=kn.ReactCurrentBatchConfig;function lo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_(309));var r=n.stateNode}if(!r)throw Error(_(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var u=o.refs;l===null?delete u[i]:u[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(_(284));if(!n._owner)throw Error(_(290,e))}return e}function Si(e,t){throw e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function hc(e){var t=e._init;return t(e._payload)}function Bf(e){function t(d,f){if(e){var p=d.deletions;p===null?(d.deletions=[f],d.flags|=16):p.push(f)}}function n(d,f){if(!e)return null;for(;f!==null;)t(d,f),f=f.sibling;return null}function r(d,f){for(d=new Map;f!==null;)f.key!==null?d.set(f.key,f):d.set(f.index,f),f=f.sibling;return d}function o(d,f){return d=Xn(d,f),d.index=0,d.sibling=null,d}function i(d,f,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<f?(d.flags|=2,f):p):(d.flags|=2,f)):(d.flags|=1048576,f)}function l(d){return e&&d.alternate===null&&(d.flags|=2),d}function u(d,f,p,P){return f===null||f.tag!==6?(f=ou(p,d.mode,P),f.return=d,f):(f=o(f,p),f.return=d,f)}function a(d,f,p,P){var U=p.type;return U===kr?S(d,f,p.props.children,P,p.key):f!==null&&(f.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===An&&hc(U)===f.type)?(P=o(f,p.props),P.ref=lo(d,f,p),P.return=d,P):(P=Ni(p.type,p.key,p.props,null,d.mode,P),P.ref=lo(d,f,p),P.return=d,P)}function m(d,f,p,P){return f===null||f.tag!==4||f.stateNode.containerInfo!==p.containerInfo||f.stateNode.implementation!==p.implementation?(f=iu(p,d.mode,P),f.return=d,f):(f=o(f,p.children||[]),f.return=d,f)}function S(d,f,p,P,U){return f===null||f.tag!==7?(f=fr(p,d.mode,P,U),f.return=d,f):(f=o(f,p),f.return=d,f)}function E(d,f,p){if(typeof f=="string"&&f!==""||typeof f=="number")return f=ou(""+f,d.mode,p),f.return=d,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case li:return p=Ni(f.type,f.key,f.props,null,d.mode,p),p.ref=lo(d,null,f),p.return=d,p;case Rr:return f=iu(f,d.mode,p),f.return=d,f;case An:var P=f._init;return E(d,P(f._payload),p)}if(fo(f)||no(f))return f=fr(f,d.mode,p,null),f.return=d,f;Si(d,f)}return null}function x(d,f,p,P){var U=f!==null?f.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return U!==null?null:u(d,f,""+p,P);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case li:return p.key===U?a(d,f,p,P):null;case Rr:return p.key===U?m(d,f,p,P):null;case An:return U=p._init,x(d,f,U(p._payload),P)}if(fo(p)||no(p))return U!==null?null:S(d,f,p,P,null);Si(d,p)}return null}function N(d,f,p,P,U){if(typeof P=="string"&&P!==""||typeof P=="number")return d=d.get(p)||null,u(f,d,""+P,U);if(typeof P=="object"&&P!==null){switch(P.$$typeof){case li:return d=d.get(P.key===null?p:P.key)||null,a(f,d,P,U);case Rr:return d=d.get(P.key===null?p:P.key)||null,m(f,d,P,U);case An:var W=P._init;return N(d,f,p,W(P._payload),U)}if(fo(P)||no(P))return d=d.get(p)||null,S(f,d,P,U,null);Si(f,P)}return null}function I(d,f,p,P){for(var U=null,W=null,V=f,B=f=0,fe=null;V!==null&&B<p.length;B++){V.index>B?(fe=V,V=null):fe=V.sibling;var G=x(d,V,p[B],P);if(G===null){V===null&&(V=fe);break}e&&V&&G.alternate===null&&t(d,V),f=i(G,f,B),W===null?U=G:W.sibling=G,W=G,V=fe}if(B===p.length)return n(d,V),He&&ir(d,B),U;if(V===null){for(;B<p.length;B++)V=E(d,p[B],P),V!==null&&(f=i(V,f,B),W===null?U=V:W.sibling=V,W=V);return He&&ir(d,B),U}for(V=r(d,V);B<p.length;B++)fe=N(V,d,B,p[B],P),fe!==null&&(e&&fe.alternate!==null&&V.delete(fe.key===null?B:fe.key),f=i(fe,f,B),W===null?U=fe:W.sibling=fe,W=fe);return e&&V.forEach(function(L){return t(d,L)}),He&&ir(d,B),U}function O(d,f,p,P){var U=no(p);if(typeof U!="function")throw Error(_(150));if(p=U.call(p),p==null)throw Error(_(151));for(var W=U=null,V=f,B=f=0,fe=null,G=p.next();V!==null&&!G.done;B++,G=p.next()){V.index>B?(fe=V,V=null):fe=V.sibling;var L=x(d,V,G.value,P);if(L===null){V===null&&(V=fe);break}e&&V&&L.alternate===null&&t(d,V),f=i(L,f,B),W===null?U=L:W.sibling=L,W=L,V=fe}if(G.done)return n(d,V),He&&ir(d,B),U;if(V===null){for(;!G.done;B++,G=p.next())G=E(d,G.value,P),G!==null&&(f=i(G,f,B),W===null?U=G:W.sibling=G,W=G);return He&&ir(d,B),U}for(V=r(d,V);!G.done;B++,G=p.next())G=N(V,d,B,G.value,P),G!==null&&(e&&G.alternate!==null&&V.delete(G.key===null?B:G.key),f=i(G,f,B),W===null?U=G:W.sibling=G,W=G);return e&&V.forEach(function(T){return t(d,T)}),He&&ir(d,B),U}function ye(d,f,p,P){if(typeof p=="object"&&p!==null&&p.type===kr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case li:e:{for(var U=p.key,W=f;W!==null;){if(W.key===U){if(U=p.type,U===kr){if(W.tag===7){n(d,W.sibling),f=o(W,p.props.children),f.return=d,d=f;break e}}else if(W.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===An&&hc(U)===W.type){n(d,W.sibling),f=o(W,p.props),f.ref=lo(d,W,p),f.return=d,d=f;break e}n(d,W);break}else t(d,W);W=W.sibling}p.type===kr?(f=fr(p.props.children,d.mode,P,p.key),f.return=d,d=f):(P=Ni(p.type,p.key,p.props,null,d.mode,P),P.ref=lo(d,f,p),P.return=d,d=P)}return l(d);case Rr:e:{for(W=p.key;f!==null;){if(f.key===W)if(f.tag===4&&f.stateNode.containerInfo===p.containerInfo&&f.stateNode.implementation===p.implementation){n(d,f.sibling),f=o(f,p.children||[]),f.return=d,d=f;break e}else{n(d,f);break}else t(d,f);f=f.sibling}f=iu(p,d.mode,P),f.return=d,d=f}return l(d);case An:return W=p._init,ye(d,f,W(p._payload),P)}if(fo(p))return I(d,f,p,P);if(no(p))return O(d,f,p,P);Si(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,f!==null&&f.tag===6?(n(d,f.sibling),f=o(f,p),f.return=d,d=f):(n(d,f),f=ou(p,d.mode,P),f.return=d,d=f),l(d)):n(d,f)}return ye}var jr=Bf(!0),Vf=Bf(!1),Yi=Yn(null),Qi=null,Fr=null,ga=null;function ya(){ga=Fr=Qi=null}function xa(e){var t=Yi.current;je(Yi),e._currentValue=t}function Du(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Br(e,t){Qi=e,ga=Fr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(_t=!0),e.firstContext=null)}function $t(e){var t=e._currentValue;if(ga!==e)if(e={context:e,memoizedValue:t,next:null},Fr===null){if(Qi===null)throw Error(_(308));Fr=e,Qi.dependencies={lanes:0,firstContext:e}}else Fr=Fr.next=e;return t}var ar=null;function wa(e){ar===null?ar=[e]:ar.push(e)}function Wf(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,wa(t)):(n.next=o.next,o.next=n),t.interleaved=n,Pn(e,r)}function Pn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var bn=!1;function Sa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function wn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Vn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(_e&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Pn(e,n)}return o=r.interleaved,o===null?(t.next=t,wa(r)):(t.next=o.next,o.next=t),r.interleaved=t,Pn(e,n)}function Ci(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,la(e,n)}}function vc(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=l:i=i.next=l,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ki(e,t,n,r){var o=e.updateQueue;bn=!1;var i=o.firstBaseUpdate,l=o.lastBaseUpdate,u=o.shared.pending;if(u!==null){o.shared.pending=null;var a=u,m=a.next;a.next=null,l===null?i=m:l.next=m,l=a;var S=e.alternate;S!==null&&(S=S.updateQueue,u=S.lastBaseUpdate,u!==l&&(u===null?S.firstBaseUpdate=m:u.next=m,S.lastBaseUpdate=a))}if(i!==null){var E=o.baseState;l=0,S=m=a=null,u=i;do{var x=u.lane,N=u.eventTime;if((r&x)===x){S!==null&&(S=S.next={eventTime:N,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var I=e,O=u;switch(x=t,N=n,O.tag){case 1:if(I=O.payload,typeof I=="function"){E=I.call(N,E,x);break e}E=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=O.payload,x=typeof I=="function"?I.call(N,E,x):I,x==null)break e;E=Ke({},E,x);break e;case 2:bn=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,x=o.effects,x===null?o.effects=[u]:x.push(u))}else N={eventTime:N,lane:x,tag:u.tag,payload:u.payload,callback:u.callback,next:null},S===null?(m=S=N,a=E):S=S.next=N,l|=x;if(u=u.next,u===null){if(u=o.shared.pending,u===null)break;x=u,u=x.next,x.next=null,o.lastBaseUpdate=x,o.shared.pending=null}}while(!0);if(S===null&&(a=E),o.baseState=a,o.firstBaseUpdate=m,o.lastBaseUpdate=S,t=o.shared.interleaved,t!==null){o=t;do l|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);hr|=l,e.lanes=l,e.memoizedState=E}}function gc(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(_(191,o));o.call(r)}}}var Xo={},fn=Yn(Xo),Do=Yn(Xo),Io=Yn(Xo);function sr(e){if(e===Xo)throw Error(_(174));return e}function Ea(e,t){switch(Ge(Io,t),Ge(Do,e),Ge(fn,Xo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:hu(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=hu(t,e)}je(fn),Ge(fn,t)}function Hr(){je(fn),je(Do),je(Io)}function Xf(e){sr(Io.current);var t=sr(fn.current),n=hu(t,e.type);t!==n&&(Ge(Do,e),Ge(fn,n))}function Pa(e){Do.current===e&&(je(fn),je(Do))}var Ye=Yn(0);function qi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Zl=[];function Ra(){for(var e=0;e<Zl.length;e++)Zl[e]._workInProgressVersionPrimary=null;Zl.length=0}var _i=kn.ReactCurrentDispatcher,Jl=kn.ReactCurrentBatchConfig,pr=0,Qe=null,rt=null,ut=null,Zi=!1,wo=!1,zo=0,Pp=0;function gt(){throw Error(_(321))}function ka(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!nn(e[n],t[n]))return!1;return!0}function Ma(e,t,n,r,o,i){if(pr=i,Qe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,_i.current=e===null||e.memoizedState===null?Tp:Cp,e=n(r,o),wo){i=0;do{if(wo=!1,zo=0,25<=i)throw Error(_(301));i+=1,ut=rt=null,t.updateQueue=null,_i.current=_p,e=n(r,o)}while(wo)}if(_i.current=Ji,t=rt!==null&&rt.next!==null,pr=0,ut=rt=Qe=null,Zi=!1,t)throw Error(_(300));return e}function Ta(){var e=zo!==0;return zo=0,e}function an(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ut===null?Qe.memoizedState=ut=e:ut=ut.next=e,ut}function Yt(){if(rt===null){var e=Qe.alternate;e=e!==null?e.memoizedState:null}else e=rt.next;var t=ut===null?Qe.memoizedState:ut.next;if(t!==null)ut=t,rt=e;else{if(e===null)throw Error(_(310));rt=e,e={memoizedState:rt.memoizedState,baseState:rt.baseState,baseQueue:rt.baseQueue,queue:rt.queue,next:null},ut===null?Qe.memoizedState=ut=e:ut=ut.next=e}return ut}function Oo(e,t){return typeof t=="function"?t(e):t}function eu(e){var t=Yt(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=rt,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var l=o.next;o.next=i.next,i.next=l}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var u=l=null,a=null,m=i;do{var S=m.lane;if((pr&S)===S)a!==null&&(a=a.next={lane:0,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),r=m.hasEagerState?m.eagerState:e(r,m.action);else{var E={lane:S,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null};a===null?(u=a=E,l=r):a=a.next=E,Qe.lanes|=S,hr|=S}m=m.next}while(m!==null&&m!==i);a===null?l=r:a.next=u,nn(r,t.memoizedState)||(_t=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,Qe.lanes|=i,hr|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function tu(e){var t=Yt(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var l=o=o.next;do i=e(i,l.action),l=l.next;while(l!==o);nn(i,t.memoizedState)||(_t=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function jf(){}function Hf(e,t){var n=Qe,r=Yt(),o=t(),i=!nn(r.memoizedState,o);if(i&&(r.memoizedState=o,_t=!0),r=r.queue,Ca(Qf.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||ut!==null&&ut.memoizedState.tag&1){if(n.flags|=2048,Uo(9,Yf.bind(null,n,r,o,t),void 0,null),at===null)throw Error(_(349));(pr&30)!==0||$f(n,t,o)}return o}function $f(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Qe.updateQueue,t===null?(t={lastEffect:null,stores:null},Qe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Yf(e,t,n,r){t.value=n,t.getSnapshot=r,Kf(t)&&qf(e)}function Qf(e,t,n){return n(function(){Kf(t)&&qf(e)})}function Kf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!nn(e,n)}catch{return!0}}function qf(e){var t=Pn(e,1);t!==null&&tn(t,e,1,-1)}function yc(e){var t=an();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Oo,lastRenderedState:e},t.queue=e,e=e.dispatch=Mp.bind(null,Qe,e),[t.memoizedState,e]}function Uo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Qe.updateQueue,t===null?(t={lastEffect:null,stores:null},Qe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Zf(){return Yt().memoizedState}function Li(e,t,n,r){var o=an();Qe.flags|=e,o.memoizedState=Uo(1|t,n,void 0,r===void 0?null:r)}function fl(e,t,n,r){var o=Yt();r=r===void 0?null:r;var i=void 0;if(rt!==null){var l=rt.memoizedState;if(i=l.destroy,r!==null&&ka(r,l.deps)){o.memoizedState=Uo(t,n,i,r);return}}Qe.flags|=e,o.memoizedState=Uo(1|t,n,i,r)}function xc(e,t){return Li(8390656,8,e,t)}function Ca(e,t){return fl(2048,8,e,t)}function Jf(e,t){return fl(4,2,e,t)}function e0(e,t){return fl(4,4,e,t)}function t0(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function n0(e,t,n){return n=n!=null?n.concat([e]):null,fl(4,4,t0.bind(null,t,e),n)}function _a(){}function r0(e,t){var n=Yt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ka(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function o0(e,t){var n=Yt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ka(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function i0(e,t,n){return(pr&21)===0?(e.baseState&&(e.baseState=!1,_t=!0),e.memoizedState=n):(nn(n,t)||(n=cf(),Qe.lanes|=n,hr|=n,e.baseState=!0),t)}function Rp(e,t){var n=Ie;Ie=n!==0&&4>n?n:4,e(!0);var r=Jl.transition;Jl.transition={};try{e(!1),t()}finally{Ie=n,Jl.transition=r}}function l0(){return Yt().memoizedState}function kp(e,t,n){var r=Gn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},u0(e))a0(t,n);else if(n=Wf(e,t,n,r),n!==null){var o=Mt();tn(n,e,r,o),s0(n,t,r)}}function Mp(e,t,n){var r=Gn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(u0(e))a0(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,u=i(l,n);if(o.hasEagerState=!0,o.eagerState=u,nn(u,l)){var a=t.interleaved;a===null?(o.next=o,wa(t)):(o.next=a.next,a.next=o),t.interleaved=o;return}}catch{}n=Wf(e,t,o,r),n!==null&&(o=Mt(),tn(n,e,r,o),s0(n,t,r))}}function u0(e){var t=e.alternate;return e===Qe||t!==null&&t===Qe}function a0(e,t){wo=Zi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function s0(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,la(e,n)}}var Ji={readContext:$t,useCallback:gt,useContext:gt,useEffect:gt,useImperativeHandle:gt,useInsertionEffect:gt,useLayoutEffect:gt,useMemo:gt,useReducer:gt,useRef:gt,useState:gt,useDebugValue:gt,useDeferredValue:gt,useTransition:gt,useMutableSource:gt,useSyncExternalStore:gt,useId:gt,unstable_isNewReconciler:!1},Tp={readContext:$t,useCallback:function(e,t){return an().memoizedState=[e,t===void 0?null:t],e},useContext:$t,useEffect:xc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Li(4194308,4,t0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Li(4194308,4,e,t)},useInsertionEffect:function(e,t){return Li(4,2,e,t)},useMemo:function(e,t){var n=an();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=an();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=kp.bind(null,Qe,e),[r.memoizedState,e]},useRef:function(e){var t=an();return e={current:e},t.memoizedState=e},useState:yc,useDebugValue:_a,useDeferredValue:function(e){return an().memoizedState=e},useTransition:function(){var e=yc(!1),t=e[0];return e=Rp.bind(null,e[1]),an().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Qe,o=an();if(He){if(n===void 0)throw Error(_(407));n=n()}else{if(n=t(),at===null)throw Error(_(349));(pr&30)!==0||$f(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,xc(Qf.bind(null,r,i,e),[e]),r.flags|=2048,Uo(9,Yf.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=an(),t=at.identifierPrefix;if(He){var n=xn,r=yn;n=(r&~(1<<32-en(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=zo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Pp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Cp={readContext:$t,useCallback:r0,useContext:$t,useEffect:Ca,useImperativeHandle:n0,useInsertionEffect:Jf,useLayoutEffect:e0,useMemo:o0,useReducer:eu,useRef:Zf,useState:function(){return eu(Oo)},useDebugValue:_a,useDeferredValue:function(e){var t=Yt();return i0(t,rt.memoizedState,e)},useTransition:function(){var e=eu(Oo)[0],t=Yt().memoizedState;return[e,t]},useMutableSource:jf,useSyncExternalStore:Hf,useId:l0,unstable_isNewReconciler:!1},_p={readContext:$t,useCallback:r0,useContext:$t,useEffect:Ca,useImperativeHandle:n0,useInsertionEffect:Jf,useLayoutEffect:e0,useMemo:o0,useReducer:tu,useRef:Zf,useState:function(){return tu(Oo)},useDebugValue:_a,useDeferredValue:function(e){var t=Yt();return rt===null?t.memoizedState=e:i0(t,rt.memoizedState,e)},useTransition:function(){var e=tu(Oo)[0],t=Yt().memoizedState;return[e,t]},useMutableSource:jf,useSyncExternalStore:Hf,useId:l0,unstable_isNewReconciler:!1};function qt(e,t){if(e&&e.defaultProps){t=Ke({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Iu(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Ke({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var dl={isMounted:function(e){return(e=e._reactInternals)?yr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Mt(),o=Gn(e),i=wn(r,o);i.payload=t,n!=null&&(i.callback=n),t=Vn(e,i,o),t!==null&&(tn(t,e,o,r),Ci(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Mt(),o=Gn(e),i=wn(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Vn(e,i,o),t!==null&&(tn(t,e,o,r),Ci(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Mt(),r=Gn(e),o=wn(n,r);o.tag=2,t!=null&&(o.callback=t),t=Vn(e,o,r),t!==null&&(tn(t,e,r,n),Ci(t,e,r))}};function wc(e,t,n,r,o,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,l):t.prototype&&t.prototype.isPureReactComponent?!Ao(n,r)||!Ao(o,i):!0}function c0(e,t,n){var r=!1,o=Hn,i=t.contextType;return typeof i=="object"&&i!==null?i=$t(i):(o=At(t)?dr:wt.current,r=t.contextTypes,i=(r=r!=null)?Gr(e,o):Hn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=dl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function Sc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&dl.enqueueReplaceState(t,t.state,null)}function zu(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Sa(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=$t(i):(i=At(t)?dr:wt.current,o.context=Gr(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Iu(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&dl.enqueueReplaceState(o,o.state,null),Ki(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function $r(e,t){try{var n="",r=t;do n+=im(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function nu(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ou(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Lp=typeof WeakMap=="function"?WeakMap:Map;function f0(e,t,n){n=wn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){tl||(tl=!0,Yu=r),Ou(e,t)},n}function d0(e,t,n){n=wn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Ou(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Ou(e,t),typeof r!="function"&&(Wn===null?Wn=new Set([this]):Wn.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function Ec(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Lp;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Xp.bind(null,e,t,n),t.then(e,e))}function Pc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Rc(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=wn(-1,1),t.tag=2,Vn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Ap=kn.ReactCurrentOwner,_t=!1;function kt(e,t,n,r){t.child=e===null?Vf(t,null,n,r):jr(t,e.child,n,r)}function kc(e,t,n,r,o){n=n.render;var i=t.ref;return Br(t,o),r=Ma(e,t,n,r,i,o),n=Ta(),e!==null&&!_t?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Rn(e,t,o)):(He&&n&&pa(t),t.flags|=1,kt(e,t,r,o),t.child)}function Mc(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!za(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,m0(e,t,i,r,o)):(e=Ni(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&o)===0){var l=i.memoizedProps;if(n=n.compare,n=n!==null?n:Ao,n(l,r)&&e.ref===t.ref)return Rn(e,t,o)}return t.flags|=1,e=Xn(i,r),e.ref=t.ref,e.return=t,t.child=e}function m0(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(Ao(i,r)&&e.ref===t.ref)if(_t=!1,t.pendingProps=r=i,(e.lanes&o)!==0)(e.flags&131072)!==0&&(_t=!0);else return t.lanes=e.lanes,Rn(e,t,o)}return Uu(e,t,n,r,o)}function p0(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ge(Dr,Nt),Nt|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ge(Dr,Nt),Nt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Ge(Dr,Nt),Nt|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,Ge(Dr,Nt),Nt|=r;return kt(e,t,o,n),t.child}function h0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Uu(e,t,n,r,o){var i=At(n)?dr:wt.current;return i=Gr(t,i),Br(t,o),n=Ma(e,t,n,r,i,o),r=Ta(),e!==null&&!_t?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Rn(e,t,o)):(He&&r&&pa(t),t.flags|=1,kt(e,t,n,o),t.child)}function Tc(e,t,n,r,o){if(At(n)){var i=!0;ji(t)}else i=!1;if(Br(t,o),t.stateNode===null)Ai(e,t),c0(t,n,r),zu(t,n,r,o),r=!0;else if(e===null){var l=t.stateNode,u=t.memoizedProps;l.props=u;var a=l.context,m=n.contextType;typeof m=="object"&&m!==null?m=$t(m):(m=At(n)?dr:wt.current,m=Gr(t,m));var S=n.getDerivedStateFromProps,E=typeof S=="function"||typeof l.getSnapshotBeforeUpdate=="function";E||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==r||a!==m)&&Sc(t,l,r,m),bn=!1;var x=t.memoizedState;l.state=x,Ki(t,r,l,o),a=t.memoizedState,u!==r||x!==a||Lt.current||bn?(typeof S=="function"&&(Iu(t,n,S,r),a=t.memoizedState),(u=bn||wc(t,n,u,r,x,a,m))?(E||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),l.props=r,l.state=a,l.context=m,r=u):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,Gf(e,t),u=t.memoizedProps,m=t.type===t.elementType?u:qt(t.type,u),l.props=m,E=t.pendingProps,x=l.context,a=n.contextType,typeof a=="object"&&a!==null?a=$t(a):(a=At(n)?dr:wt.current,a=Gr(t,a));var N=n.getDerivedStateFromProps;(S=typeof N=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==E||x!==a)&&Sc(t,l,r,a),bn=!1,x=t.memoizedState,l.state=x,Ki(t,r,l,o);var I=t.memoizedState;u!==E||x!==I||Lt.current||bn?(typeof N=="function"&&(Iu(t,n,N,r),I=t.memoizedState),(m=bn||wc(t,n,m,r,x,I,a)||!1)?(S||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,I,a),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,I,a)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&x===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&x===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=I),l.props=r,l.state=I,l.context=a,r=m):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&x===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&x===e.memoizedState||(t.flags|=1024),r=!1)}return Bu(e,t,n,r,i,o)}function Bu(e,t,n,r,o,i){h0(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return o&&dc(t,n,!1),Rn(e,t,i);r=t.stateNode,Ap.current=t;var u=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=jr(t,e.child,null,i),t.child=jr(t,null,u,i)):kt(e,t,u,i),t.memoizedState=r.state,o&&dc(t,n,!0),t.child}function v0(e){var t=e.stateNode;t.pendingContext?fc(e,t.pendingContext,t.pendingContext!==t.context):t.context&&fc(e,t.context,!1),Ea(e,t.containerInfo)}function Cc(e,t,n,r,o){return Xr(),va(o),t.flags|=256,kt(e,t,n,r),t.child}var Vu={dehydrated:null,treeContext:null,retryLane:0};function Wu(e){return{baseLanes:e,cachePool:null,transitions:null}}function g0(e,t,n){var r=t.pendingProps,o=Ye.current,i=!1,l=(t.flags&128)!==0,u;if((u=l)||(u=e!==null&&e.memoizedState===null?!1:(o&2)!==0),u?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Ge(Ye,o&1),e===null)return Nu(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=r.children,e=r.fallback,i?(r=t.mode,i=t.child,l={mode:"hidden",children:l},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=l):i=hl(l,r,0,null),e=fr(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Wu(n),t.memoizedState=Vu,e):La(t,l));if(o=e.memoizedState,o!==null&&(u=o.dehydrated,u!==null))return bp(e,t,l,r,u,o,n);if(i){i=r.fallback,l=t.mode,o=e.child,u=o.sibling;var a={mode:"hidden",children:r.children};return(l&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=Xn(o,a),r.subtreeFlags=o.subtreeFlags&14680064),u!==null?i=Xn(u,i):(i=fr(i,l,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,l=e.child.memoizedState,l=l===null?Wu(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~n,t.memoizedState=Vu,r}return i=e.child,e=i.sibling,r=Xn(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function La(e,t){return t=hl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ei(e,t,n,r){return r!==null&&va(r),jr(t,e.child,null,n),e=La(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function bp(e,t,n,r,o,i,l){if(n)return t.flags&256?(t.flags&=-257,r=nu(Error(_(422))),Ei(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=hl({mode:"visible",children:r.children},o,0,null),i=fr(i,o,l,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&jr(t,e.child,null,l),t.child.memoizedState=Wu(l),t.memoizedState=Vu,i);if((t.mode&1)===0)return Ei(e,t,l,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;return r=u,i=Error(_(419)),r=nu(i,r,void 0),Ei(e,t,l,r)}if(u=(l&e.childLanes)!==0,_t||u){if(r=at,r!==null){switch(l&-l){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|l))!==0?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,Pn(e,o),tn(r,e,o,-1))}return Ia(),r=nu(Error(_(421))),Ei(e,t,l,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=jp.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,Dt=Bn(o.nextSibling),It=t,He=!0,Jt=null,e!==null&&(Gt[Xt++]=yn,Gt[Xt++]=xn,Gt[Xt++]=mr,yn=e.id,xn=e.overflow,mr=t),t=La(t,r.children),t.flags|=4096,t)}function _c(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Du(e.return,t,n)}function ru(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function y0(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(kt(e,t,r.children,n),r=Ye.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_c(e,n,t);else if(e.tag===19)_c(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Ge(Ye,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&qi(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),ru(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&qi(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}ru(t,!0,n,null,i);break;case"together":ru(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ai(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Rn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),hr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,n=Xn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Xn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Fp(e,t,n){switch(t.tag){case 3:v0(t),Xr();break;case 5:Xf(t);break;case 1:At(t.type)&&ji(t);break;case 4:Ea(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Ge(Yi,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Ge(Ye,Ye.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?g0(e,t,n):(Ge(Ye,Ye.current&1),e=Rn(e,t,n),e!==null?e.sibling:null);Ge(Ye,Ye.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return y0(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Ge(Ye,Ye.current),r)break;return null;case 22:case 23:return t.lanes=0,p0(e,t,n)}return Rn(e,t,n)}var x0,Gu,w0,S0;x0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Gu=function(){};w0=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,sr(fn.current);var i=null;switch(n){case"input":o=fu(e,o),r=fu(e,r),i=[];break;case"select":o=Ke({},o,{value:void 0}),r=Ke({},r,{value:void 0}),i=[];break;case"textarea":o=pu(e,o),r=pu(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Gi)}vu(n,r);var l;n=null;for(m in o)if(!r.hasOwnProperty(m)&&o.hasOwnProperty(m)&&o[m]!=null)if(m==="style"){var u=o[m];for(l in u)u.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else m!=="dangerouslySetInnerHTML"&&m!=="children"&&m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(Ro.hasOwnProperty(m)?i||(i=[]):(i=i||[]).push(m,null));for(m in r){var a=r[m];if(u=o?.[m],r.hasOwnProperty(m)&&a!==u&&(a!=null||u!=null))if(m==="style")if(u){for(l in u)!u.hasOwnProperty(l)||a&&a.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in a)a.hasOwnProperty(l)&&u[l]!==a[l]&&(n||(n={}),n[l]=a[l])}else n||(i||(i=[]),i.push(m,n)),n=a;else m==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,u=u?u.__html:void 0,a!=null&&u!==a&&(i=i||[]).push(m,a)):m==="children"?typeof a!="string"&&typeof a!="number"||(i=i||[]).push(m,""+a):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&(Ro.hasOwnProperty(m)?(a!=null&&m==="onScroll"&&Xe("scroll",e),i||u===a||(i=[])):(i=i||[]).push(m,a))}n&&(i=i||[]).push("style",n);var m=i;(t.updateQueue=m)&&(t.flags|=4)}};S0=function(e,t,n,r){n!==r&&(t.flags|=4)};function uo(e,t){if(!He)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function yt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Np(e,t,n){var r=t.pendingProps;switch(ha(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yt(t),null;case 1:return At(t.type)&&Xi(),yt(t),null;case 3:return r=t.stateNode,Hr(),je(Lt),je(wt),Ra(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(wi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Jt!==null&&(qu(Jt),Jt=null))),Gu(e,t),yt(t),null;case 5:Pa(t);var o=sr(Io.current);if(n=t.type,e!==null&&t.stateNode!=null)w0(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(_(166));return yt(t),null}if(e=sr(fn.current),wi(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[sn]=t,r[No]=i,e=(t.mode&1)!==0,n){case"dialog":Xe("cancel",r),Xe("close",r);break;case"iframe":case"object":case"embed":Xe("load",r);break;case"video":case"audio":for(o=0;o<po.length;o++)Xe(po[o],r);break;case"source":Xe("error",r);break;case"img":case"image":case"link":Xe("error",r),Xe("load",r);break;case"details":Xe("toggle",r);break;case"input":zs(r,i),Xe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Xe("invalid",r);break;case"textarea":Us(r,i),Xe("invalid",r)}vu(n,i),o=null;for(var l in i)if(i.hasOwnProperty(l)){var u=i[l];l==="children"?typeof u=="string"?r.textContent!==u&&(i.suppressHydrationWarning!==!0&&xi(r.textContent,u,e),o=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(i.suppressHydrationWarning!==!0&&xi(r.textContent,u,e),o=["children",""+u]):Ro.hasOwnProperty(l)&&u!=null&&l==="onScroll"&&Xe("scroll",r)}switch(n){case"input":ui(r),Os(r,i,!0);break;case"textarea":ui(r),Bs(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Gi)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Yc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[sn]=t,e[No]=r,x0(e,t,!1,!1),t.stateNode=e;e:{switch(l=gu(n,r),n){case"dialog":Xe("cancel",e),Xe("close",e),o=r;break;case"iframe":case"object":case"embed":Xe("load",e),o=r;break;case"video":case"audio":for(o=0;o<po.length;o++)Xe(po[o],e);o=r;break;case"source":Xe("error",e),o=r;break;case"img":case"image":case"link":Xe("error",e),Xe("load",e),o=r;break;case"details":Xe("toggle",e),o=r;break;case"input":zs(e,r),o=fu(e,r),Xe("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=Ke({},r,{value:void 0}),Xe("invalid",e);break;case"textarea":Us(e,r),o=pu(e,r),Xe("invalid",e);break;default:o=r}vu(n,o),u=o;for(i in u)if(u.hasOwnProperty(i)){var a=u[i];i==="style"?qc(e,a):i==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&Qc(e,a)):i==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&ko(e,a):typeof a=="number"&&ko(e,""+a):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Ro.hasOwnProperty(i)?a!=null&&i==="onScroll"&&Xe("scroll",e):a!=null&&ea(e,i,a,l))}switch(n){case"input":ui(e),Os(e,r,!1);break;case"textarea":ui(e),Bs(e);break;case"option":r.value!=null&&e.setAttribute("value",""+jn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Ir(e,!!r.multiple,i,!1):r.defaultValue!=null&&Ir(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Gi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return yt(t),null;case 6:if(e&&t.stateNode!=null)S0(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(_(166));if(n=sr(Io.current),sr(fn.current),wi(t)){if(r=t.stateNode,n=t.memoizedProps,r[sn]=t,(i=r.nodeValue!==n)&&(e=It,e!==null))switch(e.tag){case 3:xi(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&xi(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[sn]=t,t.stateNode=r}return yt(t),null;case 13:if(je(Ye),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(He&&Dt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Uf(),Xr(),t.flags|=98560,i=!1;else if(i=wi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(_(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(_(317));i[sn]=t}else Xr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;yt(t),i=!1}else Jt!==null&&(qu(Jt),Jt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ye.current&1)!==0?ot===0&&(ot=3):Ia())),t.updateQueue!==null&&(t.flags|=4),yt(t),null);case 4:return Hr(),Gu(e,t),e===null&&bo(t.stateNode.containerInfo),yt(t),null;case 10:return xa(t.type._context),yt(t),null;case 17:return At(t.type)&&Xi(),yt(t),null;case 19:if(je(Ye),i=t.memoizedState,i===null)return yt(t),null;if(r=(t.flags&128)!==0,l=i.rendering,l===null)if(r)uo(i,!1);else{if(ot!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=qi(e),l!==null){for(t.flags|=128,uo(i,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Ge(Ye,Ye.current&1|2),t.child}e=e.sibling}i.tail!==null&&Je()>Yr&&(t.flags|=128,r=!0,uo(i,!1),t.lanes=4194304)}else{if(!r)if(e=qi(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),uo(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!He)return yt(t),null}else 2*Je()-i.renderingStartTime>Yr&&n!==1073741824&&(t.flags|=128,r=!0,uo(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(n=i.last,n!==null?n.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Je(),t.sibling=null,n=Ye.current,Ge(Ye,r?n&1|2:n&1),t):(yt(t),null);case 22:case 23:return Da(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Nt&1073741824)!==0&&(yt(t),t.subtreeFlags&6&&(t.flags|=8192)):yt(t),null;case 24:return null;case 25:return null}throw Error(_(156,t.tag))}function Dp(e,t){switch(ha(t),t.tag){case 1:return At(t.type)&&Xi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Hr(),je(Lt),je(wt),Ra(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Pa(t),null;case 13:if(je(Ye),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));Xr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return je(Ye),null;case 4:return Hr(),null;case 10:return xa(t.type._context),null;case 22:case 23:return Da(),null;case 24:return null;default:return null}}var Pi=!1,xt=!1,Ip=typeof WeakSet=="function"?WeakSet:Set,Q=null;function Nr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ze(e,t,r)}else n.current=null}function Xu(e,t,n){try{n()}catch(r){Ze(e,t,r)}}var Lc=!1;function zp(e,t){if(Tu=Bi,e=Mf(),ma(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var l=0,u=-1,a=-1,m=0,S=0,E=e,x=null;t:for(;;){for(var N;E!==n||o!==0&&E.nodeType!==3||(u=l+o),E!==i||r!==0&&E.nodeType!==3||(a=l+r),E.nodeType===3&&(l+=E.nodeValue.length),(N=E.firstChild)!==null;)x=E,E=N;for(;;){if(E===e)break t;if(x===n&&++m===o&&(u=l),x===i&&++S===r&&(a=l),(N=E.nextSibling)!==null)break;E=x,x=E.parentNode}E=N}n=u===-1||a===-1?null:{start:u,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(Cu={focusedElem:e,selectionRange:n},Bi=!1,Q=t;Q!==null;)if(t=Q,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Q=e;else for(;Q!==null;){t=Q;try{var I=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(I!==null){var O=I.memoizedProps,ye=I.memoizedState,d=t.stateNode,f=d.getSnapshotBeforeUpdate(t.elementType===t.type?O:qt(t.type,O),ye);d.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_(163))}}catch(P){Ze(t,t.return,P)}if(e=t.sibling,e!==null){e.return=t.return,Q=e;break}Q=t.return}return I=Lc,Lc=!1,I}function So(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&Xu(t,n,i)}o=o.next}while(o!==r)}}function ml(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ju(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function E0(e){var t=e.alternate;t!==null&&(e.alternate=null,E0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[sn],delete t[No],delete t[Au],delete t[xp],delete t[wp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function P0(e){return e.tag===5||e.tag===3||e.tag===4}function Ac(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||P0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hu(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Gi));else if(r!==4&&(e=e.child,e!==null))for(Hu(e,t,n),e=e.sibling;e!==null;)Hu(e,t,n),e=e.sibling}function $u(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for($u(e,t,n),e=e.sibling;e!==null;)$u(e,t,n),e=e.sibling}var ft=null,Zt=!1;function Ln(e,t,n){for(n=n.child;n!==null;)R0(e,t,n),n=n.sibling}function R0(e,t,n){if(cn&&typeof cn.onCommitFiberUnmount=="function")try{cn.onCommitFiberUnmount(il,n)}catch{}switch(n.tag){case 5:xt||Nr(n,t);case 6:var r=ft,o=Zt;ft=null,Ln(e,t,n),ft=r,Zt=o,ft!==null&&(Zt?(e=ft,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ft.removeChild(n.stateNode));break;case 18:ft!==null&&(Zt?(e=ft,n=n.stateNode,e.nodeType===8?Kl(e.parentNode,n):e.nodeType===1&&Kl(e,n),_o(e)):Kl(ft,n.stateNode));break;case 4:r=ft,o=Zt,ft=n.stateNode.containerInfo,Zt=!0,Ln(e,t,n),ft=r,Zt=o;break;case 0:case 11:case 14:case 15:if(!xt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,l=i.destroy;i=i.tag,l!==void 0&&((i&2)!==0||(i&4)!==0)&&Xu(n,t,l),o=o.next}while(o!==r)}Ln(e,t,n);break;case 1:if(!xt&&(Nr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){Ze(n,t,u)}Ln(e,t,n);break;case 21:Ln(e,t,n);break;case 22:n.mode&1?(xt=(r=xt)||n.memoizedState!==null,Ln(e,t,n),xt=r):Ln(e,t,n);break;default:Ln(e,t,n)}}function bc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Ip),t.forEach(function(r){var o=Hp.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Kt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,l=t,u=l;e:for(;u!==null;){switch(u.tag){case 5:ft=u.stateNode,Zt=!1;break e;case 3:ft=u.stateNode.containerInfo,Zt=!0;break e;case 4:ft=u.stateNode.containerInfo,Zt=!0;break e}u=u.return}if(ft===null)throw Error(_(160));R0(i,l,o),ft=null,Zt=!1;var a=o.alternate;a!==null&&(a.return=null),o.return=null}catch(m){Ze(o,t,m)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)k0(t,e),t=t.sibling}function k0(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Kt(t,e),un(e),r&4){try{So(3,e,e.return),ml(3,e)}catch(O){Ze(e,e.return,O)}try{So(5,e,e.return)}catch(O){Ze(e,e.return,O)}}break;case 1:Kt(t,e),un(e),r&512&&n!==null&&Nr(n,n.return);break;case 5:if(Kt(t,e),un(e),r&512&&n!==null&&Nr(n,n.return),e.flags&32){var o=e.stateNode;try{ko(o,"")}catch(O){Ze(e,e.return,O)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,l=n!==null?n.memoizedProps:i,u=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{u==="input"&&i.type==="radio"&&i.name!=null&&Hc(o,i),gu(u,l);var m=gu(u,i);for(l=0;l<a.length;l+=2){var S=a[l],E=a[l+1];S==="style"?qc(o,E):S==="dangerouslySetInnerHTML"?Qc(o,E):S==="children"?ko(o,E):ea(o,S,E,m)}switch(u){case"input":du(o,i);break;case"textarea":$c(o,i);break;case"select":var x=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var N=i.value;N!=null?Ir(o,!!i.multiple,N,!1):x!==!!i.multiple&&(i.defaultValue!=null?Ir(o,!!i.multiple,i.defaultValue,!0):Ir(o,!!i.multiple,i.multiple?[]:"",!1))}o[No]=i}catch(O){Ze(e,e.return,O)}}break;case 6:if(Kt(t,e),un(e),r&4){if(e.stateNode===null)throw Error(_(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(O){Ze(e,e.return,O)}}break;case 3:if(Kt(t,e),un(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{_o(t.containerInfo)}catch(O){Ze(e,e.return,O)}break;case 4:Kt(t,e),un(e);break;case 13:Kt(t,e),un(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(Fa=Je())),r&4&&bc(e);break;case 22:if(S=n!==null&&n.memoizedState!==null,e.mode&1?(xt=(m=xt)||S,Kt(t,e),xt=m):Kt(t,e),un(e),r&8192){if(m=e.memoizedState!==null,(e.stateNode.isHidden=m)&&!S&&(e.mode&1)!==0)for(Q=e,S=e.child;S!==null;){for(E=Q=S;Q!==null;){switch(x=Q,N=x.child,x.tag){case 0:case 11:case 14:case 15:So(4,x,x.return);break;case 1:Nr(x,x.return);var I=x.stateNode;if(typeof I.componentWillUnmount=="function"){r=x,n=x.return;try{t=r,I.props=t.memoizedProps,I.state=t.memoizedState,I.componentWillUnmount()}catch(O){Ze(r,n,O)}}break;case 5:Nr(x,x.return);break;case 22:if(x.memoizedState!==null){Nc(E);continue}}N!==null?(N.return=x,Q=N):Nc(E)}S=S.sibling}e:for(S=null,E=e;;){if(E.tag===5){if(S===null){S=E;try{o=E.stateNode,m?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(u=E.stateNode,a=E.memoizedProps.style,l=a!=null&&a.hasOwnProperty("display")?a.display:null,u.style.display=Kc("display",l))}catch(O){Ze(e,e.return,O)}}}else if(E.tag===6){if(S===null)try{E.stateNode.nodeValue=m?"":E.memoizedProps}catch(O){Ze(e,e.return,O)}}else if((E.tag!==22&&E.tag!==23||E.memoizedState===null||E===e)&&E.child!==null){E.child.return=E,E=E.child;continue}if(E===e)break e;for(;E.sibling===null;){if(E.return===null||E.return===e)break e;S===E&&(S=null),E=E.return}S===E&&(S=null),E.sibling.return=E.return,E=E.sibling}}break;case 19:Kt(t,e),un(e),r&4&&bc(e);break;case 21:break;default:Kt(t,e),un(e)}}function un(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(P0(n)){var r=n;break e}n=n.return}throw Error(_(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(ko(o,""),r.flags&=-33);var i=Ac(e);$u(e,i,o);break;case 3:case 4:var l=r.stateNode.containerInfo,u=Ac(e);Hu(e,u,l);break;default:throw Error(_(161))}}catch(a){Ze(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Op(e,t,n){Q=e,M0(e,t,n)}function M0(e,t,n){for(var r=(e.mode&1)!==0;Q!==null;){var o=Q,i=o.child;if(o.tag===22&&r){var l=o.memoizedState!==null||Pi;if(!l){var u=o.alternate,a=u!==null&&u.memoizedState!==null||xt;u=Pi;var m=xt;if(Pi=l,(xt=a)&&!m)for(Q=o;Q!==null;)l=Q,a=l.child,l.tag===22&&l.memoizedState!==null?Dc(o):a!==null?(a.return=l,Q=a):Dc(o);for(;i!==null;)Q=i,M0(i,t,n),i=i.sibling;Q=o,Pi=u,xt=m}Fc(e,t,n)}else(o.subtreeFlags&8772)!==0&&i!==null?(i.return=o,Q=i):Fc(e,t,n)}}function Fc(e){for(;Q!==null;){var t=Q;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:xt||ml(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!xt)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:qt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&gc(t,i,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}gc(t,l,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var m=t.alternate;if(m!==null){var S=m.memoizedState;if(S!==null){var E=S.dehydrated;E!==null&&_o(E)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_(163))}xt||t.flags&512&&ju(t)}catch(x){Ze(t,t.return,x)}}if(t===e){Q=null;break}if(n=t.sibling,n!==null){n.return=t.return,Q=n;break}Q=t.return}}function Nc(e){for(;Q!==null;){var t=Q;if(t===e){Q=null;break}var n=t.sibling;if(n!==null){n.return=t.return,Q=n;break}Q=t.return}}function Dc(e){for(;Q!==null;){var t=Q;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ml(4,t)}catch(a){Ze(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(a){Ze(t,o,a)}}var i=t.return;try{ju(t)}catch(a){Ze(t,i,a)}break;case 5:var l=t.return;try{ju(t)}catch(a){Ze(t,l,a)}}}catch(a){Ze(t,t.return,a)}if(t===e){Q=null;break}var u=t.sibling;if(u!==null){u.return=t.return,Q=u;break}Q=t.return}}var Up=Math.ceil,el=kn.ReactCurrentDispatcher,Aa=kn.ReactCurrentOwner,Ht=kn.ReactCurrentBatchConfig,_e=0,at=null,et=null,dt=0,Nt=0,Dr=Yn(0),ot=0,Bo=null,hr=0,pl=0,ba=0,Eo=null,Ct=null,Fa=0,Yr=1/0,vn=null,tl=!1,Yu=null,Wn=null,Ri=!1,In=null,nl=0,Po=0,Qu=null,bi=-1,Fi=0;function Mt(){return(_e&6)!==0?Je():bi!==-1?bi:bi=Je()}function Gn(e){return(e.mode&1)===0?1:(_e&2)!==0&&dt!==0?dt&-dt:Ep.transition!==null?(Fi===0&&(Fi=cf()),Fi):(e=Ie,e!==0||(e=window.event,e=e===void 0?16:gf(e.type)),e)}function tn(e,t,n,r){if(50<Po)throw Po=0,Qu=null,Error(_(185));Vo(e,n,r),((_e&2)===0||e!==at)&&(e===at&&((_e&2)===0&&(pl|=n),ot===4&&Nn(e,dt)),bt(e,r),n===1&&_e===0&&(t.mode&1)===0&&(Yr=Je()+500,cl&&Qn()))}function bt(e,t){var n=e.callbackNode;Rm(e,t);var r=Ui(e,e===at?dt:0);if(r===0)n!==null&&Gs(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Gs(n),t===1)e.tag===0?Sp(Ic.bind(null,e)):If(Ic.bind(null,e)),gp(function(){(_e&6)===0&&Qn()}),n=null;else{switch(ff(r)){case 1:n=ia;break;case 4:n=af;break;case 16:n=Oi;break;case 536870912:n=sf;break;default:n=Oi}n=N0(n,T0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function T0(e,t){if(bi=-1,Fi=0,(_e&6)!==0)throw Error(_(327));var n=e.callbackNode;if(Vr()&&e.callbackNode!==n)return null;var r=Ui(e,e===at?dt:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=rl(e,r);else{t=r;var o=_e;_e|=2;var i=_0();(at!==e||dt!==t)&&(vn=null,Yr=Je()+500,cr(e,t));do try{Wp();break}catch(u){C0(e,u)}while(!0);ya(),el.current=i,_e=o,et!==null?t=0:(at=null,dt=0,t=ot)}if(t!==0){if(t===2&&(o=Eu(e),o!==0&&(r=o,t=Ku(e,o))),t===1)throw n=Bo,cr(e,0),Nn(e,r),bt(e,Je()),n;if(t===6)Nn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Bp(o)&&(t=rl(e,r),t===2&&(i=Eu(e),i!==0&&(r=i,t=Ku(e,i))),t===1))throw n=Bo,cr(e,0),Nn(e,r),bt(e,Je()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(_(345));case 2:lr(e,Ct,vn);break;case 3:if(Nn(e,r),(r&130023424)===r&&(t=Fa+500-Je(),10<t)){if(Ui(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Mt(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Lu(lr.bind(null,e,Ct,vn),t);break}lr(e,Ct,vn);break;case 4:if(Nn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var l=31-en(r);i=1<<l,l=t[l],l>o&&(o=l),r&=~i}if(r=o,r=Je()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Up(r/1960))-r,10<r){e.timeoutHandle=Lu(lr.bind(null,e,Ct,vn),r);break}lr(e,Ct,vn);break;case 5:lr(e,Ct,vn);break;default:throw Error(_(329))}}}return bt(e,Je()),e.callbackNode===n?T0.bind(null,e):null}function Ku(e,t){var n=Eo;return e.current.memoizedState.isDehydrated&&(cr(e,t).flags|=256),e=rl(e,t),e!==2&&(t=Ct,Ct=n,t!==null&&qu(t)),e}function qu(e){Ct===null?Ct=e:Ct.push.apply(Ct,e)}function Bp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!nn(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Nn(e,t){for(t&=~ba,t&=~pl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-en(t),r=1<<n;e[n]=-1,t&=~r}}function Ic(e){if((_e&6)!==0)throw Error(_(327));Vr();var t=Ui(e,0);if((t&1)===0)return bt(e,Je()),null;var n=rl(e,t);if(e.tag!==0&&n===2){var r=Eu(e);r!==0&&(t=r,n=Ku(e,r))}if(n===1)throw n=Bo,cr(e,0),Nn(e,t),bt(e,Je()),n;if(n===6)throw Error(_(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,lr(e,Ct,vn),bt(e,Je()),null}function Na(e,t){var n=_e;_e|=1;try{return e(t)}finally{_e=n,_e===0&&(Yr=Je()+500,cl&&Qn())}}function vr(e){In!==null&&In.tag===0&&(_e&6)===0&&Vr();var t=_e;_e|=1;var n=Ht.transition,r=Ie;try{if(Ht.transition=null,Ie=1,e)return e()}finally{Ie=r,Ht.transition=n,_e=t,(_e&6)===0&&Qn()}}function Da(){Nt=Dr.current,je(Dr)}function cr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,vp(n)),et!==null)for(n=et.return;n!==null;){var r=n;switch(ha(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Xi();break;case 3:Hr(),je(Lt),je(wt),Ra();break;case 5:Pa(r);break;case 4:Hr();break;case 13:je(Ye);break;case 19:je(Ye);break;case 10:xa(r.type._context);break;case 22:case 23:Da()}n=n.return}if(at=e,et=e=Xn(e.current,null),dt=Nt=t,ot=0,Bo=null,ba=pl=hr=0,Ct=Eo=null,ar!==null){for(t=0;t<ar.length;t++)if(n=ar[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var l=i.next;i.next=o,r.next=l}n.pending=r}ar=null}return e}function C0(e,t){do{var n=et;try{if(ya(),_i.current=Ji,Zi){for(var r=Qe.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Zi=!1}if(pr=0,ut=rt=Qe=null,wo=!1,zo=0,Aa.current=null,n===null||n.return===null){ot=1,Bo=t,et=null;break}e:{var i=e,l=n.return,u=n,a=t;if(t=dt,u.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var m=a,S=u,E=S.tag;if((S.mode&1)===0&&(E===0||E===11||E===15)){var x=S.alternate;x?(S.updateQueue=x.updateQueue,S.memoizedState=x.memoizedState,S.lanes=x.lanes):(S.updateQueue=null,S.memoizedState=null)}var N=Pc(l);if(N!==null){N.flags&=-257,Rc(N,l,u,i,t),N.mode&1&&Ec(i,m,t),t=N,a=m;var I=t.updateQueue;if(I===null){var O=new Set;O.add(a),t.updateQueue=O}else I.add(a);break e}else{if((t&1)===0){Ec(i,m,t),Ia();break e}a=Error(_(426))}}else if(He&&u.mode&1){var ye=Pc(l);if(ye!==null){(ye.flags&65536)===0&&(ye.flags|=256),Rc(ye,l,u,i,t),va($r(a,u));break e}}i=a=$r(a,u),ot!==4&&(ot=2),Eo===null?Eo=[i]:Eo.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var d=f0(i,a,t);vc(i,d);break e;case 1:u=a;var f=i.type,p=i.stateNode;if((i.flags&128)===0&&(typeof f.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Wn===null||!Wn.has(p)))){i.flags|=65536,t&=-t,i.lanes|=t;var P=d0(i,u,t);vc(i,P);break e}}i=i.return}while(i!==null)}A0(n)}catch(U){t=U,et===n&&n!==null&&(et=n=n.return);continue}break}while(!0)}function _0(){var e=el.current;return el.current=Ji,e===null?Ji:e}function Ia(){(ot===0||ot===3||ot===2)&&(ot=4),at===null||(hr&268435455)===0&&(pl&268435455)===0||Nn(at,dt)}function rl(e,t){var n=_e;_e|=2;var r=_0();(at!==e||dt!==t)&&(vn=null,cr(e,t));do try{Vp();break}catch(o){C0(e,o)}while(!0);if(ya(),_e=n,el.current=r,et!==null)throw Error(_(261));return at=null,dt=0,ot}function Vp(){for(;et!==null;)L0(et)}function Wp(){for(;et!==null&&!hm();)L0(et)}function L0(e){var t=F0(e.alternate,e,Nt);e.memoizedProps=e.pendingProps,t===null?A0(e):et=t,Aa.current=null}function A0(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Np(n,t,Nt),n!==null){et=n;return}}else{if(n=Dp(n,t),n!==null){n.flags&=32767,et=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ot=6,et=null;return}}if(t=t.sibling,t!==null){et=t;return}et=t=e}while(t!==null);ot===0&&(ot=5)}function lr(e,t,n){var r=Ie,o=Ht.transition;try{Ht.transition=null,Ie=1,Gp(e,t,n,r)}finally{Ht.transition=o,Ie=r}return null}function Gp(e,t,n,r){do Vr();while(In!==null);if((_e&6)!==0)throw Error(_(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(_(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(km(e,i),e===at&&(et=at=null,dt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Ri||(Ri=!0,N0(Oi,function(){return Vr(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=Ht.transition,Ht.transition=null;var l=Ie;Ie=1;var u=_e;_e|=4,Aa.current=null,zp(e,n),k0(n,e),fp(Cu),Bi=!!Tu,Cu=Tu=null,e.current=n,Op(n,e,o),vm(),_e=u,Ie=l,Ht.transition=i}else e.current=n;if(Ri&&(Ri=!1,In=e,nl=o),i=e.pendingLanes,i===0&&(Wn=null),xm(n.stateNode,r),bt(e,Je()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(tl)throw tl=!1,e=Yu,Yu=null,e;return(nl&1)!==0&&e.tag!==0&&Vr(),i=e.pendingLanes,(i&1)!==0?e===Qu?Po++:(Po=0,Qu=e):Po=0,Qn(),null}function Vr(){if(In!==null){var e=ff(nl),t=Ht.transition,n=Ie;try{if(Ht.transition=null,Ie=16>e?16:e,In===null)var r=!1;else{if(e=In,In=null,nl=0,(_e&6)!==0)throw Error(_(331));var o=_e;for(_e|=4,Q=e.current;Q!==null;){var i=Q,l=i.child;if((Q.flags&16)!==0){var u=i.deletions;if(u!==null){for(var a=0;a<u.length;a++){var m=u[a];for(Q=m;Q!==null;){var S=Q;switch(S.tag){case 0:case 11:case 15:So(8,S,i)}var E=S.child;if(E!==null)E.return=S,Q=E;else for(;Q!==null;){S=Q;var x=S.sibling,N=S.return;if(E0(S),S===m){Q=null;break}if(x!==null){x.return=N,Q=x;break}Q=N}}}var I=i.alternate;if(I!==null){var O=I.child;if(O!==null){I.child=null;do{var ye=O.sibling;O.sibling=null,O=ye}while(O!==null)}}Q=i}}if((i.subtreeFlags&2064)!==0&&l!==null)l.return=i,Q=l;else e:for(;Q!==null;){if(i=Q,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:So(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,Q=d;break e}Q=i.return}}var f=e.current;for(Q=f;Q!==null;){l=Q;var p=l.child;if((l.subtreeFlags&2064)!==0&&p!==null)p.return=l,Q=p;else e:for(l=f;Q!==null;){if(u=Q,(u.flags&2048)!==0)try{switch(u.tag){case 0:case 11:case 15:ml(9,u)}}catch(U){Ze(u,u.return,U)}if(u===l){Q=null;break e}var P=u.sibling;if(P!==null){P.return=u.return,Q=P;break e}Q=u.return}}if(_e=o,Qn(),cn&&typeof cn.onPostCommitFiberRoot=="function")try{cn.onPostCommitFiberRoot(il,e)}catch{}r=!0}return r}finally{Ie=n,Ht.transition=t}}return!1}function zc(e,t,n){t=$r(n,t),t=f0(e,t,1),e=Vn(e,t,1),t=Mt(),e!==null&&(Vo(e,1,t),bt(e,t))}function Ze(e,t,n){if(e.tag===3)zc(e,e,n);else for(;t!==null;){if(t.tag===3){zc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Wn===null||!Wn.has(r))){e=$r(n,e),e=d0(t,e,1),t=Vn(t,e,1),e=Mt(),t!==null&&(Vo(t,1,e),bt(t,e));break}}t=t.return}}function Xp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Mt(),e.pingedLanes|=e.suspendedLanes&n,at===e&&(dt&n)===n&&(ot===4||ot===3&&(dt&130023424)===dt&&500>Je()-Fa?cr(e,0):ba|=n),bt(e,t)}function b0(e,t){t===0&&((e.mode&1)===0?t=1:(t=ci,ci<<=1,(ci&130023424)===0&&(ci=4194304)));var n=Mt();e=Pn(e,t),e!==null&&(Vo(e,t,n),bt(e,n))}function jp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),b0(e,n)}function Hp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(_(314))}r!==null&&r.delete(t),b0(e,n)}var F0;F0=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Lt.current)_t=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return _t=!1,Fp(e,t,n);_t=(e.flags&131072)!==0}else _t=!1,He&&(t.flags&1048576)!==0&&zf(t,$i,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ai(e,t),e=t.pendingProps;var o=Gr(t,wt.current);Br(t,n),o=Ma(null,t,r,e,o,n);var i=Ta();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,At(r)?(i=!0,ji(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Sa(t),o.updater=dl,t.stateNode=o,o._reactInternals=t,zu(t,r,e,n),t=Bu(null,t,r,!0,i,n)):(t.tag=0,He&&i&&pa(t),kt(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ai(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Yp(r),e=qt(r,e),o){case 0:t=Uu(null,t,r,e,n);break e;case 1:t=Tc(null,t,r,e,n);break e;case 11:t=kc(null,t,r,e,n);break e;case 14:t=Mc(null,t,r,qt(r.type,e),n);break e}throw Error(_(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:qt(r,o),Uu(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:qt(r,o),Tc(e,t,r,o,n);case 3:e:{if(v0(t),e===null)throw Error(_(387));r=t.pendingProps,i=t.memoizedState,o=i.element,Gf(e,t),Ki(t,r,null,n);var l=t.memoizedState;if(r=l.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=$r(Error(_(423)),t),t=Cc(e,t,r,n,o);break e}else if(r!==o){o=$r(Error(_(424)),t),t=Cc(e,t,r,n,o);break e}else for(Dt=Bn(t.stateNode.containerInfo.firstChild),It=t,He=!0,Jt=null,n=Vf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Xr(),r===o){t=Rn(e,t,n);break e}kt(e,t,r,n)}t=t.child}return t;case 5:return Xf(t),e===null&&Nu(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,l=o.children,_u(r,o)?l=null:i!==null&&_u(r,i)&&(t.flags|=32),h0(e,t),kt(e,t,l,n),t.child;case 6:return e===null&&Nu(t),null;case 13:return g0(e,t,n);case 4:return Ea(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=jr(t,null,r,n):kt(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:qt(r,o),kc(e,t,r,o,n);case 7:return kt(e,t,t.pendingProps,n),t.child;case 8:return kt(e,t,t.pendingProps.children,n),t.child;case 12:return kt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,l=o.value,Ge(Yi,r._currentValue),r._currentValue=l,i!==null)if(nn(i.value,l)){if(i.children===o.children&&!Lt.current){t=Rn(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var u=i.dependencies;if(u!==null){l=i.child;for(var a=u.firstContext;a!==null;){if(a.context===r){if(i.tag===1){a=wn(-1,n&-n),a.tag=2;var m=i.updateQueue;if(m!==null){m=m.shared;var S=m.pending;S===null?a.next=a:(a.next=S.next,S.next=a),m.pending=a}}i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),Du(i.return,n,t),u.lanes|=n;break}a=a.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(_(341));l.lanes|=n,u=l.alternate,u!==null&&(u.lanes|=n),Du(l,n,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}kt(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Br(t,n),o=$t(o),r=r(o),t.flags|=1,kt(e,t,r,n),t.child;case 14:return r=t.type,o=qt(r,t.pendingProps),o=qt(r.type,o),Mc(e,t,r,o,n);case 15:return m0(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:qt(r,o),Ai(e,t),t.tag=1,At(r)?(e=!0,ji(t)):e=!1,Br(t,n),c0(t,r,o),zu(t,r,o,n),Bu(null,t,r,!0,e,n);case 19:return y0(e,t,n);case 22:return p0(e,t,n)}throw Error(_(156,t.tag))};function N0(e,t){return uf(e,t)}function $p(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jt(e,t,n,r){return new $p(e,t,n,r)}function za(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yp(e){if(typeof e=="function")return za(e)?1:0;if(e!=null){if(e=e.$$typeof,e===na)return 11;if(e===ra)return 14}return 2}function Xn(e,t){var n=e.alternate;return n===null?(n=jt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ni(e,t,n,r,o,i){var l=2;if(r=e,typeof e=="function")za(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case kr:return fr(n.children,o,i,t);case ta:l=8,o|=8;break;case uu:return e=jt(12,n,t,o|2),e.elementType=uu,e.lanes=i,e;case au:return e=jt(13,n,t,o),e.elementType=au,e.lanes=i,e;case su:return e=jt(19,n,t,o),e.elementType=su,e.lanes=i,e;case Gc:return hl(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Vc:l=10;break e;case Wc:l=9;break e;case na:l=11;break e;case ra:l=14;break e;case An:l=16,r=null;break e}throw Error(_(130,e==null?e:typeof e,""))}return t=jt(l,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function fr(e,t,n,r){return e=jt(7,e,r,t),e.lanes=n,e}function hl(e,t,n,r){return e=jt(22,e,r,t),e.elementType=Gc,e.lanes=n,e.stateNode={isHidden:!1},e}function ou(e,t,n){return e=jt(6,e,null,t),e.lanes=n,e}function iu(e,t,n){return t=jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Qp(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wl(0),this.expirationTimes=Wl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Oa(e,t,n,r,o,i,l,u,a){return e=new Qp(e,t,n,u,a),t===1?(t=1,i===!0&&(t|=8)):t=0,i=jt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sa(i),e}function Kp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function D0(e){if(!e)return Hn;e=e._reactInternals;e:{if(yr(e)!==e||e.tag!==1)throw Error(_(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(At(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(_(171))}if(e.tag===1){var n=e.type;if(At(n))return Df(e,n,t)}return t}function I0(e,t,n,r,o,i,l,u,a){return e=Oa(n,r,!0,e,o,i,l,u,a),e.context=D0(null),n=e.current,r=Mt(),o=Gn(n),i=wn(r,o),i.callback=t??null,Vn(n,i,o),e.current.lanes=o,Vo(e,o,r),bt(e,r),e}function vl(e,t,n,r){var o=t.current,i=Mt(),l=Gn(o);return n=D0(n),t.context===null?t.context=n:t.pendingContext=n,t=wn(i,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Vn(o,t,l),e!==null&&(tn(e,o,l,i),Ci(e,o,l)),l}function ol(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Oc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ua(e,t){Oc(e,t),(e=e.alternate)&&Oc(e,t)}function qp(){return null}var z0=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ba(e){this._internalRoot=e}gl.prototype.render=Ba.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));vl(e,t,null,null)};gl.prototype.unmount=Ba.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;vr(function(){vl(null,e,null,null)}),t[En]=null}};function gl(e){this._internalRoot=e}gl.prototype.unstable_scheduleHydration=function(e){if(e){var t=pf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Fn.length&&t!==0&&t<Fn[n].priority;n++);Fn.splice(n,0,e),n===0&&vf(e)}};function Va(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function yl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Uc(){}function Zp(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var m=ol(l);i.call(m)}}var l=I0(t,r,e,0,null,!1,!1,"",Uc);return e._reactRootContainer=l,e[En]=l.current,bo(e.nodeType===8?e.parentNode:e),vr(),l}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var u=r;r=function(){var m=ol(a);u.call(m)}}var a=Oa(e,0,!1,null,null,!1,!1,"",Uc);return e._reactRootContainer=a,e[En]=a.current,bo(e.nodeType===8?e.parentNode:e),vr(function(){vl(t,a,n,r)}),a}function xl(e,t,n,r,o){var i=n._reactRootContainer;if(i){var l=i;if(typeof o=="function"){var u=o;o=function(){var a=ol(l);u.call(a)}}vl(t,l,e,o)}else l=Zp(n,t,e,o,r);return ol(l)}df=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=mo(t.pendingLanes);n!==0&&(la(t,n|1),bt(t,Je()),(_e&6)===0&&(Yr=Je()+500,Qn()))}break;case 13:vr(function(){var r=Pn(e,1);if(r!==null){var o=Mt();tn(r,e,1,o)}}),Ua(e,1)}};ua=function(e){if(e.tag===13){var t=Pn(e,134217728);if(t!==null){var n=Mt();tn(t,e,134217728,n)}Ua(e,134217728)}};mf=function(e){if(e.tag===13){var t=Gn(e),n=Pn(e,t);if(n!==null){var r=Mt();tn(n,e,t,r)}Ua(e,t)}};pf=function(){return Ie};hf=function(e,t){var n=Ie;try{return Ie=e,t()}finally{Ie=n}};xu=function(e,t,n){switch(t){case"input":if(du(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=sl(r);if(!o)throw Error(_(90));jc(r),du(r,o)}}}break;case"textarea":$c(e,n);break;case"select":t=n.value,t!=null&&Ir(e,!!n.multiple,t,!1)}};ef=Na;tf=vr;var Jp={usingClientEntryPoint:!1,Events:[Go,_r,sl,Zc,Jc,Na]},ao={findFiberByHostInstance:ur,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},e1={bundleType:ao.bundleType,version:ao.version,rendererPackageName:ao.rendererPackageName,rendererConfig:ao.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:kn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=of(e),e===null?null:e.stateNode},findFiberByHostInstance:ao.findFiberByHostInstance||qp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(so=__REACT_DEVTOOLS_GLOBAL_HOOK__,!so.isDisabled&&so.supportsFiber))try{il=so.inject(e1),cn=so}catch{}var so;Ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jp;Ut.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Va(t))throw Error(_(200));return Kp(e,t,null,n)};Ut.createRoot=function(e,t){if(!Va(e))throw Error(_(299));var n=!1,r="",o=z0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Oa(e,1,!1,null,null,n,!1,r,o),e[En]=t.current,bo(e.nodeType===8?e.parentNode:e),new Ba(t)};Ut.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=of(t),e=e===null?null:e.stateNode,e};Ut.flushSync=function(e){return vr(e)};Ut.hydrate=function(e,t,n){if(!yl(t))throw Error(_(200));return xl(null,e,t,!0,n)};Ut.hydrateRoot=function(e,t,n){if(!Va(e))throw Error(_(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",l=z0;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=I0(t,null,e,1,n??null,o,!1,i,l),e[En]=t.current,bo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new gl(t)};Ut.render=function(e,t,n){if(!yl(t))throw Error(_(200));return xl(null,e,t,!1,n)};Ut.unmountComponentAtNode=function(e){if(!yl(e))throw Error(_(40));return e._reactRootContainer?(vr(function(){xl(null,null,e,!1,function(){e._reactRootContainer=null,e[En]=null})}),!0):!1};Ut.unstable_batchedUpdates=Na;Ut.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!yl(n))throw Error(_(200));if(e==null||e._reactInternals===void 0)throw Error(_(38));return xl(e,t,n,!1,r)};Ut.version="18.3.1-next-f1338f8080-20240426"});var V0=hn((ch,B0)=>{"use strict";function U0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(U0)}catch(e){console.error(e)}}U0(),B0.exports=O0()});var G0=hn(Wa=>{"use strict";var W0=V0();Wa.createRoot=W0.createRoot,Wa.hydrateRoot=W0.hydrateRoot;var fh});var j0=hn(wl=>{"use strict";var t1=Vt(),n1=Symbol.for("react.element"),r1=Symbol.for("react.fragment"),o1=Object.prototype.hasOwnProperty,i1=t1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l1={key:!0,ref:!0,__self:!0,__source:!0};function X0(e,t,n){var r,o={},i=null,l=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)o1.call(t,r)&&!l1.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:n1,type:e,key:i,ref:l,props:o,_owner:i1.current}}wl.Fragment=r1;wl.jsx=X0;wl.jsxs=X0});var pt=hn((vh,H0)=>{"use strict";H0.exports=j0()});var rh={};Id(rh,{clear:()=>nh,show:()=>th,showIn:()=>eh});var os=Ve(Vt()),is=Ve(G0());var dn=Ve(Vt(),1);var Xa=Ve(pt(),1),u1=24e5,Sl=4,$0={"top-left":{anchor:[0,-.2],dir:[0,1]},"top-center":{anchor:[.5,-.2],dir:[0,1]},"top-right":{anchor:[1,-.2],dir:[0,1]},left:{anchor:[-.2,.5],dir:[1,0]},right:{anchor:[1.2,.5],dir:[-1,0]},"bottom-left":{anchor:[0,1.2],dir:[0,-1]},"bottom-center":{anchor:[.5,1.2],dir:[0,-1]},"bottom-right":{anchor:[1,1.2],dir:[0,-1]}},a1=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,s1=`#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uScale;
uniform float uTime;
uniform vec2 uSource;
uniform vec2 uAim;
uniform float uReach;
uniform vec3 uColor;
uniform float uSpread;
uniform float uLength;
uniform float uFade;
uniform float uSaturation;
uniform float uPulsating;
uniform float uNoise;
uniform float uDistortion;
uniform float uDensity;
uniform float uSharpness;
uniform float uGlow;
uniform float uHaze;
uniform float uAtmosphere;
uniform float uIntensity;
uniform vec4 uShadow;
uniform vec4 uPulses[${Sl}];
uniform vec2 uIntro;
uniform float uLight;
uniform float uOpacity;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), w.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), w.x), w.y);
}

float shape(float strength, float width) {
  float edge = max(mix(0.5, 0.08, uSharpness), width);
  return mix(strength, smoothstep(0.62 - edge, 0.62 + edge, strength), uSharpness);
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) / uScale;
  vec2 delta = coord - uSource;
  float distance = length(delta);
  vec2 dir = delta / max(distance, 1e-4);
  float cosAngle = dot(dir, uAim);
  float angle = cosAngle + uDistortion * sin(uTime * 2.0 + distance * 0.02) * 0.2;
  float slope = fwidth(angle);
  float depth = distance / uReach;

  float source = exp(-depth * depth * 9.0) * 0.9 + exp(-depth * 3.2) * 0.25;
  float glowLight = uGlow * source * smoothstep(-0.2, 0.6, cosAngle);
  float spread = pow(max(angle, 0.0), 1.0 / uSpread);
  float lengthFalloff = clamp(1.0 - distance / (uReach * uLength), 0.0, 1.0);
  float fadeFalloff = clamp(1.0 - distance / (uReach * uFade), 0.5, 1.0);
  float envelope = spread * lengthFalloff * fadeFalloff;
  float reveal = uIntensity * uIntro.y * (1.0 - smoothstep(uIntro.x - 0.35, uIntro.x, depth));
  if ((envelope * 1.6 + glowLight) * reveal < 0.0015) {
    fragColor = vec4(0.0);
    return;
  }

  float phaseA = angle * 36.2214 * uDensity + uTime * 1.5;
  float phaseB = -angle * 21.11349 * uDensity + uTime * 1.5;
  float phaseC = angle * 22.3991 * uDensity + uTime * 1.1;
  float phaseD = -angle * 18.0234 * uDensity + uTime * 1.1;
  float strengthA = clamp(0.75 + 0.15 * sin(phaseA) + 0.2 * cos(phaseB), 0.0, 1.0);
  float strengthB = clamp(0.75 + 0.15 * sin(phaseC) + 0.2 * cos(phaseD), 0.0, 1.0);
  float widthA = abs(0.15 * 36.2214 * cos(phaseA) + 0.2 * 21.11349 * sin(phaseB)) * uDensity * slope;
  float widthB = abs(0.15 * 22.3991 * cos(phaseC) + 0.2 * 18.0234 * sin(phaseD)) * uDensity * slope;
  float pulseA = uPulsating > 0.5 ? 0.8 + 0.2 * sin(uTime * 4.5) : 1.0;
  float pulseB = uPulsating > 0.5 ? 0.8 + 0.2 * sin(uTime * 3.3) : 1.0;
  float rayLight = envelope * (0.5 * shape(strengthA, widthA) * pulseA + 0.4 * shape(strengthB, widthB) * pulseB);

  if (uHaze > 0.0) {
    float around = atan(uAim.x * dir.y - uAim.y * dir.x, cosAngle);
    vec2 drift = vec2(around * 2.2 + uTime * 0.035, depth * 2.6 - uTime * 0.11);
    float fog = 0.65 * valueNoise(drift * vec2(3.0, 1.0)) + 0.35 * valueNoise(drift * vec2(7.0, 2.3) + 4.1);
    rayLight *= mix(1.0, 0.25 + 1.2 * fog, uHaze);
  }

  if (uShadow.z > 0.0) {
    vec2 toCursor = uShadow.xy - uSource;
    float cursorDistance = length(toCursor);
    float along = dot(delta, toCursor) / max(cursorDistance * cursorDistance, 1e-4);
    float side = abs(delta.x * toCursor.y - delta.y * toCursor.x) / max(cursorDistance, 1e-4);
    float trail = max(along - 1.0, 0.0);
    float width = uShadow.w * along + 0.22 * trail * cursorDistance;
    float behind = smoothstep(0.97, 1.25, along) * exp(-trail * 1.1);
    float shade = (1.0 - smoothstep(width * 0.3, width * 1.6, side)) * behind;
    rayLight *= 1.0 - uShadow.z * 0.62 * shade;
  }

  float boost = 0.0;
  for (int i = 0; i < ${Sl}; i++) {
    vec4 wave = uPulses[i];
    if (wave.z <= 0.0) continue;
    float x = (depth - wave.x) / wave.y;
    boost += wave.z * exp(-x * x);
  }
  float light = (rayLight * (1.0 + boost) + glowLight) * reveal;

  if (uNoise > 0.0) {
    float n = fract(sin(dot(coord * 0.02 + uTime * 0.1, vec2(12.9898, 78.233))) * 43758.5453123);
    light *= 1.0 - uNoise + uNoise * n;
  }

  float near = clamp(1.2 - distance / (uResolution.y / uScale), 0.0, 1.0);
  vec3 tint = mix(vec3(0.9), vec3(0.1, 0.3, 0.5) + near * vec3(0.8, 0.6, 0.5), uAtmosphere);
  float gray = dot(tint, vec3(0.299, 0.587, 0.114));
  vec3 hue = max(mix(vec3(gray), tint, uSaturation), 0.0) * uColor;

  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  if (uLight > 0.5) {
    vec3 color = hue * light;
    float energy = max(color.r, max(color.g, color.b));
    vec3 tone = clamp(1.0 - (1.0 - hue / max(max(hue.r, max(hue.g, hue.b)), 1e-4)) * 1.8, 0.0, 1.0);
    float warm = clamp((min(tone.r, tone.g) - tone.b) * 2.0, 0.0, 1.0);
    vec3 ink = tone * (mix(0.66, 0.94, warm) - 0.1 * smoothstep(0.4, 1.2, energy));
    float density = clamp(0.82 * (1.0 - exp(-1.5 * energy * energy)) * uOpacity + grain, 0.0, 1.0);
    fragColor = vec4(ink * density, density);
    return;
  }
  float level = light < 0.75 ? light : 0.75 + 0.25 * (1.0 - exp(-(light - 0.75) / 0.25));
  float top = max(hue.r, max(hue.g, hue.b));
  hue = mix(hue, vec3(top), smoothstep(0.8, 1.0, level) * 0.45);
  vec3 shown = clamp(hue * level, 0.0, 1.0) * level;
  fragColor = vec4(clamp(shown + grain, 0.0, level) * uOpacity, level * uOpacity);
}`,Bt=(e,t,n)=>Math.min(n,Math.max(t,e)),c1=e=>{let t=String(e||"").trim(),n=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);if(n){let o=n[1].length===3?n[1].replace(/./g,i=>i+i):n[1];return[0,2,4].map(i=>parseInt(o.slice(i,i+2),16)/255)}let r=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(t);return r?[r[1],r[2],r[3]].map(o=>Bt(parseFloat(o)/255,0,1)):null},Y0=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(e.getShaderInfoLog(r)),e.deleteShader(r),null)):null},f1=e=>{let t=Y0(e,e.VERTEX_SHADER,a1),n=Y0(e,e.FRAGMENT_SHADER,s1),r=t&&n?e.createProgram():null;if(!t||!n||!r)return t&&e.deleteShader(t),n&&e.deleteShader(n),null;if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS))return console.error(e.getProgramInfoLog(r)),e.deleteProgram(r),null;let o={},i=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let l=0;l<i;l++){let u=e.getActiveUniform(r,l);u&&(o[u.name.replace(/\[0\]$/,"")]=e.getUniformLocation(r,u.name))}return{program:r,uniforms:o}},Ga=e=>{let t=Bt(e,0,1);return t*t*t*(t*(t*6-15)+10)},d1=({raysOrigin:e="top-center",raysColor:t="#ffffff",raysSpeed:n=1,lightSpread:r=.5,rayLength:o=3,rayDensity:i=1,tilt:l=0,raySharpness:u=.35,glow:a=.6,haze:m=.25,atmosphere:S=1,intensity:E=1,pulsating:x=!1,fadeDistance:N=1,saturation:I=1,followMouse:O=!0,mouseInfluence:ye=.1,cursorShadow:d=!0,clickPulse:f=!0,noiseAmount:p=0,distortion:P=0,intro:U=!0,lightMode:W=!1,opacity:V=1,maxDevicePixelRatio:B=2,className:fe="",style:G})=>{let L=(0,dn.useRef)(null),T=(0,dn.useRef)(null),c=(0,dn.useRef)(null),[ie,h]=(0,dn.useState)(0),Me={origin:$0[e]||$0["top-center"],color:c1(t)||[1,1,1],speed:Math.max(0,n),spread:Math.max(.001,r),length:Math.max(.01,o),density:Bt(i,.1,6),tilt:Bt(l,-90,90)*Math.PI/180,sharpness:Bt(u,0,1),glow:Math.max(0,a),haze:Bt(m,0,1),atmosphere:Bt(S,0,1),intensity:Math.max(0,E),pulsating:x,fade:Math.max(.01,N),saturation:Math.max(0,I),follow:O,influence:Bt(ye,0,1),cursorShadow:d,clickPulse:f,noise:Bt(p,0,1),distortion:P,intro:U,light:W,opacity:Bt(V,0,1),maxRatio:Bt(B,.5,3)},Te=(0,dn.useRef)(Me);return Te.current=Me,(0,dn.useEffect)(()=>{c.current?.()}),(0,dn.useEffect)(()=>{let q=L.current,b=T.current;if(!q||!b)return;let s=b.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),Z=s?f1(s):null;if(!s||!Z)return;let F=window.matchMedia("(prefers-reduced-motion: reduce)").matches,$=s.createVertexArray(),z={width:1,height:1,ratio:1},ue={x:.5,y:.5,inside:!1,seen:!1},ve={x:.5,y:.5},D={x:.5,y:.5,presence:0},oe=[],v=new Float32Array(Sl*4),H=0,k=Te.current.intro&&!F&&ie===0?0:1,ae=0,Se=0,he=!0,Le=document.visibilityState!=="hidden",ze=!1,be=!1,le=()=>{let y=Te.current,w=q.getBoundingClientRect(),J=Math.max(1,w.width),xe=Math.max(1,w.height),Ne=y.density*(.35+.65*y.sharpness),X=Math.max(Bt(.35+.3*Ne,.5,2),y.noise>0?1:0),ne=Math.min(window.devicePixelRatio||1,y.maxRatio,X,Math.sqrt(u1/(J*xe))),de=Math.max(1,Math.round(J*ne)),ce=Math.max(1,Math.round(xe*ne));(b.width!==de||b.height!==ce)&&(b.width=de,b.height=ce),z.width=J,z.height=xe,z.ratio=de/J},se=()=>{be=!0,ge()},pe=y=>{if(ae=0,be&&(be=!1,le()),ze)return;let w=Te.current,J=Bt((y-Se)/1e3||0,0,.05);Se=Math.max(Se,y),H+=J*w.speed*(F?.35:1),k<1&&(k=Math.min(1,k+J/1.8));let xe=1-Math.exp(-J/.2),Ne=w.follow&&ue.seen?ue.x:.5,X=w.follow&&ue.seen?ue.y:.5;ve.x+=(Ne-ve.x)*xe,ve.y+=(X-ve.y)*xe;let ne=1-Math.exp(-J/.08);D.x+=(ue.x-D.x)*ne,D.y+=(ue.y-D.y)*ne;let de=ue.inside&&w.cursorShadow&&!F;D.presence+=((de?1:0)-D.presence)*(1-Math.exp(-J/(de?.25:.5)));for(let nt=oe.length-1;nt>=0;nt--)oe[nt].age+=J,oe[nt].age>=2&&oe.splice(nt,1);v.fill(0),oe.forEach((nt,qe)=>{let $e=nt.age;v[qe*4]=.05+$e*1.05,v[qe*4+1]=.14+$e*.14,v[qe*4+2]=.9*Ga($e/.15)*(1-Ga($e/2))});let ce=z.width,Oe=z.height,Be=w.origin.anchor[0]*ce,St=w.origin.anchor[1]*Oe,R=Math.cos(w.tilt),re=Math.sin(w.tilt),me=w.origin.dir[0]*R-w.origin.dir[1]*re,ke=w.origin.dir[0]*re+w.origin.dir[1]*R;if(w.follow&&w.influence>0){let nt=ve.x*ce-Be,qe=ve.y*Oe-St,$e=Math.hypot(nt,qe)||1,Tn=me+(nt/$e-me)*w.influence,rr=ke+(qe/$e-ke)*w.influence,Ue=Math.hypot(Tn,rr)||1;me=Tn/Ue,ke=rr/Ue}let tt=1-Math.pow(1-k,3);s.viewport(0,0,b.width,b.height),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.useProgram(Z.program),s.bindVertexArray($);let Ee=Z.uniforms;s.uniform2f(Ee.uResolution,b.width,b.height),s.uniform1f(Ee.uScale,z.ratio),s.uniform1f(Ee.uTime,H),s.uniform2f(Ee.uSource,Be,St),s.uniform2f(Ee.uAim,me,ke),s.uniform1f(Ee.uReach,Math.max(ce,Oe)),s.uniform3f(Ee.uColor,w.color[0],w.color[1],w.color[2]),s.uniform1f(Ee.uSpread,w.spread),s.uniform1f(Ee.uLength,w.length),s.uniform1f(Ee.uFade,w.fade),s.uniform1f(Ee.uSaturation,w.saturation),s.uniform1f(Ee.uPulsating,w.pulsating?1:0),s.uniform1f(Ee.uNoise,w.noise),s.uniform1f(Ee.uDistortion,w.distortion),s.uniform1f(Ee.uDensity,w.density),s.uniform1f(Ee.uSharpness,w.sharpness),s.uniform1f(Ee.uGlow,w.glow),s.uniform1f(Ee.uHaze,w.haze),s.uniform1f(Ee.uAtmosphere,w.atmosphere),s.uniform1f(Ee.uIntensity,w.intensity),s.uniform4f(Ee.uShadow,D.x*ce,D.y*Oe,D.presence,16),s.uniform4fv(Ee.uPulses,v),s.uniform2f(Ee.uIntro,tt*2.6,Ga(k/.5)),s.uniform1f(Ee.uLight,w.light?1:0),s.uniform1f(Ee.uOpacity,w.opacity),s.drawArrays(s.TRIANGLES,0,3);let Et=Math.abs(ve.x-Ne)>1e-4||Math.abs(ve.y-X)>1e-4||D.presence>.001&&Math.abs(D.x-ue.x)+Math.abs(D.y-ue.y)>1e-4||Math.abs((de?1:0)-D.presence)>.001||oe.length>0;(w.speed>0||k<1||Et)&&he&&Le&&(ae=requestAnimationFrame(pe))},ge=()=>{ae||ze||!he||!Le||(Se=performance.now(),ae=requestAnimationFrame(pe))};c.current=()=>{se(),ge()};let K=y=>{let w=q.getBoundingClientRect();return{x:(y.clientX-w.left)/Math.max(1,w.width),y:(y.clientY-w.top)/Math.max(1,w.height),inside:y.clientX>=w.left&&y.clientX<=w.right&&y.clientY>=w.top&&y.clientY<=w.bottom}},ee=y=>{let w=K(y);!ue.inside&&w.inside&&(D.x=w.x,D.y=w.y),ue.x=w.x,ue.y=w.y,ue.inside=w.inside,ue.seen=!0,ge()},C=y=>{let w=Te.current;!K(y).inside||!w.clickPulse||F||(oe.push({age:0}),oe.length>Sl&&oe.shift(),ge())},g=()=>{ue.inside=!1,ge()},Y=y=>{y.pointerType!=="mouse"&&g()};window.addEventListener("pointermove",ee,{passive:!0}),window.addEventListener("pointerdown",C,{passive:!0}),window.addEventListener("pointerup",Y,{passive:!0}),window.addEventListener("pointercancel",Y,{passive:!0}),document.documentElement.addEventListener("pointerleave",g);let Re=y=>{y.preventDefault(),ze=!0,cancelAnimationFrame(ae),ae=0},A=()=>h(y=>y+1);b.addEventListener("webglcontextlost",Re),b.addEventListener("webglcontextrestored",A);let j=new ResizeObserver(()=>{se(),ge()});j.observe(q);let te=new IntersectionObserver(y=>{he=y.some(w=>w.isIntersecting),ge()});te.observe(q);let M=()=>{Le=document.visibilityState!=="hidden",ge()};return document.addEventListener("visibilitychange",M),se(),ge(),()=>{cancelAnimationFrame(ae),c.current=null,j.disconnect(),te.disconnect(),window.removeEventListener("pointermove",ee),window.removeEventListener("pointerdown",C),window.removeEventListener("pointerup",Y),window.removeEventListener("pointercancel",Y),document.documentElement.removeEventListener("pointerleave",g),document.removeEventListener("visibilitychange",M),b.removeEventListener("webglcontextlost",Re),b.removeEventListener("webglcontextrestored",A),s.isContextLost()||(s.deleteVertexArray($),s.deleteProgram(Z.program))}},[ie]),(0,Xa.jsx)("div",{ref:L,className:`light-rays${fe?` ${fe}`:""}`,style:G,children:(0,Xa.jsx)("canvas",{ref:T,className:"light-rays__canvas","aria-hidden":"true"})})},Q0=d1;var xr=Ve(Vt(),1);var ed=Ve(pt(),1),Z0=4,Kn=4,K0=.11,ja=1.3,m1=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,p1=`#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uPhase;
uniform vec3 uColor;
uniform float uIntensity;
uniform float uSize;
uniform float uThickness;
uniform float uGlow;
uniform float uFlicker;
uniform float uBranches;
uniform float uXOffset;
uniform float uAngle;
uniform float uSpread;
uniform int uBolts;
uniform vec4 uPointer;
uniform vec4 uStrikes[${Kn}];
uniform vec4 uStrikeInfo[${Kn}];
uniform float uFlash;
uniform float uIntro;
uniform float uLight;
uniform float uFade;
uniform float uOpacity;

out vec4 outColor;

const float TAU = 6.28318530718;
const float PERIOD = 8.0;
const float WARP = 2.1;

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float gnoise(vec2 p, float period) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(mod(i, period)), f);
  float b = dot(hash22(mod(i + vec2(1.0, 0.0), period)), f - vec2(1.0, 0.0));
  float c = dot(hash22(mod(i + vec2(0.0, 1.0), period)), f - vec2(0.0, 1.0));
  float d = dot(hash22(mod(i + vec2(1.0, 1.0), period)), f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  float period = PERIOD;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    value += amplitude * gnoise(p, period);
    p = p * 2.0 + vec2(17.0, 31.0);
    period *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

float warpField(vec2 q, float base, float reach, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  float period = PERIOD;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    float weight = 1.0;
    if (i >= 3) {
      float estimate = abs(base + value * WARP);
      weight = 1.0 - smoothstep(reach * 0.6, reach, estimate);
      if (weight <= 0.0) break;
      reach *= 0.62;
    }
    value += amplitude * gnoise(q, period) * weight;
    q = q * 2.0 + vec2(17.0, 31.0);
    period *= 2.0;
    amplitude *= 0.5;
  }
  return value * WARP;
}

float flicker(float seed) {
  float steady = 0.82 + 0.18 * sin(TAU * (uPhase * 13.0 + seed)) * sin(TAU * (uPhase * 7.0 + seed * 1.7));
  float burst = 0.0;
  for (int j = 0; j < 3; j++) {
    float at = hash11(seed * 17.0 + float(j) * 5.3);
    float since = fract(uPhase - at) * 10.0;
    burst += exp(-since * 7.0) * (0.75 + 0.45 * sin(since * 70.0));
  }
  return mix(1.0, steady + burst * 0.9, uFlicker);
}

float glow(float d, float width) {
  float reach = d / (width * 3.5);
  return width / (d + width * 0.08) / (1.0 + reach * reach);
}

vec2 gDrift;
float gWidth;
float gCore;
float gPixel;

vec3 bolt(
  vec2 p,
  vec2 offset,
  float seed,
  float pinned,
  float front,
  float strength,
  float branches,
  float blink,
  float branchGain,
  vec2 range,
  float heat,
  int octaves
) {
  vec2 q = p * uSize + gDrift + offset;
  float pin = pinned > 0.5 ? fbm(gDrift + offset, octaves) * WARP : 0.0;
  float warp = warpField(q, p.x - pin, 1.3 * max(1.0, uGlow), octaves) - pin;
  float crackle = heat > 0.001 ? heat * 0.012 * gnoise(q * 9.0 + vec2(41.0, 7.0), PERIOD * 9.0) : 0.0;
  float x = p.x + warp + crackle;
  float d = length(vec2(x, max(front - p.y, 0.0)));
  float energy = glow(d, gWidth * (1.0 + heat * 0.6)) * strength;
  float core = (1.0 - smoothstep(gCore - gPixel, gCore + gPixel, d)) * min(strength, 1.6);
  float line = glow(d, gWidth * 0.55) * strength;

  for (int k = 0; k < 6; k++) {
    float order = float(k) + 0.5;
    if (order > branches + heat * 2.0) break;
    float h = seed * 31.0 + float(k) * 13.7;
    float start = mix(range.x, range.y, hash11(h));
    float span = mix(0.22, 0.7, hash11(h + 3.0));
    if (pinned > 0.5) span = min(span, max(start - 0.04, 0.06));
    float along = (start - p.y) / span;
    if (along <= 0.0 || along >= 1.0) continue;
    float side = hash11(h + 1.0) > 0.5 ? 1.0 : -1.0;
    float slope = mix(0.35, 1.15, hash11(h + 2.0));
    float offset = x - side * slope * (start - p.y);
    if (abs(offset) - 0.12 * along > gWidth * 13.0) continue;
    float gain = branchGain;
    if (blink > 0.5) {
      float window = fract(uPhase * 3.0 + hash11(h + 4.0));
      float shown = smoothstep(0.0, 0.03, window) * (1.0 - smoothstep(0.3, 0.42, window));
      gain *= max(shown, heat * 0.8);
      if (gain <= 0.001) continue;
      gain *= flicker(seed + order);
    }
    if (gain <= 0.001) continue;
    vec2 jq = q * 3.0 + vec2(order * 11.0, order * 5.0);
    float jag = (gnoise(jq, PERIOD * 3.0) * 0.12 + gnoise(jq * 3.0 + vec2(5.0, 9.0), PERIOD * 9.0) * 0.035) * along;
    float bd = abs(offset - jag);
    float taper = pow(1.0 - along, 1.6) * smoothstep(0.0, 0.2, along) * smoothstep(front, front + 0.08, p.y);
    energy += glow(bd, gWidth * 0.4) * taper * gain;
    line += glow(bd, gWidth * 0.2) * taper * gain;
    core += (1.0 - smoothstep(gCore * 0.6 - gPixel, gCore * 0.6 + gPixel, bd)) * taper * min(gain, 1.0) * 0.8;
  }
  return vec3(energy, core, line);
}

void main() {
  vec2 uv = (2.0 * gl_FragCoord.xy - uResolution) / uResolution.y;
  gPixel = 2.0 / uResolution.y;
  gDrift = vec2(PERIOD) * uPhase;
  gWidth = 0.07 * uGlow;
  gCore = 0.0032 * uThickness;
  float ca = cos(uAngle);
  float sa = sin(uAngle);
  mat2 turn = mat2(ca, -sa, sa, ca);
  vec2 local = turn * uv;
  vec2 pointer = turn * uPointer.xy;
  vec2 toPointer = uv - uPointer.xy;
  float heat = uPointer.z * exp(-dot(toPointer, toPointer) / 0.09);
  int octaves = uResolution.y > 1400.0 ? 8 : 7;

  float energy = 0.0;
  float core = 0.0;
  float line = 0.0;

  for (int b = 0; b < ${Z0}; b++) {
    if (b >= uBolts) break;
    float seed = float(b) * 7.13 + 0.37;
    float lane = uXOffset + (float(b) - 0.5 * float(uBolts - 1)) * uSpread;
    vec2 p = local - vec2(lane, 0.0);
    float near = exp(-pow(pointer.x - lane, 2.0) / 0.5);
    float lean = uPointer.z * uPointer.w * near * exp(-pow(p.y - pointer.y, 2.0) / 0.14);
    p.x -= lean * clamp(pointer.x - lane, -0.45, 0.45) * 0.55;
    float reveal = uIntro >= 1.0 ? 1.0 : smoothstep(0.0, 0.08, uv.y - (1.1 - 2.4 * uIntro));
    float strength = flicker(seed) * reveal * (1.0 + heat * 1.4) * (1.0 + uFlash);
    vec3 hit = bolt(
      p,
      vec2(float(b) * 3.0, float(b) * 5.0),
      seed,
      0.0,
      -1000.0,
      strength,
      uBranches * 6.0,
      1.0,
      reveal,
      vec2(-0.75, 0.9),
      heat,
      octaves
    );
    energy += hit.x;
    core += hit.y;
    line += hit.z;
  }

  for (int j = 0; j < ${Kn}; j++) {
    vec4 strike = uStrikes[j];
    if (strike.w <= 0.001) continue;
    vec4 info = uStrikeInfo[j];
    vec2 p = local - turn * strike.xy;
    if (p.y < strike.z - 1.6) continue;
    vec3 hit = bolt(
      p,
      vec2(info.x * 0.731, info.x * 1.377),
      info.x,
      1.0,
      strike.z,
      strike.w,
      uBranches * 6.0,
      0.0,
      strike.w,
      vec2(0.12, info.y),
      heat,
      octaves
    );
    energy += hit.x + info.z * strike.w * glow(length(p), gWidth * 0.5) * 0.12;
    core += hit.y;
    line += hit.z;
  }

  float e = energy * uIntensity * 0.6;
  float hot = clamp(core + smoothstep(6.0, 20.0, e) * 0.55, 0.0, 1.0);
  vec2 edge = min(gl_FragCoord.xy, uResolution - gl_FragCoord.xy) / (uResolution.y * max(uFade, 0.0001) * 0.5);
  float fade = uFade > 0.0 ? smoothstep(0.0, 1.0, edge.x) * smoothstep(0.0, 1.0, edge.y) : 1.0;

  vec3 rgb;
  float alpha;
  if (uLight > 0.5) {
    float stroke = smoothstep(1.0, 3.6, line * uIntensity);
    float halo = 1.0 - exp(-e * 0.35);
    vec3 ink = uColor * 0.82;
    alpha = clamp(stroke + halo * 0.15, 0.0, 1.0);
    rgb = mix(ink, vec3(1.0), hot * 0.85) * alpha;
  } else {
    vec3 lit = 1.0 - exp(-uColor * e * 0.9);
    rgb = mix(lit, vec3(1.0), hot);
    alpha = clamp(max(rgb.r, max(rgb.g, rgb.b)), 0.0, 1.0);
  }
  float keep = fade * uOpacity;
  outColor = vec4(rgb * keep, alpha * keep);
}
`,h1=e=>{let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e).trim());if(!t)return[.5,.6,1];let n=t[1].length===3?t[1].replace(/./g,r=>r+r):t[1];return[0,2,4].map(r=>parseInt(n.slice(r,r+2),16)/255)},v1=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)},q0=(e,t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},g1=["uResolution","uPhase","uColor","uIntensity","uSize","uThickness","uGlow","uFlicker","uBranches","uXOffset","uAngle","uSpread","uBolts","uPointer","uStrikes","uStrikeInfo","uFlash","uIntro","uLight","uFade","uOpacity"],y1=({color:e="#4d6bff",bolts:t=1,spread:n=.6,branches:r=.5,xOffset:o=0,angle:i=0,size:l=1,thickness:u=1,glow:a=1,intensity:m=1,speed:S=1,flicker:E=.6,mouseInteraction:x=!0,mouseStrength:N=1,clickStrike:I=!0,intro:O=!0,fade:ye=0,opacity:d=1,lightMode:f=!1,paused:p=!1,dpr:P,className:U="",style:W})=>{let V=(0,xr.useRef)(null),B=(0,xr.useRef)(null),fe={color:e,bolts:t,spread:n,branches:r,xOffset:o,angle:i,size:l,thickness:u,glow:a,intensity:m,speed:S,flicker:E,mouseInteraction:x,mouseStrength:N,clickStrike:I,intro:O,fade:ye,opacity:d,lightMode:f,paused:p,dpr:P},G=(0,xr.useRef)(fe);return G.current=fe,(0,xr.useEffect)(()=>{let L=V.current;if(!L)return;let T=L.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!T)return;let c=T.createProgram();if(T.attachShader(c,q0(T,T.VERTEX_SHADER,m1)),T.attachShader(c,q0(T,T.FRAGMENT_SHADER,p1)),T.linkProgram(c),!T.getProgramParameter(c,T.LINK_STATUS))return;let ie=Object.fromEntries(g1.map(K=>[K,T.getUniformLocation(c,K)])),h=T.createBuffer();T.bindBuffer(T.ARRAY_BUFFER,h),T.bufferData(T.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),T.STATIC_DRAW);let Me=T.getAttribLocation(c,"aPosition"),Te=window.matchMedia("(prefers-reduced-motion: reduce)").matches,q={width:1,height:1,left:0,top:0},b={x:0,y:0,vx:0,vy:0,tx:0,ty:0,presence:0,inside:!1},s=Array.from({length:Kn},()=>({x:0,y:0,born:-1,seed:0,reach:2})),Z=new Float32Array(Kn*4),F=new Float32Array(Kn*4),$=0,z=.21,ue=G.current.intro&&!Te?-1:null,ve=!0,D=0,oe=0,v=!1,H=()=>{let K=L.getBoundingClientRect(),ee=Math.min(G.current.dpr??window.devicePixelRatio??1,2);q.width=Math.max(1,K.width),q.height=Math.max(1,K.height),q.left=K.left,q.top=K.top;let C=Math.max(1,Math.round(q.width*ee)),g=Math.max(1,Math.round(q.height*ee));(L.width!==C||L.height!==g)&&(L.width=C,L.height=g)},k=(K,ee)=>[(2*K-q.width)/q.height,(q.height-2*ee)/q.height],ae=K=>{let ee=G.current,C=h1(ee.color),g=0;for(let j=0;j<Kn;j++){let te=s[j],M=te.born<0?-1:(K-te.born)/1e3,y=j*4;if(M<0||M>ja){Z.fill(0,y,y+4),F.fill(0,y,y+4);continue}let w=Math.min(1,M/K0),J=M-K0,xe=.45+.35*w;J>=0&&(xe=1.8*Math.exp(-J*5.5)*(.85+.2*Math.sin(J*70)),J>.17&&(xe+=Math.exp(-(J-.17)*9)),J>.33&&(xe+=.7*Math.exp(-(J-.33)*10)),g+=.5*Math.exp(-J*9),J>.17&&(g+=.25*Math.exp(-(J-.17)*12))),xe*=1-v1((M-(ja-.4))/.4),Z[y]=te.x,Z[y+1]=te.y,Z[y+2]=te.reach*(1-w**1.6),Z[y+3]=xe,F[y]=te.seed,F[y+1]=te.reach,F[y+2]=J>=0?1:0,F[y+3]=0}let Y=ue===null?1:ue<0?0:Math.min(1,(K-ue)/420),[Re,A]=k(b.x,b.y);T.viewport(0,0,L.width,L.height),T.clearColor(0,0,0,0),T.clear(T.COLOR_BUFFER_BIT),T.useProgram(c),T.bindBuffer(T.ARRAY_BUFFER,h),T.enableVertexAttribArray(Me),T.vertexAttribPointer(Me,2,T.FLOAT,!1,0,0),T.uniform2f(ie.uResolution,L.width,L.height),T.uniform1f(ie.uPhase,z),T.uniform3f(ie.uColor,C[0],C[1],C[2]),T.uniform1f(ie.uIntensity,Math.max(0,ee.intensity)),T.uniform1f(ie.uSize,Math.max(.05,ee.size)),T.uniform1f(ie.uThickness,Math.max(0,ee.thickness)),T.uniform1f(ie.uGlow,Math.max(.01,ee.glow)),T.uniform1f(ie.uFlicker,Te?0:Math.min(1,Math.max(0,ee.flicker))),T.uniform1f(ie.uBranches,Math.min(1,Math.max(0,ee.branches))),T.uniform1f(ie.uXOffset,ee.xOffset),T.uniform1f(ie.uAngle,ee.angle*Math.PI/180),T.uniform1f(ie.uSpread,ee.spread),T.uniform1i(ie.uBolts,Math.min(Z0,Math.max(1,Math.round(ee.bolts)))),T.uniform4f(ie.uPointer,Re,A,b.presence,Math.max(0,ee.mouseStrength)),T.uniform4fv(ie.uStrikes,Z),T.uniform4fv(ie.uStrikeInfo,F),T.uniform1f(ie.uFlash,Math.min(1,g)),T.uniform1f(ie.uIntro,Y),T.uniform1f(ie.uLight,ee.lightMode?1:0),T.uniform1f(ie.uFade,Math.min(1,Math.max(0,ee.fade))),T.uniform1f(ie.uOpacity,Math.min(1,Math.max(0,ee.opacity))),T.drawArrays(T.TRIANGLE_STRIP,0,4)},Se=K=>{if(D=0,v||!ve||document.hidden)return;let ee=G.current,C=Math.min(.05,(K-oe)/1e3||0);oe=K,ue!==null&&ue<0&&(ue=K),!ee.paused&&!Te&&(z=(z+C*Math.max(0,ee.speed)/10)%1);let g=Math.max(1,Math.ceil(C/(1/120))),Y=C/g;for(let y=0;y<g;y++)b.vx+=(120*(b.tx-b.x)-19*b.vx)*Y,b.vy+=(120*(b.ty-b.y)-19*b.vy)*Y,b.x+=b.vx*Y,b.y+=b.vy*Y;let Re=ee.mouseInteraction&&b.inside&&!Te?1:0;b.presence+=(Re-b.presence)*(1-Math.exp(-C/(Re>b.presence?.3:.55))),ae(K);let A=s.some(y=>y.born>=0&&K-y.born<ja*1e3+50),j=ue!==null&&K-ue<450,te=!ee.paused&&!Te&&ee.speed>0,M=Math.abs(Re-b.presence)>.002||Math.abs(b.vx)+Math.abs(b.vy)>.5;(te||A||j||M)&&(D=requestAnimationFrame(Se))},he=()=>{D||v||!ve||document.hidden||(oe=performance.now(),D=requestAnimationFrame(Se))},Le=K=>{let ee=L.getBoundingClientRect(),C=K.clientX-ee.left,g=K.clientY-ee.top;return[C,g,C>=0&&g>=0&&C<=ee.width&&g<=ee.height]},ze=K=>{let[ee,C,g]=Le(K);g&&!b.inside&&b.presence<.02&&(b.x=ee,b.y=C,b.vx=b.vy=0),b.tx=ee,b.ty=C,b.inside=g,G.current.mouseInteraction&&he()},be=K=>{K.relatedTarget||(b.inside=!1,he())},le=K=>{if(!G.current.clickStrike||Te)return;let[ee,C,g]=Le(K);if(!g)return;let[Y,Re]=k(ee,C),A=G.current.angle*Math.PI/180,j=Math.sin(A),te=Math.cos(A),M=q.width/q.height*Math.abs(j)+Math.abs(te),y=s[$];$=($+1)%Kn,y.x=Y,y.y=Re,y.reach=M-(-j*Y+te*Re)+.2,y.born=performance.now(),y.seed=Math.random()*100,he()};window.addEventListener("pointermove",ze,{passive:!0}),window.addEventListener("pointerdown",le,{passive:!0}),window.addEventListener("pointerout",be);let se=new ResizeObserver(()=>{H(),ae(performance.now()),he()});se.observe(L);let pe=new IntersectionObserver(([K])=>{ve=K.isIntersecting,ve&&he()});pe.observe(L);let ge=()=>{document.hidden||he()};return document.addEventListener("visibilitychange",ge),H(),ae(performance.now()),he(),B.current={refresh:()=>{H(),ae(performance.now()),he()}},()=>{v=!0,cancelAnimationFrame(D),se.disconnect(),pe.disconnect(),window.removeEventListener("pointermove",ze),window.removeEventListener("pointerdown",le),window.removeEventListener("pointerout",be),document.removeEventListener("visibilitychange",ge),T.deleteBuffer(h),T.deleteProgram(c),B.current=null}},[]),(0,xr.useEffect)(()=>{B.current?.refresh()},[e,t,n,r,o,i,l,u,a,m,S,E,ye,d,f,p,P]),(0,ed.jsx)("canvas",{ref:V,className:`lightning-container ${U}`.trim(),style:W})},J0=y1;var qn=Ve(Vt(),1);var $a=Ve(pt(),1),x1=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aMotion;
layout(location = 2) in vec2 aState;

uniform vec2 uResolution;
uniform float uSize;
uniform float uSwell;
uniform float uStretch;
uniform float uGlow;

out vec2 vLocal;
out vec2 vPoint;
out float vLength;
out float vRadius;
out float vEnergy;

void main() {
  float energy = aState.x;
  float radius = 0.5 * uSize * aState.y * (1.0 + uSwell * energy);
  float speed = length(aMotion.zw);
  float angle = speed > 0.001 ? atan(aMotion.w, aMotion.z) : 0.0;
  float axis = floor(angle / 1.5707963 + 0.5) * 1.5707963;
  angle = axis + (angle - axis) * smoothstep(8.0, 70.0, speed);
  vec2 dir = vec2(cos(angle), sin(angle));
  float halfLength = min(uSize * 2.0, speed * uStretch * 0.02);
  float pad = radius * (1.0 + uGlow * energy * 2.5) + 2.0;
  vec2 local = aCorner * vec2(halfLength + pad, pad);
  vec2 point = aMotion.xy + dir * local.x + vec2(-dir.y, dir.x) * local.y;
  vLocal = local;
  vPoint = point;
  vLength = halfLength;
  vRadius = radius;
  vEnergy = energy;
  vec2 clip = point / uResolution * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}
`,w1=`#version 300 es
precision highp float;

in vec2 vLocal;
in vec2 vPoint;
in float vLength;
in float vRadius;
in float vEnergy;

uniform vec2 uResolution;
uniform vec3 uBase;
uniform vec3 uActive;
uniform float uGlow;
uniform float uOpacity;
uniform float uFade;
uniform int uShape;

out vec4 outColor;

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  float d;
  if (uShape == 1) {
    float corner = vRadius * 0.3;
    vec2 q = abs(vLocal) - vec2(vLength + vRadius, vRadius) + corner;
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  } else {
    d = length(vec2(max(abs(vLocal.x) - vLength, 0.0), vLocal.y)) - vRadius;
  }
  float aa = max(fwidth(d), 0.0001);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);
  float halo = uGlow * vEnergy * 0.5 * exp(-max(d, 0.0) / max(vRadius * 1.3, 0.6));
  float alpha = body + (1.0 - body) * halo;
  vec3 color = mix(uBase, uActive, clamp(vEnergy * 1.2, 0.0, 1.0));
  float fade = 1.0;
  if (uFade > 0.0) {
    vec2 edge = min(vPoint, uResolution - vPoint) / (uFade * 0.4 * min(uResolution.x, uResolution.y));
    fade = smootherstep01(edge.x) * smootherstep01(edge.y);
  }
  alpha *= uOpacity * fade;
  outColor = vec4(color * alpha, alpha);
}
`,td=e=>{let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e).trim());if(!t)return[1,1,1];let n=t[1].length===3?t[1].replace(/./g,r=>r+r):t[1];return[0,2,4].map(r=>parseInt(n.slice(r,r+2),16)/255)},Ha=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)},S1=e=>{let n=e-1;return 1+n*n*((1.9+1)*n+1.9)},nd=(e,t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},E1=({dotSize:e=5,gap:t=18,baseColor:n="#3a3446",activeColor:r="#ffffff",proximity:o=140,strength:i=1,bounce:l=.6,tension:u=.4,returnDuration:a=.8,shockRadius:m=320,shockStrength:S=5,swell:E=.8,stretch:x=.5,glow:N=.5,shape:I="circle",fade:O=0,opacity:ye=1,intro:d=!0,mouseInteraction:f=!0,clickShock:p=!0,paused:P=!1,dpr:U,className:W="",style:V})=>{let B=(0,qn.useRef)(null),fe=(0,qn.useRef)(null),G={dotSize:e,gap:t,baseColor:n,activeColor:r,proximity:o,strength:i,bounce:l,tension:u,returnDuration:a,shockRadius:m,shockStrength:S,swell:E,stretch:x,glow:N,shape:I,fade:O,opacity:ye,intro:d,mouseInteraction:f,clickShock:p,paused:P,dpr:U},L=(0,qn.useRef)(G);return L.current=G,(0,qn.useEffect)(()=>{let T=B.current;if(!T)return;let c=T.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!c)return;let ie=c.createProgram();if(c.attachShader(ie,nd(c,c.VERTEX_SHADER,x1)),c.attachShader(ie,nd(c,c.FRAGMENT_SHADER,w1)),c.linkProgram(ie),!c.getProgramParameter(ie,c.LINK_STATUS))return;let h={};for(let M of["uResolution","uSize","uSwell","uStretch","uGlow","uBase","uActive","uOpacity","uFade","uShape"])h[M]=c.getUniformLocation(ie,M);let Me=c.createVertexArray();c.bindVertexArray(Me);let Te=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,Te),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0);let q=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,q),c.enableVertexAttribArray(1),c.vertexAttribPointer(1,4,c.FLOAT,!1,24,0),c.vertexAttribDivisor(1,1),c.enableVertexAttribArray(2),c.vertexAttribPointer(2,2,c.FLOAT,!1,24,16),c.vertexAttribDivisor(2,1),c.bindVertexArray(null);let b=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s={width:0,height:0,left:0,top:0,ratio:1},Z={count:0,cols:1,rows:1,cell:1,centerX:0,centerY:0,reach:1},F=new Float32Array(0),$=new Float32Array(0),z=new Float32Array(0),ue=new Float32Array(0),ve=new Float32Array(0),D=new Float32Array(0),oe=new Float32Array(0),v=new Float32Array(0),H={x:0,y:0,vx:0,vy:0,time:0,inside:!1,presence:0},k=[],ae=L.current.intro&&!b?-1:null,Se=!0,he=0,Le=0,ze=()=>{let{dotSize:M,gap:y}=L.current,w=Math.max(2,M+y),J=Math.max(1,Math.floor((s.width+y)/w)),xe=Math.max(1,Math.floor((s.height+y)/w)),Ne=(s.width-(J*w-y))/2+M/2,X=(s.height-(xe*w-y))/2+M/2,ne=J*xe;F=new Float32Array(ne*2),$=new Float32Array(ne*2),z=new Float32Array(ne*2),ue=new Float32Array(ne*2),ve=new Float32Array(ne*2),D=new Float32Array(ne*4),oe=new Float32Array(ne),v=new Float32Array(ne*6);for(let de=0;de<xe;de++)for(let ce=0;ce<J;ce++){let Oe=(de*J+ce)*2;F[Oe]=Ne+ce*w,F[Oe+1]=X+de*w}Object.assign(Z,{count:ne,cols:J,rows:xe,cell:w,centerX:s.width/2,centerY:s.height/2,reach:Math.hypot(s.width,s.height)/2}),c.bindBuffer(c.ARRAY_BUFFER,q),c.bufferData(c.ARRAY_BUFFER,v.byteLength,c.DYNAMIC_DRAW)},be=()=>{let M=T.getBoundingClientRect(),y=Math.min(L.current.dpr??window.devicePixelRatio??1,2),w=Math.max(1,Math.round(M.width)),J=Math.max(1,Math.round(M.height));Object.assign(s,{width:w,height:J,left:M.left,top:M.top,ratio:y}),T.width=Math.round(w*y),T.height=Math.round(J*y),ze(),se(performance.now())},le=(M,y)=>{let w=L.current,J=b?0:1,xe=1-.85*Math.min(1,Math.max(0,w.bounce)),Ne=4/(xe*Math.max(.2,w.returnDuration)),X=Ne*Ne,ne=2*xe*Ne,de=Math.max(1,w.proximity),ce=Math.hypot(H.vx,H.vy),Oe=w.mouseInteraction&&H.inside?6500*Math.tanh(ce/900)*w.strength*J:0,Be=ce>.001?H.vx/ce:0,St=ce>.001?H.vy/ce:0,R=Z.cell*1.4,re=650,me=k.map(Ue=>{let Fe=(y-Ue.start)/1e3*re,it=Ha(1-Fe/Math.max(1,w.shockRadius));return{...Ue,front:Fe,amplitude:it*w.shockStrength*Z.cell*.24*J}}),ke=(Math.max(0,w.tension)*900)**2/(Z.cell*Z.cell),tt=Math.sqrt(ke)*.06,Ee=Math.sqrt(X+8*ke)+ne+8*tt,Et=Math.min(24,Math.max(1,Math.ceil(M/Math.min(1/120,1.2/Ee)))),st=M/Et;for(let Ue=0;Ue<Z.count;Ue++){let Fe=Ue*2,it=F[Fe],we=F[Fe+1],Ft=0,Cn=0;if(Oe>0){let Ce=it+$[Fe]-H.x,ht=we+$[Fe+1]-H.y,ct=Math.hypot(Ce,ht);if(ct<de){let Pt=Ha(1-ct/de)*Oe,wr=ct>.001?Ce/ct:0,qr=ct>.001?ht/ct:0;Ft+=Pt*(Be+wr*.6),Cn+=Pt*(St+qr*.6)}}let rn=0,on=0,De=0,lt=0;for(let Ce of me){if(Ce.amplitude<=0)continue;let ht=it-Ce.x,ct=we-Ce.y,Pt=Math.hypot(ht,ct),wr=(Pt-Ce.front)/R;if(Math.abs(wr)<3&&Pt>.001){let qr=ht/Pt,Pl=ct/Pt,ls=Math.exp(-wr*wr),Ko=Ce.amplitude*ls,us=Ce.amplitude*2*wr*ls/R*re;rn+=qr*Ko,on+=Pl*Ko,De+=qr*us,lt+=Pl*us,Ft+=qr*Ko*X*.35,Cn+=Pl*Ko*X*.35}}ue[Fe]=Ft,ue[Fe+1]=Cn;let Ae=Ue*4;D[Ae]=rn,D[Ae+1]=on,D[Ae+2]=De,D[Ae+3]=lt}let{cols:nt,rows:qe}=Z,$e=nt*2;for(let Ue=0;Ue<Et;Ue++){for(let Fe=0;Fe<qe;Fe++)for(let it=0;it<nt;it++){let we=(Fe*nt+it)*2,Ft=ue[we]-X*$[we]-ne*z[we],Cn=ue[we+1]-X*$[we+1]-ne*z[we+1];if(ke>0){let rn=-4*$[we],on=-4*$[we+1],De=-4*z[we],lt=-4*z[we+1];it>0&&(rn+=$[we-2],on+=$[we-1],De+=z[we-2],lt+=z[we-1]),it<nt-1&&(rn+=$[we+2],on+=$[we+3],De+=z[we+2],lt+=z[we+3]),Fe>0&&(rn+=$[we-$e],on+=$[we-$e+1],De+=z[we-$e],lt+=z[we-$e+1]),Fe<qe-1&&(rn+=$[we+$e],on+=$[we+$e+1],De+=z[we+$e],lt+=z[we+$e+1]),Ft+=ke*rn+tt*De,Cn+=ke*on+tt*lt}ve[we]=z[we]+Ft*st,ve[we+1]=z[we+1]+Cn*st}for(let Fe=0;Fe<$.length;Fe++)z[Fe]=ve[Fe],$[Fe]+=z[Fe]*st}for(let Ue=0;Ue<Z.count;Ue++){let Fe=Ue*2,it=Ue*4;oe[Ue]=Math.min(1,Math.hypot(z[Fe]+D[it+2],z[Fe+1]+D[it+3])/380*.85+Math.hypot($[Fe]+D[it],$[Fe+1]+D[it+1])/(Z.cell*2.2)*.35)}for(let Ue=k.length-1;Ue>=0;Ue--)me[Ue].front>w.shockRadius+R*3&&k.splice(Ue,1);let Tn=1-Math.exp(-M/.08);H.vx-=H.vx*Tn,H.vy-=H.vy*Tn;let rr=w.mouseInteraction&&H.inside?1:0;H.presence+=(rr-H.presence)*(1-Math.exp(-M/.2))},se=M=>{let y=L.current,w=Math.max(1,y.proximity),xe=(ae===null?1/0:ae<0?0:(M-ae)/1e3)*Z.reach*1.25,Ne=Z.cell*4;for(let de=0;de<Z.count;de++){let ce=de*2,Oe=de*4,Be=F[ce]+$[ce]+D[Oe],St=F[ce+1]+$[ce+1]+D[Oe+1],R=oe[de];if(H.presence>.001){let ke=Math.hypot(Be-H.x,St-H.y);ke<w&&(R=Math.max(R,Ha(1-ke/w)*.4*H.presence))}let re=1;if(ae!==null){let ke=Math.hypot(F[ce]-Z.centerX,F[ce+1]-Z.centerY),tt=Math.min(1,Math.max(0,(xe-ke)/Ne));re=tt>=1?1:Math.max(0,S1(tt)),R=Math.max(R,Math.sin(tt*Math.PI)*.6)}let me=de*6;v[me]=Be,v[me+1]=St,v[me+2]=z[ce]+D[Oe+2],v[me+3]=z[ce+1]+D[Oe+3],v[me+4]=R,v[me+5]=re}let X=td(y.baseColor),ne=td(y.activeColor);c.viewport(0,0,T.width,T.height),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA),c.useProgram(ie),c.uniform2f(h.uResolution,s.width,s.height),c.uniform1f(h.uSize,Math.max(.5,y.dotSize)),c.uniform1f(h.uSwell,b?0:Math.max(0,y.swell)),c.uniform1f(h.uStretch,b?0:Math.max(0,y.stretch)),c.uniform1f(h.uGlow,Math.max(0,y.glow)),c.uniform3f(h.uBase,X[0],X[1],X[2]),c.uniform3f(h.uActive,ne[0],ne[1],ne[2]),c.uniform1f(h.uOpacity,Math.min(1,Math.max(0,y.opacity))),c.uniform1f(h.uFade,Math.min(1,Math.max(0,y.fade))),c.uniform1i(h.uShape,y.shape==="square"?1:0),c.bindVertexArray(Me),c.bindBuffer(c.ARRAY_BUFFER,q),c.bufferSubData(c.ARRAY_BUFFER,0,v),c.drawArraysInstanced(c.TRIANGLE_STRIP,0,4,Z.count),c.bindVertexArray(null)},pe=M=>{if(k.length)return!1;if(ae!==null){if(ae<0||(M-ae)/1e3<1.6)return!1;ae=null}if(Math.abs(H.vx)+Math.abs(H.vy)>1)return!1;let y=L.current.mouseInteraction&&H.inside?1:0;if(Math.abs(y-H.presence)>.002)return!1;for(let w=0;w<$.length;w++)if(Math.abs($[w])>.02||Math.abs(z[w])>.5)return!1;return!0},ge=M=>{if(he=0,L.current.paused||!Se)return;ae!==null&&ae<0&&(ae=M);let y=Math.min(.05,(M-Le)/1e3||0);Le=M,le(y,M),se(M),pe(M)||(he=requestAnimationFrame(ge))},K=()=>{he||L.current.paused||!Se||(Le=performance.now(),he=requestAnimationFrame(ge))},ee=M=>{let y=T.getBoundingClientRect();return s.left=y.left,s.top=y.top,[M.clientX-y.left,M.clientY-y.top]},C=M=>{if(!L.current.mouseInteraction)return;let[y,w]=ee(M),J=y>=0&&w>=0&&y<=s.width&&w<=s.height,xe=M.timeStamp||performance.now();if(J&&H.inside&&H.time){let Ne=Math.max(4,xe-H.time)/1e3,X=(y-H.x)/Ne,ne=(w-H.y)/Ne;H.vx+=(X-H.vx)*.6,H.vy+=(ne-H.vy)*.6}else H.vx=0,H.vy=0;H.x=y,H.y=w,H.time=xe,(J!==H.inside||J)&&(H.inside=J,K())},g=()=>{H.inside=!1,H.time=0,K()},Y=M=>{M.relatedTarget||g()},Re=M=>{if(!L.current.clickShock||b)return;let[y,w]=ee(M);y<0||w<0||y>s.width||w>s.height||(k.push({x:y,y:w,start:performance.now()}),k.length>6&&k.shift(),K())};window.addEventListener("pointermove",C,{passive:!0}),window.addEventListener("pointerdown",Re,{passive:!0}),window.addEventListener("pointerout",Y),window.addEventListener("blur",g);let A=new ResizeObserver(()=>{be(),K()});A.observe(T);let j=new IntersectionObserver(([M])=>{Se=M.isIntersecting,Se&&K()});j.observe(T);let te=()=>{document.hidden?(cancelAnimationFrame(he),he=0):K()};return document.addEventListener("visibilitychange",te),be(),K(),fe.current={rebuild:()=>{ze(),se(performance.now()),K()},refresh:()=>{se(performance.now()),K()}},()=>{cancelAnimationFrame(he),A.disconnect(),j.disconnect(),window.removeEventListener("pointermove",C),window.removeEventListener("pointerdown",Re),window.removeEventListener("pointerout",Y),window.removeEventListener("blur",g),document.removeEventListener("visibilitychange",te),c.deleteBuffer(Te),c.deleteBuffer(q),c.deleteVertexArray(Me),c.deleteProgram(ie),fe.current=null}},[]),(0,qn.useEffect)(()=>{fe.current?.rebuild()},[e,t]),(0,qn.useEffect)(()=>{fe.current?.refresh()},[n,r,E,x,N,I,O,ye,P,o,f]),(0,$a.jsx)("div",{className:`dot-grid ${W}`.trim(),style:V,children:(0,$a.jsx)("canvas",{ref:B,className:"dot-grid__canvas"})})},rd=E1;var mn=Ve(Vt(),1);var Ka=Ve(pt(),1),od=4,id=4,P1=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,R1=`#version 300 es
precision highp float;
precision highp int;

uniform vec2 uResolution;
uniform float uTime;
uniform float uPhase;
uniform float uIntensity;
uniform mat3 uOrient;
uniform int uColorCount;
uniform float uDistort;
uniform vec2 uOffset;
uniform sampler2D uGradient;
uniform float uNoiseAmount;
uniform int uRayCount;
uniform float uZoom;
uniform float uRayWidth;
uniform float uTwist;
uniform float uFlow;
uniform float uCenterFade;
uniform vec4 uPointer;
uniform vec4 uPulses[4];
uniform vec3 uIntro;
uniform float uEncode;
out vec4 outColor;

float hash21(vec2 p) {
  p = floor(p);
  float f = 52.9829189 * fract(dot(p, vec2(0.065, 0.005)));
  return fract(f);
}

mat2 rot30() {
  return mat2(0.8, -0.5, 0.5, 0.8);
}

float layeredNoise(vec2 fragPx) {
  vec2 p = mod(fragPx + vec2(uTime * 30.0, -uTime * 21.0), 1024.0);
  vec2 q = rot30() * p;
  float n = 0.0;
  n += 0.40 * hash21(q);
  n += 0.25 * hash21(q * 2.0 + 17.0);
  n += 0.20 * hash21(q * 4.0 + 47.0);
  n += 0.10 * hash21(q * 8.0 + 113.0);
  n += 0.05 * hash21(q * 16.0 + 191.0);
  return n;
}

float edgeFade(vec2 frag, vec2 res, vec2 offset) {
  vec2 toC = frag - 0.5 * res - offset;
  float r = length(toC) / (0.5 * min(res.x, res.y) * uCenterFade);
  float x = clamp(r, 0.0, 1.0);
  float q = x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
  float s = q * 0.5;
  s = pow(s, 1.5);
  float tail = 1.0 - pow(1.0 - s, 2.0);
  s = mix(s, tail, 0.2);
  float dn = (layeredNoise(frag * 0.15) - 0.5) * 0.0015 * s;
  return clamp(s + dn, 0.0, 1.0);
}

vec2 rot2(vec2 v, float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c) * v;
}

float bendAngle(vec3 q, float t) {
  return 0.8 * sin(q.x * 0.55 + t * 0.6) + 0.7 * sin(q.y * 0.50 - t * 0.5) + 0.6 * sin(q.z * 0.60 + t * 0.7);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float t = uPhase;
  float jitterAmp = 0.1 * clamp(uNoiseAmount, 0.0, 1.0);
  vec2 centered = 2.0 * (frag - uOffset) - uResolution;
  vec3 dir = normalize(vec3(centered, uResolution.y * max(uZoom, 1e-3)));
  float marchT = 0.0;
  vec3 col = vec3(0.0);
  float n = layeredNoise(frag);
  float amp = clamp(uDistort, 0.0, 50.0) * 0.15;
  float edge = 0.5 - 0.35 * (uRayWidth - 1.0);
  mat2 twist = mat2(1.0);
  if (uTwist != 0.0) {
    float a = uTwist * length(centered) / uResolution.y;
    float c = cos(a);
    float s = sin(a);
    twist = mat2(c, s, -s, c);
  }

  for (int i = 0; i < 44; ++i) {
    vec3 P = marchT * dir;
    P.z -= 2.0;
    float rad = length(P);
    vec3 Pl = P * (10.0 / max(rad, 1e-6));
    if (uTwist != 0.0) Pl.xy = twist * Pl.xy;
    Pl = uOrient * Pl;

    float stepLen = min(rad - 0.3, n * jitterAmp) + 0.1;

    vec3 Pb = Pl;
    if (amp > 0.0) {
      float grow = smoothstep(0.35, 3.0, marchT);
      float a1 = amp * grow * bendAngle(Pl * 0.6, t);
      float a2 = 0.5 * amp * grow * bendAngle(Pl.zyx * 0.5 + 3.1, t * 0.9);
      Pb.xz = rot2(Pb.xz, a1);
      Pb.xy = rot2(Pb.xy, a2);
    }

    float rayPattern = smoothstep(
      edge,
      edge + 0.2,
      sin(Pb.x + cos(Pb.y) * cos(Pb.z)) * sin(Pb.z + sin(Pb.y) * cos(Pb.x + t))
    );

    if (uRayCount > 0) {
      float ang = atan(Pb.y, Pb.x);
      float comb = 0.5 + 0.5 * cos(float(uRayCount) * ang);
      comb = pow(comb, 3.0);
      rayPattern *= smoothstep(0.15, 0.95, comb);
    }

    float depth = marchT - uFlow;
    vec3 spectral;
    if (uColorCount > 0) {
      float saw = fract(depth * 0.25);
      float tRay = saw * saw * (3.0 - 2.0 * saw);
      spectral = 2.0 * texture(uGradient, vec2(clamp(tRay, 0.0, 1.0), 0.5)).rgb;
    } else {
      spectral = 1.0 + cos(depth * 3.0 + vec3(0.0, 1.0, 2.0));
    }

    col += (0.05 / (0.4 + stepLen)) * smoothstep(5.0, 0.0, rad) * spectral * rayPattern;
    marchT += stepLen;
  }

  col *= edgeFade(frag, uResolution, uOffset);
  col *= uIntensity;

  float unit = 0.5 * min(uResolution.x, uResolution.y);
  float radius = length(frag - 0.5 * uResolution - uOffset) / unit;
  float lift = 1.0;
  for (int k = 0; k < 4; k++) {
    vec4 pulse = uPulses[k];
    if (pulse.y <= 0.0) continue;
    float d = (radius - pulse.x) / pulse.z;
    lift += pulse.y * exp(-d * d) + pulse.w;
  }
  if (uPointer.z > 0.0) {
    vec2 m = (frag - uPointer.xy) / unit;
    lift += uPointer.z * exp(-dot(m, m) / max(uPointer.w * uPointer.w, 1e-4));
  }
  if (uIntro.z > 0.0) {
    vec2 toC = frag - 0.5 * uResolution - uOffset;
    float ang = atan(toC.y, toC.x);
    float streak = 0.5 + 0.22 * sin(ang * 5.0 + 1.3) + 0.16 * sin(ang * 13.0 + 4.1) + 0.12 * sin(ang * 29.0 + 2.2);
    float front = uIntro.x * (0.7 + 0.3 * streak);
    float d = (radius - front) / 0.2;
    lift += uIntro.y * exp(-d * d);
    lift *= smoothstep(front, front - 0.5, radius);
  }

  outColor = vec4(col * lift * uEncode, 1.0);
}`,k1=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTarget;
uniform vec2 uTexel;
uniform float uLimit;
out vec4 outColor;

void main() {
  vec2 uv = gl_FragCoord.xy / uTarget;
  vec3 color = texture(uSource, uv - uTexel).rgb;
  color += texture(uSource, uv + uTexel).rgb;
  color += texture(uSource, uv + vec2(uTexel.x, -uTexel.y)).rgb;
  color += texture(uSource, uv + vec2(-uTexel.x, uTexel.y)).rgb;
  outColor = vec4(min(color * 0.25, vec3(uLimit)), 1.0);
}`,M1=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTarget;
uniform vec2 uStep;
out vec4 outColor;

void main() {
  vec2 uv = gl_FragCoord.xy / uTarget;
  vec3 color = texture(uSource, uv).rgb * 0.181862;
  color += (texture(uSource, uv + uStep * 1.423135).rgb + texture(uSource, uv - uStep * 1.423135).rgb) * 0.284316;
  color += (texture(uSource, uv + uStep * 3.326702).rgb + texture(uSource, uv - uStep * 3.326702).rgb) * 0.106598;
  color += (texture(uSource, uv + uStep * 5.242989).rgb + texture(uSource, uv - uStep * 5.242989).rgb) * 0.018156;
  outColor = vec4(color, 1.0);
}`,T1=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uSceneSize;
uniform sampler2D uBloom0;
uniform sampler2D uBloom1;
uniform sampler2D uBloom2;
uniform sampler2D uBloom3;
uniform vec2 uView;
uniform float uExact;
uniform float uDecode;
uniform float uBloom;
uniform float uFade;
uniform float uLightMode;
out vec4 outColor;

vec3 tap(vec2 uv) {
  return textureLod(uScene, uv, 0.0).rgb;
}

vec3 bicubic(vec2 uv) {
  vec2 position = uv * uSceneSize;
  vec2 center = floor(position - 0.5) + 0.5;
  vec2 f = position - center;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 t0 = (center - 1.0) / uSceneSize;
  vec2 t3 = (center + 2.0) / uSceneSize;
  vec2 t12 = (center + w2 / w12) / uSceneSize;
  vec3 result = tap(vec2(t0.x, t0.y)) * w0.x * w0.y;
  result += tap(vec2(t12.x, t0.y)) * w12.x * w0.y;
  result += tap(vec2(t3.x, t0.y)) * w3.x * w0.y;
  result += tap(vec2(t0.x, t12.y)) * w0.x * w12.y;
  result += tap(vec2(t12.x, t12.y)) * w12.x * w12.y;
  result += tap(vec2(t3.x, t12.y)) * w3.x * w12.y;
  result += tap(vec2(t0.x, t3.y)) * w0.x * w3.y;
  result += tap(vec2(t12.x, t3.y)) * w12.x * w3.y;
  result += tap(vec2(t3.x, t3.y)) * w3.x * w3.y;
  return max(result, 0.0);
}

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uView;
  vec3 col = uExact > 0.5 ? texelFetch(uScene, ivec2(gl_FragCoord.xy), 0).rgb : bicubic(uv);
  if (uBloom > 0.0) {
    vec3 halo = texture(uBloom0, uv).rgb * 0.42;
    halo += texture(uBloom1, uv).rgb * 0.3;
    halo += texture(uBloom2, uv).rgb * 0.18;
    halo += texture(uBloom3, uv).rgb * 0.1;
    col += halo * uBloom * (uLightMode > 0.5 ? 0.25 : 1.0);
  }
  col = clamp(col * uDecode, 0.0, 1.0);

  float mask = 1.0;
  float edge = uFade * 0.5;
  if (edge > 0.0) {
    mask *= smootherstep01(uv.x / edge) * smootherstep01((1.0 - uv.x) / edge);
    mask *= smootherstep01(uv.y / edge) * smootherstep01((1.0 - uv.y) / edge);
  }

  if (uLightMode > 0.5) {
    float energy = max(max(col.r, col.g), col.b);
    vec3 hue = col / max(energy, 0.0001);
    float neutral = min(hue.r, min(hue.g, hue.b));
    hue = max(hue - vec3(neutral * 0.68), vec3(0.0));
    hue /= max(max(hue.r, max(hue.g, hue.b)), 0.0001);
    vec3 pigment = mix(hue, hue * hue, 0.24) * 0.64;
    float coverage = smoothstep(0.001, 0.32, energy);
    coverage = pow(coverage, 0.72) * 0.92 * mask;
    outColor = vec4(pigment * coverage, coverage);
  } else {
    col *= mask;
    outColor = vec4(col, max(col.r, max(col.g, col.b)));
  }
}`,ld={low:.35,medium:.5,high:.7},ud=.2,C1=2.4,ad=1.5,sd={rotate:0,rotate3d:1,hover:2},Zn=(e,t,n)=>Math.min(n,Math.max(t,e)),cd=e=>{if(e==null)return 0;if(typeof e=="number")return e;let t=parseFloat(String(e).trim().replace("px",""));return Number.isNaN(t)?0:t},Ya=e=>{let t=Math.cos(e),n=Math.sin(e);return[1,0,0,0,t,-n,0,n,t]},Qa=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,0,n,0,1,0,-n,0,t]},_1=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,-n,0,n,t,0,0,0,1]},jo=(e,t)=>{let n=new Float32Array(9);for(let r=0;r<3;r++)for(let o=0;o<3;o++)n[r*3+o]=e[o]*t[r*3]+e[3+o]*t[r*3+1]+e[6+o]*t[r*3+2];return n},fd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},El=(e,t)=>{let n=fd(e,e.VERTEX_SHADER,P1),r=fd(e,e.FRAGMENT_SHADER,t),o=e.createProgram();if(!n||!r||!o)return null;if(e.attachShader(o,n),e.attachShader(o,r),e.bindAttribLocation(o,0,"aPosition"),e.linkProgram(o),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(o,e.LINK_STATUS))return e.deleteProgram(o),null;let i={},l=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let u=0;u<l;u++){let a=e.getActiveUniform(o,u);a&&(i[a.name.replace(/\[0\]$/,"")]=e.getUniformLocation(o,a.name))}return{program:o,uniforms:i}},L1=({colors:e,intensity:t=2,speed:n=.5,animationType:r="rotate3d",distort:o=0,rayCount:i=0,rayWidth:l=1,zoom:u=1,twist:a=0,flow:m=0,centerFade:S=1,grain:E=.8,glow:x=0,offset:N,mouseInteraction:I=!0,mouseStrength:O=.5,hoverDampness:ye=.25,clickBurst:d=!0,intro:f=!0,fade:p=0,quality:P="high",resolution:U,lightMode:W=!1,mixBlendMode:V,paused:B=!1,dpr:fe,className:G="",style:L})=>{let T=(0,mn.useRef)(null),c=(0,mn.useRef)(null),ie=(0,mn.useRef)(null),h=(0,mn.useRef)(null),[Me,Te]=(0,mn.useState)(0);return h.current={colors:Array.isArray(e)?e.slice(0,64).map(String):[],intensity:Math.max(0,t),speed:n,animation:sd[r]??sd.rotate3d,distort:Math.max(0,o),rayCount:Math.max(0,Math.floor(i??0)),rayWidth:Zn(l,.2,2.5),zoom:Math.max(.05,u),twist:a,flow:m,centerFade:Zn(S,.5,3),grain:Zn(E,.3,1),glow:Math.max(0,x),offsetX:cd(N?.x),offsetY:cd(N?.y),mouseInteraction:I,mouseStrength:Math.max(0,O),hoverDampness:Zn(ye,0,1),clickBurst:d,intro:f,fade:Zn(p,0,1),scale:Zn(U??ld[P]??ld.high,ud,1),lightMode:W,paused:B,dpr:fe},(0,mn.useEffect)(()=>{let q=T.current,b=c.current,s=b?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!q||!b||!s)return;let Z=!!s.getExtension("EXT_color_buffer_float"),F=El(s,R1),$=El(s,k1),z=El(s,M1),ue=El(s,T1);if(!F||!$||!z||!ue)return;let ve=R=>{R.preventDefault()},D=()=>Te(R=>R+1);b.addEventListener("webglcontextlost",ve),b.addEventListener("webglcontextrestored",D);let oe=s.createBuffer(),v=s.createVertexArray();s.bindVertexArray(v),s.bindBuffer(s.ARRAY_BUFFER,oe),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,2,s.FLOAT,!1,0,0);let H=Z?s.RGBA16F:s.RGBA8,k=Z?1:.25,ae=()=>({texture:null,framebuffer:s.createFramebuffer(),width:0,height:0}),Se=ae(),he=Array.from({length:od},()=>[ae(),ae()]),Le=(R,re,me)=>{R.texture&&R.width===re&&R.height===me||(R.texture&&s.deleteTexture(R.texture),R.texture=s.createTexture(),R.width=re,R.height=me,s.bindTexture(s.TEXTURE_2D,R.texture),s.texStorage2D(s.TEXTURE_2D,1,H,re,me),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.bindFramebuffer(s.FRAMEBUFFER,R.framebuffer),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,R.texture,0))},ze=(R,re)=>(s.bindFramebuffer(s.FRAMEBUFFER,R?R.framebuffer:null),s.viewport(0,0,R?R.width:b.width,R?R.height:b.height),s.useProgram(re.program),re.uniforms),be=(R,re)=>{s.activeTexture(s.TEXTURE0+R),s.bindTexture(s.TEXTURE_2D,re)},le=s.createTexture(),se=null,pe=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),ge=R=>{if(!pe)return[255,255,255];pe.clearRect(0,0,1,1),pe.fillStyle="#ffffff",pe.fillStyle=R,pe.fillRect(0,0,1,1);let[re,me,ke]=pe.getImageData(0,0,1,1).data;return[re,me,ke]},K=R=>{let re=R.join("|");if(re===se)return;se=re;let me=Math.max(1,R.length),ke=new Uint8Array(me*4).fill(255);R.forEach((tt,Ee)=>ke.set(ge(tt),Ee*4)),s.bindTexture(s.TEXTURE_2D,le),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,me,1,0,s.RGBA,s.UNSIGNED_BYTE,ke),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)},ee=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,C={x:0,y:0,inside:!1},g={time:0,phase:0,flow:0,kick:0,intro:h.current.intro&&!ee?0:1,hoverX:.5,hoverY:.5,smoothX:0,smoothY:0,touch:0,governor:1,slow:0,quick:0},Y=[],Re=new Float32Array(id*4),A=0,j=0,te=!0,M=()=>{let R=h.current,re=b.width,me=b.height,ke=Math.max(1,q.clientWidth),tt=Math.max(1,q.clientHeight),Ee=Math.max(ud,R.scale*g.governor),Et=Math.max(1,Math.round(re*Ee)),st=Math.max(1,Math.round(me*Ee)),nt=Et===re&&st===me;s.bindVertexArray(v),Le(Se,Et,st),he.forEach((Ae,Ce)=>{let ht=Math.max(1,Math.round(ke/2**(Ce+1))),ct=Math.max(1,Math.round(tt/2**(Ce+1)));Le(Ae[0],ht,ct),Le(Ae[1],ht,ct)}),K(R.colors);let qe=Et/ke,$e=R.mouseInteraction?g.touch:0,Tn=ke>0?g.smoothX/ke*2-1:0,rr=tt>0?g.smoothY/tt*2-1:0,Ue=.06*R.mouseStrength*$e*Math.min(Et,st)*.5,Fe=R.offsetX*qe+Tn*Ue,it=R.offsetY*qe-rr*Ue,we=g.phase,Ft;if(R.animation===0){let Ae=we*.2,Ce=Math.cos(Ae);Ft=[Ce,0,Math.cos(Ae+11),0,1,0,Math.cos(Ae+33),0,Ce]}else if(R.animation===1)Ft=jo(jo(_1(we*.17),Qa(we*.21)),Ya(we*.31));else{let Ae=g.hoverX*2-1,Ce=g.hoverY*2-1;Ft=jo(Qa(Ae*.6),Ya(Ce*.6))}if(R.animation!==2&&$e>0){let Ae=.3*R.mouseStrength*$e;Ft=jo(Ft,jo(Qa(Tn*Ae),Ya(rr*Ae)))}Re.fill(0),Y.forEach((Ae,Ce)=>{let ht=Ae.age/ad;Re.set([Ae.age*1.7,1.6*Math.pow(1-ht,1.6),.2+Ae.age*.16,.35*Math.exp(-Ae.age*7)],Ce*4)});let Cn=.5*Math.min(Et,st),rn=Math.hypot(Et*.5+Math.abs(Fe),st*.5+Math.abs(it))/Math.max(Cn,1),on=1-Math.pow(1-g.intro,3),De=ze(Se,F);if(be(0,le),s.uniform1i(De.uGradient,0),s.uniform2f(De.uResolution,Et,st),s.uniform1f(De.uTime,g.time),s.uniform1f(De.uPhase,we),s.uniform1f(De.uIntensity,R.intensity),s.uniformMatrix3fv(De.uOrient,!1,Ft),s.uniform1i(De.uColorCount,R.colors.length),s.uniform1f(De.uDistort,R.distort),s.uniform2f(De.uOffset,Fe,it),s.uniform1f(De.uNoiseAmount,R.grain),s.uniform1i(De.uRayCount,R.rayCount),s.uniform1f(De.uZoom,R.zoom),s.uniform1f(De.uRayWidth,R.rayWidth),s.uniform1f(De.uTwist,R.twist),s.uniform1f(De.uFlow,g.flow),s.uniform1f(De.uCenterFade,R.centerFade*Math.max(1,R.zoom)),s.uniform4f(De.uPointer,g.smoothX*qe,(tt-g.smoothY)*qe,R.mouseInteraction?.7*R.mouseStrength*$e:0,.45),s.uniform4fv(De.uPulses,Re),s.uniform3f(De.uIntro,on*(rn+.6)/.7,1.6*(1-g.intro),g.intro<1?1:0),s.uniform1f(De.uEncode,k),s.drawArrays(s.TRIANGLES,0,3),R.glow>0){let Ae=Se;he.forEach(([Ce,ht])=>{let ct=ze(Ce,$);be(0,Ae.texture),s.uniform1i(ct.uSource,0),s.uniform2f(ct.uTarget,Ce.width,Ce.height),s.uniform2f(ct.uTexel,1/Ae.width,1/Ae.height),s.uniform1f(ct.uLimit,3*k),s.drawArrays(s.TRIANGLES,0,3);let Pt=ze(ht,z);be(0,Ce.texture),s.uniform1i(Pt.uSource,0),s.uniform2f(Pt.uTarget,ht.width,ht.height),s.uniform2f(Pt.uStep,1/Ce.width,0),s.drawArrays(s.TRIANGLES,0,3),Pt=ze(Ce,z),be(0,ht.texture),s.uniform1i(Pt.uSource,0),s.uniform2f(Pt.uTarget,Ce.width,Ce.height),s.uniform2f(Pt.uStep,0,1/ht.height),s.drawArrays(s.TRIANGLES,0,3),Ae=Ce})}let lt=ze(null,ue);be(0,Se.texture),s.uniform1i(lt.uScene,0),he.forEach(([Ae],Ce)=>{be(Ce+1,Ae.texture),s.uniform1i(lt[`uBloom${Ce}`],Ce+1)}),s.uniform2f(lt.uSceneSize,Et,st),s.uniform2f(lt.uView,re,me),s.uniform1f(lt.uExact,nt?1:0),s.uniform1f(lt.uDecode,1/k),s.uniform1f(lt.uBloom,R.glow),s.uniform1f(lt.uFade,R.fade),s.uniform1f(lt.uLightMode,R.lightMode?1:0),s.drawArrays(s.TRIANGLES,0,3);for(let Ae=od;Ae>=0;Ae--)be(Ae,null)},y=R=>{R>1/40?(g.slow+=1,g.quick=0):R<1/55&&(g.quick+=1,g.slow=0),g.slow>20?(g.governor=Math.max(.5,g.governor*.85),g.slow=0):g.quick>180&&g.governor<1&&(g.governor=Math.min(1,g.governor*1.1),g.quick=0)},w=R=>{if(A=0,!te||document.hidden)return;let re=h.current,me=j?Math.min(.05,(R-j)/1e3):1/60;j&&y((R-j)/1e3),j=R,!re.intro||ee?g.intro=1:g.intro<1&&(g.intro=Math.min(1,g.intro+me/C1));let ke=3*Math.pow(1-g.intro,2),tt=!re.paused&&!ee;tt&&(g.time+=me,g.phase+=me*re.speed*(1+ke)+g.kick*me,g.flow+=me*re.flow*1.2),g.kick*=Math.exp(-me*3.5),g.kick<.001&&(g.kick=0);let Ee=re.mouseInteraction&&C.inside&&!ee,Et=.02+re.hoverDampness*.5,st=1-Math.exp(-me/Et);if(Ee&&g.touch<.01&&(g.smoothX=C.x,g.smoothY=C.y),g.smoothX+=(C.x-g.smoothX)*st,g.smoothY+=(C.y-g.smoothY)*st,g.touch+=((Ee?1:0)-g.touch)*(1-Math.exp(-me*(Ee?5:2.5))),re.animation===2&&C.inside){let qe=Math.max(1,q.clientWidth),$e=Math.max(1,q.clientHeight);g.hoverX+=(Zn(C.x/qe,0,1)-g.hoverX)*st,g.hoverY+=(Zn(C.y/$e,0,1)-g.hoverY)*st}for(let qe=Y.length-1;qe>=0;qe--)Y[qe].age+=me,Y[qe].age>ad&&Y.splice(qe,1);M();let nt=g.intro<1||Y.length>0||g.kick>0||Math.abs((Ee?1:0)-g.touch)>.002||Math.abs(C.x-g.smoothX)+Math.abs(C.y-g.smoothY)>.2;tt&&(re.speed!==0||re.grain>0||re.flow!==0)||nt?A=requestAnimationFrame(w):j=0},J=()=>{!A&&te&&!document.hidden&&(A=requestAnimationFrame(w))},xe=()=>{let R=h.current,re=Math.max(1,q.clientWidth),me=Math.max(1,q.clientHeight),ke=Math.min(R.dpr||window.devicePixelRatio||1,2);b.width=Math.max(1,Math.round(re*ke)),b.height=Math.max(1,Math.round(me*ke)),M(),J()},Ne=R=>{let re=q.getBoundingClientRect(),me=R.clientX-re.left,ke=R.clientY-re.top;return{x:me,y:ke,inside:me>=0&&ke>=0&&me<=re.width&&ke<=re.height}},X=R=>{let re=Ne(R);C.x=re.x,C.y=re.y,C.inside=re.inside,J()},ne=R=>{let re=Ne(R);if(!re.inside)return;C.x=re.x,C.y=re.y,C.inside=!0;let me=h.current;me.mouseInteraction&&me.clickBurst&&!ee&&(Y.length>=id&&Y.shift(),Y.push({age:0}),g.kick=Math.min(5,g.kick+2.4)),J()},de=()=>{C.inside=!1,J()},ce=()=>{j=0,J()},Oe=new ResizeObserver(xe);Oe.observe(q);let Be=new IntersectionObserver(R=>{te=R.some(re=>re.isIntersecting),te&&(j=0,J())});Be.observe(q),window.addEventListener("pointermove",X,{passive:!0}),window.addEventListener("pointerdown",ne,{passive:!0}),document.documentElement.addEventListener("pointerleave",de),document.addEventListener("visibilitychange",ce),xe();let St=h.current.dpr;return ie.current=()=>{let R=h.current;if(R.dpr!==St){St=R.dpr,xe();return}A||M(),J()},()=>{cancelAnimationFrame(A),ie.current=null,b.removeEventListener("webglcontextlost",ve),b.removeEventListener("webglcontextrestored",D),Oe.disconnect(),Be.disconnect(),window.removeEventListener("pointermove",X),window.removeEventListener("pointerdown",ne),document.documentElement.removeEventListener("pointerleave",de),document.removeEventListener("visibilitychange",ce),[Se,...he.flat()].forEach(R=>{R.texture&&s.deleteTexture(R.texture),s.deleteFramebuffer(R.framebuffer)}),s.deleteTexture(le),[F,$,z,ue].forEach(R=>s.deleteProgram(R.program)),s.deleteBuffer(oe),s.deleteVertexArray(v),!b.isConnected&&!s.isContextLost()&&s.getExtension("WEBGL_lose_context")?.loseContext()}},[Me]),(0,mn.useEffect)(()=>{ie.current?.()}),(0,Ka.jsx)("div",{ref:T,className:`prismatic-burst-container${G?` ${G}`:""}`,style:L,children:(0,Ka.jsx)("canvas",{ref:c,className:"prismatic-burst-canvas",style:V&&V!=="none"?{mixBlendMode:V}:void 0,"aria-hidden":"true"})})},dd=L1;var Jn=Ve(Vt(),1);var qa=Ve(pt(),1),A1=`#version 300 es
precision highp float;
in vec2 aPoint;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uFrame;
uniform float uAmplitude;
uniform float uDistance;
uniform vec2 uMouse;
uniform float uCount;
uniform float uThickness;
uniform float uSoftness;
uniform float uWaves;
uniform float uSplit;
uniform float uFray;
uniform float uSeed;
uniform vec2 uTurn;
uniform vec4 uPart;
uniform float uTaper;
out float vEdge;
out float vBand;
out float vDraw;
out float vAlpha;
out float vIndex;

float Perlin2D(vec2 P) {
  vec2 Pi = floor(P);
  vec4 Pf_Pfmin1 = P.xyxy - vec4(Pi, Pi + 1.0);
  vec4 Pt = vec4(Pi.xy, Pi.xy + 1.0);
  Pt = Pt - floor(Pt * (1.0 / 71.0)) * 71.0;
  Pt += vec2(26.0, 161.0).xyxy;
  Pt *= Pt;
  Pt = Pt.xzxz * Pt.yyww;
  vec4 hash_x = fract(Pt * (1.0 / 951.135664));
  vec4 hash_y = fract(Pt * (1.0 / 642.949883));
  vec4 grad_x = hash_x - 0.49999;
  vec4 grad_y = hash_y - 0.49999;
  vec4 grad_results = inversesqrt(grad_x * grad_x + grad_y * grad_y) * (grad_x * Pf_Pfmin1.xzxz + grad_y * Pf_Pfmin1.yyww);
  grad_results *= 1.4142135623730950;
  vec2 blend = Pf_Pfmin1.xy * Pf_Pfmin1.xy * Pf_Pfmin1.xy * (Pf_Pfmin1.xy * (Pf_Pfmin1.xy * 6.0 - 15.0) + 10.0);
  vec4 blend2 = vec4(blend, vec2(1.0 - blend));
  return dot(grad_results, blend2.zxzx * blend2.wwyy);
}

void main() {
  float perc = float(gl_InstanceID) / uCount;
  float x = aPoint.x;
  float pixel = 1.0 / max(uResolution.x, uResolution.y);
  float splitPoint = uSplit + perc * uFray;
  float amplitudeNormal = smoothstep(splitPoint, max(0.7, splitPoint + 0.2), x);
  float finalAmplitude = amplitudeNormal * 0.5 * uAmplitude * (1.0 + (uMouse.y - 0.5) * 0.2);
  float timeScaled = uTime / 10.0 + (uMouse.x - 0.5);
  float blur = smoothstep(splitPoint, splitPoint + 0.05, x) * perc;
  float xnoise = mix(
    Perlin2D(vec2(timeScaled * 2.5 + uSeed, (x * uWaves + perc) * 2.5)),
    Perlin2D(vec2(timeScaled * 3.5 + uSeed, (x * uWaves + timeScaled) * 3.5)) / 1.5,
    x * 0.3
  );
  float y = 0.5 + (perc - 0.5) * uDistance + xnoise / 2.0 * finalAmplitude;
  vec2 local = vec2((x - 0.5) * uFrame.x, (y - 0.5) * uFrame.y);
  if (uPart.z > 0.0) {
    vec2 delta = local - uPart.xy;
    float reach = uPart.w;
    float pull = exp(-dot(delta, delta) / (reach * reach));
    local.y += delta.y * pull * uPart.z;
  }
  float width = 7.0 * uThickness * pixel * (1.0 - perc);
  float band = (width / 2.0 + 10.0 * uSoftness * pixel * blur) * uFrame.y;
  float draw = max(band, 1.0);
  local.y += aPoint.y * draw;
  vec2 turned = vec2(local.x * uTurn.x - local.y * uTurn.y, local.x * uTurn.y + local.y * uTurn.x);
  gl_Position = vec4(turned / (uResolution * 0.5), 0.0, 1.0);
  vEdge = aPoint.y * draw;
  vBand = band;
  vDraw = draw;
  vAlpha = 1.0 - smoothstep(0.0, 1.0, pow(perc, 0.3)) * uTaper;
  vIndex = perc;
}`,b1=`#version 300 es
precision highp float;
in float vEdge;
in float vBand;
in float vDraw;
in float vAlpha;
in float vIndex;
uniform vec3 uColor;
uniform vec3 uAccent;
out vec4 outColor;
void main() {
  float coverage = (1.0 - smoothstep(0.0, vDraw, abs(vEdge))) * (vBand / vDraw) * vAlpha;
  outColor = vec4(mix(uColor, uAccent, vIndex) * coverage, coverage);
}`,F1=`#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,N1=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uLines;
uniform vec2 uResolution;
uniform float uFade;
uniform float uOpacity;
uniform float uCurve;
out vec4 outColor;

float smootherstep(float edge, float x) {
  float t = clamp(x / edge, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  vec4 lines = texture(uLines, vUv);
  float alpha = lines.a;
  vec3 color = alpha > 0.0001 ? lines.rgb / alpha : vec3(0.0);
  float mask = uOpacity;
  if (uFade > 0.0) {
    vec2 px = vUv * uResolution;
    float edge = uFade * min(uResolution.x, uResolution.y) * 0.5;
    mask *= smootherstep(edge, px.x) * smootherstep(edge, uResolution.x - px.x);
    mask *= smootherstep(edge, px.y) * smootherstep(edge, uResolution.y - px.y);
  }
  outColor = vec4(color * pow(alpha, uCurve), alpha) * mask;
}`,md=1920,pn=(e,t,n)=>Math.min(n,Math.max(t,e)),pd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},hd=(e,t,n)=>{let r=pd(e,e.VERTEX_SHADER,t),o=pd(e,e.FRAGMENT_SHADER,n),i=e.createProgram();return!r||!o||!i?null:(e.attachShader(i,r),e.attachShader(i,o),e.linkProgram(i),e.deleteShader(r),e.deleteShader(o),e.getProgramParameter(i,e.LINK_STATUS)?i:(e.deleteProgram(i),null))},vd=(e,t,n)=>{let r={};for(let o of n)r[o]=e.getUniformLocation(t,o);return r},D1=({color:e=[1,1,1],accentColor:t,amplitude:n=1.7,distance:r=.4,enableMouseInteraction:o=!1,lineCount:i=90,thickness:l=.6,softness:u=1.3,speed:a=.6,waves:m=1.05,split:S=.04,fray:E=.5,angle:x=25,seed:N=0,parting:I=0,taper:O=.85,brightness:ye=1.4,fade:d=0,opacity:f=1,paused:p=!1,...P})=>{let U=(0,Jn.useRef)(null),W=(0,Jn.useRef)(null),V=(0,Jn.useRef)(null),B=`${Array.isArray(e)?e.join(","):String(e)}|${Array.isArray(t)?t.join(","):String(t??"")}`,fe={color:e,accentColor:t,colorKey:B,amplitude:n,distance:r,enableMouseInteraction:o,lineCount:pn(Math.round(i),1,400),thickness:Math.max(0,l),softness:Math.max(0,u),speed:a,waves:Math.max(0,m),split:pn(S,0,1),fray:pn(E,0,1),angle:x,seed:N,parting:pn(I,0,1),taper:pn(O,0,1),brightness:pn(ye,.25,2),fade:pn(d,0,1),opacity:pn(f,0,1),paused:p},G=(0,Jn.useRef)(fe);G.current=fe,(0,Jn.useEffect)(()=>{let c=U.current,ie=W.current,h=ie?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!c||!ie||!h)return;let Me=hd(h,A1,b1),Te=hd(h,F1,N1);if(!Me||!Te)return;let q=vd(h,Me,["uTime","uResolution","uFrame","uAmplitude","uDistance","uMouse","uCount","uThickness","uSoftness","uWaves","uSplit","uFray","uSeed","uTurn","uPart","uTaper","uColor","uAccent"]),b=vd(h,Te,["uLines","uResolution","uFade","uOpacity","uCurve"]),s=h.createVertexArray(),Z=h.createBuffer();h.bindVertexArray(s),h.bindBuffer(h.ARRAY_BUFFER,Z);let F=h.getAttribLocation(Me,"aPoint");h.enableVertexAttribArray(F),h.vertexAttribPointer(F,2,h.FLOAT,!1,0,0);let $=h.createVertexArray(),z=h.createBuffer();h.bindVertexArray($),h.bindBuffer(h.ARRAY_BUFFER,z),h.bufferData(h.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),h.STATIC_DRAW);let ue=h.getAttribLocation(Te,"aPosition");h.enableVertexAttribArray(ue),h.vertexAttribPointer(ue,2,h.FLOAT,!1,0,0),h.bindVertexArray(null);let ve=h.createTexture(),D=h.createFramebuffer();h.bindTexture(h.TEXTURE_2D,ve),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.NEAREST),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAG_FILTER,h.NEAREST),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE);let oe=document.createElement("canvas");oe.width=1,oe.height=1;let v=oe.getContext("2d",{willReadFrequently:!0}),H=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,k={time:0,width:1,height:1,segments:0,colorKey:"",color:[1,1,1],accent:[1,1,1],mouse:[.5,.5],targetMouse:[.5,.5],pointer:[0,0],targetPointer:[0,0],presence:0,inside:!1},ae=0,Se=0,he=!0,Le=!0,ze=A=>{if(Array.isArray(A))return[0,1,2].map(y=>pn(Number(A[y]??1),0,1));if(!v)return[1,1,1];v.clearRect(0,0,1,1),v.fillStyle="#ffffff",v.fillStyle=String(A),v.fillRect(0,0,1,1);let[j,te,M]=v.getImageData(0,0,1,1).data;return[j/255,te/255,M/255]},be=A=>{A.colorKey!==k.colorKey&&(k.colorKey=A.colorKey,k.color=ze(A.color),k.accent=A.accentColor===void 0||A.accentColor===null?k.color:ze(A.accentColor))},le=A=>{if(A===k.segments)return;k.segments=A;let j=new Float32Array((A+1)*4);for(let te=0;te<=A;te++){let M=te/A;j.set([M,-1,M,1],te*4)}h.bindBuffer(h.ARRAY_BUFFER,Z),h.bufferData(h.ARRAY_BUFFER,j,h.STATIC_DRAW)},se=()=>{let A=Math.max(1,c.clientWidth),j=Math.max(1,c.clientHeight),te=Math.min(window.devicePixelRatio||1,2),M=Math.max(A,j)*te,y=M>md?te*md/M:te;ie.width=Math.max(1,Math.round(A*y)),ie.height=Math.max(1,Math.round(j*y)),k.width=A,k.height=j,h.bindTexture(h.TEXTURE_2D,ve),h.texImage2D(h.TEXTURE_2D,0,h.RGBA,ie.width,ie.height,0,h.RGBA,h.UNSIGNED_BYTE,null),h.bindFramebuffer(h.FRAMEBUFFER,D),h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,ve,0),h.bindFramebuffer(h.FRAMEBUFFER,null),le(pn(Math.round(A/3),96,640)),pe()},pe=()=>{let A=G.current;be(A);let j=ie.width,te=ie.height,M=A.angle*Math.PI/180,y=Math.cos(M),w=Math.sin(M),J=Math.abs(j*y)+Math.abs(te*w),xe=Math.abs(j*w)+Math.abs(te*y),Ne=j/k.width,X=A.enableMouseInteraction?k.mouse:[.5,.5],ne=A.parting*k.presence*2,de=k.pointer[0]*Ne,ce=k.pointer[1]*Ne,Oe=[de*y+ce*w,-de*w+ce*y];h.bindFramebuffer(h.FRAMEBUFFER,D),h.viewport(0,0,j,te),h.clearColor(0,0,0,0),h.clear(h.COLOR_BUFFER_BIT),h.enable(h.BLEND),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA),h.useProgram(Me),h.uniform1f(q.uTime,k.time),h.uniform2f(q.uResolution,j,te),h.uniform2f(q.uFrame,J,xe),h.uniform1f(q.uAmplitude,A.amplitude),h.uniform1f(q.uDistance,A.distance),h.uniform2f(q.uMouse,X[0],X[1]),h.uniform1f(q.uCount,A.lineCount),h.uniform1f(q.uThickness,A.thickness),h.uniform1f(q.uSoftness,A.softness),h.uniform1f(q.uWaves,A.waves),h.uniform1f(q.uSplit,A.split),h.uniform1f(q.uFray,A.fray),h.uniform1f(q.uSeed,A.seed*13.37),h.uniform2f(q.uTurn,y,w),h.uniform4f(q.uPart,Oe[0],Oe[1],ne,Math.min(j,te)*.16),h.uniform1f(q.uTaper,A.taper),h.uniform3f(q.uColor,k.color[0],k.color[1],k.color[2]),h.uniform3f(q.uAccent,k.accent[0],k.accent[1],k.accent[2]),h.bindVertexArray(s),h.drawArraysInstanced(h.TRIANGLE_STRIP,0,(k.segments+1)*2,A.lineCount),h.bindFramebuffer(h.FRAMEBUFFER,null),h.viewport(0,0,j,te),h.disable(h.BLEND),h.clear(h.COLOR_BUFFER_BIT),h.useProgram(Te),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,ve),h.uniform1i(b.uLines,0),h.uniform2f(b.uResolution,j,te),h.uniform1f(b.uFade,A.fade),h.uniform1f(b.uOpacity,A.opacity),h.uniform1f(b.uCurve,2/A.brightness),h.bindVertexArray($),h.drawArrays(h.TRIANGLES,0,3),h.bindVertexArray(null)},ge=A=>{if(ae=0,!Le||!he||document.hidden)return;let j=G.current,te=Se?Math.min(.05,(A-Se)/1e3):1/60;Se=A;let M=!j.paused&&!H;M&&(k.time+=te*j.speed);let y=1-Math.exp(-te*3);k.mouse[0]+=(k.targetMouse[0]-k.mouse[0])*y,k.mouse[1]+=(k.targetMouse[1]-k.mouse[1])*y;let w=1-Math.exp(-te*10);k.pointer[0]+=(k.targetPointer[0]-k.pointer[0])*w,k.pointer[1]+=(k.targetPointer[1]-k.pointer[1])*w,k.presence+=((k.inside&&j.parting>0?1:0)-k.presence)*(1-Math.exp(-te*4)),pe();let J=Math.abs(k.targetMouse[0]-k.mouse[0])>5e-4||Math.abs(k.targetMouse[1]-k.mouse[1])>5e-4||Math.abs(k.targetPointer[0]-k.pointer[0])>.05||Math.abs(k.targetPointer[1]-k.pointer[1])>.05||Math.abs((k.inside&&j.parting>0?1:0)-k.presence)>.002;M||J?ae=requestAnimationFrame(ge):Se=0},K=()=>{!ae&&Le&&he&&!document.hidden&&(ae=requestAnimationFrame(ge))},ee=A=>{let j=c.getBoundingClientRect(),te=(A.clientX-j.left)/Math.max(1,j.width),M=(A.clientY-j.top)/Math.max(1,j.height),y=te>=0&&te<=1&&M>=0&&M<=1;y?(k.targetMouse=[te,1-M],k.targetPointer=[A.clientX-j.left-j.width/2,j.height/2-(A.clientY-j.top)],!k.inside&&k.presence<.01&&(k.pointer=[...k.targetPointer])):k.inside&&(k.targetMouse=[.5,.5]),k.inside=y,K()},C=()=>{k.inside=!1,k.targetMouse=[.5,.5],K()},g=()=>{Se=0,K()},Y=new ResizeObserver(se);Y.observe(c);let Re=new IntersectionObserver(A=>{he=A.some(j=>j.isIntersecting),he&&(Se=0,K())});return Re.observe(c),window.addEventListener("pointermove",ee,{passive:!0}),document.documentElement.addEventListener("pointerleave",C),document.addEventListener("visibilitychange",g),se(),V.current=()=>{ae||pe(),K()},()=>{Le=!1,cancelAnimationFrame(ae),V.current=null,Y.disconnect(),Re.disconnect(),window.removeEventListener("pointermove",ee),document.documentElement.removeEventListener("pointerleave",C),document.removeEventListener("visibilitychange",g),h.deleteFramebuffer(D),h.deleteTexture(ve),h.deleteBuffer(Z),h.deleteBuffer(z),h.deleteVertexArray(s),h.deleteVertexArray($),h.deleteProgram(Me),h.deleteProgram(Te)}},[]),(0,Jn.useEffect)(()=>{V.current?.()});let{className:L="",...T}=P;return(0,qa.jsx)("div",{ref:U,className:`threads-container${L?` ${L}`:""}`,...T,children:(0,qa.jsx)("canvas",{ref:W,className:"threads-canvas","aria-hidden":"true"})})},gd=D1;var er=Ve(Vt(),1);var Za=Ve(pt(),1),I1=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,z1=`#version 300 es
precision highp float;
uniform vec2 uView;
uniform vec2 uScale;
uniform float uZoom;
uniform vec2 uTurn;
uniform float uTime;
uniform float uFlow;
uniform float uWarp;
uniform vec3 uSeed;
uniform vec4 uPointer;
uniform vec2 uDrag;
uniform float uUnfold;
uniform float uDither;
out vec4 outColor;

vec4 sigmoid(vec4 x) {
  return 1.0 / (1.0 + exp(-x));
}

vec4 cppn(vec2 coordinate, vec3 latent) {
  vec4 buf[8];
  buf[6]=vec4(coordinate.x,coordinate.y,latent.x,latent.y);
  buf[7]=vec4(latent.z,sqrt(coordinate.x*coordinate.x+coordinate.y*coordinate.y),0.,0.);
  buf[0]=mat4(vec4(6.5404263,-3.6126034,0.7590882,-1.13613),vec4(2.4582713,3.1660357,1.2219609,0.06276096),vec4(-5.478085,-6.159632,1.8701609,-4.7742867),vec4(6.039214,-5.542865,-0.90925294,3.251348))*buf[6]+mat4(vec4(0.8473259,-5.722911,3.975766,1.6522468),vec4(-0.24321538,0.5839259,-1.7661959,-5.350116),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(0.21808943,1.1243913,-1.7969975,5.0294676);
  buf[1]=mat4(vec4(-3.3522482,-6.0612736,0.55641043,-4.4719114),vec4(0.8631464,1.7432913,5.643898,1.6106541),vec4(2.4941394,-3.5012043,1.7184316,6.357333),vec4(3.310376,8.209261,1.1355612,-1.165539))*buf[6]+mat4(vec4(5.24046,-13.034365,0.009859298,15.870829),vec4(2.987511,3.129433,-0.89023495,-1.6822904),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-5.9457836,-6.573602,-0.8812491,1.5436668);
  buf[0]=sigmoid(buf[0]);buf[1]=sigmoid(buf[1]);
  buf[2]=mat4(vec4(-15.219568,8.095543,-2.429353,-1.9381982),vec4(-5.951362,4.3115187,2.6393783,1.274315),vec4(-7.3145227,6.7297835,5.2473326,5.9411426),vec4(5.0796127,8.979051,-1.7278991,-1.158976))*buf[6]+mat4(vec4(-11.967154,-11.608155,6.1486754,11.237008),vec4(2.124141,-6.263192,-1.7050359,-0.7021966),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-4.17164,-3.2281182,-4.576417,-3.6401186);
  buf[3]=mat4(vec4(3.1832156,-13.738922,1.879223,3.233465),vec4(0.64300746,12.768129,1.9141049,0.50990224),vec4(-0.049295485,4.4807224,1.4733979,1.801449),vec4(5.0039253,13.000481,3.3991797,-4.5561905))*buf[6]+mat4(vec4(-0.1285731,7.720628,-3.1425676,4.742367),vec4(0.6393625,3.714393,-0.8108378,-0.39174938),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-1.1811101,-21.621881,0.7851888,1.2329718);
  buf[2]=sigmoid(buf[2]);buf[3]=sigmoid(buf[3]);
  buf[4]=mat4(vec4(5.214916,-7.183024,2.7228765,2.6592617),vec4(-5.601878,-25.3591,4.067988,0.4602802),vec4(-10.57759,24.286327,21.102104,37.546658),vec4(4.3024497,-1.9625226,2.3458803,-1.372816))*buf[0]+mat4(vec4(-17.6526,-10.507558,2.2587414,12.462782),vec4(6.265566,-502.75443,-12.642513,0.9112289),vec4(-10.983244,20.741234,-9.701768,-0.7635988),vec4(5.383626,1.4819539,-4.1911616,-4.8444734))*buf[1]+mat4(vec4(12.785233,-16.345072,-0.39901125,1.7955981),vec4(-30.48365,-1.8345358,1.4542528,-1.1118771),vec4(19.872723,-7.337935,-42.941723,-98.52709),vec4(8.337645,-2.7312303,-2.2927687,-36.142323))*buf[2]+mat4(vec4(-16.298317,3.5471997,-0.44300047,-9.444417),vec4(57.5077,-35.609753,16.163465,-4.1534753),vec4(-0.07470326,-3.8656476,-7.0901804,3.1523974),vec4(-12.559385,-7.077619,1.490437,-0.8211543))*buf[3]+vec4(-7.67914,15.927437,1.3207729,-1.6686112);
  buf[5]=mat4(vec4(-1.4109162,-0.372762,-3.770383,-21.367174),vec4(-6.2103205,-9.35908,0.92529047,8.82561),vec4(11.460242,-22.348068,13.625772,-18.693201),vec4(-0.3429052,-3.9905605,-2.4626114,-0.45033523))*buf[0]+mat4(vec4(7.3481627,-4.3661838,-6.3037653,-3.868115),vec4(1.5462853,6.5488915,1.9701879,-0.58291394),vec4(6.5858274,-2.2180402,3.7127688,-1.3730392),vec4(-5.7973905,10.134961,-2.3395722,-5.965605))*buf[1]+mat4(vec4(-2.5132585,-6.6685553,-1.4029363,-0.16285264),vec4(-0.37908727,0.53738135,4.389061,-1.3024765),vec4(-0.70647055,2.0111287,-5.1659346,-3.728635),vec4(-13.562562,10.487719,-0.9173751,-2.6487076))*buf[2]+mat4(vec4(-8.645013,6.5546675,-6.3944063,-5.5933375),vec4(-0.57783127,-1.077275,36.91025,5.736769),vec4(14.283112,3.7146652,7.1452246,-4.5958776),vec4(2.7192075,3.6021907,-4.366337,-2.3653464))*buf[3]+vec4(-5.9000807,-4.329569,1.2427121,8.59503);
  buf[4]=sigmoid(buf[4]);buf[5]=sigmoid(buf[5]);
  buf[6]=mat4(vec4(-1.61102,0.7970257,1.4675229,0.20917463),vec4(-28.793737,-7.1390953,1.5025433,4.656581),vec4(-10.94861,39.66238,0.74318546,-10.095605),vec4(-0.7229728,-1.5483948,0.7301322,2.1687684))*buf[0]+mat4(vec4(3.2547753,21.489103,-1.0194173,-3.3100595),vec4(-3.7316632,-3.3792162,-7.223193,-0.23685838),vec4(13.1804495,0.7916005,5.338587,5.687114),vec4(-4.167605,-17.798311,-6.815736,-1.6451967))*buf[1]+mat4(vec4(0.604885,-7.800309,-7.213122,-2.741014),vec4(-3.522382,-0.12359311,-0.5258442,0.43852118),vec4(9.6752825,-22.853785,2.062431,0.099892326),vec4(-4.3196306,-17.730087,2.5184598,5.30267))*buf[2]+mat4(vec4(-6.545563,-15.790176,-6.0438633,-5.415399),vec4(-43.591583,28.551912,-16.00161,18.84728),vec4(4.212382,8.394307,3.0958717,8.657522),vec4(-5.0237565,-4.450633,-4.4768,-5.5010443))*buf[3]+mat4(vec4(1.6985557,-67.05806,6.897715,1.9004834),vec4(1.8680354,2.3915145,2.5231109,4.081538),vec4(11.158006,1.7294737,2.0738268,7.386411),vec4(-4.256034,-306.24686,8.258898,-17.132736))*buf[4]+mat4(vec4(1.6889864,-4.5852966,3.8534803,-6.3482175),vec4(1.3543309,-1.2640043,9.932754,2.9079645),vec4(-5.2770967,0.07150358,-0.13962056,3.3269649),vec4(28.34703,-4.918278,6.1044083,4.085355))*buf[5]+vec4(6.6818056,12.522166,-3.7075126,-4.104386);
  buf[7]=mat4(vec4(-8.265602,-4.7027016,5.098234,0.7509808),vec4(8.6507845,-17.15949,16.51939,-8.884479),vec4(-4.036479,-2.3946867,-2.6055532,-1.9866527),vec4(-2.2167742,-1.8135649,-5.9759874,4.8846445))*buf[0]+mat4(vec4(6.7790847,3.5076547,-2.8191125,-2.7028968),vec4(-5.743024,-0.27844876,1.4958696,-5.0517144),vec4(13.122226,15.735168,-2.9397483,-4.101023),vec4(-14.375265,-5.030483,-6.2599335,2.9848232))*buf[1]+mat4(vec4(4.0950394,-0.94011575,-5.674733,4.755022),vec4(4.3809423,4.8310084,1.7425908,-3.437416),vec4(2.117492,0.16342592,-104.56341,16.949184),vec4(-5.22543,-2.994248,3.8350096,-1.9364246))*buf[2]+mat4(vec4(-5.900337,1.7946124,-13.604192,-3.8060522),vec4(6.6583457,31.911177,25.164474,91.81147),vec4(11.840538,4.1503043,-0.7314397,6.768467),vec4(-6.3967767,4.034772,6.1714606,-0.32874924))*buf[3]+mat4(vec4(3.4992442,-196.91893,-8.923708,2.8142626),vec4(3.4806502,-3.1846354,5.1725626,5.1804223),vec4(-2.4009497,15.585794,1.2863957,2.0252278),vec4(-71.25271,-62.441242,-8.138444,0.50670296))*buf[4]+mat4(vec4(-12.291733,-11.176166,-7.3474145,4.390294),vec4(10.805477,5.6337385,-0.9385842,-4.7348723),vec4(-12.869276,-7.039391,5.3029537,7.5436664),vec4(1.4593618,8.91898,3.5101583,5.840625))*buf[5]+vec4(2.2415268,-6.705987,-0.98861027,-2.117676);
  buf[6]=sigmoid(buf[6]);buf[7]=sigmoid(buf[7]);
  buf[0]=mat4(vec4(1.6794263,1.3817469,2.9625452,0.),vec4(-1.8834411,-1.4806935,-3.5924516,0.),vec4(-1.3279216,-1.0918057,-2.3124623,0.),vec4(0.2662234,0.23235129,0.44178495,0.))*buf[0]+mat4(vec4(-0.6299101,-0.5945583,-0.9125601,0.),vec4(0.17828953,0.18300213,0.18182953,0.),vec4(-2.96544,-2.5819945,-4.9001055,0.),vec4(1.4195864,1.1868085,2.5176322,0.))*buf[1]+mat4(vec4(-1.2584374,-1.0552157,-2.1688404,0.),vec4(-0.7200217,-0.52666044,-1.438251,0.),vec4(0.15345335,0.15196142,0.272854,0.),vec4(0.945728,0.8861938,1.2766753,0.))*buf[2]+mat4(vec4(-2.4218085,-1.968602,-4.35166,0.),vec4(-22.683098,-18.0544,-41.954372,0.),vec4(0.63792,0.5470648,1.1078634,0.),vec4(-1.5489894,-1.3075932,-2.6444845,0.))*buf[3]+mat4(vec4(-0.49252132,-0.39877754,-0.91366625,0.),vec4(0.95609266,0.7923952,1.640221,0.),vec4(0.30616966,0.15693925,0.8639857,0.),vec4(1.1825981,0.94504964,2.176963,0.))*buf[4]+mat4(vec4(0.35446745,0.3293795,0.59547555,0.),vec4(-0.58784515,-0.48177817,-1.0614829,0.),vec4(2.5271258,1.9991658,4.6846647,0.),vec4(0.13042648,0.08864098,0.30187556,0.))*buf[5]+mat4(vec4(-1.7718065,-1.4033192,-3.3355875,0.),vec4(3.1664357,2.638297,5.378702,0.),vec4(-3.1724713,-2.6107926,-5.549295,0.),vec4(-2.851368,-2.249092,-5.3013067,0.))*buf[6]+mat4(vec4(1.5203838,1.2212278,2.8404984,0.),vec4(1.5210563,1.2651345,2.683903,0.),vec4(2.9789467,2.4364579,5.2347264,0.),vec4(2.2270417,1.8825914,3.8028636,0.))*buf[7]+vec4(-1.5468478,-3.6171484,0.24762098,0.);
  buf[0]=sigmoid(buf[0]);
  return vec4(buf[0].x,buf[0].y,buf[0].z,1.);
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

mat2 rotate(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}

void main() {
  vec2 css = gl_FragCoord.xy * uScale;
  vec2 uv = (css * 2.0 - uView) / uView.y;
  uv.y = -uv.y;
  vec2 anchor = vec2(uView.x / uView.y, -1.0);

  vec2 pointer = vec2(uPointer.x * 2.0 - uView.x, uPointer.y * 2.0 - uView.y) / uView.y;
  vec2 offset = uv - pointer;
  float touch = uPointer.z * exp(-dot(offset, offset) / (uPointer.w * uPointer.w));
  uv = pointer + rotate(touch * 0.6) * offset;
  uv -= uDrag * touch;

  float t = uTime;
  uv = rotate(0.06 * uFlow * sin(t * 0.17)) * uv;
  uv += 0.05 * uFlow * vec2(sin(t * 0.21), cos(t * 0.13));
  uv = anchor + mat2(uTurn.x, uTurn.y, -uTurn.y, uTurn.x) * uv * 2.0 / uZoom;
  uv += uWarp * vec2(sin(uv.y * 6.283 + t * 0.5), cos(uv.x * 6.283 + t * 0.5)) * 0.05;

  vec3 latent = uSeed + 0.1 * uFlow * vec3(sin(0.3 * t), sin(0.69 * t), sin(0.44 * t));
  latent += touch * vec3(0.12, -0.1, 0.16);
  latent.z += uUnfold;

  vec3 veil = cppn(uv, latent).rgb;
  veil += (hash(gl_FragCoord.xy) - 0.5) * uDither;
  outColor = vec4(veil, 1.0);
}`,O1=`#version 300 es
precision highp float;
uniform sampler2D uField;
uniform vec2 uResolution;
uniform vec2 uTexel;
uniform vec3 uColor;
uniform vec3 uInk;
uniform float uGain;
uniform float uSheen;
uniform float uGlow;
uniform float uPresence;
uniform float uGrain;
uniform float uFade;
uniform float uOpacity;
uniform float uTime;
uniform float uLightMode;
uniform vec4 uLight;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float smootherstep(float edge, float x) {
  float t = clamp(x / max(edge, 0.0001), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float level(vec2 uv, float lod) {
  return textureLod(uField, uv, lod).b;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float base = clamp(level(uv, 0.0), 0.0, 1.0);
  float glow = 0.0;
  glow += level(uv, 2.0) * 0.4;
  glow += level(uv, 3.0) * 0.3;
  glow += level(uv, 4.0) * 0.2;
  glow += level(uv, 5.0) * 0.1;

  float dx = level(uv + vec2(uTexel.x, 0.0), 0.0) - level(uv - vec2(uTexel.x, 0.0), 0.0);
  float dy = level(uv + vec2(0.0, uTexel.y), 0.0) - level(uv - vec2(0.0, uTexel.y), 0.0);
  vec2 slope = vec2(dx / (2.0 * uTexel.x) * (uResolution.y / uResolution.x), dy / (2.0 * uTexel.y));
  vec3 normal = normalize(vec3(-slope * 0.12, 1.0));
  vec2 pixel = gl_FragCoord.xy / uResolution.y;
  vec3 toLight = normalize(vec3(uLight.xy - pixel, 0.7));
  vec3 halfway = normalize(toLight + vec3(0.0, 0.0, 1.0));
  float facing = max(dot(normal, halfway), 0.0);
  float sheen = pow(facing, 40.0) * smoothstep(0.08, 0.7, base);
  float near = uLight.z * exp(-dot(uLight.xy - pixel, uLight.xy - pixel) / 0.2);

  float energy = pow(base, 2.2) * uGain * (1.0 + near * 0.4);
  energy += pow(glow, 2.2) * uGlow * uGain;
  energy *= uPresence;
  vec3 light = uColor * energy;
  light += uColor * energy * energy * 0.35;
  vec3 gleam = mix(uColor * 2.0, vec3(1.0), 0.55);
  light += gleam * sheen * uSheen * (0.8 + near * 0.4) * uPresence;

  float edge = uFade * 0.5;
  float mask = smootherstep(edge, uv.x) * smootherstep(edge, 1.0 - uv.x) * smootherstep(edge, uv.y) * smootherstep(edge, 1.0 - uv.y);
  mask *= uOpacity;
  float grain = (hash(gl_FragCoord.xy + fract(uTime * 7.31) * 113.0) - 0.5) * uGrain;
  float dither = (hash(gl_FragCoord.yx + 31.7) - 0.5) / 255.0;

  float peak = max(light.r, max(light.g, light.b));
  if (uLightMode > 0.5) {
    float cover = 1.0 - exp(-peak * 1.6);
    vec3 ink = mix(uInk, uInk * 0.82, smoothstep(0.5, 1.0, cover));
    ink = mix(ink, vec3(1.0), clamp(sheen * uSheen * 1.5, 0.0, 1.0) * 0.8);
    float alpha = clamp(cover * 0.85 * (1.0 + grain) + dither, 0.0, 1.0) * mask;
    outColor = vec4(ink * alpha, alpha);
  } else {
    vec3 color = 1.0 - exp(-light);
    color = pow(color, vec3(1.0 / 2.2));
    color = clamp(color + grain * peak + dither, 0.0, 1.0) * mask;
    outColor = vec4(color, max(color.r, max(color.g, color.b)));
  }
}`,U1=1.8,yd=9e5,Ho=(e,t,n)=>Math.min(n,Math.max(t,e)),B1=e=>{let t=Number(e)||0;if(!t)return[0,0,0];let n=r=>{let o=Math.sin(t*12.9898+r*78.233)*43758.5453;return o-Math.floor(o)-.5};return[n(1),n(2),n(3)]},xd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},wd=(e,t)=>{let n=xd(e,e.VERTEX_SHADER,I1),r=xd(e,e.FRAGMENT_SHADER,t),o=e.createProgram();if(!n||!r||!o)return null;if(e.attachShader(o,n),e.attachShader(o,r),e.bindAttribLocation(o,0,"aPosition"),e.linkProgram(o),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(o,e.LINK_STATUS))return e.deleteProgram(o),null;let i={},l=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let u=0;u<l;u++){let a=e.getActiveUniform(o,u);a&&(i[a.name]=e.getUniformLocation(o,a.name))}return{program:o,uniforms:i}},V1=({color:e="#6b12ff",speed:t=.5,scale:n=1,rotation:r=0,flow:o=1,warp:i=0,variation:l=0,brightness:u=1,sheen:a=0,glow:m=.4,grain:S=.03,quality:E=.5,mouseInteraction:x=!0,mouseStrength:N=1,intro:I=!0,fade:O=0,opacity:ye=1,lightMode:d=!1,paused:f=!1,dpr:p,className:P="",...U})=>{let W=(0,er.useRef)(null),V=(0,er.useRef)(null),B=(0,er.useRef)(null),fe={color:String(e),speed:t,scale:Math.max(.1,n),rotation:r,flow:Math.max(0,o),warp:Math.max(0,i),variation:l,brightness:Math.max(0,u),sheen:Math.max(0,a),glow:Math.max(0,m),grain:Math.max(0,S),quality:Ho(E,.25,1),mouseInteraction:x,mouseStrength:Math.max(0,N),intro:I,fade:Ho(O,0,1),opacity:Ho(ye,0,1),lightMode:d,paused:f,dpr:p},G=(0,er.useRef)(fe);return G.current=fe,(0,er.useEffect)(()=>{let L=W.current,T=V.current,c=T?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!L||!T||!c)return;let ie=!!c.getExtension("EXT_color_buffer_float"),h=wd(c,z1),Me=wd(c,O1);if(!h||!Me)return;let Te=c.createBuffer(),q=c.createVertexArray();c.bindVertexArray(q),c.bindBuffer(c.ARRAY_BUFFER,Te),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0);let b=c.createTexture(),s=c.createFramebuffer(),Z={width:0,height:0},F=(C,g)=>{if(Z.width===C&&Z.height===g)return;Z.width=C,Z.height=g,c.bindTexture(c.TEXTURE_2D,b);let Y=Math.floor(Math.log2(Math.max(C,g)))+1;c.texStorage2D(c.TEXTURE_2D,Y,ie?c.RGBA16F:c.RGBA8,C,g),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.bindFramebuffer(c.FRAMEBUFFER,s),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,b,0)},$=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),z=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,ue=new Map,ve=C=>{let g=ue.get(C);if(g)return g;let Y=[1,1,1];if($){$.clearRect(0,0,1,1),$.fillStyle="#ffffff",$.fillStyle=C,$.fillRect(0,0,1,1);let[Re,A,j]=$.getImageData(0,0,1,1).data;Y=[Re,A,j].map(te=>Math.pow(te/255,2.2))}return ue.set(C,Y),Y},D={width:1,height:1,fieldWidth:1,fieldHeight:1},oe={x:0,y:0,inside:!1},v={clock:0,intro:G.current.intro&&!z?0:1,touch:0,x:0,y:0,vx:0,vy:0,dragX:0,dragY:0,lightX:.5,lightY:.15},H=0,k=0,ae=!0,Se=()=>{let C=G.current,g=v.intro*v.intro*v.intro*(v.intro*(v.intro*6-15)+10);c.bindVertexArray(q),F(D.fieldWidth,D.fieldHeight);let Y=h.uniforms;c.bindFramebuffer(c.FRAMEBUFFER,s),c.viewport(0,0,Z.width,Z.height),c.useProgram(h.program);let Re=C.rotation*Math.PI/180,[A,j,te]=B1(C.variation);c.uniform2f(Y.uView,D.width,D.height),c.uniform2f(Y.uScale,D.width/Z.width,D.height/Z.height),c.uniform1f(Y.uZoom,C.scale),c.uniform2f(Y.uTurn,Math.cos(Re),Math.sin(Re)),c.uniform1f(Y.uTime,v.clock),c.uniform1f(Y.uFlow,C.flow),c.uniform1f(Y.uWarp,C.warp),c.uniform3f(Y.uSeed,.3948333106474662+A,.36+j,.14+te),c.uniform4f(Y.uPointer,v.x,v.y,v.touch*C.mouseStrength*.9,.42),c.uniform2f(Y.uDrag,v.dragX*2/D.height,v.dragY*2/D.height),c.uniform1f(Y.uUnfold,(1-g)*.45),c.uniform1f(Y.uDither,ie?0:1/255),c.drawArrays(c.TRIANGLES,0,3),c.bindTexture(c.TEXTURE_2D,b),c.generateMipmap(c.TEXTURE_2D);let M=Me.uniforms,y=ve(C.color),w=.2126*y[0]+.7152*y[1]+.0722*y[2],J=Math.min(1,.2/Math.max(w,.001)),xe=y.map(Ne=>Math.pow(Math.min(1,Ne*J),1/2.2));c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,T.width,T.height),c.useProgram(Me.program),c.uniform2f(M.uResolution,T.width,T.height),c.uniform2f(M.uTexel,1/Z.width,1/Z.height),c.uniform3fv(M.uColor,y),c.uniform3fv(M.uInk,xe),c.uniform1f(M.uGain,1.15*C.brightness),c.uniform1f(M.uSheen,.5*C.sheen),c.uniform1f(M.uGlow,C.glow),c.uniform1f(M.uPresence,g),c.uniform1f(M.uGrain,C.grain),c.uniform1f(M.uFade,C.fade),c.uniform1f(M.uOpacity,C.opacity),c.uniform1f(M.uTime,v.clock%1e3),c.uniform1f(M.uLightMode,C.lightMode?1:0),c.uniform4f(M.uLight,v.lightX*D.width/D.height,1-v.lightY,v.touch*C.mouseStrength,0),c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,b),c.uniform1i(M.uField,0),c.drawArrays(c.TRIANGLES,0,3)},he=C=>{if(H=0,!ae||document.hidden)return;let g=G.current,Y=k?Math.min(.05,(C-k)/1e3):1/60;k=C;let Re=!g.paused&&!z;Re&&(v.clock+=Y*g.speed),!g.intro||z?v.intro=1:v.intro<1&&(v.intro=Math.min(1,v.intro+Y/U1));let A=g.mouseInteraction&&oe.inside&&!z;A&&v.touch<.01&&(v.x=oe.x,v.y=oe.y);let j=1-Math.exp(-Y*9),te=v.x,M=v.y;v.x+=(oe.x-v.x)*j,v.y+=(oe.y-v.y)*j;let y=(v.x-te)/Math.max(Y,.001),w=(v.y-M)/Math.max(Y,.001),J=1-Math.exp(-Y*5);v.dragX+=(Ho(y*.12,-120,120)-v.dragX)*J,v.dragY+=(Ho(-w*.12,-120,120)-v.dragY)*J,v.touch+=((A?1:0)-v.touch)*(1-Math.exp(-Y*(A?3:1.6)));let xe=A?oe.x/D.width:.5,Ne=A?oe.y/D.height:.15,X=1-Math.exp(-Y*4);v.lightX+=(xe-v.lightX)*X,v.lightY+=(Ne-v.lightY)*X,Se();let ne=v.intro<1||Math.abs((A?1:0)-v.touch)>.002||Math.abs(v.dragX)+Math.abs(v.dragY)>.05||Math.abs(oe.x-v.x)+Math.abs(oe.y-v.y)>.3||Math.abs(xe-v.lightX)+Math.abs(Ne-v.lightY)>5e-4;Re||ne?H=requestAnimationFrame(he):k=0},Le=()=>{!H&&ae&&!document.hidden&&(H=requestAnimationFrame(he))},ze=()=>{let C=G.current,g=Math.max(1,L.clientWidth),Y=Math.max(1,L.clientHeight),Re=Math.min(C.dpr||window.devicePixelRatio||1,2);D.width=g,D.height=Y,T.width=Math.max(1,Math.round(g*Re)),T.height=Math.max(1,Math.round(Y*Re));let A=C.quality;g*Y*A*A>yd&&(A=Math.sqrt(yd/(g*Y))),D.fieldWidth=Math.max(1,Math.round(g*A)),D.fieldHeight=Math.max(1,Math.round(Y*A)),Se(),Le()},be=C=>{let g=L.getBoundingClientRect();oe.x=C.clientX-g.left,oe.y=C.clientY-g.top,oe.inside=oe.x>=0&&oe.y>=0&&oe.x<=g.width&&oe.y<=g.height,Le()},le=()=>{oe.inside=!1,Le()},se=()=>{k=0,Le()},pe=new ResizeObserver(ze);pe.observe(L);let ge=new IntersectionObserver(C=>{ae=C.some(g=>g.isIntersecting),ae&&(k=0,Le())});ge.observe(L),window.addEventListener("pointermove",be,{passive:!0}),document.documentElement.addEventListener("pointerleave",le),document.addEventListener("visibilitychange",se),ze();let K=G.current.quality,ee=G.current.dpr;return B.current=()=>{let C=G.current;if(C.quality!==K||C.dpr!==ee){K=C.quality,ee=C.dpr,ze();return}H||Se(),Le()},()=>{cancelAnimationFrame(H),B.current=null,pe.disconnect(),ge.disconnect(),window.removeEventListener("pointermove",be),document.documentElement.removeEventListener("pointerleave",le),document.removeEventListener("visibilitychange",se),c.deleteTexture(b),c.deleteFramebuffer(s),c.deleteProgram(h.program),c.deleteProgram(Me.program),c.deleteBuffer(Te),c.deleteVertexArray(q),T.isConnected||c.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,er.useEffect)(()=>{B.current?.()}),(0,Za.jsx)("div",{ref:W,className:`dark-veil-container${P?` ${P}`:""}`,...U,children:(0,Za.jsx)("canvas",{ref:V,className:"dark-veil-canvas","aria-hidden":"true"})})},Sd=V1;var tr=Ve(Vt(),1);var es=Ve(pt(),1),Ja=5,Pd=3,W1=2.4,G1=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,X1=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[${Ja}];
uniform int uStopCount;
uniform float uAmplitude;
uniform float uBlend;
uniform float uHeight;
uniform float uScale;
uniform float uGlow;
uniform float uBrightness;
uniform int uLayers;
uniform float uFlip;
uniform vec3 uPointer;
uniform float uReveal;
uniform float uOpacity;
uniform float uLightMode;
out vec4 outColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float smootherstep(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * float(uStopCount - 1);
  int i = int(min(floor(x), float(uStopCount - 2)));
  float f = x - float(i);
  f = f * f * (3.0 - 2.0 * f);
  vec3 lch = mix(uStops[i], uStops[i + 1], f);
  lch.x = mix(lch.x, min(lch.x, 0.7), uLightMode);
  return toSrgb(oklabToLinear(vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z))));
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float y = 1.0 - frag.y / uResolution.y;
  y = mix(y, 1.0 - y, uFlip);
  float u = frag.x / uResolution.x;
  float X = (frag.x - uResolution.x * 0.5) / uResolution.y;
  float t = uTime;
  float reach = uPointer.z * exp(-pow((X - uPointer.x) / 0.38, 2.0));

  vec3 glow = vec3(0.0);
  float cover = 0.0;
  for (int k = 0; k < ${Pd}; k++) {
    if (k >= uLayers) break;
    float layer = float(k);
    float seed = layer * 13.7;
    float pace = t * (1.0 - layer * 0.18);
    float warp = snoise(vec2(X * 0.45 * uScale + pace * 0.02 + seed, pace * 0.05 + seed));
    float wave = snoise(vec2(X * 0.75 * uScale + warp * 0.35 - pace * 0.03 + seed, pace * 0.07 - seed)) * 0.72
      + snoise(vec2(X * 1.6 * uScale + warp * 0.5 + pace * 0.04 - seed, pace * 0.1 + seed * 0.5)) * 0.28;
    float hem = uHeight + layer * 0.07 + wave * 0.15 * uAmplitude;
    hem += reach * 0.08 * (layer < 0.5 ? 1.0 : 0.4);
    hem = mix(-0.25, hem, uReveal);

    float soft = (0.04 + uBlend * 0.16) * (1.0 + layer * 0.9);
    float rise = hem - y;
    float low = -soft - uGlow * 0.14;
    float high = 0.26 + soft * 0.6;
    float body = pow(smootherstep(low, high, rise), 1.5 + uGlow * 0.6);
    float lobes = 0.86 + 0.14 * snoise(vec2(X * 0.9 * uScale - pace * 0.025 + seed, y * 0.3 + pace * 0.04));
    float alpha = body * lobes * (layer < 0.5 ? 1.0 : 0.32 / layer);
    alpha = clamp(alpha * (1.0 + reach * 0.25 * smootherstep(0.9, 0.0, abs(y - hem))), 0.0, 1.0);

    vec3 tint = ramp(u + 0.05 * sin(pace * 0.08 + layer * 2.3) + layer * 0.1 + max(rise, 0.0) * 0.05);
    glow = 1.0 - (1.0 - glow) * (1.0 - tint * alpha);
    cover = 1.0 - (1.0 - cover) * (1.0 - alpha);
  }

  float fade = smootherstep(0.0, 0.7, uReveal) * uOpacity;
  float strength = clamp(uBrightness, 0.0, 2.0);
  glow *= fade * min(strength, 1.0);
  cover *= fade * min(strength, 1.0);
  glow = 1.0 - pow(1.0 - glow, vec3(max(strength, 1.0)));
  float dither = (hash(frag) - 0.5) / 255.0;

  if (uLightMode > 0.5) {
    vec3 tint = cover > 0.0001 ? glow / cover : vec3(0.0);
    cover *= smootherstep(0.0, 0.25, cover);
    float alpha = cover * 0.7;
    outColor = vec4(tint * alpha + dither, clamp(alpha + dither, 0.0, 1.0));
    return;
  }
  outColor = vec4(glow + dither, clamp(cover + dither, 0.0, 1.0));
}`,$o=(e,t,n)=>Math.min(n,Math.max(t,e)),j1=e=>{let[t,n,r]=e.map(a=>a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4)),o=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),l=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r),u=[.2104542553*o+.793617785*i-.0040720468*l,1.9779984951*o-2.428592205*i+.4505937099*l,.0259040371*o+.7827717662*i-.808675766*l];return[u[0],Math.hypot(u[1],u[2]),Math.atan2(u[2],u[1])]},H1=e=>{let t=e.findIndex(o=>o[1]>.02),r=t===-1?0:e[t][2];return e.map(o=>{let i=o[1]>.02?o[2]:r;for(;i-r>Math.PI;)i-=Math.PI*2;for(;i-r<-Math.PI;)i+=Math.PI*2;return r=i,[o[0],o[1],i]})},Ed=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},$1=e=>{let t=Ed(e,e.VERTEX_SHADER,G1),n=Ed(e,e.FRAGMENT_SHADER,X1),r=e.createProgram();if(!t||!n||!r)return null;if(e.attachShader(r,t),e.attachShader(r,n),e.bindAttribLocation(r,0,"aPosition"),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS))return e.deleteProgram(r),null;let o={},i=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let l=0;l<i;l++){let u=e.getActiveUniform(r,l);u&&(o[u.name.replace("[0]","")]=e.getUniformLocation(r,u.name))}return{program:r,uniforms:o}},Y1=({colorStops:e=["#5227FF","#7cff67","#5227FF"],amplitude:t=1,blend:n=.5,speed:r=1,time:o,height:i=.45,scale:l=1,glow:u=.6,brightness:a=1,layers:m=1,direction:S="top",mouseInteraction:E=!0,intro:x=!0,opacity:N=1,lightMode:I=!1,paused:O=!1,dpr:ye,className:d="",style:f})=>{let p=(0,tr.useRef)(null),P=(0,tr.useRef)(null),U=(0,tr.useRef)(null),W=(Array.isArray(e)?e:[]).filter(Boolean).map(String).slice(0,Ja),V={stops:W.length>=2?W:W.length===1?[W[0],W[0]]:["#5227FF","#7cff67"],amplitude:Math.max(0,t),blend:$o(n,0,1),speed:r,time:o,height:$o(i,0,1),scale:Math.max(.1,l),glow:Math.max(0,u),brightness:Math.max(0,a),layers:$o(Math.round(m),1,Pd),flip:S==="bottom"?1:0,mouseInteraction:E,intro:x,opacity:$o(N,0,1),lightMode:I,paused:O,dpr:ye},B=(0,tr.useRef)(V);return B.current=V,(0,tr.useEffect)(()=>{let fe=p.current,G=P.current,L=G?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!fe||!G||!L)return;let T=$1(L);if(!T)return;let c=T.uniforms,ie=L.createBuffer(),h=L.createVertexArray();L.bindVertexArray(h),L.bindBuffer(L.ARRAY_BUFFER,ie),L.bufferData(L.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),L.STATIC_DRAW),L.enableVertexAttribArray(0),L.vertexAttribPointer(0,2,L.FLOAT,!1,0,0);let Me=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),Te=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,q=new Map,b=le=>{let se=q.get(le);if(se)return se;let pe=[1,1,1];if(Me){Me.clearRect(0,0,1,1),Me.fillStyle="#ffffff",Me.fillStyle=le,Me.fillRect(0,0,1,1);let[ge,K,ee]=Me.getImageData(0,0,1,1).data;pe=[ge/255,K/255,ee/255]}return q.set(le,pe),pe},s=new Float32Array(Ja*3),Z={width:1,height:1},F={x:0,y:0,inside:!1},$={clock:0,px:0,py:.5,reach:0,reveal:B.current.intro&&!Te?0:1},z=0,ue=0,ve=!0,D=()=>{let le=B.current;H1(le.stops.map(pe=>j1(b(pe)))).forEach((pe,ge)=>s.set(pe,ge*3));let se=$.reveal;L.viewport(0,0,G.width,G.height),L.useProgram(T.program),L.bindVertexArray(h),L.uniform2f(c.uResolution,G.width,G.height),L.uniform1f(c.uTime,le.time!==void 0?le.time*le.speed*.1:$.clock),L.uniform3fv(c.uStops,s),L.uniform1i(c.uStopCount,le.stops.length),L.uniform1f(c.uAmplitude,le.amplitude),L.uniform1f(c.uBlend,le.blend),L.uniform1f(c.uHeight,le.height),L.uniform1f(c.uScale,le.scale),L.uniform1f(c.uGlow,le.glow),L.uniform1f(c.uBrightness,le.brightness),L.uniform1i(c.uLayers,le.layers),L.uniform1f(c.uFlip,le.flip),L.uniform3f(c.uPointer,$.px,$.py,$.reach),L.uniform1f(c.uReveal,1-Math.pow(1-se,3)),L.uniform1f(c.uOpacity,le.opacity),L.uniform1f(c.uLightMode,le.lightMode?1:0),L.drawArrays(L.TRIANGLES,0,3)},oe=le=>{if(z=0,!ve||document.hidden)return;let se=B.current,pe=ue?$o((le-ue)/1e3,5e-4,.05):1/60;if(ue=le,se.paused){$.reveal=1,D(),ue=0;return}let ge=Te?0:1;$.clock+=pe*se.speed*ge;let K=se.mouseInteraction&&F.inside&&!Te,ee=1-Math.exp(-pe/.6);if(K){let C=(F.x-Z.width/2)/Z.height,g=se.flip?1-F.y/Z.height:F.y/Z.height;$.px+=(C-$.px)*ee,$.py+=(g-$.py)*ee}$.reach+=((K?1:0)-$.reach)*(1-Math.exp(-pe/(K?.9:1.4))),!se.intro||Te?$.reveal=1:$.reveal<1&&($.reveal=Math.min(1,$.reveal+pe/W1)),D(),z=requestAnimationFrame(oe)},v=()=>{!z&&ve&&!document.hidden&&(z=requestAnimationFrame(oe))},H=()=>{let le=B.current,se=Math.max(1,fe.clientWidth),pe=Math.max(1,fe.clientHeight),ge=Math.min(le.dpr||window.devicePixelRatio||1,2);Z.width=se,Z.height=pe,G.width=Math.max(1,Math.round(se*ge)),G.height=Math.max(1,Math.round(pe*ge)),D(),v()},k=le=>{let se=fe.getBoundingClientRect();F.x=le.clientX-se.left,F.y=le.clientY-se.top;let pe=F.inside;if(F.inside=F.x>=0&&F.y>=0&&F.x<=se.width&&F.y<=se.height,F.inside&&!pe){let ge=B.current;$.px=(F.x-se.width/2)/Math.max(1,se.height),$.py=ge.flip?1-F.y/Math.max(1,se.height):F.y/Math.max(1,se.height)}B.current.paused||v()},ae=le=>{le.pointerType!=="mouse"&&(F.inside=!1)},Se=()=>{F.inside=!1},he=()=>{ue=0,v()},Le=new ResizeObserver(H);Le.observe(fe);let ze=new IntersectionObserver(le=>{ve=le.some(se=>se.isIntersecting),ve&&(ue=0,v())});ze.observe(fe),window.addEventListener("pointermove",k,{passive:!0}),window.addEventListener("pointerdown",k,{passive:!0}),window.addEventListener("pointerup",ae,{passive:!0}),window.addEventListener("pointercancel",ae,{passive:!0}),document.documentElement.addEventListener("pointerleave",Se),document.addEventListener("visibilitychange",he),H();let be=B.current.dpr;return U.current=()=>{let le=B.current;if(le.dpr!==be){be=le.dpr,H();return}z||D(),v()},()=>{cancelAnimationFrame(z),U.current=null,Le.disconnect(),ze.disconnect(),window.removeEventListener("pointermove",k),window.removeEventListener("pointerdown",k),window.removeEventListener("pointerup",ae),window.removeEventListener("pointercancel",ae),document.documentElement.removeEventListener("pointerleave",Se),document.removeEventListener("visibilitychange",he),L.deleteProgram(T.program),L.deleteBuffer(ie),L.deleteVertexArray(h),G.isConnected||L.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,tr.useEffect)(()=>{U.current?.()}),(0,es.jsx)("div",{ref:p,className:`aurora-container${d?` ${d}`:""}`,style:f,children:(0,es.jsx)("canvas",{ref:P,className:"aurora-canvas","aria-hidden":"true"})})},Rd=Y1;var nr=Ve(Vt(),1);var rs=Ve(pt(),1),Yo=8,ts=4,Q1=1.8,ns=1.6,K1=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,q1=`#version 300 es
precision highp float;
precision highp int;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uMouse;
uniform float uAngle;
uniform float uNoise;
uniform float uBlindCount;
uniform float uSpotlightRadius;
uniform float uSpotlightSoftness;
uniform float uSpotlightOpacity;
uniform float uMirror;
uniform float uDistort;
uniform float uShineFlip;
uniform vec3 uColors[8];
uniform int uColorCount;
uniform float uLightMode;
uniform float uShine;
uniform float uRelief;
uniform float uGlow;
uniform float uSway;
uniform float uSwayTime;
uniform float uHover;
uniform vec4 uWaves[4];
uniform float uIntro;
uniform float uGrainTime;
uniform vec3 uLightColor;
uniform float uPerspective;
uniform float uGradientShift;

out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec2 rotate2D(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * p;
}

vec2 blindSpace(vec2 uv0) {
  float aspect = uResolution.x / uResolution.y;
  vec2 p = uv0 * 2.0 - 1.0;
  p.x *= aspect;
  vec2 pr = rotate2D(p, uAngle);
  pr.x /= aspect;
  vec2 uv = pr * 0.5 + 0.5;
  if (abs(uPerspective) > 0.001) {
    float k = uPerspective * 2.2;
    uv.x = (exp(k * uv.x) - 1.0) / (exp(k) - 1.0);
  }
  if (uDistort > 0.0) {
    float a = uv.y * 6.0;
    float b = uv.x * 6.0;
    float w = 0.01 * uDistort;
    uv.x += sin(a) * w;
    uv.y += cos(b) * w;
  }
  return uv;
}

vec3 gradientColor(float t) {
  float tt = clamp(t, 0.0, 1.0);
  int count = max(uColorCount, 2);
  float scaled = tt * float(count - 1);
  int seg = min(int(floor(scaled)), count - 2);
  float f = scaled - float(seg);
  if (tt >= 1.0) return uColors[count - 1];
  return mix(uColors[seg], uColors[seg + 1], f);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv0 = frag / uResolution;
  vec2 uvMod = blindSpace(uv0);

  float count = max(uBlindCount, 1.0);
  float stripePhase = uvMod.x * count;
  float pixel = max(fwidth(stripePhase), 1e-5);

  float t = uvMod.x;
  if (uGradientShift != 0.0) {
    t = 1.0 - abs(1.0 - fract((t + uGradientShift) * 0.5) * 2.0);
  }
  if (uMirror > 0.5) {
    t = 1.0 - abs(1.0 - 2.0 * fract(t));
  }
  vec3 base = gradientColor(t);

  vec2 offset = uMouse / uResolution;
  float d = length(uv0 - offset);
  float r = max(uSpotlightRadius, 1e-4);
  float spot = (1.0 - 2.0 * pow(d / r, uSpotlightSoftness)) * uSpotlightOpacity;

  float slat = floor(stripePhase);
  float s = stripePhase - slat;
  float stripeAA = clamp(count * 1.25 / min(uResolution.x, uResolution.y), 0.001, 0.12);
  float edgeBlend = 1.0 - smoothstep(0.0, stripeAA, min(s, 1.0 - s));
  float across = mix(s, 0.5, edgeBlend);
  float ramp = uShineFlip > 0.5 ? 1.0 - across : across;

  float unit = min(uResolution.x, uResolution.y);
  float reach = max(uSpotlightRadius, 0.05) * unit;
  vec2 toLight = uMouse - frag;
  float nearLight = exp(-dot(toLight, toLight) / (reach * reach));

  float tilt = 0.0;
  float pulse = 0.0;
  if (uSway > 0.0) {
    tilt += uSway * 0.5 * sin(uSwayTime * 0.9 + slat * 0.55) * (0.6 + 0.4 * sin(uSwayTime * 0.37 + slat * 0.21));
  }
  tilt += uHover * nearLight * 0.7;
  float aspect = uResolution.x / uResolution.y;
  for (int i = 0; i < 4; i++) {
    vec4 wave = uWaves[i];
    if (wave.w <= 0.0) continue;
    float age = uTime - wave.z;
    if (age < 0.0 || age > ${ns.toFixed(2)}) continue;
    float life = age / ${ns.toFixed(2)};
    vec2 origin = blindSpace(wave.xy / uResolution);
    float slats = abs(slat + 0.5 - origin.x * count);
    float front = age * max(count, 4.0) * 0.95;
    float k = (slats - front) / (0.8 + life * 1.2);
    float along = (uvMod.y - origin.y) / max(0.42 + life * 0.5, 0.01);
    float fade = (1.0 - life) * (1.0 - life);
    float ring = exp(-k * k) * exp(-along * along) * fade * smoothstep(0.0, 0.2, age);
    tilt += ring * 0.9;
    pulse += ring;
  }
  if (uIntro < 1.0) {
    float settle = smoothstep(0.0, 1.0, clamp(uIntro * 1.5 - uv0.x * 0.5, 0.0, 1.0));
    tilt -= (1.0 - settle) * 1.2;
  }

  float edge = ramp;
  float calm = 1.0 - 0.6 * clamp(spot, 0.0, 1.0);
  ramp = pow(clamp(ramp, 0.0, 1.0), exp(tilt * 0.9));
  ramp *= 1.0 - 0.3 * min(pulse, 1.0) * calm;
  float crease = uRelief * 0.38 * smoothstep(0.62, 1.0, ramp);
  float sheen = uShine * exp(-pow((edge - 0.035) / 0.07, 2.0)) * (0.3 + 0.7 * nearLight) * (1.0 - edgeBlend);

  vec3 lit = spot > 0.0 ? uLightColor * spot : vec3(spot);
  lit += uLightColor * min(pulse, 1.0) * 0.35 * calm;
  vec3 revealSignal = lit + base - vec3(ramp + crease);

  vec3 col;
  if (uLightMode > 0.5) {
    vec3 luma = vec3(0.2126, 0.7152, 0.0722);
    float peak = max(base.r, max(base.g, base.b));
    float low = min(base.r, min(base.g, base.b));
    float chroma = (peak - low) / max(peak, 0.0001);
    vec3 hue = base / max(peak, 0.0001);
    hue = clamp(mix(vec3(dot(hue, luma)), hue, 1.3), 0.0, 1.0);
    hue *= mix(1.0, 0.82, smoothstep(0.55, 0.9, dot(hue, luma)));
    vec3 tint = mix(base, hue, smoothstep(0.06, 0.28, chroma));
    vec3 revealed = clamp(revealSignal, 0.0, 1.0);
    float coverage = max(revealed.r, max(revealed.g, revealed.b));
    float stroke = 1.0 - smoothstep(pixel, pixel * 2.2, edge);
    col = mix(vec3(1.0), tint, 0.72 * smoothstep(0.0, 1.0, coverage));
    col = mix(col, tint * 0.85, stroke * clamp(coverage * 1.5, 0.0, 1.0) * 0.7);
    col = mix(col, vec3(1.0), clamp(sheen, 0.0, 1.0) * 0.5);
    float grain = max(0.5 * (hash(frag + uGrainTime) + hash(frag.yx + uGrainTime * 1.7)) - 0.5, 0.0);
    col = clamp(col - vec3(grain * uNoise * 0.12 * coverage), 0.0, 1.0);
  } else {
    vec3 haze = base * uGlow * 0.4 * smoothstep(0.0, 1.0, spot) * (0.4 + 0.6 * ramp);
    col = revealSignal + haze + mix(base, uLightColor, 0.45) * sheen * 0.7;
    vec3 over = max(col - 0.8, 0.0);
    col = min(col, vec3(0.8)) + 0.2 * (1.0 - exp(-over / 0.2));
    float luma = dot(clamp(col, 0.0, 1.0), vec3(0.2126, 0.7152, 0.0722));
    float grain = 0.5 * (hash(frag + uGrainTime) + hash(frag.yx + uGrainTime * 1.7)) - 0.5;
    col += grain * uNoise * (0.45 + 0.55 * smoothstep(0.0, 0.5, luma));
  }

  float presence = smoothstep(0.0, 0.65, uIntro);
  col = uLightMode > 0.5 ? mix(vec3(1.0), col, presence) : col * presence;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,Mn=(e,t,n)=>Math.min(n,Math.max(t,e)),kd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},Z1=e=>{let t=kd(e,e.VERTEX_SHADER,K1),n=kd(e,e.FRAGMENT_SHADER,q1),r=e.createProgram();if(!t||!n||!r)return null;if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS))return e.deleteProgram(r),null;let o={},i=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let l=0;l<i;l++){let u=e.getActiveUniform(r,l);if(!u)continue;let a=u.name.replace(/\[0\]$/,"");o[a]=e.getUniformLocation(r,a)}return{program:r,uniforms:o}},Td=e=>{let t=String(e||"").replace("#","").padEnd(6,"0"),n=parseInt(t.slice(0,2),16)/255,r=parseInt(t.slice(2,4),16)/255,o=parseInt(t.slice(4,6),16)/255;return[n||0,r||0,o||0]},Md=e=>{let t=(e&&e.length?e:["#FF9FFC","#5227FF"]).slice(0,Yo);for(t.length===1&&t.push(t[0]);t.length<Yo;)t.push(t[t.length-1]);let n=new Float32Array(Yo*3);for(let o=0;o<Yo;o++)n.set(Td(t[o]),o*3);let r=Math.max(2,Math.min(Yo,e?.length??2));return{flat:n,count:r}},J1=({className:e="",style:t,dpr:n,paused:r=!1,gradientColors:o,angle:i=0,noise:l=.3,blindCount:u=16,blindMinWidth:a=60,mouseDampening:m=.15,mirrorGradient:S=!1,spotlightRadius:E=.5,spotlightSoftness:x=1,spotlightOpacity:N=1,distortAmount:I=0,shineDirection:O="left",lightColor:ye="#ffffff",perspective:d=0,gradientSpeed:f=0,shine:p=.4,relief:P=.5,glow:U=.4,sway:W=.35,speed:V=1,hoverTilt:B=.6,clickEffect:fe="ripple",idle:G="drift",intro:L=!0,mixBlendMode:T="lighten",lightMode:c=!1})=>{let ie=(0,nr.useRef)(null),h=(0,nr.useRef)(null),Me=(0,nr.useRef)(null),Te=(o&&o.length?o:["#FF9FFC","#5227FF"]).join(","),q={paused:r,colorKey:Te,gradientColors:o,angle:i,noise:Mn(l,0,2),blindCount:Math.max(1,u||1),blindMinWidth:a,mouseDampening:Math.max(0,m),mirrorGradient:S,spotlightRadius:E,spotlightSoftness:x,spotlightOpacity:N,distortAmount:I,shineDirection:O,lightColor:ye,perspective:Mn(d,-1,1),gradientSpeed:f,shine:Mn(p,0,2),relief:Mn(P,0,1),glow:Mn(U,0,2),sway:Mn(W,0,1),speed:Mn(V,0,4),hoverTilt:Mn(B,0,1.5),clickEffect:fe,idle:G,intro:L,lightMode:c,dpr:n},b=(0,nr.useRef)(q);return b.current=q,(0,nr.useEffect)(()=>{let s=ie.current,Z=h.current,F=Z?.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!s||!Z||!F)return;let $=Z1(F);if(!$)return;let z=$.uniforms,ue=F.createVertexArray(),ve=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,D={width:1,height:1,ratio:1,count:1},oe={x:0,y:0,inside:!1},v={x:0,y:0,vx:0,vy:0,tx:0,ty:0,ready:!1},H=new Float32Array(ts*4),k=0,ae=0,Se=0,he=0,Le=0,ze=0,be=b.current.intro&&!ve?0:1,le="",se=Md(b.current.gradientColors),pe=0,ge=0,K=!0,ee=X=>{if(X.blindMinWidth&&X.blindMinWidth>0){let ne=Math.max(1,Math.floor(D.width/X.blindMinWidth));return Math.max(1,X.blindCount?Math.min(X.blindCount,ne):ne)}return Math.max(1,X.blindCount)},C=()=>{let X=b.current;le!==X.colorKey&&(se=Md(X.gradientColors),le=X.colorKey),F.viewport(0,0,Z.width,Z.height),F.useProgram($.program),F.bindVertexArray(ue),F.uniform2f(z.uResolution,Z.width,Z.height),F.uniform1f(z.uTime,Se),F.uniform2f(z.uMouse,v.x*D.ratio,(D.height-v.y)*D.ratio),F.uniform1f(z.uAngle,X.angle*Math.PI/180),F.uniform1f(z.uNoise,X.noise),F.uniform1f(z.uBlindCount,ee(X)),F.uniform1f(z.uSpotlightRadius,X.spotlightRadius),F.uniform1f(z.uSpotlightSoftness,X.spotlightSoftness),F.uniform1f(z.uSpotlightOpacity,X.spotlightOpacity),F.uniform1f(z.uMirror,X.mirrorGradient?1:0),F.uniform1f(z.uDistort,X.distortAmount),F.uniform1f(z.uShineFlip,X.shineDirection==="right"?1:0),F.uniform3fv(z.uColors,se.flat),F.uniform1i(z.uColorCount,se.count),F.uniform1f(z.uLightMode,X.lightMode?1:0),F.uniform1f(z.uShine,X.shine),F.uniform1f(z.uRelief,X.relief),F.uniform1f(z.uGlow,X.glow),F.uniform1f(z.uSway,ve?0:X.sway),F.uniform1f(z.uSwayTime,he),F.uniform1f(z.uHover,ae*X.hoverTilt),F.uniform4fv(z.uWaves,H),F.uniform1f(z.uIntro,be),F.uniform1f(z.uGrainTime,ze),F.uniform3fv(z.uLightColor,Td(X.lightColor||"#ffffff")),F.uniform1f(z.uPerspective,X.perspective),F.uniform1f(z.uGradientShift,Le),F.drawArrays(F.TRIANGLES,0,3),F.bindVertexArray(null)},g=X=>{oe.inside?(v.tx=oe.x,v.ty=oe.y):X.idle==="center"?(v.tx=D.width/2,v.ty=D.height/2):X.idle==="drift"&&!ve&&(v.tx=D.width*(.5+.22*Math.sin(he*.23)+.05*Math.sin(he*.61+1.3)),v.ty=D.height*(.5+.16*Math.sin(he*.31+.7)+.04*Math.sin(he*.83)))},Y=(X,ne)=>{let de=X.mouseDampening;if(de<=0){v.x=v.tx,v.y=v.ty,v.vx=0,v.vy=0;return}let ce=2.4/de,Oe=ce*ce,Be=2*ce,St=Math.max(1,Math.ceil(ne/.008)),R=ne/St;for(let re=0;re<St;re++)v.vx+=(Oe*(v.tx-v.x)-Be*v.vx)*R,v.vy+=(Oe*(v.ty-v.y)-Be*v.vy)*R,v.x+=v.vx*R,v.y+=v.vy*R},Re=()=>{let X=b.current;D.width=Math.max(1,s.clientWidth),D.height=Math.max(1,s.clientHeight),D.ratio=Math.min(X.dpr||window.devicePixelRatio||1,2),Z.width=Math.max(1,Math.round(D.width*D.ratio)),Z.height=Math.max(1,Math.round(D.height*D.ratio)),v.ready||(v.ready=!0,v.x=v.tx=D.width/2,v.y=v.ty=D.height/2),C(),j()},A=X=>{if(pe=0,!K||document.hidden)return;let ne=b.current,de=ge?Mn((X-ge)/1e3,.001,1/20):1/60;if(ge=X,ne.paused)return;Se+=de,ve||(he+=de*ne.speed,Le=(Le+de*ne.gradientSpeed*.06)%2),ze=Math.floor(Se*24)*17.13,be<1&&(be=Math.min(1,be+de/Q1)),ae+=((oe.inside?1:0)-ae)*(1-Math.exp(-de/.35)),g(ne),Y(ne,de);for(let Be=0;Be<ts;Be++)H[Be*4+3]>0&&Se-H[Be*4+2]>ns&&(H[Be*4+3]=0);C(),(Math.abs(v.tx-v.x)>.05||Math.abs(v.ty-v.y)>.05||Math.abs(v.vx)+Math.abs(v.vy)>.05||Math.abs((oe.inside?1:0)-ae)>.002||be<1||H.some((Be,St)=>St%4===3&&Be>0)||!ve&&(ne.noise>0||ne.gradientSpeed!==0||ne.sway>0&&ne.speed>0||ne.idle==="drift"&&!oe.inside))&&(pe=requestAnimationFrame(A))};function j(){!pe&&K&&!document.hidden&&(ge=0,pe=requestAnimationFrame(A))}let te=X=>{let ne=s.getBoundingClientRect(),de=X.clientX-ne.left,ce=X.clientY-ne.top;return{x:de,y:ce,inside:de>=0&&ce>=0&&de<=ne.width&&ce<=ne.height}},M=X=>{let{x:ne,y:de,inside:ce}=te(X);oe.x=ne,oe.y=de,oe.inside=ce,ce&&j()},y=X=>{let ne=b.current,{x:de,y:ce,inside:Oe}=te(X);if(!Oe||ve||ne.clickEffect!=="ripple")return;let Be=k*4;H[Be]=de*D.ratio,H[Be+1]=(D.height-ce)*D.ratio,H[Be+2]=Se,H[Be+3]=1,k=(k+1)%ts,j()},w=()=>{oe.inside=!1,j()},J=()=>{ge=0,j()},xe=new ResizeObserver(Re);xe.observe(s);let Ne=new IntersectionObserver(X=>{K=X.some(ne=>ne.isIntersecting),K&&j()});return Ne.observe(s),window.addEventListener("pointermove",M,{passive:!0}),window.addEventListener("pointerdown",y,{passive:!0}),document.documentElement.addEventListener("pointerleave",w),document.addEventListener("visibilitychange",J),Re(),Me.current=j,()=>{cancelAnimationFrame(pe),Me.current=null,xe.disconnect(),Ne.disconnect(),window.removeEventListener("pointermove",M),window.removeEventListener("pointerdown",y),document.documentElement.removeEventListener("pointerleave",w),document.removeEventListener("visibilitychange",J),F.deleteVertexArray(ue),F.deleteProgram($.program),Z.isConnected||F.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,nr.useEffect)(()=>{Me.current?.()}),(0,rs.jsx)("div",{ref:ie,className:`gradient-blinds-container${e?` ${e}`:""}`,style:{...!c&&T?{mixBlendMode:T}:null,...t},children:(0,rs.jsx)("canvas",{ref:h,className:"gradient-blinds-canvas","aria-hidden":"true"})})},Cd=J1;var Ld={LightRays:Q0,Lightning:J0,DotGrid:rd,PrismaticBurst:dd,Threads:gd,DarkVeil:Sd,Aurora:Rd,GradientBlinds:Cd},_d=new Map;function eh(e,t,n){let r=_d.get(e);r||(r=(0,is.createRoot)(e),_d.set(e,r)),r.render((0,os.createElement)(Ld[t],{key:t,...n,style:{width:"100%",height:"100%"}}))}var Qo=null;function th(e,t,n){Qo||(Qo=(0,is.createRoot)(e)),Qo.render((0,os.createElement)(Ld[t],{key:t,...n,style:{width:"100%",height:"100%"}}))}function nh(){Qo&&Qo.render(null)}return zd(rh);})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
