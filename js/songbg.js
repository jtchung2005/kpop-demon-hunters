var SongBG=(()=>{var xd=Object.create;var Yo=Object.defineProperty;var wd=Object.getOwnPropertyDescriptor;var Sd=Object.getOwnPropertyNames;var Ed=Object.getPrototypeOf,Pd=Object.prototype.hasOwnProperty;var hn=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},kd=(e,t)=>{for(var n in t)Yo(e,n,{get:t[n],enumerable:!0})},es=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Sd(t))!Pd.call(e,o)&&o!==n&&Yo(e,o,{get:()=>t[o],enumerable:!(r=wd(t,o))||r.enumerable});return e};var Ge=(e,t,n)=>(n=e!=null?xd(Ed(e)):{},es(t||!e||!e.__esModule?Yo(n,"default",{value:e,enumerable:!0}):n,e)),Rd=e=>es(Yo({},"__esModule",{value:!0}),e);var ds=hn(pe=>{"use strict";var Kr=Symbol.for("react.element"),Md=Symbol.for("react.portal"),Td=Symbol.for("react.fragment"),_d=Symbol.for("react.strict_mode"),Cd=Symbol.for("react.profiler"),Ld=Symbol.for("react.provider"),Ad=Symbol.for("react.context"),Fd=Symbol.for("react.forward_ref"),bd=Symbol.for("react.suspense"),Nd=Symbol.for("react.memo"),Dd=Symbol.for("react.lazy"),ts=Symbol.iterator;function Id(e){return e===null||typeof e!="object"?null:(e=ts&&e[ts]||e["@@iterator"],typeof e=="function"?e:null)}var os={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},is=Object.assign,ls={};function xr(e,t,n){this.props=e,this.context=t,this.refs=ls,this.updater=n||os}xr.prototype.isReactComponent={};xr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};xr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function us(){}us.prototype=xr.prototype;function El(e,t,n){this.props=e,this.context=t,this.refs=ls,this.updater=n||os}var Pl=El.prototype=new us;Pl.constructor=El;is(Pl,xr.prototype);Pl.isPureReactComponent=!0;var ns=Array.isArray,as=Object.prototype.hasOwnProperty,kl={current:null},ss={key:!0,ref:!0,__self:!0,__source:!0};function cs(e,t,n){var r,o={},i=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(i=""+t.key),t)as.call(t,r)&&!ss.hasOwnProperty(r)&&(o[r]=t[r]);var u=arguments.length-2;if(u===1)o.children=n;else if(1<u){for(var a=Array(u),m=0;m<u;m++)a[m]=arguments[m+2];o.children=a}if(e&&e.defaultProps)for(r in u=e.defaultProps,u)o[r]===void 0&&(o[r]=u[r]);return{$$typeof:Kr,type:e,key:i,ref:l,props:o,_owner:kl.current}}function zd(e,t){return{$$typeof:Kr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Rl(e){return typeof e=="object"&&e!==null&&e.$$typeof===Kr}function Od(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var rs=/\/+/g;function Sl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Od(""+e.key):t.toString(36)}function Ko(e,t,n,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Kr:case Md:l=!0}}if(l)return l=e,o=o(l),e=r===""?"."+Sl(l,0):r,ns(o)?(n="",e!=null&&(n=e.replace(rs,"$&/")+"/"),Ko(o,t,n,"",function(m){return m})):o!=null&&(Rl(o)&&(o=zd(o,n+(!o.key||l&&l.key===o.key?"":(""+o.key).replace(rs,"$&/")+"/")+e)),t.push(o)),1;if(l=0,r=r===""?".":r+":",ns(e))for(var u=0;u<e.length;u++){i=e[u];var a=r+Sl(i,u);l+=Ko(i,t,n,a,o)}else if(a=Id(e),typeof a=="function")for(e=a.call(e),u=0;!(i=e.next()).done;)i=i.value,a=r+Sl(i,u++),l+=Ko(i,t,n,a,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function Qo(e,t,n){if(e==null)return e;var r=[],o=0;return Ko(e,r,"","",function(i){return t.call(n,i,o++)}),r}function Ud(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var St={current:null},qo={transition:null},Bd={ReactCurrentDispatcher:St,ReactCurrentBatchConfig:qo,ReactCurrentOwner:kl};function fs(){throw Error("act(...) is not supported in production builds of React.")}pe.Children={map:Qo,forEach:function(e,t,n){Qo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Qo(e,function(){t++}),t},toArray:function(e){return Qo(e,function(t){return t})||[]},only:function(e){if(!Rl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};pe.Component=xr;pe.Fragment=Td;pe.Profiler=Cd;pe.PureComponent=El;pe.StrictMode=_d;pe.Suspense=bd;pe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bd;pe.act=fs;pe.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=is({},e.props),o=e.key,i=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,l=kl.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(a in t)as.call(t,a)&&!ss.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&u!==void 0?u[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){u=Array(a);for(var m=0;m<a;m++)u[m]=arguments[m+2];r.children=u}return{$$typeof:Kr,type:e.type,key:o,ref:i,props:r,_owner:l}};pe.createContext=function(e){return e={$$typeof:Ad,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ld,_context:e},e.Consumer=e};pe.createElement=cs;pe.createFactory=function(e){var t=cs.bind(null,e);return t.type=e,t};pe.createRef=function(){return{current:null}};pe.forwardRef=function(e){return{$$typeof:Fd,render:e}};pe.isValidElement=Rl;pe.lazy=function(e){return{$$typeof:Dd,_payload:{_status:-1,_result:e},_init:Ud}};pe.memo=function(e,t){return{$$typeof:Nd,type:e,compare:t===void 0?null:t}};pe.startTransition=function(e){var t=qo.transition;qo.transition={};try{e()}finally{qo.transition=t}};pe.unstable_act=fs;pe.useCallback=function(e,t){return St.current.useCallback(e,t)};pe.useContext=function(e){return St.current.useContext(e)};pe.useDebugValue=function(){};pe.useDeferredValue=function(e){return St.current.useDeferredValue(e)};pe.useEffect=function(e,t){return St.current.useEffect(e,t)};pe.useId=function(){return St.current.useId()};pe.useImperativeHandle=function(e,t,n){return St.current.useImperativeHandle(e,t,n)};pe.useInsertionEffect=function(e,t){return St.current.useInsertionEffect(e,t)};pe.useLayoutEffect=function(e,t){return St.current.useLayoutEffect(e,t)};pe.useMemo=function(e,t){return St.current.useMemo(e,t)};pe.useReducer=function(e,t,n){return St.current.useReducer(e,t,n)};pe.useRef=function(e){return St.current.useRef(e)};pe.useState=function(e){return St.current.useState(e)};pe.useSyncExternalStore=function(e,t,n){return St.current.useSyncExternalStore(e,t,n)};pe.useTransition=function(){return St.current.useTransition()};pe.version="18.3.1"});var Ht=hn((X1,ms)=>{"use strict";ms.exports=ds()});var Ps=hn(ze=>{"use strict";function Cl(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<Zo(o,t))e[r]=t,e[n]=o,n=r;else break e}}function $t(e){return e.length===0?null:e[0]}function ei(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,i=o>>>1;r<i;){var l=2*(r+1)-1,u=e[l],a=l+1,m=e[a];if(0>Zo(u,n))a<o&&0>Zo(m,u)?(e[r]=m,e[a]=n,r=a):(e[r]=u,e[l]=n,r=l);else if(a<o&&0>Zo(m,n))e[r]=m,e[a]=n,r=a;else break e}}return t}function Zo(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(ps=performance,ze.unstable_now=function(){return ps.now()}):(Ml=Date,hs=Ml.now(),ze.unstable_now=function(){return Ml.now()-hs});var ps,Ml,hs,ln=[],_n=[],Vd=1,Ut=null,pt=3,ti=!1,nr=!1,Zr=!1,ys=typeof setTimeout=="function"?setTimeout:null,xs=typeof clearTimeout=="function"?clearTimeout:null,vs=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ll(e){for(var t=$t(_n);t!==null;){if(t.callback===null)ei(_n);else if(t.startTime<=e)ei(_n),t.sortIndex=t.expirationTime,Cl(ln,t);else break;t=$t(_n)}}function Al(e){if(Zr=!1,Ll(e),!nr)if($t(ln)!==null)nr=!0,bl(Fl);else{var t=$t(_n);t!==null&&Nl(Al,t.startTime-e)}}function Fl(e,t){nr=!1,Zr&&(Zr=!1,xs(Jr),Jr=-1),ti=!0;var n=pt;try{for(Ll(t),Ut=$t(ln);Ut!==null&&(!(Ut.expirationTime>t)||e&&!Es());){var r=Ut.callback;if(typeof r=="function"){Ut.callback=null,pt=Ut.priorityLevel;var o=r(Ut.expirationTime<=t);t=ze.unstable_now(),typeof o=="function"?Ut.callback=o:Ut===$t(ln)&&ei(ln),Ll(t)}else ei(ln);Ut=$t(ln)}if(Ut!==null)var i=!0;else{var l=$t(_n);l!==null&&Nl(Al,l.startTime-t),i=!1}return i}finally{Ut=null,pt=n,ti=!1}}var ni=!1,Jo=null,Jr=-1,ws=5,Ss=-1;function Es(){return!(ze.unstable_now()-Ss<ws)}function Tl(){if(Jo!==null){var e=ze.unstable_now();Ss=e;var t=!0;try{t=Jo(!0,e)}finally{t?qr():(ni=!1,Jo=null)}}else ni=!1}var qr;typeof vs=="function"?qr=function(){vs(Tl)}:typeof MessageChannel<"u"?(_l=new MessageChannel,gs=_l.port2,_l.port1.onmessage=Tl,qr=function(){gs.postMessage(null)}):qr=function(){ys(Tl,0)};var _l,gs;function bl(e){Jo=e,ni||(ni=!0,qr())}function Nl(e,t){Jr=ys(function(){e(ze.unstable_now())},t)}ze.unstable_IdlePriority=5;ze.unstable_ImmediatePriority=1;ze.unstable_LowPriority=4;ze.unstable_NormalPriority=3;ze.unstable_Profiling=null;ze.unstable_UserBlockingPriority=2;ze.unstable_cancelCallback=function(e){e.callback=null};ze.unstable_continueExecution=function(){nr||ti||(nr=!0,bl(Fl))};ze.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ws=0<e?Math.floor(1e3/e):5};ze.unstable_getCurrentPriorityLevel=function(){return pt};ze.unstable_getFirstCallbackNode=function(){return $t(ln)};ze.unstable_next=function(e){switch(pt){case 1:case 2:case 3:var t=3;break;default:t=pt}var n=pt;pt=t;try{return e()}finally{pt=n}};ze.unstable_pauseExecution=function(){};ze.unstable_requestPaint=function(){};ze.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=pt;pt=e;try{return t()}finally{pt=n}};ze.unstable_scheduleCallback=function(e,t,n){var r=ze.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:Vd++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,Cl(_n,e),$t(ln)===null&&e===$t(_n)&&(Zr?(xs(Jr),Jr=-1):Zr=!0,Nl(Al,n-r))):(e.sortIndex=o,Cl(ln,e),nr||ti||(nr=!0,bl(Fl))),e};ze.unstable_shouldYield=Es;ze.unstable_wrapCallback=function(e){var t=pt;return function(){var n=pt;pt=t;try{return e.apply(this,arguments)}finally{pt=n}}}});var Rs=hn((G1,ks)=>{"use strict";ks.exports=Ps()});var L0=hn(zt=>{"use strict";var Wd=Ht(),Dt=Rs();function R(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Fc=new Set,Eo={};function hr(e,t){Br(e,t),Br(e+"Capture",t)}function Br(e,t){for(Eo[e]=t,e=0;e<t.length;e++)Fc.add(t[e])}var Sn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ru=Object.prototype.hasOwnProperty,Xd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ms={},Ts={};function jd(e){return ru.call(Ts,e)?!0:ru.call(Ms,e)?!1:Xd.test(e)?Ts[e]=!0:(Ms[e]=!0,!1)}function Gd(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Hd(e,t,n,r){if(t===null||typeof t>"u"||Gd(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function kt(e,t,n,r,o,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var dt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){dt[e]=new kt(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];dt[t]=new kt(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){dt[e]=new kt(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){dt[e]=new kt(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){dt[e]=new kt(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){dt[e]=new kt(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){dt[e]=new kt(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){dt[e]=new kt(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){dt[e]=new kt(e,5,!1,e.toLowerCase(),null,!1,!1)});var Qu=/[\-:]([a-z])/g;function Ku(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Qu,Ku);dt[t]=new kt(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Qu,Ku);dt[t]=new kt(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Qu,Ku);dt[t]=new kt(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){dt[e]=new kt(e,1,!1,e.toLowerCase(),null,!1,!1)});dt.xlinkHref=new kt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){dt[e]=new kt(e,1,!1,e.toLowerCase(),null,!0,!0)});function qu(e,t,n,r){var o=dt.hasOwnProperty(t)?dt[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Hd(t,n,o,r)&&(n=null),r||o===null?jd(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Rn=Wd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ri=Symbol.for("react.element"),Er=Symbol.for("react.portal"),Pr=Symbol.for("react.fragment"),Zu=Symbol.for("react.strict_mode"),ou=Symbol.for("react.profiler"),bc=Symbol.for("react.provider"),Nc=Symbol.for("react.context"),Ju=Symbol.for("react.forward_ref"),iu=Symbol.for("react.suspense"),lu=Symbol.for("react.suspense_list"),ea=Symbol.for("react.memo"),Ln=Symbol.for("react.lazy"),Dc=Symbol.for("react.offscreen"),_s=Symbol.iterator;function eo(e){return e===null||typeof e!="object"?null:(e=_s&&e[_s]||e["@@iterator"],typeof e=="function"?e:null)}var Ye=Object.assign,Dl;function ao(e){if(Dl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Dl=t&&t[1]||""}return`
`+Dl+e}var Il=!1;function zl(e,t){if(!e||Il)return"";Il=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(m){var r=m}Reflect.construct(e,[],t)}else{try{t.call()}catch(m){r=m}e.call(t.prototype)}else{try{throw Error()}catch(m){r=m}e()}}catch(m){if(m&&r&&typeof m.stack=="string"){for(var o=m.stack.split(`
`),i=r.stack.split(`
`),l=o.length-1,u=i.length-1;1<=l&&0<=u&&o[l]!==i[u];)u--;for(;1<=l&&0<=u;l--,u--)if(o[l]!==i[u]){if(l!==1||u!==1)do if(l--,u--,0>u||o[l]!==i[u]){var a=`
`+o[l].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=l&&0<=u);break}}}finally{Il=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?ao(e):""}function $d(e){switch(e.tag){case 5:return ao(e.type);case 16:return ao("Lazy");case 13:return ao("Suspense");case 19:return ao("SuspenseList");case 0:case 2:case 15:return e=zl(e.type,!1),e;case 11:return e=zl(e.type.render,!1),e;case 1:return e=zl(e.type,!0),e;default:return""}}function uu(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Pr:return"Fragment";case Er:return"Portal";case ou:return"Profiler";case Zu:return"StrictMode";case iu:return"Suspense";case lu:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Nc:return(e.displayName||"Context")+".Consumer";case bc:return(e._context.displayName||"Context")+".Provider";case Ju:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ea:return t=e.displayName||null,t!==null?t:uu(e.type)||"Memo";case Ln:t=e._payload,e=e._init;try{return uu(e(t))}catch{}}return null}function Yd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return uu(t);case 8:return t===Zu?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function jn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ic(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qd(e){var t=Ic(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(l){r=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function oi(e){e._valueTracker||(e._valueTracker=Qd(e))}function zc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Ic(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Fi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function au(e,t){var n=t.checked;return Ye({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Cs(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=jn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Oc(e,t){t=t.checked,t!=null&&qu(e,"checked",t,!1)}function su(e,t){Oc(e,t);var n=jn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?cu(e,t.type,n):t.hasOwnProperty("defaultValue")&&cu(e,t.type,jn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ls(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function cu(e,t,n){(t!=="number"||Fi(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var so=Array.isArray;function Nr(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+jn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function fu(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(R(91));return Ye({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function As(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(R(92));if(so(n)){if(1<n.length)throw Error(R(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:jn(n)}}function Uc(e,t){var n=jn(t.value),r=jn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Fs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Bc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function du(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Bc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ii,Vc=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ii=ii||document.createElement("div"),ii.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ii.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Po(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var mo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Kd=["Webkit","ms","Moz","O"];Object.keys(mo).forEach(function(e){Kd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),mo[t]=mo[e]})});function Wc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||mo.hasOwnProperty(e)&&mo[e]?(""+t).trim():t+"px"}function Xc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Wc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var qd=Ye({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mu(e,t){if(t){if(qd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(R(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(R(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(R(61))}if(t.style!=null&&typeof t.style!="object")throw Error(R(62))}}function pu(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hu=null;function ta(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vu=null,Dr=null,Ir=null;function bs(e){if(e=Vo(e)){if(typeof vu!="function")throw Error(R(280));var t=e.stateNode;t&&(t=ll(t),vu(e.stateNode,e.type,t))}}function jc(e){Dr?Ir?Ir.push(e):Ir=[e]:Dr=e}function Gc(){if(Dr){var e=Dr,t=Ir;if(Ir=Dr=null,bs(e),t)for(e=0;e<t.length;e++)bs(t[e])}}function Hc(e,t){return e(t)}function $c(){}var Ol=!1;function Yc(e,t,n){if(Ol)return e(t,n);Ol=!0;try{return Hc(e,t,n)}finally{Ol=!1,(Dr!==null||Ir!==null)&&($c(),Gc())}}function ko(e,t){var n=e.stateNode;if(n===null)return null;var r=ll(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(R(231,t,typeof n));return n}var gu=!1;if(Sn)try{wr={},Object.defineProperty(wr,"passive",{get:function(){gu=!0}}),window.addEventListener("test",wr,wr),window.removeEventListener("test",wr,wr)}catch{gu=!1}var wr;function Zd(e,t,n,r,o,i,l,u,a){var m=Array.prototype.slice.call(arguments,3);try{t.apply(n,m)}catch(x){this.onError(x)}}var po=!1,bi=null,Ni=!1,yu=null,Jd={onError:function(e){po=!0,bi=e}};function em(e,t,n,r,o,i,l,u,a){po=!1,bi=null,Zd.apply(Jd,arguments)}function tm(e,t,n,r,o,i,l,u,a){if(em.apply(this,arguments),po){if(po){var m=bi;po=!1,bi=null}else throw Error(R(198));Ni||(Ni=!0,yu=m)}}function vr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Qc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ns(e){if(vr(e)!==e)throw Error(R(188))}function nm(e){var t=e.alternate;if(!t){if(t=vr(e),t===null)throw Error(R(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return Ns(o),e;if(i===r)return Ns(o),t;i=i.sibling}throw Error(R(188))}if(n.return!==r.return)n=o,r=i;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=i;break}if(u===r){l=!0,r=o,n=i;break}u=u.sibling}if(!l){for(u=i.child;u;){if(u===n){l=!0,n=i,r=o;break}if(u===r){l=!0,r=i,n=o;break}u=u.sibling}if(!l)throw Error(R(189))}}if(n.alternate!==r)throw Error(R(190))}if(n.tag!==3)throw Error(R(188));return n.stateNode.current===n?e:t}function Kc(e){return e=nm(e),e!==null?qc(e):null}function qc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=qc(e);if(t!==null)return t;e=e.sibling}return null}var Zc=Dt.unstable_scheduleCallback,Ds=Dt.unstable_cancelCallback,rm=Dt.unstable_shouldYield,om=Dt.unstable_requestPaint,Ze=Dt.unstable_now,im=Dt.unstable_getCurrentPriorityLevel,na=Dt.unstable_ImmediatePriority,Jc=Dt.unstable_UserBlockingPriority,Di=Dt.unstable_NormalPriority,lm=Dt.unstable_LowPriority,ef=Dt.unstable_IdlePriority,nl=null,cn=null;function um(e){if(cn&&typeof cn.onCommitFiberRoot=="function")try{cn.onCommitFiberRoot(nl,e,void 0,(e.current.flags&128)===128)}catch{}}var Zt=Math.clz32?Math.clz32:cm,am=Math.log,sm=Math.LN2;function cm(e){return e>>>=0,e===0?32:31-(am(e)/sm|0)|0}var li=64,ui=4194304;function co(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ii(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,l=n&268435455;if(l!==0){var u=l&~o;u!==0?r=co(u):(i&=l,i!==0&&(r=co(i)))}else l=n&~o,l!==0?r=co(l):i!==0&&(r=co(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Zt(t),o=1<<n,r|=e[n],t&=~o;return r}function fm(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dm(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-Zt(i),u=1<<l,a=o[l];a===-1?((u&n)===0||(u&r)!==0)&&(o[l]=fm(u,t)):a<=t&&(e.expiredLanes|=u),i&=~u}}function xu(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function tf(){var e=li;return li<<=1,(li&4194240)===0&&(li=64),e}function Ul(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Uo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Zt(t),e[t]=n}function mm(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Zt(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function ra(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Zt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var Ae=0;function nf(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var rf,oa,of,lf,uf,wu=!1,ai=[],In=null,zn=null,On=null,Ro=new Map,Mo=new Map,Fn=[],pm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Is(e,t){switch(e){case"focusin":case"focusout":In=null;break;case"dragenter":case"dragleave":zn=null;break;case"mouseover":case"mouseout":On=null;break;case"pointerover":case"pointerout":Ro.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mo.delete(t.pointerId)}}function to(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=Vo(t),t!==null&&oa(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function hm(e,t,n,r,o){switch(t){case"focusin":return In=to(In,e,t,n,r,o),!0;case"dragenter":return zn=to(zn,e,t,n,r,o),!0;case"mouseover":return On=to(On,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return Ro.set(i,to(Ro.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,Mo.set(i,to(Mo.get(i)||null,e,t,n,r,o)),!0}return!1}function af(e){var t=ir(e.target);if(t!==null){var n=vr(t);if(n!==null){if(t=n.tag,t===13){if(t=Qc(n),t!==null){e.blockedOn=t,uf(e.priority,function(){of(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ei(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Su(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);hu=r,n.target.dispatchEvent(r),hu=null}else return t=Vo(n),t!==null&&oa(t),e.blockedOn=n,!1;t.shift()}return!0}function zs(e,t,n){Ei(e)&&n.delete(t)}function vm(){wu=!1,In!==null&&Ei(In)&&(In=null),zn!==null&&Ei(zn)&&(zn=null),On!==null&&Ei(On)&&(On=null),Ro.forEach(zs),Mo.forEach(zs)}function no(e,t){e.blockedOn===t&&(e.blockedOn=null,wu||(wu=!0,Dt.unstable_scheduleCallback(Dt.unstable_NormalPriority,vm)))}function To(e){function t(o){return no(o,e)}if(0<ai.length){no(ai[0],e);for(var n=1;n<ai.length;n++){var r=ai[n];r.blockedOn===e&&(r.blockedOn=null)}}for(In!==null&&no(In,e),zn!==null&&no(zn,e),On!==null&&no(On,e),Ro.forEach(t),Mo.forEach(t),n=0;n<Fn.length;n++)r=Fn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Fn.length&&(n=Fn[0],n.blockedOn===null);)af(n),n.blockedOn===null&&Fn.shift()}var zr=Rn.ReactCurrentBatchConfig,zi=!0;function gm(e,t,n,r){var o=Ae,i=zr.transition;zr.transition=null;try{Ae=1,ia(e,t,n,r)}finally{Ae=o,zr.transition=i}}function ym(e,t,n,r){var o=Ae,i=zr.transition;zr.transition=null;try{Ae=4,ia(e,t,n,r)}finally{Ae=o,zr.transition=i}}function ia(e,t,n,r){if(zi){var o=Su(e,t,n,r);if(o===null)Hl(e,t,r,Oi,n),Is(e,r);else if(hm(o,e,t,n,r))r.stopPropagation();else if(Is(e,r),t&4&&-1<pm.indexOf(e)){for(;o!==null;){var i=Vo(o);if(i!==null&&rf(i),i=Su(e,t,n,r),i===null&&Hl(e,t,r,Oi,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else Hl(e,t,r,null,n)}}var Oi=null;function Su(e,t,n,r){if(Oi=null,e=ta(r),e=ir(e),e!==null)if(t=vr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Qc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Oi=e,null}function sf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(im()){case na:return 1;case Jc:return 4;case Di:case lm:return 16;case ef:return 536870912;default:return 16}default:return 16}}var Nn=null,la=null,Pi=null;function cf(){if(Pi)return Pi;var e,t=la,n=t.length,r,o="value"in Nn?Nn.value:Nn.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===o[i-r];r++);return Pi=o.slice(e,1<r?1-r:void 0)}function ki(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function si(){return!0}function Os(){return!1}function It(e){function t(n,r,o,i,l){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(i):i[u]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?si:Os,this.isPropagationStopped=Os,this}return Ye(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=si)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=si)},persist:function(){},isPersistent:si}),t}var $r={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ua=It($r),Bo=Ye({},$r,{view:0,detail:0}),xm=It(Bo),Bl,Vl,ro,rl=Ye({},Bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:aa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ro&&(ro&&e.type==="mousemove"?(Bl=e.screenX-ro.screenX,Vl=e.screenY-ro.screenY):Vl=Bl=0,ro=e),Bl)},movementY:function(e){return"movementY"in e?e.movementY:Vl}}),Us=It(rl),wm=Ye({},rl,{dataTransfer:0}),Sm=It(wm),Em=Ye({},Bo,{relatedTarget:0}),Wl=It(Em),Pm=Ye({},$r,{animationName:0,elapsedTime:0,pseudoElement:0}),km=It(Pm),Rm=Ye({},$r,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Mm=It(Rm),Tm=Ye({},$r,{data:0}),Bs=It(Tm),_m={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Am(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Lm[e])?!!t[e]:!1}function aa(){return Am}var Fm=Ye({},Bo,{key:function(e){if(e.key){var t=_m[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ki(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Cm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:aa,charCode:function(e){return e.type==="keypress"?ki(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ki(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),bm=It(Fm),Nm=Ye({},rl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vs=It(Nm),Dm=Ye({},Bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:aa}),Im=It(Dm),zm=Ye({},$r,{propertyName:0,elapsedTime:0,pseudoElement:0}),Om=It(zm),Um=Ye({},rl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Bm=It(Um),Vm=[9,13,27,32],sa=Sn&&"CompositionEvent"in window,ho=null;Sn&&"documentMode"in document&&(ho=document.documentMode);var Wm=Sn&&"TextEvent"in window&&!ho,ff=Sn&&(!sa||ho&&8<ho&&11>=ho),Ws=" ",Xs=!1;function df(e,t){switch(e){case"keyup":return Vm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function mf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var kr=!1;function Xm(e,t){switch(e){case"compositionend":return mf(t);case"keypress":return t.which!==32?null:(Xs=!0,Ws);case"textInput":return e=t.data,e===Ws&&Xs?null:e;default:return null}}function jm(e,t){if(kr)return e==="compositionend"||!sa&&df(e,t)?(e=cf(),Pi=la=Nn=null,kr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ff&&t.locale!=="ko"?null:t.data;default:return null}}var Gm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function js(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Gm[e.type]:t==="textarea"}function pf(e,t,n,r){jc(r),t=Ui(t,"onChange"),0<t.length&&(n=new ua("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var vo=null,_o=null;function Hm(e){Rf(e,0)}function ol(e){var t=Tr(e);if(zc(t))return e}function $m(e,t){if(e==="change")return t}var hf=!1;Sn&&(Sn?(fi="oninput"in document,fi||(Xl=document.createElement("div"),Xl.setAttribute("oninput","return;"),fi=typeof Xl.oninput=="function"),ci=fi):ci=!1,hf=ci&&(!document.documentMode||9<document.documentMode));var ci,fi,Xl;function Gs(){vo&&(vo.detachEvent("onpropertychange",vf),_o=vo=null)}function vf(e){if(e.propertyName==="value"&&ol(_o)){var t=[];pf(t,_o,e,ta(e)),Yc(Hm,t)}}function Ym(e,t,n){e==="focusin"?(Gs(),vo=t,_o=n,vo.attachEvent("onpropertychange",vf)):e==="focusout"&&Gs()}function Qm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ol(_o)}function Km(e,t){if(e==="click")return ol(t)}function qm(e,t){if(e==="input"||e==="change")return ol(t)}function Zm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var en=typeof Object.is=="function"?Object.is:Zm;function Co(e,t){if(en(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!ru.call(t,o)||!en(e[o],t[o]))return!1}return!0}function Hs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $s(e,t){var n=Hs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Hs(n)}}function gf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?gf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function yf(){for(var e=window,t=Fi();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Fi(e.document)}return t}function ca(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Jm(e){var t=yf(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&gf(n.ownerDocument.documentElement,n)){if(r!==null&&ca(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=$s(n,i);var l=$s(n,r);o&&l&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ep=Sn&&"documentMode"in document&&11>=document.documentMode,Rr=null,Eu=null,go=null,Pu=!1;function Ys(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Pu||Rr==null||Rr!==Fi(r)||(r=Rr,"selectionStart"in r&&ca(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),go&&Co(go,r)||(go=r,r=Ui(Eu,"onSelect"),0<r.length&&(t=new ua("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Rr)))}function di(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Mr={animationend:di("Animation","AnimationEnd"),animationiteration:di("Animation","AnimationIteration"),animationstart:di("Animation","AnimationStart"),transitionend:di("Transition","TransitionEnd")},jl={},xf={};Sn&&(xf=document.createElement("div").style,"AnimationEvent"in window||(delete Mr.animationend.animation,delete Mr.animationiteration.animation,delete Mr.animationstart.animation),"TransitionEvent"in window||delete Mr.transitionend.transition);function il(e){if(jl[e])return jl[e];if(!Mr[e])return e;var t=Mr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in xf)return jl[e]=t[n];return e}var wf=il("animationend"),Sf=il("animationiteration"),Ef=il("animationstart"),Pf=il("transitionend"),kf=new Map,Qs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Hn(e,t){kf.set(e,t),hr(t,[e])}for(mi=0;mi<Qs.length;mi++)pi=Qs[mi],Ks=pi.toLowerCase(),qs=pi[0].toUpperCase()+pi.slice(1),Hn(Ks,"on"+qs);var pi,Ks,qs,mi;Hn(wf,"onAnimationEnd");Hn(Sf,"onAnimationIteration");Hn(Ef,"onAnimationStart");Hn("dblclick","onDoubleClick");Hn("focusin","onFocus");Hn("focusout","onBlur");Hn(Pf,"onTransitionEnd");Br("onMouseEnter",["mouseout","mouseover"]);Br("onMouseLeave",["mouseout","mouseover"]);Br("onPointerEnter",["pointerout","pointerover"]);Br("onPointerLeave",["pointerout","pointerover"]);hr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));hr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));hr("onBeforeInput",["compositionend","keypress","textInput","paste"]);hr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));hr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));hr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tp=new Set("cancel close invalid load scroll toggle".split(" ").concat(fo));function Zs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,tm(r,t,void 0,e),e.currentTarget=null}function Rf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var l=r.length-1;0<=l;l--){var u=r[l],a=u.instance,m=u.currentTarget;if(u=u.listener,a!==i&&o.isPropagationStopped())break e;Zs(o,u,m),i=a}else for(l=0;l<r.length;l++){if(u=r[l],a=u.instance,m=u.currentTarget,u=u.listener,a!==i&&o.isPropagationStopped())break e;Zs(o,u,m),i=a}}}if(Ni)throw e=yu,Ni=!1,yu=null,e}function Ve(e,t){var n=t[_u];n===void 0&&(n=t[_u]=new Set);var r=e+"__bubble";n.has(r)||(Mf(t,e,2,!1),n.add(r))}function Gl(e,t,n){var r=0;t&&(r|=4),Mf(n,e,r,t)}var hi="_reactListening"+Math.random().toString(36).slice(2);function Lo(e){if(!e[hi]){e[hi]=!0,Fc.forEach(function(n){n!=="selectionchange"&&(tp.has(n)||Gl(n,!1,e),Gl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[hi]||(t[hi]=!0,Gl("selectionchange",!1,t))}}function Mf(e,t,n,r){switch(sf(t)){case 1:var o=gm;break;case 4:o=ym;break;default:o=ia}n=o.bind(null,t,n,e),o=void 0,!gu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Hl(e,t,n,r,o){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var u=r.stateNode.containerInfo;if(u===o||u.nodeType===8&&u.parentNode===o)break;if(l===4)for(l=r.return;l!==null;){var a=l.tag;if((a===3||a===4)&&(a=l.stateNode.containerInfo,a===o||a.nodeType===8&&a.parentNode===o))return;l=l.return}for(;u!==null;){if(l=ir(u),l===null)return;if(a=l.tag,a===5||a===6){r=i=l;continue e}u=u.parentNode}}r=r.return}Yc(function(){var m=i,x=ta(n),S=[];e:{var y=kf.get(e);if(y!==void 0){var A=ua,N=e;switch(e){case"keypress":if(ki(n)===0)break e;case"keydown":case"keyup":A=bm;break;case"focusin":N="focus",A=Wl;break;case"focusout":N="blur",A=Wl;break;case"beforeblur":case"afterblur":A=Wl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=Us;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=Sm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=Im;break;case wf:case Sf:case Ef:A=km;break;case Pf:A=Om;break;case"scroll":A=xm;break;case"wheel":A=Bm;break;case"copy":case"cut":case"paste":A=Mm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=Vs}var D=(t&4)!==0,de=!D&&e==="scroll",d=D?y!==null?y+"Capture":null:y;D=[];for(var f=m,p;f!==null;){p=f;var E=p.stateNode;if(p.tag===5&&E!==null&&(p=E,d!==null&&(E=ko(f,d),E!=null&&D.push(Ao(f,E,p)))),de)break;f=f.return}0<D.length&&(y=new A(y,N,null,n,x),S.push({event:y,listeners:D}))}}if((t&7)===0){e:{if(y=e==="mouseover"||e==="pointerover",A=e==="mouseout"||e==="pointerout",y&&n!==hu&&(N=n.relatedTarget||n.fromElement)&&(ir(N)||N[En]))break e;if((A||y)&&(y=x.window===x?x:(y=x.ownerDocument)?y.defaultView||y.parentWindow:window,A?(N=n.relatedTarget||n.toElement,A=m,N=N?ir(N):null,N!==null&&(de=vr(N),N!==de||N.tag!==5&&N.tag!==6)&&(N=null)):(A=null,N=m),A!==N)){if(D=Us,E="onMouseLeave",d="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(D=Vs,E="onPointerLeave",d="onPointerEnter",f="pointer"),de=A==null?y:Tr(A),p=N==null?y:Tr(N),y=new D(E,f+"leave",A,n,x),y.target=de,y.relatedTarget=p,E=null,ir(x)===m&&(D=new D(d,f+"enter",N,n,x),D.target=p,D.relatedTarget=de,E=D),de=E,A&&N)t:{for(D=A,d=N,f=0,p=D;p;p=Sr(p))f++;for(p=0,E=d;E;E=Sr(E))p++;for(;0<f-p;)D=Sr(D),f--;for(;0<p-f;)d=Sr(d),p--;for(;f--;){if(D===d||d!==null&&D===d.alternate)break t;D=Sr(D),d=Sr(d)}D=null}else D=null;A!==null&&Js(S,y,A,D,!1),N!==null&&de!==null&&Js(S,de,N,D,!0)}}e:{if(y=m?Tr(m):window,A=y.nodeName&&y.nodeName.toLowerCase(),A==="select"||A==="input"&&y.type==="file")var I=$m;else if(js(y))if(hf)I=qm;else{I=Qm;var U=Ym}else(A=y.nodeName)&&A.toLowerCase()==="input"&&(y.type==="checkbox"||y.type==="radio")&&(I=Km);if(I&&(I=I(e,m))){pf(S,I,n,x);break e}U&&U(e,y,m),e==="focusout"&&(U=y._wrapperState)&&U.controlled&&y.type==="number"&&cu(y,"number",y.value)}switch(U=m?Tr(m):window,e){case"focusin":(js(U)||U.contentEditable==="true")&&(Rr=U,Eu=m,go=null);break;case"focusout":go=Eu=Rr=null;break;case"mousedown":Pu=!0;break;case"contextmenu":case"mouseup":case"dragend":Pu=!1,Ys(S,n,x);break;case"selectionchange":if(ep)break;case"keydown":case"keyup":Ys(S,n,x)}var O;if(sa)e:{switch(e){case"compositionstart":var z="onCompositionStart";break e;case"compositionend":z="onCompositionEnd";break e;case"compositionupdate":z="onCompositionUpdate";break e}z=void 0}else kr?df(e,n)&&(z="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(z="onCompositionStart");z&&(ff&&n.locale!=="ko"&&(kr||z!=="onCompositionStart"?z==="onCompositionEnd"&&kr&&(O=cf()):(Nn=x,la="value"in Nn?Nn.value:Nn.textContent,kr=!0)),U=Ui(m,z),0<U.length&&(z=new Bs(z,e,null,n,x),S.push({event:z,listeners:U}),O?z.data=O:(O=mf(n),O!==null&&(z.data=O)))),(O=Wm?Xm(e,n):jm(e,n))&&(m=Ui(m,"onBeforeInput"),0<m.length&&(x=new Bs("onBeforeInput","beforeinput",null,n,x),S.push({event:x,listeners:m}),x.data=O))}Rf(S,t)})}function Ao(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ui(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=ko(e,n),i!=null&&r.unshift(Ao(e,i,o)),i=ko(e,t),i!=null&&r.push(Ao(e,i,o))),e=e.return}return r}function Sr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Js(e,t,n,r,o){for(var i=t._reactName,l=[];n!==null&&n!==r;){var u=n,a=u.alternate,m=u.stateNode;if(a!==null&&a===r)break;u.tag===5&&m!==null&&(u=m,o?(a=ko(n,i),a!=null&&l.unshift(Ao(n,a,u))):o||(a=ko(n,i),a!=null&&l.push(Ao(n,a,u)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var np=/\r\n?/g,rp=/\u0000|\uFFFD/g;function ec(e){return(typeof e=="string"?e:""+e).replace(np,`
`).replace(rp,"")}function vi(e,t,n){if(t=ec(t),ec(e)!==t&&n)throw Error(R(425))}function Bi(){}var ku=null,Ru=null;function Mu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Tu=typeof setTimeout=="function"?setTimeout:void 0,op=typeof clearTimeout=="function"?clearTimeout:void 0,tc=typeof Promise=="function"?Promise:void 0,ip=typeof queueMicrotask=="function"?queueMicrotask:typeof tc<"u"?function(e){return tc.resolve(null).then(e).catch(lp)}:Tu;function lp(e){setTimeout(function(){throw e})}function $l(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),To(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);To(t)}function Un(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function nc(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Yr=Math.random().toString(36).slice(2),sn="__reactFiber$"+Yr,Fo="__reactProps$"+Yr,En="__reactContainer$"+Yr,_u="__reactEvents$"+Yr,up="__reactListeners$"+Yr,ap="__reactHandles$"+Yr;function ir(e){var t=e[sn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[En]||n[sn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=nc(e);e!==null;){if(n=e[sn])return n;e=nc(e)}return t}e=n,n=e.parentNode}return null}function Vo(e){return e=e[sn]||e[En],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Tr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(R(33))}function ll(e){return e[Fo]||null}var Cu=[],_r=-1;function $n(e){return{current:e}}function We(e){0>_r||(e.current=Cu[_r],Cu[_r]=null,_r--)}function Oe(e,t){_r++,Cu[_r]=e.current,e.current=t}var Gn={},yt=$n(Gn),_t=$n(!1),cr=Gn;function Vr(e,t){var n=e.type.contextTypes;if(!n)return Gn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Ct(e){return e=e.childContextTypes,e!=null}function Vi(){We(_t),We(yt)}function rc(e,t,n){if(yt.current!==Gn)throw Error(R(168));Oe(yt,t),Oe(_t,n)}function Tf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(R(108,Yd(e)||"Unknown",o));return Ye({},n,r)}function Wi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Gn,cr=yt.current,Oe(yt,e),Oe(_t,_t.current),!0}function oc(e,t,n){var r=e.stateNode;if(!r)throw Error(R(169));n?(e=Tf(e,t,cr),r.__reactInternalMemoizedMergedChildContext=e,We(_t),We(yt),Oe(yt,e)):We(_t),Oe(_t,n)}var gn=null,ul=!1,Yl=!1;function _f(e){gn===null?gn=[e]:gn.push(e)}function sp(e){ul=!0,_f(e)}function Yn(){if(!Yl&&gn!==null){Yl=!0;var e=0,t=Ae;try{var n=gn;for(Ae=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}gn=null,ul=!1}catch(o){throw gn!==null&&(gn=gn.slice(e+1)),Zc(na,Yn),o}finally{Ae=t,Yl=!1}}return null}var Cr=[],Lr=0,Xi=null,ji=0,Bt=[],Vt=0,fr=null,yn=1,xn="";function rr(e,t){Cr[Lr++]=ji,Cr[Lr++]=Xi,Xi=e,ji=t}function Cf(e,t,n){Bt[Vt++]=yn,Bt[Vt++]=xn,Bt[Vt++]=fr,fr=e;var r=yn;e=xn;var o=32-Zt(r)-1;r&=~(1<<o),n+=1;var i=32-Zt(t)+o;if(30<i){var l=o-o%5;i=(r&(1<<l)-1).toString(32),r>>=l,o-=l,yn=1<<32-Zt(t)+o|n<<o|r,xn=i+e}else yn=1<<i|n<<o|r,xn=e}function fa(e){e.return!==null&&(rr(e,1),Cf(e,1,0))}function da(e){for(;e===Xi;)Xi=Cr[--Lr],Cr[Lr]=null,ji=Cr[--Lr],Cr[Lr]=null;for(;e===fr;)fr=Bt[--Vt],Bt[Vt]=null,xn=Bt[--Vt],Bt[Vt]=null,yn=Bt[--Vt],Bt[Vt]=null}var Nt=null,bt=null,Xe=!1,qt=null;function Lf(e,t){var n=Wt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ic(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Nt=e,bt=Un(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Nt=e,bt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=fr!==null?{id:yn,overflow:xn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Wt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Nt=e,bt=null,!0):!1;default:return!1}}function Lu(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Au(e){if(Xe){var t=bt;if(t){var n=t;if(!ic(e,t)){if(Lu(e))throw Error(R(418));t=Un(n.nextSibling);var r=Nt;t&&ic(e,t)?Lf(r,n):(e.flags=e.flags&-4097|2,Xe=!1,Nt=e)}}else{if(Lu(e))throw Error(R(418));e.flags=e.flags&-4097|2,Xe=!1,Nt=e}}}function lc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Nt=e}function gi(e){if(e!==Nt)return!1;if(!Xe)return lc(e),Xe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Mu(e.type,e.memoizedProps)),t&&(t=bt)){if(Lu(e))throw Af(),Error(R(418));for(;t;)Lf(e,t),t=Un(t.nextSibling)}if(lc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){bt=Un(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}bt=null}}else bt=Nt?Un(e.stateNode.nextSibling):null;return!0}function Af(){for(var e=bt;e;)e=Un(e.nextSibling)}function Wr(){bt=Nt=null,Xe=!1}function ma(e){qt===null?qt=[e]:qt.push(e)}var cp=Rn.ReactCurrentBatchConfig;function oo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(R(309));var r=n.stateNode}if(!r)throw Error(R(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var u=o.refs;l===null?delete u[i]:u[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(R(284));if(!n._owner)throw Error(R(290,e))}return e}function yi(e,t){throw e=Object.prototype.toString.call(t),Error(R(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function uc(e){var t=e._init;return t(e._payload)}function Ff(e){function t(d,f){if(e){var p=d.deletions;p===null?(d.deletions=[f],d.flags|=16):p.push(f)}}function n(d,f){if(!e)return null;for(;f!==null;)t(d,f),f=f.sibling;return null}function r(d,f){for(d=new Map;f!==null;)f.key!==null?d.set(f.key,f):d.set(f.index,f),f=f.sibling;return d}function o(d,f){return d=Xn(d,f),d.index=0,d.sibling=null,d}function i(d,f,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<f?(d.flags|=2,f):p):(d.flags|=2,f)):(d.flags|=1048576,f)}function l(d){return e&&d.alternate===null&&(d.flags|=2),d}function u(d,f,p,E){return f===null||f.tag!==6?(f=tu(p,d.mode,E),f.return=d,f):(f=o(f,p),f.return=d,f)}function a(d,f,p,E){var I=p.type;return I===Pr?x(d,f,p.props.children,E,p.key):f!==null&&(f.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===Ln&&uc(I)===f.type)?(E=o(f,p.props),E.ref=oo(d,f,p),E.return=d,E):(E=Ai(p.type,p.key,p.props,null,d.mode,E),E.ref=oo(d,f,p),E.return=d,E)}function m(d,f,p,E){return f===null||f.tag!==4||f.stateNode.containerInfo!==p.containerInfo||f.stateNode.implementation!==p.implementation?(f=nu(p,d.mode,E),f.return=d,f):(f=o(f,p.children||[]),f.return=d,f)}function x(d,f,p,E,I){return f===null||f.tag!==7?(f=sr(p,d.mode,E,I),f.return=d,f):(f=o(f,p),f.return=d,f)}function S(d,f,p){if(typeof f=="string"&&f!==""||typeof f=="number")return f=tu(""+f,d.mode,p),f.return=d,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case ri:return p=Ai(f.type,f.key,f.props,null,d.mode,p),p.ref=oo(d,null,f),p.return=d,p;case Er:return f=nu(f,d.mode,p),f.return=d,f;case Ln:var E=f._init;return S(d,E(f._payload),p)}if(so(f)||eo(f))return f=sr(f,d.mode,p,null),f.return=d,f;yi(d,f)}return null}function y(d,f,p,E){var I=f!==null?f.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return I!==null?null:u(d,f,""+p,E);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ri:return p.key===I?a(d,f,p,E):null;case Er:return p.key===I?m(d,f,p,E):null;case Ln:return I=p._init,y(d,f,I(p._payload),E)}if(so(p)||eo(p))return I!==null?null:x(d,f,p,E,null);yi(d,p)}return null}function A(d,f,p,E,I){if(typeof E=="string"&&E!==""||typeof E=="number")return d=d.get(p)||null,u(f,d,""+E,I);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case ri:return d=d.get(E.key===null?p:E.key)||null,a(f,d,E,I);case Er:return d=d.get(E.key===null?p:E.key)||null,m(f,d,E,I);case Ln:var U=E._init;return A(d,f,p,U(E._payload),I)}if(so(E)||eo(E))return d=d.get(p)||null,x(f,d,E,I,null);yi(f,E)}return null}function N(d,f,p,E){for(var I=null,U=null,O=f,z=f=0,se=null;O!==null&&z<p.length;z++){O.index>z?(se=O,O=null):se=O.sibling;var B=y(d,O,p[z],E);if(B===null){O===null&&(O=se);break}e&&O&&B.alternate===null&&t(d,O),f=i(B,f,z),U===null?I=B:U.sibling=B,U=B,O=se}if(z===p.length)return n(d,O),Xe&&rr(d,z),I;if(O===null){for(;z<p.length;z++)O=S(d,p[z],E),O!==null&&(f=i(O,f,z),U===null?I=O:U.sibling=O,U=O);return Xe&&rr(d,z),I}for(O=r(d,O);z<p.length;z++)se=A(O,d,z,p[z],E),se!==null&&(e&&se.alternate!==null&&O.delete(se.key===null?z:se.key),f=i(se,f,z),U===null?I=se:U.sibling=se,U=se);return e&&O.forEach(function(C){return t(d,C)}),Xe&&rr(d,z),I}function D(d,f,p,E){var I=eo(p);if(typeof I!="function")throw Error(R(150));if(p=I.call(p),p==null)throw Error(R(151));for(var U=I=null,O=f,z=f=0,se=null,B=p.next();O!==null&&!B.done;z++,B=p.next()){O.index>z?(se=O,O=null):se=O.sibling;var C=y(d,O,B.value,E);if(C===null){O===null&&(O=se);break}e&&O&&C.alternate===null&&t(d,O),f=i(C,f,z),U===null?I=C:U.sibling=C,U=C,O=se}if(B.done)return n(d,O),Xe&&rr(d,z),I;if(O===null){for(;!B.done;z++,B=p.next())B=S(d,B.value,E),B!==null&&(f=i(B,f,z),U===null?I=B:U.sibling=B,U=B);return Xe&&rr(d,z),I}for(O=r(d,O);!B.done;z++,B=p.next())B=A(O,d,z,B.value,E),B!==null&&(e&&B.alternate!==null&&O.delete(B.key===null?z:B.key),f=i(B,f,z),U===null?I=B:U.sibling=B,U=B);return e&&O.forEach(function(T){return t(d,T)}),Xe&&rr(d,z),I}function de(d,f,p,E){if(typeof p=="object"&&p!==null&&p.type===Pr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case ri:e:{for(var I=p.key,U=f;U!==null;){if(U.key===I){if(I=p.type,I===Pr){if(U.tag===7){n(d,U.sibling),f=o(U,p.props.children),f.return=d,d=f;break e}}else if(U.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===Ln&&uc(I)===U.type){n(d,U.sibling),f=o(U,p.props),f.ref=oo(d,U,p),f.return=d,d=f;break e}n(d,U);break}else t(d,U);U=U.sibling}p.type===Pr?(f=sr(p.props.children,d.mode,E,p.key),f.return=d,d=f):(E=Ai(p.type,p.key,p.props,null,d.mode,E),E.ref=oo(d,f,p),E.return=d,d=E)}return l(d);case Er:e:{for(U=p.key;f!==null;){if(f.key===U)if(f.tag===4&&f.stateNode.containerInfo===p.containerInfo&&f.stateNode.implementation===p.implementation){n(d,f.sibling),f=o(f,p.children||[]),f.return=d,d=f;break e}else{n(d,f);break}else t(d,f);f=f.sibling}f=nu(p,d.mode,E),f.return=d,d=f}return l(d);case Ln:return U=p._init,de(d,f,U(p._payload),E)}if(so(p))return N(d,f,p,E);if(eo(p))return D(d,f,p,E);yi(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,f!==null&&f.tag===6?(n(d,f.sibling),f=o(f,p),f.return=d,d=f):(n(d,f),f=tu(p,d.mode,E),f.return=d,d=f),l(d)):n(d,f)}return de}var Xr=Ff(!0),bf=Ff(!1),Gi=$n(null),Hi=null,Ar=null,pa=null;function ha(){pa=Ar=Hi=null}function va(e){var t=Gi.current;We(Gi),e._currentValue=t}function Fu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Or(e,t){Hi=e,pa=Ar=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Tt=!0),e.firstContext=null)}function jt(e){var t=e._currentValue;if(pa!==e)if(e={context:e,memoizedValue:t,next:null},Ar===null){if(Hi===null)throw Error(R(308));Ar=e,Hi.dependencies={lanes:0,firstContext:e}}else Ar=Ar.next=e;return t}var lr=null;function ga(e){lr===null?lr=[e]:lr.push(e)}function Nf(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,ga(t)):(n.next=o.next,o.next=n),t.interleaved=n,Pn(e,r)}function Pn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var An=!1;function ya(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Df(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function wn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Bn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ee&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Pn(e,n)}return o=r.interleaved,o===null?(t.next=t,ga(r)):(t.next=o.next,o.next=t),r.interleaved=t,Pn(e,n)}function Ri(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ra(e,n)}}function ac(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=l:i=i.next=l,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function $i(e,t,n,r){var o=e.updateQueue;An=!1;var i=o.firstBaseUpdate,l=o.lastBaseUpdate,u=o.shared.pending;if(u!==null){o.shared.pending=null;var a=u,m=a.next;a.next=null,l===null?i=m:l.next=m,l=a;var x=e.alternate;x!==null&&(x=x.updateQueue,u=x.lastBaseUpdate,u!==l&&(u===null?x.firstBaseUpdate=m:u.next=m,x.lastBaseUpdate=a))}if(i!==null){var S=o.baseState;l=0,x=m=a=null,u=i;do{var y=u.lane,A=u.eventTime;if((r&y)===y){x!==null&&(x=x.next={eventTime:A,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var N=e,D=u;switch(y=t,A=n,D.tag){case 1:if(N=D.payload,typeof N=="function"){S=N.call(A,S,y);break e}S=N;break e;case 3:N.flags=N.flags&-65537|128;case 0:if(N=D.payload,y=typeof N=="function"?N.call(A,S,y):N,y==null)break e;S=Ye({},S,y);break e;case 2:An=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,y=o.effects,y===null?o.effects=[u]:y.push(u))}else A={eventTime:A,lane:y,tag:u.tag,payload:u.payload,callback:u.callback,next:null},x===null?(m=x=A,a=S):x=x.next=A,l|=y;if(u=u.next,u===null){if(u=o.shared.pending,u===null)break;y=u,u=y.next,y.next=null,o.lastBaseUpdate=y,o.shared.pending=null}}while(!0);if(x===null&&(a=S),o.baseState=a,o.firstBaseUpdate=m,o.lastBaseUpdate=x,t=o.shared.interleaved,t!==null){o=t;do l|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);mr|=l,e.lanes=l,e.memoizedState=S}}function sc(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(R(191,o));o.call(r)}}}var Wo={},fn=$n(Wo),bo=$n(Wo),No=$n(Wo);function ur(e){if(e===Wo)throw Error(R(174));return e}function xa(e,t){switch(Oe(No,t),Oe(bo,e),Oe(fn,Wo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:du(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=du(t,e)}We(fn),Oe(fn,t)}function jr(){We(fn),We(bo),We(No)}function If(e){ur(No.current);var t=ur(fn.current),n=du(t,e.type);t!==n&&(Oe(bo,e),Oe(fn,n))}function wa(e){bo.current===e&&(We(fn),We(bo))}var He=$n(0);function Yi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ql=[];function Sa(){for(var e=0;e<Ql.length;e++)Ql[e]._workInProgressVersionPrimary=null;Ql.length=0}var Mi=Rn.ReactCurrentDispatcher,Kl=Rn.ReactCurrentBatchConfig,dr=0,$e=null,nt=null,lt=null,Qi=!1,yo=!1,Do=0,fp=0;function ht(){throw Error(R(321))}function Ea(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!en(e[n],t[n]))return!1;return!0}function Pa(e,t,n,r,o,i){if(dr=i,$e=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Mi.current=e===null||e.memoizedState===null?hp:vp,e=n(r,o),yo){i=0;do{if(yo=!1,Do=0,25<=i)throw Error(R(301));i+=1,lt=nt=null,t.updateQueue=null,Mi.current=gp,e=n(r,o)}while(yo)}if(Mi.current=Ki,t=nt!==null&&nt.next!==null,dr=0,lt=nt=$e=null,Qi=!1,t)throw Error(R(300));return e}function ka(){var e=Do!==0;return Do=0,e}function an(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return lt===null?$e.memoizedState=lt=e:lt=lt.next=e,lt}function Gt(){if(nt===null){var e=$e.alternate;e=e!==null?e.memoizedState:null}else e=nt.next;var t=lt===null?$e.memoizedState:lt.next;if(t!==null)lt=t,nt=e;else{if(e===null)throw Error(R(310));nt=e,e={memoizedState:nt.memoizedState,baseState:nt.baseState,baseQueue:nt.baseQueue,queue:nt.queue,next:null},lt===null?$e.memoizedState=lt=e:lt=lt.next=e}return lt}function Io(e,t){return typeof t=="function"?t(e):t}function ql(e){var t=Gt(),n=t.queue;if(n===null)throw Error(R(311));n.lastRenderedReducer=e;var r=nt,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var l=o.next;o.next=i.next,i.next=l}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var u=l=null,a=null,m=i;do{var x=m.lane;if((dr&x)===x)a!==null&&(a=a.next={lane:0,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),r=m.hasEagerState?m.eagerState:e(r,m.action);else{var S={lane:x,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null};a===null?(u=a=S,l=r):a=a.next=S,$e.lanes|=x,mr|=x}m=m.next}while(m!==null&&m!==i);a===null?l=r:a.next=u,en(r,t.memoizedState)||(Tt=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,$e.lanes|=i,mr|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Zl(e){var t=Gt(),n=t.queue;if(n===null)throw Error(R(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var l=o=o.next;do i=e(i,l.action),l=l.next;while(l!==o);en(i,t.memoizedState)||(Tt=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function zf(){}function Of(e,t){var n=$e,r=Gt(),o=t(),i=!en(r.memoizedState,o);if(i&&(r.memoizedState=o,Tt=!0),r=r.queue,Ra(Vf.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||lt!==null&&lt.memoizedState.tag&1){if(n.flags|=2048,zo(9,Bf.bind(null,n,r,o,t),void 0,null),ut===null)throw Error(R(349));(dr&30)!==0||Uf(n,t,o)}return o}function Uf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$e.updateQueue,t===null?(t={lastEffect:null,stores:null},$e.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bf(e,t,n,r){t.value=n,t.getSnapshot=r,Wf(t)&&Xf(e)}function Vf(e,t,n){return n(function(){Wf(t)&&Xf(e)})}function Wf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!en(e,n)}catch{return!0}}function Xf(e){var t=Pn(e,1);t!==null&&Jt(t,e,1,-1)}function cc(e){var t=an();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:e},t.queue=e,e=e.dispatch=pp.bind(null,$e,e),[t.memoizedState,e]}function zo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=$e.updateQueue,t===null?(t={lastEffect:null,stores:null},$e.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function jf(){return Gt().memoizedState}function Ti(e,t,n,r){var o=an();$e.flags|=e,o.memoizedState=zo(1|t,n,void 0,r===void 0?null:r)}function al(e,t,n,r){var o=Gt();r=r===void 0?null:r;var i=void 0;if(nt!==null){var l=nt.memoizedState;if(i=l.destroy,r!==null&&Ea(r,l.deps)){o.memoizedState=zo(t,n,i,r);return}}$e.flags|=e,o.memoizedState=zo(1|t,n,i,r)}function fc(e,t){return Ti(8390656,8,e,t)}function Ra(e,t){return al(2048,8,e,t)}function Gf(e,t){return al(4,2,e,t)}function Hf(e,t){return al(4,4,e,t)}function $f(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Yf(e,t,n){return n=n!=null?n.concat([e]):null,al(4,4,$f.bind(null,t,e),n)}function Ma(){}function Qf(e,t){var n=Gt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ea(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Kf(e,t){var n=Gt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ea(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function qf(e,t,n){return(dr&21)===0?(e.baseState&&(e.baseState=!1,Tt=!0),e.memoizedState=n):(en(n,t)||(n=tf(),$e.lanes|=n,mr|=n,e.baseState=!0),t)}function dp(e,t){var n=Ae;Ae=n!==0&&4>n?n:4,e(!0);var r=Kl.transition;Kl.transition={};try{e(!1),t()}finally{Ae=n,Kl.transition=r}}function Zf(){return Gt().memoizedState}function mp(e,t,n){var r=Wn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Jf(e))e0(t,n);else if(n=Nf(e,t,n,r),n!==null){var o=Pt();Jt(n,e,r,o),t0(n,t,r)}}function pp(e,t,n){var r=Wn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Jf(e))e0(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,u=i(l,n);if(o.hasEagerState=!0,o.eagerState=u,en(u,l)){var a=t.interleaved;a===null?(o.next=o,ga(t)):(o.next=a.next,a.next=o),t.interleaved=o;return}}catch{}n=Nf(e,t,o,r),n!==null&&(o=Pt(),Jt(n,e,r,o),t0(n,t,r))}}function Jf(e){var t=e.alternate;return e===$e||t!==null&&t===$e}function e0(e,t){yo=Qi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function t0(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ra(e,n)}}var Ki={readContext:jt,useCallback:ht,useContext:ht,useEffect:ht,useImperativeHandle:ht,useInsertionEffect:ht,useLayoutEffect:ht,useMemo:ht,useReducer:ht,useRef:ht,useState:ht,useDebugValue:ht,useDeferredValue:ht,useTransition:ht,useMutableSource:ht,useSyncExternalStore:ht,useId:ht,unstable_isNewReconciler:!1},hp={readContext:jt,useCallback:function(e,t){return an().memoizedState=[e,t===void 0?null:t],e},useContext:jt,useEffect:fc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ti(4194308,4,$f.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ti(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ti(4,2,e,t)},useMemo:function(e,t){var n=an();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=an();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=mp.bind(null,$e,e),[r.memoizedState,e]},useRef:function(e){var t=an();return e={current:e},t.memoizedState=e},useState:cc,useDebugValue:Ma,useDeferredValue:function(e){return an().memoizedState=e},useTransition:function(){var e=cc(!1),t=e[0];return e=dp.bind(null,e[1]),an().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=$e,o=an();if(Xe){if(n===void 0)throw Error(R(407));n=n()}else{if(n=t(),ut===null)throw Error(R(349));(dr&30)!==0||Uf(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,fc(Vf.bind(null,r,i,e),[e]),r.flags|=2048,zo(9,Bf.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=an(),t=ut.identifierPrefix;if(Xe){var n=xn,r=yn;n=(r&~(1<<32-Zt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Do++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=fp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},vp={readContext:jt,useCallback:Qf,useContext:jt,useEffect:Ra,useImperativeHandle:Yf,useInsertionEffect:Gf,useLayoutEffect:Hf,useMemo:Kf,useReducer:ql,useRef:jf,useState:function(){return ql(Io)},useDebugValue:Ma,useDeferredValue:function(e){var t=Gt();return qf(t,nt.memoizedState,e)},useTransition:function(){var e=ql(Io)[0],t=Gt().memoizedState;return[e,t]},useMutableSource:zf,useSyncExternalStore:Of,useId:Zf,unstable_isNewReconciler:!1},gp={readContext:jt,useCallback:Qf,useContext:jt,useEffect:Ra,useImperativeHandle:Yf,useInsertionEffect:Gf,useLayoutEffect:Hf,useMemo:Kf,useReducer:Zl,useRef:jf,useState:function(){return Zl(Io)},useDebugValue:Ma,useDeferredValue:function(e){var t=Gt();return nt===null?t.memoizedState=e:qf(t,nt.memoizedState,e)},useTransition:function(){var e=Zl(Io)[0],t=Gt().memoizedState;return[e,t]},useMutableSource:zf,useSyncExternalStore:Of,useId:Zf,unstable_isNewReconciler:!1};function Qt(e,t){if(e&&e.defaultProps){t=Ye({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function bu(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Ye({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var sl={isMounted:function(e){return(e=e._reactInternals)?vr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Pt(),o=Wn(e),i=wn(r,o);i.payload=t,n!=null&&(i.callback=n),t=Bn(e,i,o),t!==null&&(Jt(t,e,o,r),Ri(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Pt(),o=Wn(e),i=wn(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Bn(e,i,o),t!==null&&(Jt(t,e,o,r),Ri(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Pt(),r=Wn(e),o=wn(n,r);o.tag=2,t!=null&&(o.callback=t),t=Bn(e,o,r),t!==null&&(Jt(t,e,r,n),Ri(t,e,r))}};function dc(e,t,n,r,o,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,l):t.prototype&&t.prototype.isPureReactComponent?!Co(n,r)||!Co(o,i):!0}function n0(e,t,n){var r=!1,o=Gn,i=t.contextType;return typeof i=="object"&&i!==null?i=jt(i):(o=Ct(t)?cr:yt.current,r=t.contextTypes,i=(r=r!=null)?Vr(e,o):Gn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=sl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function mc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&sl.enqueueReplaceState(t,t.state,null)}function Nu(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},ya(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=jt(i):(i=Ct(t)?cr:yt.current,o.context=Vr(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(bu(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&sl.enqueueReplaceState(o,o.state,null),$i(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Gr(e,t){try{var n="",r=t;do n+=$d(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function Jl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Du(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var yp=typeof WeakMap=="function"?WeakMap:Map;function r0(e,t,n){n=wn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Zi||(Zi=!0,Gu=r),Du(e,t)},n}function o0(e,t,n){n=wn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Du(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Du(e,t),typeof r!="function"&&(Vn===null?Vn=new Set([this]):Vn.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function pc(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new yp;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Fp.bind(null,e,t,n),t.then(e,e))}function hc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function vc(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=wn(-1,1),t.tag=2,Bn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var xp=Rn.ReactCurrentOwner,Tt=!1;function Et(e,t,n,r){t.child=e===null?bf(t,null,n,r):Xr(t,e.child,n,r)}function gc(e,t,n,r,o){n=n.render;var i=t.ref;return Or(t,o),r=Pa(e,t,n,r,i,o),n=ka(),e!==null&&!Tt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,kn(e,t,o)):(Xe&&n&&fa(t),t.flags|=1,Et(e,t,r,o),t.child)}function yc(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!Na(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,i0(e,t,i,r,o)):(e=Ai(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&o)===0){var l=i.memoizedProps;if(n=n.compare,n=n!==null?n:Co,n(l,r)&&e.ref===t.ref)return kn(e,t,o)}return t.flags|=1,e=Xn(i,r),e.ref=t.ref,e.return=t,t.child=e}function i0(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(Co(i,r)&&e.ref===t.ref)if(Tt=!1,t.pendingProps=r=i,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Tt=!0);else return t.lanes=e.lanes,kn(e,t,o)}return Iu(e,t,n,r,o)}function l0(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Oe(br,Ft),Ft|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Oe(br,Ft),Ft|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Oe(br,Ft),Ft|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,Oe(br,Ft),Ft|=r;return Et(e,t,o,n),t.child}function u0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Iu(e,t,n,r,o){var i=Ct(n)?cr:yt.current;return i=Vr(t,i),Or(t,o),n=Pa(e,t,n,r,i,o),r=ka(),e!==null&&!Tt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,kn(e,t,o)):(Xe&&r&&fa(t),t.flags|=1,Et(e,t,n,o),t.child)}function xc(e,t,n,r,o){if(Ct(n)){var i=!0;Wi(t)}else i=!1;if(Or(t,o),t.stateNode===null)_i(e,t),n0(t,n,r),Nu(t,n,r,o),r=!0;else if(e===null){var l=t.stateNode,u=t.memoizedProps;l.props=u;var a=l.context,m=n.contextType;typeof m=="object"&&m!==null?m=jt(m):(m=Ct(n)?cr:yt.current,m=Vr(t,m));var x=n.getDerivedStateFromProps,S=typeof x=="function"||typeof l.getSnapshotBeforeUpdate=="function";S||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==r||a!==m)&&mc(t,l,r,m),An=!1;var y=t.memoizedState;l.state=y,$i(t,r,l,o),a=t.memoizedState,u!==r||y!==a||_t.current||An?(typeof x=="function"&&(bu(t,n,x,r),a=t.memoizedState),(u=An||dc(t,n,u,r,y,a,m))?(S||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),l.props=r,l.state=a,l.context=m,r=u):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,Df(e,t),u=t.memoizedProps,m=t.type===t.elementType?u:Qt(t.type,u),l.props=m,S=t.pendingProps,y=l.context,a=n.contextType,typeof a=="object"&&a!==null?a=jt(a):(a=Ct(n)?cr:yt.current,a=Vr(t,a));var A=n.getDerivedStateFromProps;(x=typeof A=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==S||y!==a)&&mc(t,l,r,a),An=!1,y=t.memoizedState,l.state=y,$i(t,r,l,o);var N=t.memoizedState;u!==S||y!==N||_t.current||An?(typeof A=="function"&&(bu(t,n,A,r),N=t.memoizedState),(m=An||dc(t,n,m,r,y,N,a)||!1)?(x||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,N,a),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,N,a)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=N),l.props=r,l.state=N,l.context=a,r=m):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),r=!1)}return zu(e,t,n,r,i,o)}function zu(e,t,n,r,o,i){u0(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return o&&oc(t,n,!1),kn(e,t,i);r=t.stateNode,xp.current=t;var u=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=Xr(t,e.child,null,i),t.child=Xr(t,null,u,i)):Et(e,t,u,i),t.memoizedState=r.state,o&&oc(t,n,!0),t.child}function a0(e){var t=e.stateNode;t.pendingContext?rc(e,t.pendingContext,t.pendingContext!==t.context):t.context&&rc(e,t.context,!1),xa(e,t.containerInfo)}function wc(e,t,n,r,o){return Wr(),ma(o),t.flags|=256,Et(e,t,n,r),t.child}var Ou={dehydrated:null,treeContext:null,retryLane:0};function Uu(e){return{baseLanes:e,cachePool:null,transitions:null}}function s0(e,t,n){var r=t.pendingProps,o=He.current,i=!1,l=(t.flags&128)!==0,u;if((u=l)||(u=e!==null&&e.memoizedState===null?!1:(o&2)!==0),u?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Oe(He,o&1),e===null)return Au(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=r.children,e=r.fallback,i?(r=t.mode,i=t.child,l={mode:"hidden",children:l},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=l):i=dl(l,r,0,null),e=sr(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Uu(n),t.memoizedState=Ou,e):Ta(t,l));if(o=e.memoizedState,o!==null&&(u=o.dehydrated,u!==null))return wp(e,t,l,r,u,o,n);if(i){i=r.fallback,l=t.mode,o=e.child,u=o.sibling;var a={mode:"hidden",children:r.children};return(l&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=Xn(o,a),r.subtreeFlags=o.subtreeFlags&14680064),u!==null?i=Xn(u,i):(i=sr(i,l,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,l=e.child.memoizedState,l=l===null?Uu(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~n,t.memoizedState=Ou,r}return i=e.child,e=i.sibling,r=Xn(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ta(e,t){return t=dl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function xi(e,t,n,r){return r!==null&&ma(r),Xr(t,e.child,null,n),e=Ta(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function wp(e,t,n,r,o,i,l){if(n)return t.flags&256?(t.flags&=-257,r=Jl(Error(R(422))),xi(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=dl({mode:"visible",children:r.children},o,0,null),i=sr(i,o,l,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&Xr(t,e.child,null,l),t.child.memoizedState=Uu(l),t.memoizedState=Ou,i);if((t.mode&1)===0)return xi(e,t,l,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;return r=u,i=Error(R(419)),r=Jl(i,r,void 0),xi(e,t,l,r)}if(u=(l&e.childLanes)!==0,Tt||u){if(r=ut,r!==null){switch(l&-l){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|l))!==0?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,Pn(e,o),Jt(r,e,o,-1))}return ba(),r=Jl(Error(R(421))),xi(e,t,l,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=bp.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,bt=Un(o.nextSibling),Nt=t,Xe=!0,qt=null,e!==null&&(Bt[Vt++]=yn,Bt[Vt++]=xn,Bt[Vt++]=fr,yn=e.id,xn=e.overflow,fr=t),t=Ta(t,r.children),t.flags|=4096,t)}function Sc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Fu(e.return,t,n)}function eu(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function c0(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(Et(e,t,r.children,n),r=He.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sc(e,n,t);else if(e.tag===19)Sc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Oe(He,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Yi(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),eu(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Yi(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}eu(t,!0,n,null,i);break;case"together":eu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function _i(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function kn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),mr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(R(153));if(t.child!==null){for(e=t.child,n=Xn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Xn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Sp(e,t,n){switch(t.tag){case 3:a0(t),Wr();break;case 5:If(t);break;case 1:Ct(t.type)&&Wi(t);break;case 4:xa(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Oe(Gi,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Oe(He,He.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?s0(e,t,n):(Oe(He,He.current&1),e=kn(e,t,n),e!==null?e.sibling:null);Oe(He,He.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return c0(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Oe(He,He.current),r)break;return null;case 22:case 23:return t.lanes=0,l0(e,t,n)}return kn(e,t,n)}var f0,Bu,d0,m0;f0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Bu=function(){};d0=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,ur(fn.current);var i=null;switch(n){case"input":o=au(e,o),r=au(e,r),i=[];break;case"select":o=Ye({},o,{value:void 0}),r=Ye({},r,{value:void 0}),i=[];break;case"textarea":o=fu(e,o),r=fu(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Bi)}mu(n,r);var l;n=null;for(m in o)if(!r.hasOwnProperty(m)&&o.hasOwnProperty(m)&&o[m]!=null)if(m==="style"){var u=o[m];for(l in u)u.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else m!=="dangerouslySetInnerHTML"&&m!=="children"&&m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(Eo.hasOwnProperty(m)?i||(i=[]):(i=i||[]).push(m,null));for(m in r){var a=r[m];if(u=o?.[m],r.hasOwnProperty(m)&&a!==u&&(a!=null||u!=null))if(m==="style")if(u){for(l in u)!u.hasOwnProperty(l)||a&&a.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in a)a.hasOwnProperty(l)&&u[l]!==a[l]&&(n||(n={}),n[l]=a[l])}else n||(i||(i=[]),i.push(m,n)),n=a;else m==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,u=u?u.__html:void 0,a!=null&&u!==a&&(i=i||[]).push(m,a)):m==="children"?typeof a!="string"&&typeof a!="number"||(i=i||[]).push(m,""+a):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&(Eo.hasOwnProperty(m)?(a!=null&&m==="onScroll"&&Ve("scroll",e),i||u===a||(i=[])):(i=i||[]).push(m,a))}n&&(i=i||[]).push("style",n);var m=i;(t.updateQueue=m)&&(t.flags|=4)}};m0=function(e,t,n,r){n!==r&&(t.flags|=4)};function io(e,t){if(!Xe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function vt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Ep(e,t,n){var r=t.pendingProps;switch(da(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vt(t),null;case 1:return Ct(t.type)&&Vi(),vt(t),null;case 3:return r=t.stateNode,jr(),We(_t),We(yt),Sa(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(gi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,qt!==null&&(Yu(qt),qt=null))),Bu(e,t),vt(t),null;case 5:wa(t);var o=ur(No.current);if(n=t.type,e!==null&&t.stateNode!=null)d0(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(R(166));return vt(t),null}if(e=ur(fn.current),gi(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[sn]=t,r[Fo]=i,e=(t.mode&1)!==0,n){case"dialog":Ve("cancel",r),Ve("close",r);break;case"iframe":case"object":case"embed":Ve("load",r);break;case"video":case"audio":for(o=0;o<fo.length;o++)Ve(fo[o],r);break;case"source":Ve("error",r);break;case"img":case"image":case"link":Ve("error",r),Ve("load",r);break;case"details":Ve("toggle",r);break;case"input":Cs(r,i),Ve("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Ve("invalid",r);break;case"textarea":As(r,i),Ve("invalid",r)}mu(n,i),o=null;for(var l in i)if(i.hasOwnProperty(l)){var u=i[l];l==="children"?typeof u=="string"?r.textContent!==u&&(i.suppressHydrationWarning!==!0&&vi(r.textContent,u,e),o=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(i.suppressHydrationWarning!==!0&&vi(r.textContent,u,e),o=["children",""+u]):Eo.hasOwnProperty(l)&&u!=null&&l==="onScroll"&&Ve("scroll",r)}switch(n){case"input":oi(r),Ls(r,i,!0);break;case"textarea":oi(r),Fs(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Bi)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Bc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[sn]=t,e[Fo]=r,f0(e,t,!1,!1),t.stateNode=e;e:{switch(l=pu(n,r),n){case"dialog":Ve("cancel",e),Ve("close",e),o=r;break;case"iframe":case"object":case"embed":Ve("load",e),o=r;break;case"video":case"audio":for(o=0;o<fo.length;o++)Ve(fo[o],e);o=r;break;case"source":Ve("error",e),o=r;break;case"img":case"image":case"link":Ve("error",e),Ve("load",e),o=r;break;case"details":Ve("toggle",e),o=r;break;case"input":Cs(e,r),o=au(e,r),Ve("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=Ye({},r,{value:void 0}),Ve("invalid",e);break;case"textarea":As(e,r),o=fu(e,r),Ve("invalid",e);break;default:o=r}mu(n,o),u=o;for(i in u)if(u.hasOwnProperty(i)){var a=u[i];i==="style"?Xc(e,a):i==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&Vc(e,a)):i==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&Po(e,a):typeof a=="number"&&Po(e,""+a):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Eo.hasOwnProperty(i)?a!=null&&i==="onScroll"&&Ve("scroll",e):a!=null&&qu(e,i,a,l))}switch(n){case"input":oi(e),Ls(e,r,!1);break;case"textarea":oi(e),Fs(e);break;case"option":r.value!=null&&e.setAttribute("value",""+jn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Nr(e,!!r.multiple,i,!1):r.defaultValue!=null&&Nr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Bi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return vt(t),null;case 6:if(e&&t.stateNode!=null)m0(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(R(166));if(n=ur(No.current),ur(fn.current),gi(t)){if(r=t.stateNode,n=t.memoizedProps,r[sn]=t,(i=r.nodeValue!==n)&&(e=Nt,e!==null))switch(e.tag){case 3:vi(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&vi(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[sn]=t,t.stateNode=r}return vt(t),null;case 13:if(We(He),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Xe&&bt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Af(),Wr(),t.flags|=98560,i=!1;else if(i=gi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(R(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(R(317));i[sn]=t}else Wr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;vt(t),i=!1}else qt!==null&&(Yu(qt),qt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(He.current&1)!==0?rt===0&&(rt=3):ba())),t.updateQueue!==null&&(t.flags|=4),vt(t),null);case 4:return jr(),Bu(e,t),e===null&&Lo(t.stateNode.containerInfo),vt(t),null;case 10:return va(t.type._context),vt(t),null;case 17:return Ct(t.type)&&Vi(),vt(t),null;case 19:if(We(He),i=t.memoizedState,i===null)return vt(t),null;if(r=(t.flags&128)!==0,l=i.rendering,l===null)if(r)io(i,!1);else{if(rt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Yi(e),l!==null){for(t.flags|=128,io(i,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Oe(He,He.current&1|2),t.child}e=e.sibling}i.tail!==null&&Ze()>Hr&&(t.flags|=128,r=!0,io(i,!1),t.lanes=4194304)}else{if(!r)if(e=Yi(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),io(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!Xe)return vt(t),null}else 2*Ze()-i.renderingStartTime>Hr&&n!==1073741824&&(t.flags|=128,r=!0,io(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(n=i.last,n!==null?n.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Ze(),t.sibling=null,n=He.current,Oe(He,r?n&1|2:n&1),t):(vt(t),null);case 22:case 23:return Fa(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Ft&1073741824)!==0&&(vt(t),t.subtreeFlags&6&&(t.flags|=8192)):vt(t),null;case 24:return null;case 25:return null}throw Error(R(156,t.tag))}function Pp(e,t){switch(da(t),t.tag){case 1:return Ct(t.type)&&Vi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return jr(),We(_t),We(yt),Sa(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return wa(t),null;case 13:if(We(He),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(R(340));Wr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return We(He),null;case 4:return jr(),null;case 10:return va(t.type._context),null;case 22:case 23:return Fa(),null;case 24:return null;default:return null}}var wi=!1,gt=!1,kp=typeof WeakSet=="function"?WeakSet:Set,V=null;function Fr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ke(e,t,r)}else n.current=null}function Vu(e,t,n){try{n()}catch(r){Ke(e,t,r)}}var Ec=!1;function Rp(e,t){if(ku=zi,e=yf(),ca(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var l=0,u=-1,a=-1,m=0,x=0,S=e,y=null;t:for(;;){for(var A;S!==n||o!==0&&S.nodeType!==3||(u=l+o),S!==i||r!==0&&S.nodeType!==3||(a=l+r),S.nodeType===3&&(l+=S.nodeValue.length),(A=S.firstChild)!==null;)y=S,S=A;for(;;){if(S===e)break t;if(y===n&&++m===o&&(u=l),y===i&&++x===r&&(a=l),(A=S.nextSibling)!==null)break;S=y,y=S.parentNode}S=A}n=u===-1||a===-1?null:{start:u,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ru={focusedElem:e,selectionRange:n},zi=!1,V=t;V!==null;)if(t=V,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,V=e;else for(;V!==null;){t=V;try{var N=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(N!==null){var D=N.memoizedProps,de=N.memoizedState,d=t.stateNode,f=d.getSnapshotBeforeUpdate(t.elementType===t.type?D:Qt(t.type,D),de);d.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(R(163))}}catch(E){Ke(t,t.return,E)}if(e=t.sibling,e!==null){e.return=t.return,V=e;break}V=t.return}return N=Ec,Ec=!1,N}function xo(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&Vu(t,n,i)}o=o.next}while(o!==r)}}function cl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Wu(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function p0(e){var t=e.alternate;t!==null&&(e.alternate=null,p0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[sn],delete t[Fo],delete t[_u],delete t[up],delete t[ap])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function h0(e){return e.tag===5||e.tag===3||e.tag===4}function Pc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||h0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xu(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Bi));else if(r!==4&&(e=e.child,e!==null))for(Xu(e,t,n),e=e.sibling;e!==null;)Xu(e,t,n),e=e.sibling}function ju(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ju(e,t,n),e=e.sibling;e!==null;)ju(e,t,n),e=e.sibling}var ct=null,Kt=!1;function Cn(e,t,n){for(n=n.child;n!==null;)v0(e,t,n),n=n.sibling}function v0(e,t,n){if(cn&&typeof cn.onCommitFiberUnmount=="function")try{cn.onCommitFiberUnmount(nl,n)}catch{}switch(n.tag){case 5:gt||Fr(n,t);case 6:var r=ct,o=Kt;ct=null,Cn(e,t,n),ct=r,Kt=o,ct!==null&&(Kt?(e=ct,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ct.removeChild(n.stateNode));break;case 18:ct!==null&&(Kt?(e=ct,n=n.stateNode,e.nodeType===8?$l(e.parentNode,n):e.nodeType===1&&$l(e,n),To(e)):$l(ct,n.stateNode));break;case 4:r=ct,o=Kt,ct=n.stateNode.containerInfo,Kt=!0,Cn(e,t,n),ct=r,Kt=o;break;case 0:case 11:case 14:case 15:if(!gt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,l=i.destroy;i=i.tag,l!==void 0&&((i&2)!==0||(i&4)!==0)&&Vu(n,t,l),o=o.next}while(o!==r)}Cn(e,t,n);break;case 1:if(!gt&&(Fr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){Ke(n,t,u)}Cn(e,t,n);break;case 21:Cn(e,t,n);break;case 22:n.mode&1?(gt=(r=gt)||n.memoizedState!==null,Cn(e,t,n),gt=r):Cn(e,t,n);break;default:Cn(e,t,n)}}function kc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new kp),t.forEach(function(r){var o=Np.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Yt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,l=t,u=l;e:for(;u!==null;){switch(u.tag){case 5:ct=u.stateNode,Kt=!1;break e;case 3:ct=u.stateNode.containerInfo,Kt=!0;break e;case 4:ct=u.stateNode.containerInfo,Kt=!0;break e}u=u.return}if(ct===null)throw Error(R(160));v0(i,l,o),ct=null,Kt=!1;var a=o.alternate;a!==null&&(a.return=null),o.return=null}catch(m){Ke(o,t,m)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)g0(t,e),t=t.sibling}function g0(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Yt(t,e),un(e),r&4){try{xo(3,e,e.return),cl(3,e)}catch(D){Ke(e,e.return,D)}try{xo(5,e,e.return)}catch(D){Ke(e,e.return,D)}}break;case 1:Yt(t,e),un(e),r&512&&n!==null&&Fr(n,n.return);break;case 5:if(Yt(t,e),un(e),r&512&&n!==null&&Fr(n,n.return),e.flags&32){var o=e.stateNode;try{Po(o,"")}catch(D){Ke(e,e.return,D)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,l=n!==null?n.memoizedProps:i,u=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{u==="input"&&i.type==="radio"&&i.name!=null&&Oc(o,i),pu(u,l);var m=pu(u,i);for(l=0;l<a.length;l+=2){var x=a[l],S=a[l+1];x==="style"?Xc(o,S):x==="dangerouslySetInnerHTML"?Vc(o,S):x==="children"?Po(o,S):qu(o,x,S,m)}switch(u){case"input":su(o,i);break;case"textarea":Uc(o,i);break;case"select":var y=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var A=i.value;A!=null?Nr(o,!!i.multiple,A,!1):y!==!!i.multiple&&(i.defaultValue!=null?Nr(o,!!i.multiple,i.defaultValue,!0):Nr(o,!!i.multiple,i.multiple?[]:"",!1))}o[Fo]=i}catch(D){Ke(e,e.return,D)}}break;case 6:if(Yt(t,e),un(e),r&4){if(e.stateNode===null)throw Error(R(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(D){Ke(e,e.return,D)}}break;case 3:if(Yt(t,e),un(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{To(t.containerInfo)}catch(D){Ke(e,e.return,D)}break;case 4:Yt(t,e),un(e);break;case 13:Yt(t,e),un(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(La=Ze())),r&4&&kc(e);break;case 22:if(x=n!==null&&n.memoizedState!==null,e.mode&1?(gt=(m=gt)||x,Yt(t,e),gt=m):Yt(t,e),un(e),r&8192){if(m=e.memoizedState!==null,(e.stateNode.isHidden=m)&&!x&&(e.mode&1)!==0)for(V=e,x=e.child;x!==null;){for(S=V=x;V!==null;){switch(y=V,A=y.child,y.tag){case 0:case 11:case 14:case 15:xo(4,y,y.return);break;case 1:Fr(y,y.return);var N=y.stateNode;if(typeof N.componentWillUnmount=="function"){r=y,n=y.return;try{t=r,N.props=t.memoizedProps,N.state=t.memoizedState,N.componentWillUnmount()}catch(D){Ke(r,n,D)}}break;case 5:Fr(y,y.return);break;case 22:if(y.memoizedState!==null){Mc(S);continue}}A!==null?(A.return=y,V=A):Mc(S)}x=x.sibling}e:for(x=null,S=e;;){if(S.tag===5){if(x===null){x=S;try{o=S.stateNode,m?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(u=S.stateNode,a=S.memoizedProps.style,l=a!=null&&a.hasOwnProperty("display")?a.display:null,u.style.display=Wc("display",l))}catch(D){Ke(e,e.return,D)}}}else if(S.tag===6){if(x===null)try{S.stateNode.nodeValue=m?"":S.memoizedProps}catch(D){Ke(e,e.return,D)}}else if((S.tag!==22&&S.tag!==23||S.memoizedState===null||S===e)&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===e)break e;for(;S.sibling===null;){if(S.return===null||S.return===e)break e;x===S&&(x=null),S=S.return}x===S&&(x=null),S.sibling.return=S.return,S=S.sibling}}break;case 19:Yt(t,e),un(e),r&4&&kc(e);break;case 21:break;default:Yt(t,e),un(e)}}function un(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(h0(n)){var r=n;break e}n=n.return}throw Error(R(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Po(o,""),r.flags&=-33);var i=Pc(e);ju(e,i,o);break;case 3:case 4:var l=r.stateNode.containerInfo,u=Pc(e);Xu(e,u,l);break;default:throw Error(R(161))}}catch(a){Ke(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mp(e,t,n){V=e,y0(e,t,n)}function y0(e,t,n){for(var r=(e.mode&1)!==0;V!==null;){var o=V,i=o.child;if(o.tag===22&&r){var l=o.memoizedState!==null||wi;if(!l){var u=o.alternate,a=u!==null&&u.memoizedState!==null||gt;u=wi;var m=gt;if(wi=l,(gt=a)&&!m)for(V=o;V!==null;)l=V,a=l.child,l.tag===22&&l.memoizedState!==null?Tc(o):a!==null?(a.return=l,V=a):Tc(o);for(;i!==null;)V=i,y0(i,t,n),i=i.sibling;V=o,wi=u,gt=m}Rc(e,t,n)}else(o.subtreeFlags&8772)!==0&&i!==null?(i.return=o,V=i):Rc(e,t,n)}}function Rc(e){for(;V!==null;){var t=V;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:gt||cl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!gt)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Qt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&sc(t,i,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}sc(t,l,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var m=t.alternate;if(m!==null){var x=m.memoizedState;if(x!==null){var S=x.dehydrated;S!==null&&To(S)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(R(163))}gt||t.flags&512&&Wu(t)}catch(y){Ke(t,t.return,y)}}if(t===e){V=null;break}if(n=t.sibling,n!==null){n.return=t.return,V=n;break}V=t.return}}function Mc(e){for(;V!==null;){var t=V;if(t===e){V=null;break}var n=t.sibling;if(n!==null){n.return=t.return,V=n;break}V=t.return}}function Tc(e){for(;V!==null;){var t=V;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{cl(4,t)}catch(a){Ke(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(a){Ke(t,o,a)}}var i=t.return;try{Wu(t)}catch(a){Ke(t,i,a)}break;case 5:var l=t.return;try{Wu(t)}catch(a){Ke(t,l,a)}}}catch(a){Ke(t,t.return,a)}if(t===e){V=null;break}var u=t.sibling;if(u!==null){u.return=t.return,V=u;break}V=t.return}}var Tp=Math.ceil,qi=Rn.ReactCurrentDispatcher,_a=Rn.ReactCurrentOwner,Xt=Rn.ReactCurrentBatchConfig,Ee=0,ut=null,Je=null,ft=0,Ft=0,br=$n(0),rt=0,Oo=null,mr=0,fl=0,Ca=0,wo=null,Mt=null,La=0,Hr=1/0,vn=null,Zi=!1,Gu=null,Vn=null,Si=!1,Dn=null,Ji=0,So=0,Hu=null,Ci=-1,Li=0;function Pt(){return(Ee&6)!==0?Ze():Ci!==-1?Ci:Ci=Ze()}function Wn(e){return(e.mode&1)===0?1:(Ee&2)!==0&&ft!==0?ft&-ft:cp.transition!==null?(Li===0&&(Li=tf()),Li):(e=Ae,e!==0||(e=window.event,e=e===void 0?16:sf(e.type)),e)}function Jt(e,t,n,r){if(50<So)throw So=0,Hu=null,Error(R(185));Uo(e,n,r),((Ee&2)===0||e!==ut)&&(e===ut&&((Ee&2)===0&&(fl|=n),rt===4&&bn(e,ft)),Lt(e,r),n===1&&Ee===0&&(t.mode&1)===0&&(Hr=Ze()+500,ul&&Yn()))}function Lt(e,t){var n=e.callbackNode;dm(e,t);var r=Ii(e,e===ut?ft:0);if(r===0)n!==null&&Ds(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ds(n),t===1)e.tag===0?sp(_c.bind(null,e)):_f(_c.bind(null,e)),ip(function(){(Ee&6)===0&&Yn()}),n=null;else{switch(nf(r)){case 1:n=na;break;case 4:n=Jc;break;case 16:n=Di;break;case 536870912:n=ef;break;default:n=Di}n=M0(n,x0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function x0(e,t){if(Ci=-1,Li=0,(Ee&6)!==0)throw Error(R(327));var n=e.callbackNode;if(Ur()&&e.callbackNode!==n)return null;var r=Ii(e,e===ut?ft:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=el(e,r);else{t=r;var o=Ee;Ee|=2;var i=S0();(ut!==e||ft!==t)&&(vn=null,Hr=Ze()+500,ar(e,t));do try{Lp();break}catch(u){w0(e,u)}while(!0);ha(),qi.current=i,Ee=o,Je!==null?t=0:(ut=null,ft=0,t=rt)}if(t!==0){if(t===2&&(o=xu(e),o!==0&&(r=o,t=$u(e,o))),t===1)throw n=Oo,ar(e,0),bn(e,r),Lt(e,Ze()),n;if(t===6)bn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!_p(o)&&(t=el(e,r),t===2&&(i=xu(e),i!==0&&(r=i,t=$u(e,i))),t===1))throw n=Oo,ar(e,0),bn(e,r),Lt(e,Ze()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(R(345));case 2:or(e,Mt,vn);break;case 3:if(bn(e,r),(r&130023424)===r&&(t=La+500-Ze(),10<t)){if(Ii(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Pt(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Tu(or.bind(null,e,Mt,vn),t);break}or(e,Mt,vn);break;case 4:if(bn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var l=31-Zt(r);i=1<<l,l=t[l],l>o&&(o=l),r&=~i}if(r=o,r=Ze()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Tp(r/1960))-r,10<r){e.timeoutHandle=Tu(or.bind(null,e,Mt,vn),r);break}or(e,Mt,vn);break;case 5:or(e,Mt,vn);break;default:throw Error(R(329))}}}return Lt(e,Ze()),e.callbackNode===n?x0.bind(null,e):null}function $u(e,t){var n=wo;return e.current.memoizedState.isDehydrated&&(ar(e,t).flags|=256),e=el(e,t),e!==2&&(t=Mt,Mt=n,t!==null&&Yu(t)),e}function Yu(e){Mt===null?Mt=e:Mt.push.apply(Mt,e)}function _p(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!en(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bn(e,t){for(t&=~Ca,t&=~fl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Zt(t),r=1<<n;e[n]=-1,t&=~r}}function _c(e){if((Ee&6)!==0)throw Error(R(327));Ur();var t=Ii(e,0);if((t&1)===0)return Lt(e,Ze()),null;var n=el(e,t);if(e.tag!==0&&n===2){var r=xu(e);r!==0&&(t=r,n=$u(e,r))}if(n===1)throw n=Oo,ar(e,0),bn(e,t),Lt(e,Ze()),n;if(n===6)throw Error(R(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,or(e,Mt,vn),Lt(e,Ze()),null}function Aa(e,t){var n=Ee;Ee|=1;try{return e(t)}finally{Ee=n,Ee===0&&(Hr=Ze()+500,ul&&Yn())}}function pr(e){Dn!==null&&Dn.tag===0&&(Ee&6)===0&&Ur();var t=Ee;Ee|=1;var n=Xt.transition,r=Ae;try{if(Xt.transition=null,Ae=1,e)return e()}finally{Ae=r,Xt.transition=n,Ee=t,(Ee&6)===0&&Yn()}}function Fa(){Ft=br.current,We(br)}function ar(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,op(n)),Je!==null)for(n=Je.return;n!==null;){var r=n;switch(da(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Vi();break;case 3:jr(),We(_t),We(yt),Sa();break;case 5:wa(r);break;case 4:jr();break;case 13:We(He);break;case 19:We(He);break;case 10:va(r.type._context);break;case 22:case 23:Fa()}n=n.return}if(ut=e,Je=e=Xn(e.current,null),ft=Ft=t,rt=0,Oo=null,Ca=fl=mr=0,Mt=wo=null,lr!==null){for(t=0;t<lr.length;t++)if(n=lr[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var l=i.next;i.next=o,r.next=l}n.pending=r}lr=null}return e}function w0(e,t){do{var n=Je;try{if(ha(),Mi.current=Ki,Qi){for(var r=$e.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Qi=!1}if(dr=0,lt=nt=$e=null,yo=!1,Do=0,_a.current=null,n===null||n.return===null){rt=1,Oo=t,Je=null;break}e:{var i=e,l=n.return,u=n,a=t;if(t=ft,u.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var m=a,x=u,S=x.tag;if((x.mode&1)===0&&(S===0||S===11||S===15)){var y=x.alternate;y?(x.updateQueue=y.updateQueue,x.memoizedState=y.memoizedState,x.lanes=y.lanes):(x.updateQueue=null,x.memoizedState=null)}var A=hc(l);if(A!==null){A.flags&=-257,vc(A,l,u,i,t),A.mode&1&&pc(i,m,t),t=A,a=m;var N=t.updateQueue;if(N===null){var D=new Set;D.add(a),t.updateQueue=D}else N.add(a);break e}else{if((t&1)===0){pc(i,m,t),ba();break e}a=Error(R(426))}}else if(Xe&&u.mode&1){var de=hc(l);if(de!==null){(de.flags&65536)===0&&(de.flags|=256),vc(de,l,u,i,t),ma(Gr(a,u));break e}}i=a=Gr(a,u),rt!==4&&(rt=2),wo===null?wo=[i]:wo.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var d=r0(i,a,t);ac(i,d);break e;case 1:u=a;var f=i.type,p=i.stateNode;if((i.flags&128)===0&&(typeof f.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Vn===null||!Vn.has(p)))){i.flags|=65536,t&=-t,i.lanes|=t;var E=o0(i,u,t);ac(i,E);break e}}i=i.return}while(i!==null)}P0(n)}catch(I){t=I,Je===n&&n!==null&&(Je=n=n.return);continue}break}while(!0)}function S0(){var e=qi.current;return qi.current=Ki,e===null?Ki:e}function ba(){(rt===0||rt===3||rt===2)&&(rt=4),ut===null||(mr&268435455)===0&&(fl&268435455)===0||bn(ut,ft)}function el(e,t){var n=Ee;Ee|=2;var r=S0();(ut!==e||ft!==t)&&(vn=null,ar(e,t));do try{Cp();break}catch(o){w0(e,o)}while(!0);if(ha(),Ee=n,qi.current=r,Je!==null)throw Error(R(261));return ut=null,ft=0,rt}function Cp(){for(;Je!==null;)E0(Je)}function Lp(){for(;Je!==null&&!rm();)E0(Je)}function E0(e){var t=R0(e.alternate,e,Ft);e.memoizedProps=e.pendingProps,t===null?P0(e):Je=t,_a.current=null}function P0(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Ep(n,t,Ft),n!==null){Je=n;return}}else{if(n=Pp(n,t),n!==null){n.flags&=32767,Je=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{rt=6,Je=null;return}}if(t=t.sibling,t!==null){Je=t;return}Je=t=e}while(t!==null);rt===0&&(rt=5)}function or(e,t,n){var r=Ae,o=Xt.transition;try{Xt.transition=null,Ae=1,Ap(e,t,n,r)}finally{Xt.transition=o,Ae=r}return null}function Ap(e,t,n,r){do Ur();while(Dn!==null);if((Ee&6)!==0)throw Error(R(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(R(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(mm(e,i),e===ut&&(Je=ut=null,ft=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Si||(Si=!0,M0(Di,function(){return Ur(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=Xt.transition,Xt.transition=null;var l=Ae;Ae=1;var u=Ee;Ee|=4,_a.current=null,Rp(e,n),g0(n,e),Jm(Ru),zi=!!ku,Ru=ku=null,e.current=n,Mp(n,e,o),om(),Ee=u,Ae=l,Xt.transition=i}else e.current=n;if(Si&&(Si=!1,Dn=e,Ji=o),i=e.pendingLanes,i===0&&(Vn=null),um(n.stateNode,r),Lt(e,Ze()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Zi)throw Zi=!1,e=Gu,Gu=null,e;return(Ji&1)!==0&&e.tag!==0&&Ur(),i=e.pendingLanes,(i&1)!==0?e===Hu?So++:(So=0,Hu=e):So=0,Yn(),null}function Ur(){if(Dn!==null){var e=nf(Ji),t=Xt.transition,n=Ae;try{if(Xt.transition=null,Ae=16>e?16:e,Dn===null)var r=!1;else{if(e=Dn,Dn=null,Ji=0,(Ee&6)!==0)throw Error(R(331));var o=Ee;for(Ee|=4,V=e.current;V!==null;){var i=V,l=i.child;if((V.flags&16)!==0){var u=i.deletions;if(u!==null){for(var a=0;a<u.length;a++){var m=u[a];for(V=m;V!==null;){var x=V;switch(x.tag){case 0:case 11:case 15:xo(8,x,i)}var S=x.child;if(S!==null)S.return=x,V=S;else for(;V!==null;){x=V;var y=x.sibling,A=x.return;if(p0(x),x===m){V=null;break}if(y!==null){y.return=A,V=y;break}V=A}}}var N=i.alternate;if(N!==null){var D=N.child;if(D!==null){N.child=null;do{var de=D.sibling;D.sibling=null,D=de}while(D!==null)}}V=i}}if((i.subtreeFlags&2064)!==0&&l!==null)l.return=i,V=l;else e:for(;V!==null;){if(i=V,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:xo(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,V=d;break e}V=i.return}}var f=e.current;for(V=f;V!==null;){l=V;var p=l.child;if((l.subtreeFlags&2064)!==0&&p!==null)p.return=l,V=p;else e:for(l=f;V!==null;){if(u=V,(u.flags&2048)!==0)try{switch(u.tag){case 0:case 11:case 15:cl(9,u)}}catch(I){Ke(u,u.return,I)}if(u===l){V=null;break e}var E=u.sibling;if(E!==null){E.return=u.return,V=E;break e}V=u.return}}if(Ee=o,Yn(),cn&&typeof cn.onPostCommitFiberRoot=="function")try{cn.onPostCommitFiberRoot(nl,e)}catch{}r=!0}return r}finally{Ae=n,Xt.transition=t}}return!1}function Cc(e,t,n){t=Gr(n,t),t=r0(e,t,1),e=Bn(e,t,1),t=Pt(),e!==null&&(Uo(e,1,t),Lt(e,t))}function Ke(e,t,n){if(e.tag===3)Cc(e,e,n);else for(;t!==null;){if(t.tag===3){Cc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Vn===null||!Vn.has(r))){e=Gr(n,e),e=o0(t,e,1),t=Bn(t,e,1),e=Pt(),t!==null&&(Uo(t,1,e),Lt(t,e));break}}t=t.return}}function Fp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Pt(),e.pingedLanes|=e.suspendedLanes&n,ut===e&&(ft&n)===n&&(rt===4||rt===3&&(ft&130023424)===ft&&500>Ze()-La?ar(e,0):Ca|=n),Lt(e,t)}function k0(e,t){t===0&&((e.mode&1)===0?t=1:(t=ui,ui<<=1,(ui&130023424)===0&&(ui=4194304)));var n=Pt();e=Pn(e,t),e!==null&&(Uo(e,t,n),Lt(e,n))}function bp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),k0(e,n)}function Np(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(R(314))}r!==null&&r.delete(t),k0(e,n)}var R0;R0=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||_t.current)Tt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Tt=!1,Sp(e,t,n);Tt=(e.flags&131072)!==0}else Tt=!1,Xe&&(t.flags&1048576)!==0&&Cf(t,ji,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;_i(e,t),e=t.pendingProps;var o=Vr(t,yt.current);Or(t,n),o=Pa(null,t,r,e,o,n);var i=ka();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ct(r)?(i=!0,Wi(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,ya(t),o.updater=sl,t.stateNode=o,o._reactInternals=t,Nu(t,r,e,n),t=zu(null,t,r,!0,i,n)):(t.tag=0,Xe&&i&&fa(t),Et(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(_i(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Ip(r),e=Qt(r,e),o){case 0:t=Iu(null,t,r,e,n);break e;case 1:t=xc(null,t,r,e,n);break e;case 11:t=gc(null,t,r,e,n);break e;case 14:t=yc(null,t,r,Qt(r.type,e),n);break e}throw Error(R(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Qt(r,o),Iu(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Qt(r,o),xc(e,t,r,o,n);case 3:e:{if(a0(t),e===null)throw Error(R(387));r=t.pendingProps,i=t.memoizedState,o=i.element,Df(e,t),$i(t,r,null,n);var l=t.memoizedState;if(r=l.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=Gr(Error(R(423)),t),t=wc(e,t,r,n,o);break e}else if(r!==o){o=Gr(Error(R(424)),t),t=wc(e,t,r,n,o);break e}else for(bt=Un(t.stateNode.containerInfo.firstChild),Nt=t,Xe=!0,qt=null,n=bf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Wr(),r===o){t=kn(e,t,n);break e}Et(e,t,r,n)}t=t.child}return t;case 5:return If(t),e===null&&Au(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,l=o.children,Mu(r,o)?l=null:i!==null&&Mu(r,i)&&(t.flags|=32),u0(e,t),Et(e,t,l,n),t.child;case 6:return e===null&&Au(t),null;case 13:return s0(e,t,n);case 4:return xa(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Xr(t,null,r,n):Et(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Qt(r,o),gc(e,t,r,o,n);case 7:return Et(e,t,t.pendingProps,n),t.child;case 8:return Et(e,t,t.pendingProps.children,n),t.child;case 12:return Et(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,l=o.value,Oe(Gi,r._currentValue),r._currentValue=l,i!==null)if(en(i.value,l)){if(i.children===o.children&&!_t.current){t=kn(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var u=i.dependencies;if(u!==null){l=i.child;for(var a=u.firstContext;a!==null;){if(a.context===r){if(i.tag===1){a=wn(-1,n&-n),a.tag=2;var m=i.updateQueue;if(m!==null){m=m.shared;var x=m.pending;x===null?a.next=a:(a.next=x.next,x.next=a),m.pending=a}}i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),Fu(i.return,n,t),u.lanes|=n;break}a=a.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(R(341));l.lanes|=n,u=l.alternate,u!==null&&(u.lanes|=n),Fu(l,n,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}Et(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Or(t,n),o=jt(o),r=r(o),t.flags|=1,Et(e,t,r,n),t.child;case 14:return r=t.type,o=Qt(r,t.pendingProps),o=Qt(r.type,o),yc(e,t,r,o,n);case 15:return i0(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Qt(r,o),_i(e,t),t.tag=1,Ct(r)?(e=!0,Wi(t)):e=!1,Or(t,n),n0(t,r,o),Nu(t,r,o,n),zu(null,t,r,!0,e,n);case 19:return c0(e,t,n);case 22:return l0(e,t,n)}throw Error(R(156,t.tag))};function M0(e,t){return Zc(e,t)}function Dp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wt(e,t,n,r){return new Dp(e,t,n,r)}function Na(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ip(e){if(typeof e=="function")return Na(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ju)return 11;if(e===ea)return 14}return 2}function Xn(e,t){var n=e.alternate;return n===null?(n=Wt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ai(e,t,n,r,o,i){var l=2;if(r=e,typeof e=="function")Na(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Pr:return sr(n.children,o,i,t);case Zu:l=8,o|=8;break;case ou:return e=Wt(12,n,t,o|2),e.elementType=ou,e.lanes=i,e;case iu:return e=Wt(13,n,t,o),e.elementType=iu,e.lanes=i,e;case lu:return e=Wt(19,n,t,o),e.elementType=lu,e.lanes=i,e;case Dc:return dl(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case bc:l=10;break e;case Nc:l=9;break e;case Ju:l=11;break e;case ea:l=14;break e;case Ln:l=16,r=null;break e}throw Error(R(130,e==null?e:typeof e,""))}return t=Wt(l,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function sr(e,t,n,r){return e=Wt(7,e,r,t),e.lanes=n,e}function dl(e,t,n,r){return e=Wt(22,e,r,t),e.elementType=Dc,e.lanes=n,e.stateNode={isHidden:!1},e}function tu(e,t,n){return e=Wt(6,e,null,t),e.lanes=n,e}function nu(e,t,n){return t=Wt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function zp(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ul(0),this.expirationTimes=Ul(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ul(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Da(e,t,n,r,o,i,l,u,a){return e=new zp(e,t,n,u,a),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Wt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ya(i),e}function Op(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Er,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function T0(e){if(!e)return Gn;e=e._reactInternals;e:{if(vr(e)!==e||e.tag!==1)throw Error(R(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ct(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(R(171))}if(e.tag===1){var n=e.type;if(Ct(n))return Tf(e,n,t)}return t}function _0(e,t,n,r,o,i,l,u,a){return e=Da(n,r,!0,e,o,i,l,u,a),e.context=T0(null),n=e.current,r=Pt(),o=Wn(n),i=wn(r,o),i.callback=t??null,Bn(n,i,o),e.current.lanes=o,Uo(e,o,r),Lt(e,r),e}function ml(e,t,n,r){var o=t.current,i=Pt(),l=Wn(o);return n=T0(n),t.context===null?t.context=n:t.pendingContext=n,t=wn(i,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Bn(o,t,l),e!==null&&(Jt(e,o,l,i),Ri(e,o,l)),l}function tl(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Lc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ia(e,t){Lc(e,t),(e=e.alternate)&&Lc(e,t)}function Up(){return null}var C0=typeof reportError=="function"?reportError:function(e){console.error(e)};function za(e){this._internalRoot=e}pl.prototype.render=za.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(R(409));ml(e,t,null,null)};pl.prototype.unmount=za.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;pr(function(){ml(null,e,null,null)}),t[En]=null}};function pl(e){this._internalRoot=e}pl.prototype.unstable_scheduleHydration=function(e){if(e){var t=lf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Fn.length&&t!==0&&t<Fn[n].priority;n++);Fn.splice(n,0,e),n===0&&af(e)}};function Oa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function hl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ac(){}function Bp(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var m=tl(l);i.call(m)}}var l=_0(t,r,e,0,null,!1,!1,"",Ac);return e._reactRootContainer=l,e[En]=l.current,Lo(e.nodeType===8?e.parentNode:e),pr(),l}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var u=r;r=function(){var m=tl(a);u.call(m)}}var a=Da(e,0,!1,null,null,!1,!1,"",Ac);return e._reactRootContainer=a,e[En]=a.current,Lo(e.nodeType===8?e.parentNode:e),pr(function(){ml(t,a,n,r)}),a}function vl(e,t,n,r,o){var i=n._reactRootContainer;if(i){var l=i;if(typeof o=="function"){var u=o;o=function(){var a=tl(l);u.call(a)}}ml(t,l,e,o)}else l=Bp(n,t,e,o,r);return tl(l)}rf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=co(t.pendingLanes);n!==0&&(ra(t,n|1),Lt(t,Ze()),(Ee&6)===0&&(Hr=Ze()+500,Yn()))}break;case 13:pr(function(){var r=Pn(e,1);if(r!==null){var o=Pt();Jt(r,e,1,o)}}),Ia(e,1)}};oa=function(e){if(e.tag===13){var t=Pn(e,134217728);if(t!==null){var n=Pt();Jt(t,e,134217728,n)}Ia(e,134217728)}};of=function(e){if(e.tag===13){var t=Wn(e),n=Pn(e,t);if(n!==null){var r=Pt();Jt(n,e,t,r)}Ia(e,t)}};lf=function(){return Ae};uf=function(e,t){var n=Ae;try{return Ae=e,t()}finally{Ae=n}};vu=function(e,t,n){switch(t){case"input":if(su(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=ll(r);if(!o)throw Error(R(90));zc(r),su(r,o)}}}break;case"textarea":Uc(e,n);break;case"select":t=n.value,t!=null&&Nr(e,!!n.multiple,t,!1)}};Hc=Aa;$c=pr;var Vp={usingClientEntryPoint:!1,Events:[Vo,Tr,ll,jc,Gc,Aa]},lo={findFiberByHostInstance:ir,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Wp={bundleType:lo.bundleType,version:lo.version,rendererPackageName:lo.rendererPackageName,rendererConfig:lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Rn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Kc(e),e===null?null:e.stateNode},findFiberByHostInstance:lo.findFiberByHostInstance||Up,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(uo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!uo.isDisabled&&uo.supportsFiber))try{nl=uo.inject(Wp),cn=uo}catch{}var uo;zt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vp;zt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Oa(t))throw Error(R(200));return Op(e,t,null,n)};zt.createRoot=function(e,t){if(!Oa(e))throw Error(R(299));var n=!1,r="",o=C0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Da(e,1,!1,null,null,n,!1,r,o),e[En]=t.current,Lo(e.nodeType===8?e.parentNode:e),new za(t)};zt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(R(188)):(e=Object.keys(e).join(","),Error(R(268,e)));return e=Kc(t),e=e===null?null:e.stateNode,e};zt.flushSync=function(e){return pr(e)};zt.hydrate=function(e,t,n){if(!hl(t))throw Error(R(200));return vl(null,e,t,!0,n)};zt.hydrateRoot=function(e,t,n){if(!Oa(e))throw Error(R(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",l=C0;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=_0(t,null,e,1,n??null,o,!1,i,l),e[En]=t.current,Lo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new pl(t)};zt.render=function(e,t,n){if(!hl(t))throw Error(R(200));return vl(null,e,t,!1,n)};zt.unmountComponentAtNode=function(e){if(!hl(e))throw Error(R(40));return e._reactRootContainer?(pr(function(){vl(null,null,e,!1,function(){e._reactRootContainer=null,e[En]=null})}),!0):!1};zt.unstable_batchedUpdates=Aa;zt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!hl(n))throw Error(R(200));if(e==null||e._reactInternals===void 0)throw Error(R(38));return vl(e,t,n,!1,r)};zt.version="18.3.1-next-f1338f8080-20240426"});var b0=hn(($1,F0)=>{"use strict";function A0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(A0)}catch(e){console.error(e)}}A0(),F0.exports=L0()});var D0=hn(Ua=>{"use strict";var N0=b0();Ua.createRoot=N0.createRoot,Ua.hydrateRoot=N0.hydrateRoot;var Y1});var z0=hn(gl=>{"use strict";var Xp=Ht(),jp=Symbol.for("react.element"),Gp=Symbol.for("react.fragment"),Hp=Object.prototype.hasOwnProperty,$p=Xp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Yp={key:!0,ref:!0,__self:!0,__source:!0};function I0(e,t,n){var r,o={},i=null,l=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)Hp.call(t,r)&&!Yp.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:jp,type:e,key:i,ref:l,props:o,_owner:$p.current}}gl.Fragment=Gp;gl.jsx=I0;gl.jsxs=I0});var Rt=hn((J1,O0)=>{"use strict";O0.exports=z0()});var B1={};kd(B1,{clear:()=>U1,show:()=>O1});var gd=Ge(Ht()),yd=Ge(D0());var dn=Ge(Ht(),1);var Va=Ge(Rt(),1),Qp=24e5,yl=4,U0={"top-left":{anchor:[0,-.2],dir:[0,1]},"top-center":{anchor:[.5,-.2],dir:[0,1]},"top-right":{anchor:[1,-.2],dir:[0,1]},left:{anchor:[-.2,.5],dir:[1,0]},right:{anchor:[1.2,.5],dir:[-1,0]},"bottom-left":{anchor:[0,1.2],dir:[0,-1]},"bottom-center":{anchor:[.5,1.2],dir:[0,-1]},"bottom-right":{anchor:[1,1.2],dir:[0,-1]}},Kp=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,qp=`#version 300 es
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
uniform vec4 uPulses[${yl}];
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
  for (int i = 0; i < ${yl}; i++) {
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
}`,Ot=(e,t,n)=>Math.min(n,Math.max(t,e)),Zp=e=>{let t=String(e||"").trim(),n=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);if(n){let o=n[1].length===3?n[1].replace(/./g,i=>i+i):n[1];return[0,2,4].map(i=>parseInt(o.slice(i,i+2),16)/255)}let r=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(t);return r?[r[1],r[2],r[3]].map(o=>Ot(parseFloat(o)/255,0,1)):null},B0=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(e.getShaderInfoLog(r)),e.deleteShader(r),null)):null},Jp=e=>{let t=B0(e,e.VERTEX_SHADER,Kp),n=B0(e,e.FRAGMENT_SHADER,qp),r=t&&n?e.createProgram():null;if(!t||!n||!r)return t&&e.deleteShader(t),n&&e.deleteShader(n),null;if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS))return console.error(e.getProgramInfoLog(r)),e.deleteProgram(r),null;let o={},i=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let l=0;l<i;l++){let u=e.getActiveUniform(r,l);u&&(o[u.name.replace(/\[0\]$/,"")]=e.getUniformLocation(r,u.name))}return{program:r,uniforms:o}},Ba=e=>{let t=Ot(e,0,1);return t*t*t*(t*(t*6-15)+10)},e1=({raysOrigin:e="top-center",raysColor:t="#ffffff",raysSpeed:n=1,lightSpread:r=.5,rayLength:o=3,rayDensity:i=1,tilt:l=0,raySharpness:u=.35,glow:a=.6,haze:m=.25,atmosphere:x=1,intensity:S=1,pulsating:y=!1,fadeDistance:A=1,saturation:N=1,followMouse:D=!0,mouseInfluence:de=.1,cursorShadow:d=!0,clickPulse:f=!0,noiseAmount:p=0,distortion:E=0,intro:I=!0,lightMode:U=!1,opacity:O=1,maxDevicePixelRatio:z=2,className:se="",style:B})=>{let C=(0,dn.useRef)(null),T=(0,dn.useRef)(null),c=(0,dn.useRef)(null),[te,h]=(0,dn.useState)(0),Ce={origin:U0[e]||U0["top-center"],color:Zp(t)||[1,1,1],speed:Math.max(0,n),spread:Math.max(.001,r),length:Math.max(.01,o),density:Ot(i,.1,6),tilt:Ot(l,-90,90)*Math.PI/180,sharpness:Ot(u,0,1),glow:Math.max(0,a),haze:Ot(m,0,1),atmosphere:Ot(x,0,1),intensity:Math.max(0,S),pulsating:y,fade:Math.max(.01,A),saturation:Math.max(0,N),follow:D,influence:Ot(de,0,1),cursorShadow:d,clickPulse:f,noise:Ot(p,0,1),distortion:E,intro:I,light:U,opacity:Ot(O,0,1),maxRatio:Ot(z,.5,3)},Te=(0,dn.useRef)(Ce);return Te.current=Ce,(0,dn.useEffect)(()=>{c.current?.()}),(0,dn.useEffect)(()=>{let $=C.current,b=T.current;if(!$||!b)return;let s=b.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),ee=s?Jp(s):null;if(!s||!ee)return;let re=window.matchMedia("(prefers-reduced-motion: reduce)").matches,W=s.createVertexArray(),J={width:1,height:1,ratio:1},oe={x:.5,y:.5,inside:!1,seen:!1},ge={x:.5,y:.5},j={x:.5,y:.5,presence:0},le=[],F=new Float32Array(yl*4),H=0,k=Te.current.intro&&!re&&te===0?0:1,ue=0,Pe=0,he=!0,Fe=document.visibilityState!=="hidden",Ue=!1,Be=!1,ne=()=>{let g=Te.current,w=$.getBoundingClientRect(),K=Math.max(1,w.width),ve=Math.max(1,w.height),Ie=g.density*(.35+.65*g.sharpness),Ne=Math.max(Ot(.35+.3*Ie,.5,2),g.noise>0?1:0),Re=Math.min(window.devicePixelRatio||1,g.maxRatio,Ne,Math.sqrt(Qp/(K*ve))),be=Math.max(1,Math.round(K*Re)),we=Math.max(1,Math.round(ve*Re));(b.width!==be||b.height!==we)&&(b.width=be,b.height=we),J.width=K,J.height=ve,J.ratio=be/K},ae=()=>{Be=!0,ye()},ce=g=>{if(ue=0,Be&&(Be=!1,ne()),Ue)return;let w=Te.current,K=Ot((g-Pe)/1e3||0,0,.05);Pe=Math.max(Pe,g),H+=K*w.speed*(re?.35:1),k<1&&(k=Math.min(1,k+K/1.8));let ve=1-Math.exp(-K/.2),Ie=w.follow&&oe.seen?oe.x:.5,Ne=w.follow&&oe.seen?oe.y:.5;ge.x+=(Ie-ge.x)*ve,ge.y+=(Ne-ge.y)*ve;let Re=1-Math.exp(-K/.08);j.x+=(oe.x-j.x)*Re,j.y+=(oe.y-j.y)*Re;let be=oe.inside&&w.cursorShadow&&!re;j.presence+=((be?1:0)-j.presence)*(1-Math.exp(-K/(be?.25:.5)));for(let tt=le.length-1;tt>=0;tt--)le[tt].age+=K,le[tt].age>=2&&le.splice(tt,1);F.fill(0),le.forEach((tt,Qe)=>{let je=tt.age;F[Qe*4]=.05+je*1.05,F[Qe*4+1]=.14+je*.14,F[Qe*4+2]=.9*Ba(je/.15)*(1-Ba(je/2))});let we=J.width,qe=J.height,tn=w.origin.anchor[0]*we,nn=w.origin.anchor[1]*qe,P=Math.cos(w.tilt),Z=Math.sin(w.tilt),ie=w.origin.dir[0]*P-w.origin.dir[1]*Z,xe=w.origin.dir[0]*Z+w.origin.dir[1]*P;if(w.follow&&w.influence>0){let tt=ge.x*we-tn,Qe=ge.y*qe-nn,je=Math.hypot(tt,Qe)||1,Mn=ie+(tt/je-ie)*w.influence,tr=xe+(Qe/je-xe)*w.influence,De=Math.hypot(Mn,tr)||1;ie=Mn/De,xe=tr/De}let et=1-Math.pow(1-k,3);s.viewport(0,0,b.width,b.height),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.useProgram(ee.program),s.bindVertexArray(W);let me=ee.uniforms;s.uniform2f(me.uResolution,b.width,b.height),s.uniform1f(me.uScale,J.ratio),s.uniform1f(me.uTime,H),s.uniform2f(me.uSource,tn,nn),s.uniform2f(me.uAim,ie,xe),s.uniform1f(me.uReach,Math.max(we,qe)),s.uniform3f(me.uColor,w.color[0],w.color[1],w.color[2]),s.uniform1f(me.uSpread,w.spread),s.uniform1f(me.uLength,w.length),s.uniform1f(me.uFade,w.fade),s.uniform1f(me.uSaturation,w.saturation),s.uniform1f(me.uPulsating,w.pulsating?1:0),s.uniform1f(me.uNoise,w.noise),s.uniform1f(me.uDistortion,w.distortion),s.uniform1f(me.uDensity,w.density),s.uniform1f(me.uSharpness,w.sharpness),s.uniform1f(me.uGlow,w.glow),s.uniform1f(me.uHaze,w.haze),s.uniform1f(me.uAtmosphere,w.atmosphere),s.uniform1f(me.uIntensity,w.intensity),s.uniform4f(me.uShadow,j.x*we,j.y*qe,j.presence,16),s.uniform4fv(me.uPulses,F),s.uniform2f(me.uIntro,et*2.6,Ba(k/.5)),s.uniform1f(me.uLight,w.light?1:0),s.uniform1f(me.uOpacity,w.opacity),s.drawArrays(s.TRIANGLES,0,3);let xt=Math.abs(ge.x-Ie)>1e-4||Math.abs(ge.y-Ne)>1e-4||j.presence>.001&&Math.abs(j.x-oe.x)+Math.abs(j.y-oe.y)>1e-4||Math.abs((be?1:0)-j.presence)>.001||le.length>0;(w.speed>0||k<1||xt)&&he&&Fe&&(ue=requestAnimationFrame(ce))},ye=()=>{ue||Ue||!he||!Fe||(Pe=performance.now(),ue=requestAnimationFrame(ce))};c.current=()=>{ae(),ye()};let Y=g=>{let w=$.getBoundingClientRect();return{x:(g.clientX-w.left)/Math.max(1,w.width),y:(g.clientY-w.top)/Math.max(1,w.height),inside:g.clientX>=w.left&&g.clientX<=w.right&&g.clientY>=w.top&&g.clientY<=w.bottom}},Q=g=>{let w=Y(g);!oe.inside&&w.inside&&(j.x=w.x,j.y=w.y),oe.x=w.x,oe.y=w.y,oe.inside=w.inside,oe.seen=!0,ye()},_=g=>{let w=Te.current;!Y(g).inside||!w.clickPulse||re||(le.push({age:0}),le.length>yl&&le.shift(),ye())},v=()=>{oe.inside=!1,ye()},G=g=>{g.pointerType!=="mouse"&&v()};window.addEventListener("pointermove",Q,{passive:!0}),window.addEventListener("pointerdown",_,{passive:!0}),window.addEventListener("pointerup",G,{passive:!0}),window.addEventListener("pointercancel",G,{passive:!0}),document.documentElement.addEventListener("pointerleave",v);let ke=g=>{g.preventDefault(),Ue=!0,cancelAnimationFrame(ue),ue=0},L=()=>h(g=>g+1);b.addEventListener("webglcontextlost",ke),b.addEventListener("webglcontextrestored",L);let X=new ResizeObserver(()=>{ae(),ye()});X.observe($);let q=new IntersectionObserver(g=>{he=g.some(w=>w.isIntersecting),ye()});q.observe($);let M=()=>{Fe=document.visibilityState!=="hidden",ye()};return document.addEventListener("visibilitychange",M),ae(),ye(),()=>{cancelAnimationFrame(ue),c.current=null,X.disconnect(),q.disconnect(),window.removeEventListener("pointermove",Q),window.removeEventListener("pointerdown",_),window.removeEventListener("pointerup",G),window.removeEventListener("pointercancel",G),document.documentElement.removeEventListener("pointerleave",v),document.removeEventListener("visibilitychange",M),b.removeEventListener("webglcontextlost",ke),b.removeEventListener("webglcontextrestored",L),s.isContextLost()||(s.deleteVertexArray(W),s.deleteProgram(ee.program))}},[te]),(0,Va.jsx)("div",{ref:C,className:`light-rays${se?` ${se}`:""}`,style:B,children:(0,Va.jsx)("canvas",{ref:T,className:"light-rays__canvas","aria-hidden":"true"})})},V0=e1;var gr=Ge(Ht(),1);var H0=Ge(Rt(),1),j0=4,Qn=4,W0=.11,Wa=1.3,t1=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,n1=`#version 300 es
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
uniform vec4 uStrikes[${Qn}];
uniform vec4 uStrikeInfo[${Qn}];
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

  for (int b = 0; b < ${j0}; b++) {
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

  for (int j = 0; j < ${Qn}; j++) {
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
`,r1=e=>{let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e).trim());if(!t)return[.5,.6,1];let n=t[1].length===3?t[1].replace(/./g,r=>r+r):t[1];return[0,2,4].map(r=>parseInt(n.slice(r,r+2),16)/255)},o1=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)},X0=(e,t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},i1=["uResolution","uPhase","uColor","uIntensity","uSize","uThickness","uGlow","uFlicker","uBranches","uXOffset","uAngle","uSpread","uBolts","uPointer","uStrikes","uStrikeInfo","uFlash","uIntro","uLight","uFade","uOpacity"],l1=({color:e="#4d6bff",bolts:t=1,spread:n=.6,branches:r=.5,xOffset:o=0,angle:i=0,size:l=1,thickness:u=1,glow:a=1,intensity:m=1,speed:x=1,flicker:S=.6,mouseInteraction:y=!0,mouseStrength:A=1,clickStrike:N=!0,intro:D=!0,fade:de=0,opacity:d=1,lightMode:f=!1,paused:p=!1,dpr:E,className:I="",style:U})=>{let O=(0,gr.useRef)(null),z=(0,gr.useRef)(null),se={color:e,bolts:t,spread:n,branches:r,xOffset:o,angle:i,size:l,thickness:u,glow:a,intensity:m,speed:x,flicker:S,mouseInteraction:y,mouseStrength:A,clickStrike:N,intro:D,fade:de,opacity:d,lightMode:f,paused:p,dpr:E},B=(0,gr.useRef)(se);return B.current=se,(0,gr.useEffect)(()=>{let C=O.current;if(!C)return;let T=C.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!T)return;let c=T.createProgram();if(T.attachShader(c,X0(T,T.VERTEX_SHADER,t1)),T.attachShader(c,X0(T,T.FRAGMENT_SHADER,n1)),T.linkProgram(c),!T.getProgramParameter(c,T.LINK_STATUS))return;let te=Object.fromEntries(i1.map(Y=>[Y,T.getUniformLocation(c,Y)])),h=T.createBuffer();T.bindBuffer(T.ARRAY_BUFFER,h),T.bufferData(T.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),T.STATIC_DRAW);let Ce=T.getAttribLocation(c,"aPosition"),Te=window.matchMedia("(prefers-reduced-motion: reduce)").matches,$={width:1,height:1,left:0,top:0},b={x:0,y:0,vx:0,vy:0,tx:0,ty:0,presence:0,inside:!1},s=Array.from({length:Qn},()=>({x:0,y:0,born:-1,seed:0,reach:2})),ee=new Float32Array(Qn*4),re=new Float32Array(Qn*4),W=0,J=.21,oe=B.current.intro&&!Te?-1:null,ge=!0,j=0,le=0,F=!1,H=()=>{let Y=C.getBoundingClientRect(),Q=Math.min(B.current.dpr??window.devicePixelRatio??1,2);$.width=Math.max(1,Y.width),$.height=Math.max(1,Y.height),$.left=Y.left,$.top=Y.top;let _=Math.max(1,Math.round($.width*Q)),v=Math.max(1,Math.round($.height*Q));(C.width!==_||C.height!==v)&&(C.width=_,C.height=v)},k=(Y,Q)=>[(2*Y-$.width)/$.height,($.height-2*Q)/$.height],ue=Y=>{let Q=B.current,_=r1(Q.color),v=0;for(let X=0;X<Qn;X++){let q=s[X],M=q.born<0?-1:(Y-q.born)/1e3,g=X*4;if(M<0||M>Wa){ee.fill(0,g,g+4),re.fill(0,g,g+4);continue}let w=Math.min(1,M/W0),K=M-W0,ve=.45+.35*w;K>=0&&(ve=1.8*Math.exp(-K*5.5)*(.85+.2*Math.sin(K*70)),K>.17&&(ve+=Math.exp(-(K-.17)*9)),K>.33&&(ve+=.7*Math.exp(-(K-.33)*10)),v+=.5*Math.exp(-K*9),K>.17&&(v+=.25*Math.exp(-(K-.17)*12))),ve*=1-o1((M-(Wa-.4))/.4),ee[g]=q.x,ee[g+1]=q.y,ee[g+2]=q.reach*(1-w**1.6),ee[g+3]=ve,re[g]=q.seed,re[g+1]=q.reach,re[g+2]=K>=0?1:0,re[g+3]=0}let G=oe===null?1:oe<0?0:Math.min(1,(Y-oe)/420),[ke,L]=k(b.x,b.y);T.viewport(0,0,C.width,C.height),T.clearColor(0,0,0,0),T.clear(T.COLOR_BUFFER_BIT),T.useProgram(c),T.bindBuffer(T.ARRAY_BUFFER,h),T.enableVertexAttribArray(Ce),T.vertexAttribPointer(Ce,2,T.FLOAT,!1,0,0),T.uniform2f(te.uResolution,C.width,C.height),T.uniform1f(te.uPhase,J),T.uniform3f(te.uColor,_[0],_[1],_[2]),T.uniform1f(te.uIntensity,Math.max(0,Q.intensity)),T.uniform1f(te.uSize,Math.max(.05,Q.size)),T.uniform1f(te.uThickness,Math.max(0,Q.thickness)),T.uniform1f(te.uGlow,Math.max(.01,Q.glow)),T.uniform1f(te.uFlicker,Te?0:Math.min(1,Math.max(0,Q.flicker))),T.uniform1f(te.uBranches,Math.min(1,Math.max(0,Q.branches))),T.uniform1f(te.uXOffset,Q.xOffset),T.uniform1f(te.uAngle,Q.angle*Math.PI/180),T.uniform1f(te.uSpread,Q.spread),T.uniform1i(te.uBolts,Math.min(j0,Math.max(1,Math.round(Q.bolts)))),T.uniform4f(te.uPointer,ke,L,b.presence,Math.max(0,Q.mouseStrength)),T.uniform4fv(te.uStrikes,ee),T.uniform4fv(te.uStrikeInfo,re),T.uniform1f(te.uFlash,Math.min(1,v)),T.uniform1f(te.uIntro,G),T.uniform1f(te.uLight,Q.lightMode?1:0),T.uniform1f(te.uFade,Math.min(1,Math.max(0,Q.fade))),T.uniform1f(te.uOpacity,Math.min(1,Math.max(0,Q.opacity))),T.drawArrays(T.TRIANGLE_STRIP,0,4)},Pe=Y=>{if(j=0,F||!ge||document.hidden)return;let Q=B.current,_=Math.min(.05,(Y-le)/1e3||0);le=Y,oe!==null&&oe<0&&(oe=Y),!Q.paused&&!Te&&(J=(J+_*Math.max(0,Q.speed)/10)%1);let v=Math.max(1,Math.ceil(_/(1/120))),G=_/v;for(let g=0;g<v;g++)b.vx+=(120*(b.tx-b.x)-19*b.vx)*G,b.vy+=(120*(b.ty-b.y)-19*b.vy)*G,b.x+=b.vx*G,b.y+=b.vy*G;let ke=Q.mouseInteraction&&b.inside&&!Te?1:0;b.presence+=(ke-b.presence)*(1-Math.exp(-_/(ke>b.presence?.3:.55))),ue(Y);let L=s.some(g=>g.born>=0&&Y-g.born<Wa*1e3+50),X=oe!==null&&Y-oe<450,q=!Q.paused&&!Te&&Q.speed>0,M=Math.abs(ke-b.presence)>.002||Math.abs(b.vx)+Math.abs(b.vy)>.5;(q||L||X||M)&&(j=requestAnimationFrame(Pe))},he=()=>{j||F||!ge||document.hidden||(le=performance.now(),j=requestAnimationFrame(Pe))},Fe=Y=>{let Q=C.getBoundingClientRect(),_=Y.clientX-Q.left,v=Y.clientY-Q.top;return[_,v,_>=0&&v>=0&&_<=Q.width&&v<=Q.height]},Ue=Y=>{let[Q,_,v]=Fe(Y);v&&!b.inside&&b.presence<.02&&(b.x=Q,b.y=_,b.vx=b.vy=0),b.tx=Q,b.ty=_,b.inside=v,B.current.mouseInteraction&&he()},Be=Y=>{Y.relatedTarget||(b.inside=!1,he())},ne=Y=>{if(!B.current.clickStrike||Te)return;let[Q,_,v]=Fe(Y);if(!v)return;let[G,ke]=k(Q,_),L=B.current.angle*Math.PI/180,X=Math.sin(L),q=Math.cos(L),M=$.width/$.height*Math.abs(X)+Math.abs(q),g=s[W];W=(W+1)%Qn,g.x=G,g.y=ke,g.reach=M-(-X*G+q*ke)+.2,g.born=performance.now(),g.seed=Math.random()*100,he()};window.addEventListener("pointermove",Ue,{passive:!0}),window.addEventListener("pointerdown",ne,{passive:!0}),window.addEventListener("pointerout",Be);let ae=new ResizeObserver(()=>{H(),ue(performance.now()),he()});ae.observe(C);let ce=new IntersectionObserver(([Y])=>{ge=Y.isIntersecting,ge&&he()});ce.observe(C);let ye=()=>{document.hidden||he()};return document.addEventListener("visibilitychange",ye),H(),ue(performance.now()),he(),z.current={refresh:()=>{H(),ue(performance.now()),he()}},()=>{F=!0,cancelAnimationFrame(j),ae.disconnect(),ce.disconnect(),window.removeEventListener("pointermove",Ue),window.removeEventListener("pointerdown",ne),window.removeEventListener("pointerout",Be),document.removeEventListener("visibilitychange",ye),T.deleteBuffer(h),T.deleteProgram(c),z.current=null}},[]),(0,gr.useEffect)(()=>{z.current?.refresh()},[e,t,n,r,o,i,l,u,a,m,x,S,de,d,f,p,E]),(0,H0.jsx)("canvas",{ref:O,className:`lightning-container ${I}`.trim(),style:U})},G0=l1;var Kn=Ge(Ht(),1);var ja=Ge(Rt(),1),u1=`#version 300 es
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
`,a1=`#version 300 es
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
`,$0=e=>{let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e).trim());if(!t)return[1,1,1];let n=t[1].length===3?t[1].replace(/./g,r=>r+r):t[1];return[0,2,4].map(r=>parseInt(n.slice(r,r+2),16)/255)},Xa=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)},s1=e=>{let n=e-1;return 1+n*n*((1.9+1)*n+1.9)},Y0=(e,t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},c1=({dotSize:e=5,gap:t=18,baseColor:n="#3a3446",activeColor:r="#ffffff",proximity:o=140,strength:i=1,bounce:l=.6,tension:u=.4,returnDuration:a=.8,shockRadius:m=320,shockStrength:x=5,swell:S=.8,stretch:y=.5,glow:A=.5,shape:N="circle",fade:D=0,opacity:de=1,intro:d=!0,mouseInteraction:f=!0,clickShock:p=!0,paused:E=!1,dpr:I,className:U="",style:O})=>{let z=(0,Kn.useRef)(null),se=(0,Kn.useRef)(null),B={dotSize:e,gap:t,baseColor:n,activeColor:r,proximity:o,strength:i,bounce:l,tension:u,returnDuration:a,shockRadius:m,shockStrength:x,swell:S,stretch:y,glow:A,shape:N,fade:D,opacity:de,intro:d,mouseInteraction:f,clickShock:p,paused:E,dpr:I},C=(0,Kn.useRef)(B);return C.current=B,(0,Kn.useEffect)(()=>{let T=z.current;if(!T)return;let c=T.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!c)return;let te=c.createProgram();if(c.attachShader(te,Y0(c,c.VERTEX_SHADER,u1)),c.attachShader(te,Y0(c,c.FRAGMENT_SHADER,a1)),c.linkProgram(te),!c.getProgramParameter(te,c.LINK_STATUS))return;let h={};for(let M of["uResolution","uSize","uSwell","uStretch","uGlow","uBase","uActive","uOpacity","uFade","uShape"])h[M]=c.getUniformLocation(te,M);let Ce=c.createVertexArray();c.bindVertexArray(Ce);let Te=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,Te),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0);let $=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,$),c.enableVertexAttribArray(1),c.vertexAttribPointer(1,4,c.FLOAT,!1,24,0),c.vertexAttribDivisor(1,1),c.enableVertexAttribArray(2),c.vertexAttribPointer(2,2,c.FLOAT,!1,24,16),c.vertexAttribDivisor(2,1),c.bindVertexArray(null);let b=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s={width:0,height:0,left:0,top:0,ratio:1},ee={count:0,cols:1,rows:1,cell:1,centerX:0,centerY:0,reach:1},re=new Float32Array(0),W=new Float32Array(0),J=new Float32Array(0),oe=new Float32Array(0),ge=new Float32Array(0),j=new Float32Array(0),le=new Float32Array(0),F=new Float32Array(0),H={x:0,y:0,vx:0,vy:0,time:0,inside:!1,presence:0},k=[],ue=C.current.intro&&!b?-1:null,Pe=!0,he=0,Fe=0,Ue=()=>{let{dotSize:M,gap:g}=C.current,w=Math.max(2,M+g),K=Math.max(1,Math.floor((s.width+g)/w)),ve=Math.max(1,Math.floor((s.height+g)/w)),Ie=(s.width-(K*w-g))/2+M/2,Ne=(s.height-(ve*w-g))/2+M/2,Re=K*ve;re=new Float32Array(Re*2),W=new Float32Array(Re*2),J=new Float32Array(Re*2),oe=new Float32Array(Re*2),ge=new Float32Array(Re*2),j=new Float32Array(Re*4),le=new Float32Array(Re),F=new Float32Array(Re*6);for(let be=0;be<ve;be++)for(let we=0;we<K;we++){let qe=(be*K+we)*2;re[qe]=Ie+we*w,re[qe+1]=Ne+be*w}Object.assign(ee,{count:Re,cols:K,rows:ve,cell:w,centerX:s.width/2,centerY:s.height/2,reach:Math.hypot(s.width,s.height)/2}),c.bindBuffer(c.ARRAY_BUFFER,$),c.bufferData(c.ARRAY_BUFFER,F.byteLength,c.DYNAMIC_DRAW)},Be=()=>{let M=T.getBoundingClientRect(),g=Math.min(C.current.dpr??window.devicePixelRatio??1,2),w=Math.max(1,Math.round(M.width)),K=Math.max(1,Math.round(M.height));Object.assign(s,{width:w,height:K,left:M.left,top:M.top,ratio:g}),T.width=Math.round(w*g),T.height=Math.round(K*g),Ue(),ae(performance.now())},ne=(M,g)=>{let w=C.current,K=b?0:1,ve=1-.85*Math.min(1,Math.max(0,w.bounce)),Ie=4/(ve*Math.max(.2,w.returnDuration)),Ne=Ie*Ie,Re=2*ve*Ie,be=Math.max(1,w.proximity),we=Math.hypot(H.vx,H.vy),qe=w.mouseInteraction&&H.inside?6500*Math.tanh(we/900)*w.strength*K:0,tn=we>.001?H.vx/we:0,nn=we>.001?H.vy/we:0,P=ee.cell*1.4,Z=650,ie=k.map(De=>{let _e=(g-De.start)/1e3*Z,ot=Xa(1-_e/Math.max(1,w.shockRadius));return{...De,front:_e,amplitude:ot*w.shockStrength*ee.cell*.24*K}}),xe=(Math.max(0,w.tension)*900)**2/(ee.cell*ee.cell),et=Math.sqrt(xe)*.06,me=Math.sqrt(Ne+8*xe)+Re+8*et,xt=Math.min(24,Math.max(1,Math.ceil(M/Math.min(1/120,1.2/me)))),at=M/xt;for(let De=0;De<ee.count;De++){let _e=De*2,ot=re[_e],fe=re[_e+1],At=0,Tn=0;if(qe>0){let Se=ot+W[_e]-H.x,mt=fe+W[_e+1]-H.y,st=Math.hypot(Se,mt);if(st<be){let wt=Xa(1-st/be)*qe,yr=st>.001?Se/st:0,Qr=st>.001?mt/st:0;At+=wt*(tn+yr*.6),Tn+=wt*(nn+Qr*.6)}}let rn=0,on=0,Le=0,it=0;for(let Se of ie){if(Se.amplitude<=0)continue;let mt=ot-Se.x,st=fe-Se.y,wt=Math.hypot(mt,st),yr=(wt-Se.front)/P;if(Math.abs(yr)<3&&wt>.001){let Qr=mt/wt,wl=st/wt,Za=Math.exp(-yr*yr),$o=Se.amplitude*Za,Ja=Se.amplitude*2*yr*Za/P*Z;rn+=Qr*$o,on+=wl*$o,Le+=Qr*Ja,it+=wl*Ja,At+=Qr*$o*Ne*.35,Tn+=wl*$o*Ne*.35}}oe[_e]=At,oe[_e+1]=Tn;let Me=De*4;j[Me]=rn,j[Me+1]=on,j[Me+2]=Le,j[Me+3]=it}let{cols:tt,rows:Qe}=ee,je=tt*2;for(let De=0;De<xt;De++){for(let _e=0;_e<Qe;_e++)for(let ot=0;ot<tt;ot++){let fe=(_e*tt+ot)*2,At=oe[fe]-Ne*W[fe]-Re*J[fe],Tn=oe[fe+1]-Ne*W[fe+1]-Re*J[fe+1];if(xe>0){let rn=-4*W[fe],on=-4*W[fe+1],Le=-4*J[fe],it=-4*J[fe+1];ot>0&&(rn+=W[fe-2],on+=W[fe-1],Le+=J[fe-2],it+=J[fe-1]),ot<tt-1&&(rn+=W[fe+2],on+=W[fe+3],Le+=J[fe+2],it+=J[fe+3]),_e>0&&(rn+=W[fe-je],on+=W[fe-je+1],Le+=J[fe-je],it+=J[fe-je+1]),_e<Qe-1&&(rn+=W[fe+je],on+=W[fe+je+1],Le+=J[fe+je],it+=J[fe+je+1]),At+=xe*rn+et*Le,Tn+=xe*on+et*it}ge[fe]=J[fe]+At*at,ge[fe+1]=J[fe+1]+Tn*at}for(let _e=0;_e<W.length;_e++)J[_e]=ge[_e],W[_e]+=J[_e]*at}for(let De=0;De<ee.count;De++){let _e=De*2,ot=De*4;le[De]=Math.min(1,Math.hypot(J[_e]+j[ot+2],J[_e+1]+j[ot+3])/380*.85+Math.hypot(W[_e]+j[ot],W[_e+1]+j[ot+1])/(ee.cell*2.2)*.35)}for(let De=k.length-1;De>=0;De--)ie[De].front>w.shockRadius+P*3&&k.splice(De,1);let Mn=1-Math.exp(-M/.08);H.vx-=H.vx*Mn,H.vy-=H.vy*Mn;let tr=w.mouseInteraction&&H.inside?1:0;H.presence+=(tr-H.presence)*(1-Math.exp(-M/.2))},ae=M=>{let g=C.current,w=Math.max(1,g.proximity),ve=(ue===null?1/0:ue<0?0:(M-ue)/1e3)*ee.reach*1.25,Ie=ee.cell*4;for(let be=0;be<ee.count;be++){let we=be*2,qe=be*4,tn=re[we]+W[we]+j[qe],nn=re[we+1]+W[we+1]+j[qe+1],P=le[be];if(H.presence>.001){let xe=Math.hypot(tn-H.x,nn-H.y);xe<w&&(P=Math.max(P,Xa(1-xe/w)*.4*H.presence))}let Z=1;if(ue!==null){let xe=Math.hypot(re[we]-ee.centerX,re[we+1]-ee.centerY),et=Math.min(1,Math.max(0,(ve-xe)/Ie));Z=et>=1?1:Math.max(0,s1(et)),P=Math.max(P,Math.sin(et*Math.PI)*.6)}let ie=be*6;F[ie]=tn,F[ie+1]=nn,F[ie+2]=J[we]+j[qe+2],F[ie+3]=J[we+1]+j[qe+3],F[ie+4]=P,F[ie+5]=Z}let Ne=$0(g.baseColor),Re=$0(g.activeColor);c.viewport(0,0,T.width,T.height),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA),c.useProgram(te),c.uniform2f(h.uResolution,s.width,s.height),c.uniform1f(h.uSize,Math.max(.5,g.dotSize)),c.uniform1f(h.uSwell,b?0:Math.max(0,g.swell)),c.uniform1f(h.uStretch,b?0:Math.max(0,g.stretch)),c.uniform1f(h.uGlow,Math.max(0,g.glow)),c.uniform3f(h.uBase,Ne[0],Ne[1],Ne[2]),c.uniform3f(h.uActive,Re[0],Re[1],Re[2]),c.uniform1f(h.uOpacity,Math.min(1,Math.max(0,g.opacity))),c.uniform1f(h.uFade,Math.min(1,Math.max(0,g.fade))),c.uniform1i(h.uShape,g.shape==="square"?1:0),c.bindVertexArray(Ce),c.bindBuffer(c.ARRAY_BUFFER,$),c.bufferSubData(c.ARRAY_BUFFER,0,F),c.drawArraysInstanced(c.TRIANGLE_STRIP,0,4,ee.count),c.bindVertexArray(null)},ce=M=>{if(k.length)return!1;if(ue!==null){if(ue<0||(M-ue)/1e3<1.6)return!1;ue=null}if(Math.abs(H.vx)+Math.abs(H.vy)>1)return!1;let g=C.current.mouseInteraction&&H.inside?1:0;if(Math.abs(g-H.presence)>.002)return!1;for(let w=0;w<W.length;w++)if(Math.abs(W[w])>.02||Math.abs(J[w])>.5)return!1;return!0},ye=M=>{if(he=0,C.current.paused||!Pe)return;ue!==null&&ue<0&&(ue=M);let g=Math.min(.05,(M-Fe)/1e3||0);Fe=M,ne(g,M),ae(M),ce(M)||(he=requestAnimationFrame(ye))},Y=()=>{he||C.current.paused||!Pe||(Fe=performance.now(),he=requestAnimationFrame(ye))},Q=M=>{let g=T.getBoundingClientRect();return s.left=g.left,s.top=g.top,[M.clientX-g.left,M.clientY-g.top]},_=M=>{if(!C.current.mouseInteraction)return;let[g,w]=Q(M),K=g>=0&&w>=0&&g<=s.width&&w<=s.height,ve=M.timeStamp||performance.now();if(K&&H.inside&&H.time){let Ie=Math.max(4,ve-H.time)/1e3,Ne=(g-H.x)/Ie,Re=(w-H.y)/Ie;H.vx+=(Ne-H.vx)*.6,H.vy+=(Re-H.vy)*.6}else H.vx=0,H.vy=0;H.x=g,H.y=w,H.time=ve,(K!==H.inside||K)&&(H.inside=K,Y())},v=()=>{H.inside=!1,H.time=0,Y()},G=M=>{M.relatedTarget||v()},ke=M=>{if(!C.current.clickShock||b)return;let[g,w]=Q(M);g<0||w<0||g>s.width||w>s.height||(k.push({x:g,y:w,start:performance.now()}),k.length>6&&k.shift(),Y())};window.addEventListener("pointermove",_,{passive:!0}),window.addEventListener("pointerdown",ke,{passive:!0}),window.addEventListener("pointerout",G),window.addEventListener("blur",v);let L=new ResizeObserver(()=>{Be(),Y()});L.observe(T);let X=new IntersectionObserver(([M])=>{Pe=M.isIntersecting,Pe&&Y()});X.observe(T);let q=()=>{document.hidden?(cancelAnimationFrame(he),he=0):Y()};return document.addEventListener("visibilitychange",q),Be(),Y(),se.current={rebuild:()=>{Ue(),ae(performance.now()),Y()},refresh:()=>{ae(performance.now()),Y()}},()=>{cancelAnimationFrame(he),L.disconnect(),X.disconnect(),window.removeEventListener("pointermove",_),window.removeEventListener("pointerdown",ke),window.removeEventListener("pointerout",G),window.removeEventListener("blur",v),document.removeEventListener("visibilitychange",q),c.deleteBuffer(Te),c.deleteBuffer($),c.deleteVertexArray(Ce),c.deleteProgram(te),se.current=null}},[]),(0,Kn.useEffect)(()=>{se.current?.rebuild()},[e,t]),(0,Kn.useEffect)(()=>{se.current?.refresh()},[n,r,S,y,A,N,D,de,E,o,f]),(0,ja.jsx)("div",{className:`dot-grid ${U}`.trim(),style:O,children:(0,ja.jsx)("canvas",{ref:z,className:"dot-grid__canvas"})})},Q0=c1;var mn=Ge(Ht(),1);var $a=Ge(Rt(),1),K0=4,q0=4,f1=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,d1=`#version 300 es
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
}`,m1=`#version 300 es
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
}`,p1=`#version 300 es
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
}`,h1=`#version 300 es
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
}`,Z0={low:.35,medium:.5,high:.7},J0=.2,v1=2.4,ed=1.5,td={rotate:0,rotate3d:1,hover:2},qn=(e,t,n)=>Math.min(n,Math.max(t,e)),nd=e=>{if(e==null)return 0;if(typeof e=="number")return e;let t=parseFloat(String(e).trim().replace("px",""));return Number.isNaN(t)?0:t},Ga=e=>{let t=Math.cos(e),n=Math.sin(e);return[1,0,0,0,t,-n,0,n,t]},Ha=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,0,n,0,1,0,-n,0,t]},g1=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,-n,0,n,t,0,0,0,1]},Xo=(e,t)=>{let n=new Float32Array(9);for(let r=0;r<3;r++)for(let o=0;o<3;o++)n[r*3+o]=e[o]*t[r*3]+e[3+o]*t[r*3+1]+e[6+o]*t[r*3+2];return n},rd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},xl=(e,t)=>{let n=rd(e,e.VERTEX_SHADER,f1),r=rd(e,e.FRAGMENT_SHADER,t),o=e.createProgram();if(!n||!r||!o)return null;if(e.attachShader(o,n),e.attachShader(o,r),e.bindAttribLocation(o,0,"aPosition"),e.linkProgram(o),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(o,e.LINK_STATUS))return e.deleteProgram(o),null;let i={},l=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let u=0;u<l;u++){let a=e.getActiveUniform(o,u);a&&(i[a.name.replace(/\[0\]$/,"")]=e.getUniformLocation(o,a.name))}return{program:o,uniforms:i}},y1=({colors:e,intensity:t=2,speed:n=.5,animationType:r="rotate3d",distort:o=0,rayCount:i=0,rayWidth:l=1,zoom:u=1,twist:a=0,flow:m=0,centerFade:x=1,grain:S=.8,glow:y=0,offset:A,mouseInteraction:N=!0,mouseStrength:D=.5,hoverDampness:de=.25,clickBurst:d=!0,intro:f=!0,fade:p=0,quality:E="high",resolution:I,lightMode:U=!1,mixBlendMode:O,paused:z=!1,dpr:se,className:B="",style:C})=>{let T=(0,mn.useRef)(null),c=(0,mn.useRef)(null),te=(0,mn.useRef)(null),h=(0,mn.useRef)(null),[Ce,Te]=(0,mn.useState)(0);return h.current={colors:Array.isArray(e)?e.slice(0,64).map(String):[],intensity:Math.max(0,t),speed:n,animation:td[r]??td.rotate3d,distort:Math.max(0,o),rayCount:Math.max(0,Math.floor(i??0)),rayWidth:qn(l,.2,2.5),zoom:Math.max(.05,u),twist:a,flow:m,centerFade:qn(x,.5,3),grain:qn(S,.3,1),glow:Math.max(0,y),offsetX:nd(A?.x),offsetY:nd(A?.y),mouseInteraction:N,mouseStrength:Math.max(0,D),hoverDampness:qn(de,0,1),clickBurst:d,intro:f,fade:qn(p,0,1),scale:qn(I??Z0[E]??Z0.high,J0,1),lightMode:U,paused:z,dpr:se},(0,mn.useEffect)(()=>{let $=T.current,b=c.current,s=b?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!$||!b||!s)return;let ee=!!s.getExtension("EXT_color_buffer_float"),re=xl(s,d1),W=xl(s,m1),J=xl(s,p1),oe=xl(s,h1);if(!re||!W||!J||!oe)return;let ge=P=>{P.preventDefault()},j=()=>Te(P=>P+1);b.addEventListener("webglcontextlost",ge),b.addEventListener("webglcontextrestored",j);let le=s.createBuffer(),F=s.createVertexArray();s.bindVertexArray(F),s.bindBuffer(s.ARRAY_BUFFER,le),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,2,s.FLOAT,!1,0,0);let H=ee?s.RGBA16F:s.RGBA8,k=ee?1:.25,ue=()=>({texture:null,framebuffer:s.createFramebuffer(),width:0,height:0}),Pe=ue(),he=Array.from({length:K0},()=>[ue(),ue()]),Fe=(P,Z,ie)=>{P.texture&&P.width===Z&&P.height===ie||(P.texture&&s.deleteTexture(P.texture),P.texture=s.createTexture(),P.width=Z,P.height=ie,s.bindTexture(s.TEXTURE_2D,P.texture),s.texStorage2D(s.TEXTURE_2D,1,H,Z,ie),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.bindFramebuffer(s.FRAMEBUFFER,P.framebuffer),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P.texture,0))},Ue=(P,Z)=>(s.bindFramebuffer(s.FRAMEBUFFER,P?P.framebuffer:null),s.viewport(0,0,P?P.width:b.width,P?P.height:b.height),s.useProgram(Z.program),Z.uniforms),Be=(P,Z)=>{s.activeTexture(s.TEXTURE0+P),s.bindTexture(s.TEXTURE_2D,Z)},ne=s.createTexture(),ae=null,ce=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),ye=P=>{if(!ce)return[255,255,255];ce.clearRect(0,0,1,1),ce.fillStyle="#ffffff",ce.fillStyle=P,ce.fillRect(0,0,1,1);let[Z,ie,xe]=ce.getImageData(0,0,1,1).data;return[Z,ie,xe]},Y=P=>{let Z=P.join("|");if(Z===ae)return;ae=Z;let ie=Math.max(1,P.length),xe=new Uint8Array(ie*4).fill(255);P.forEach((et,me)=>xe.set(ye(et),me*4)),s.bindTexture(s.TEXTURE_2D,ne),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,ie,1,0,s.RGBA,s.UNSIGNED_BYTE,xe),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)},Q=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,_={x:0,y:0,inside:!1},v={time:0,phase:0,flow:0,kick:0,intro:h.current.intro&&!Q?0:1,hoverX:.5,hoverY:.5,smoothX:0,smoothY:0,touch:0,governor:1,slow:0,quick:0},G=[],ke=new Float32Array(q0*4),L=0,X=0,q=!0,M=()=>{let P=h.current,Z=b.width,ie=b.height,xe=Math.max(1,$.clientWidth),et=Math.max(1,$.clientHeight),me=Math.max(J0,P.scale*v.governor),xt=Math.max(1,Math.round(Z*me)),at=Math.max(1,Math.round(ie*me)),tt=xt===Z&&at===ie;s.bindVertexArray(F),Fe(Pe,xt,at),he.forEach((Me,Se)=>{let mt=Math.max(1,Math.round(xe/2**(Se+1))),st=Math.max(1,Math.round(et/2**(Se+1)));Fe(Me[0],mt,st),Fe(Me[1],mt,st)}),Y(P.colors);let Qe=xt/xe,je=P.mouseInteraction?v.touch:0,Mn=xe>0?v.smoothX/xe*2-1:0,tr=et>0?v.smoothY/et*2-1:0,De=.06*P.mouseStrength*je*Math.min(xt,at)*.5,_e=P.offsetX*Qe+Mn*De,ot=P.offsetY*Qe-tr*De,fe=v.phase,At;if(P.animation===0){let Me=fe*.2,Se=Math.cos(Me);At=[Se,0,Math.cos(Me+11),0,1,0,Math.cos(Me+33),0,Se]}else if(P.animation===1)At=Xo(Xo(g1(fe*.17),Ha(fe*.21)),Ga(fe*.31));else{let Me=v.hoverX*2-1,Se=v.hoverY*2-1;At=Xo(Ha(Me*.6),Ga(Se*.6))}if(P.animation!==2&&je>0){let Me=.3*P.mouseStrength*je;At=Xo(At,Xo(Ha(Mn*Me),Ga(tr*Me)))}ke.fill(0),G.forEach((Me,Se)=>{let mt=Me.age/ed;ke.set([Me.age*1.7,1.6*Math.pow(1-mt,1.6),.2+Me.age*.16,.35*Math.exp(-Me.age*7)],Se*4)});let Tn=.5*Math.min(xt,at),rn=Math.hypot(xt*.5+Math.abs(_e),at*.5+Math.abs(ot))/Math.max(Tn,1),on=1-Math.pow(1-v.intro,3),Le=Ue(Pe,re);if(Be(0,ne),s.uniform1i(Le.uGradient,0),s.uniform2f(Le.uResolution,xt,at),s.uniform1f(Le.uTime,v.time),s.uniform1f(Le.uPhase,fe),s.uniform1f(Le.uIntensity,P.intensity),s.uniformMatrix3fv(Le.uOrient,!1,At),s.uniform1i(Le.uColorCount,P.colors.length),s.uniform1f(Le.uDistort,P.distort),s.uniform2f(Le.uOffset,_e,ot),s.uniform1f(Le.uNoiseAmount,P.grain),s.uniform1i(Le.uRayCount,P.rayCount),s.uniform1f(Le.uZoom,P.zoom),s.uniform1f(Le.uRayWidth,P.rayWidth),s.uniform1f(Le.uTwist,P.twist),s.uniform1f(Le.uFlow,v.flow),s.uniform1f(Le.uCenterFade,P.centerFade*Math.max(1,P.zoom)),s.uniform4f(Le.uPointer,v.smoothX*Qe,(et-v.smoothY)*Qe,P.mouseInteraction?.7*P.mouseStrength*je:0,.45),s.uniform4fv(Le.uPulses,ke),s.uniform3f(Le.uIntro,on*(rn+.6)/.7,1.6*(1-v.intro),v.intro<1?1:0),s.uniform1f(Le.uEncode,k),s.drawArrays(s.TRIANGLES,0,3),P.glow>0){let Me=Pe;he.forEach(([Se,mt])=>{let st=Ue(Se,W);Be(0,Me.texture),s.uniform1i(st.uSource,0),s.uniform2f(st.uTarget,Se.width,Se.height),s.uniform2f(st.uTexel,1/Me.width,1/Me.height),s.uniform1f(st.uLimit,3*k),s.drawArrays(s.TRIANGLES,0,3);let wt=Ue(mt,J);Be(0,Se.texture),s.uniform1i(wt.uSource,0),s.uniform2f(wt.uTarget,mt.width,mt.height),s.uniform2f(wt.uStep,1/Se.width,0),s.drawArrays(s.TRIANGLES,0,3),wt=Ue(Se,J),Be(0,mt.texture),s.uniform1i(wt.uSource,0),s.uniform2f(wt.uTarget,Se.width,Se.height),s.uniform2f(wt.uStep,0,1/mt.height),s.drawArrays(s.TRIANGLES,0,3),Me=Se})}let it=Ue(null,oe);Be(0,Pe.texture),s.uniform1i(it.uScene,0),he.forEach(([Me],Se)=>{Be(Se+1,Me.texture),s.uniform1i(it[`uBloom${Se}`],Se+1)}),s.uniform2f(it.uSceneSize,xt,at),s.uniform2f(it.uView,Z,ie),s.uniform1f(it.uExact,tt?1:0),s.uniform1f(it.uDecode,1/k),s.uniform1f(it.uBloom,P.glow),s.uniform1f(it.uFade,P.fade),s.uniform1f(it.uLightMode,P.lightMode?1:0),s.drawArrays(s.TRIANGLES,0,3);for(let Me=K0;Me>=0;Me--)Be(Me,null)},g=P=>{P>1/40?(v.slow+=1,v.quick=0):P<1/55&&(v.quick+=1,v.slow=0),v.slow>20?(v.governor=Math.max(.5,v.governor*.85),v.slow=0):v.quick>180&&v.governor<1&&(v.governor=Math.min(1,v.governor*1.1),v.quick=0)},w=P=>{if(L=0,!q||document.hidden)return;let Z=h.current,ie=X?Math.min(.05,(P-X)/1e3):1/60;X&&g((P-X)/1e3),X=P,!Z.intro||Q?v.intro=1:v.intro<1&&(v.intro=Math.min(1,v.intro+ie/v1));let xe=3*Math.pow(1-v.intro,2),et=!Z.paused&&!Q;et&&(v.time+=ie,v.phase+=ie*Z.speed*(1+xe)+v.kick*ie,v.flow+=ie*Z.flow*1.2),v.kick*=Math.exp(-ie*3.5),v.kick<.001&&(v.kick=0);let me=Z.mouseInteraction&&_.inside&&!Q,xt=.02+Z.hoverDampness*.5,at=1-Math.exp(-ie/xt);if(me&&v.touch<.01&&(v.smoothX=_.x,v.smoothY=_.y),v.smoothX+=(_.x-v.smoothX)*at,v.smoothY+=(_.y-v.smoothY)*at,v.touch+=((me?1:0)-v.touch)*(1-Math.exp(-ie*(me?5:2.5))),Z.animation===2&&_.inside){let Qe=Math.max(1,$.clientWidth),je=Math.max(1,$.clientHeight);v.hoverX+=(qn(_.x/Qe,0,1)-v.hoverX)*at,v.hoverY+=(qn(_.y/je,0,1)-v.hoverY)*at}for(let Qe=G.length-1;Qe>=0;Qe--)G[Qe].age+=ie,G[Qe].age>ed&&G.splice(Qe,1);M();let tt=v.intro<1||G.length>0||v.kick>0||Math.abs((me?1:0)-v.touch)>.002||Math.abs(_.x-v.smoothX)+Math.abs(_.y-v.smoothY)>.2;et&&(Z.speed!==0||Z.grain>0||Z.flow!==0)||tt?L=requestAnimationFrame(w):X=0},K=()=>{!L&&q&&!document.hidden&&(L=requestAnimationFrame(w))},ve=()=>{let P=h.current,Z=Math.max(1,$.clientWidth),ie=Math.max(1,$.clientHeight),xe=Math.min(P.dpr||window.devicePixelRatio||1,2);b.width=Math.max(1,Math.round(Z*xe)),b.height=Math.max(1,Math.round(ie*xe)),M(),K()},Ie=P=>{let Z=$.getBoundingClientRect(),ie=P.clientX-Z.left,xe=P.clientY-Z.top;return{x:ie,y:xe,inside:ie>=0&&xe>=0&&ie<=Z.width&&xe<=Z.height}},Ne=P=>{let Z=Ie(P);_.x=Z.x,_.y=Z.y,_.inside=Z.inside,K()},Re=P=>{let Z=Ie(P);if(!Z.inside)return;_.x=Z.x,_.y=Z.y,_.inside=!0;let ie=h.current;ie.mouseInteraction&&ie.clickBurst&&!Q&&(G.length>=q0&&G.shift(),G.push({age:0}),v.kick=Math.min(5,v.kick+2.4)),K()},be=()=>{_.inside=!1,K()},we=()=>{X=0,K()},qe=new ResizeObserver(ve);qe.observe($);let tn=new IntersectionObserver(P=>{q=P.some(Z=>Z.isIntersecting),q&&(X=0,K())});tn.observe($),window.addEventListener("pointermove",Ne,{passive:!0}),window.addEventListener("pointerdown",Re,{passive:!0}),document.documentElement.addEventListener("pointerleave",be),document.addEventListener("visibilitychange",we),ve();let nn=h.current.dpr;return te.current=()=>{let P=h.current;if(P.dpr!==nn){nn=P.dpr,ve();return}L||M(),K()},()=>{cancelAnimationFrame(L),te.current=null,b.removeEventListener("webglcontextlost",ge),b.removeEventListener("webglcontextrestored",j),qe.disconnect(),tn.disconnect(),window.removeEventListener("pointermove",Ne),window.removeEventListener("pointerdown",Re),document.documentElement.removeEventListener("pointerleave",be),document.removeEventListener("visibilitychange",we),[Pe,...he.flat()].forEach(P=>{P.texture&&s.deleteTexture(P.texture),s.deleteFramebuffer(P.framebuffer)}),s.deleteTexture(ne),[re,W,J,oe].forEach(P=>s.deleteProgram(P.program)),s.deleteBuffer(le),s.deleteVertexArray(F),!b.isConnected&&!s.isContextLost()&&s.getExtension("WEBGL_lose_context")?.loseContext()}},[Ce]),(0,mn.useEffect)(()=>{te.current?.()}),(0,$a.jsx)("div",{ref:T,className:`prismatic-burst-container${B?` ${B}`:""}`,style:C,children:(0,$a.jsx)("canvas",{ref:c,className:"prismatic-burst-canvas",style:O&&O!=="none"?{mixBlendMode:O}:void 0,"aria-hidden":"true"})})},od=y1;var Zn=Ge(Ht(),1);var Ya=Ge(Rt(),1),x1=`#version 300 es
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
}`,w1=`#version 300 es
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
}`,S1=`#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,E1=`#version 300 es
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
}`,id=1920,pn=(e,t,n)=>Math.min(n,Math.max(t,e)),ld=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},ud=(e,t,n)=>{let r=ld(e,e.VERTEX_SHADER,t),o=ld(e,e.FRAGMENT_SHADER,n),i=e.createProgram();return!r||!o||!i?null:(e.attachShader(i,r),e.attachShader(i,o),e.linkProgram(i),e.deleteShader(r),e.deleteShader(o),e.getProgramParameter(i,e.LINK_STATUS)?i:(e.deleteProgram(i),null))},ad=(e,t,n)=>{let r={};for(let o of n)r[o]=e.getUniformLocation(t,o);return r},P1=({color:e=[1,1,1],accentColor:t,amplitude:n=1.7,distance:r=.4,enableMouseInteraction:o=!1,lineCount:i=90,thickness:l=.6,softness:u=1.3,speed:a=.6,waves:m=1.05,split:x=.04,fray:S=.5,angle:y=25,seed:A=0,parting:N=0,taper:D=.85,brightness:de=1.4,fade:d=0,opacity:f=1,paused:p=!1,...E})=>{let I=(0,Zn.useRef)(null),U=(0,Zn.useRef)(null),O=(0,Zn.useRef)(null),z=`${Array.isArray(e)?e.join(","):String(e)}|${Array.isArray(t)?t.join(","):String(t??"")}`,se={color:e,accentColor:t,colorKey:z,amplitude:n,distance:r,enableMouseInteraction:o,lineCount:pn(Math.round(i),1,400),thickness:Math.max(0,l),softness:Math.max(0,u),speed:a,waves:Math.max(0,m),split:pn(x,0,1),fray:pn(S,0,1),angle:y,seed:A,parting:pn(N,0,1),taper:pn(D,0,1),brightness:pn(de,.25,2),fade:pn(d,0,1),opacity:pn(f,0,1),paused:p},B=(0,Zn.useRef)(se);B.current=se,(0,Zn.useEffect)(()=>{let c=I.current,te=U.current,h=te?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!c||!te||!h)return;let Ce=ud(h,x1,w1),Te=ud(h,S1,E1);if(!Ce||!Te)return;let $=ad(h,Ce,["uTime","uResolution","uFrame","uAmplitude","uDistance","uMouse","uCount","uThickness","uSoftness","uWaves","uSplit","uFray","uSeed","uTurn","uPart","uTaper","uColor","uAccent"]),b=ad(h,Te,["uLines","uResolution","uFade","uOpacity","uCurve"]),s=h.createVertexArray(),ee=h.createBuffer();h.bindVertexArray(s),h.bindBuffer(h.ARRAY_BUFFER,ee);let re=h.getAttribLocation(Ce,"aPoint");h.enableVertexAttribArray(re),h.vertexAttribPointer(re,2,h.FLOAT,!1,0,0);let W=h.createVertexArray(),J=h.createBuffer();h.bindVertexArray(W),h.bindBuffer(h.ARRAY_BUFFER,J),h.bufferData(h.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),h.STATIC_DRAW);let oe=h.getAttribLocation(Te,"aPosition");h.enableVertexAttribArray(oe),h.vertexAttribPointer(oe,2,h.FLOAT,!1,0,0),h.bindVertexArray(null);let ge=h.createTexture(),j=h.createFramebuffer();h.bindTexture(h.TEXTURE_2D,ge),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.NEAREST),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAG_FILTER,h.NEAREST),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE);let le=document.createElement("canvas");le.width=1,le.height=1;let F=le.getContext("2d",{willReadFrequently:!0}),H=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,k={time:0,width:1,height:1,segments:0,colorKey:"",color:[1,1,1],accent:[1,1,1],mouse:[.5,.5],targetMouse:[.5,.5],pointer:[0,0],targetPointer:[0,0],presence:0,inside:!1},ue=0,Pe=0,he=!0,Fe=!0,Ue=L=>{if(Array.isArray(L))return[0,1,2].map(g=>pn(Number(L[g]??1),0,1));if(!F)return[1,1,1];F.clearRect(0,0,1,1),F.fillStyle="#ffffff",F.fillStyle=String(L),F.fillRect(0,0,1,1);let[X,q,M]=F.getImageData(0,0,1,1).data;return[X/255,q/255,M/255]},Be=L=>{L.colorKey!==k.colorKey&&(k.colorKey=L.colorKey,k.color=Ue(L.color),k.accent=L.accentColor===void 0||L.accentColor===null?k.color:Ue(L.accentColor))},ne=L=>{if(L===k.segments)return;k.segments=L;let X=new Float32Array((L+1)*4);for(let q=0;q<=L;q++){let M=q/L;X.set([M,-1,M,1],q*4)}h.bindBuffer(h.ARRAY_BUFFER,ee),h.bufferData(h.ARRAY_BUFFER,X,h.STATIC_DRAW)},ae=()=>{let L=Math.max(1,c.clientWidth),X=Math.max(1,c.clientHeight),q=Math.min(window.devicePixelRatio||1,2),M=Math.max(L,X)*q,g=M>id?q*id/M:q;te.width=Math.max(1,Math.round(L*g)),te.height=Math.max(1,Math.round(X*g)),k.width=L,k.height=X,h.bindTexture(h.TEXTURE_2D,ge),h.texImage2D(h.TEXTURE_2D,0,h.RGBA,te.width,te.height,0,h.RGBA,h.UNSIGNED_BYTE,null),h.bindFramebuffer(h.FRAMEBUFFER,j),h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,ge,0),h.bindFramebuffer(h.FRAMEBUFFER,null),ne(pn(Math.round(L/3),96,640)),ce()},ce=()=>{let L=B.current;Be(L);let X=te.width,q=te.height,M=L.angle*Math.PI/180,g=Math.cos(M),w=Math.sin(M),K=Math.abs(X*g)+Math.abs(q*w),ve=Math.abs(X*w)+Math.abs(q*g),Ie=X/k.width,Ne=L.enableMouseInteraction?k.mouse:[.5,.5],Re=L.parting*k.presence*2,be=k.pointer[0]*Ie,we=k.pointer[1]*Ie,qe=[be*g+we*w,-be*w+we*g];h.bindFramebuffer(h.FRAMEBUFFER,j),h.viewport(0,0,X,q),h.clearColor(0,0,0,0),h.clear(h.COLOR_BUFFER_BIT),h.enable(h.BLEND),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA),h.useProgram(Ce),h.uniform1f($.uTime,k.time),h.uniform2f($.uResolution,X,q),h.uniform2f($.uFrame,K,ve),h.uniform1f($.uAmplitude,L.amplitude),h.uniform1f($.uDistance,L.distance),h.uniform2f($.uMouse,Ne[0],Ne[1]),h.uniform1f($.uCount,L.lineCount),h.uniform1f($.uThickness,L.thickness),h.uniform1f($.uSoftness,L.softness),h.uniform1f($.uWaves,L.waves),h.uniform1f($.uSplit,L.split),h.uniform1f($.uFray,L.fray),h.uniform1f($.uSeed,L.seed*13.37),h.uniform2f($.uTurn,g,w),h.uniform4f($.uPart,qe[0],qe[1],Re,Math.min(X,q)*.16),h.uniform1f($.uTaper,L.taper),h.uniform3f($.uColor,k.color[0],k.color[1],k.color[2]),h.uniform3f($.uAccent,k.accent[0],k.accent[1],k.accent[2]),h.bindVertexArray(s),h.drawArraysInstanced(h.TRIANGLE_STRIP,0,(k.segments+1)*2,L.lineCount),h.bindFramebuffer(h.FRAMEBUFFER,null),h.viewport(0,0,X,q),h.disable(h.BLEND),h.clear(h.COLOR_BUFFER_BIT),h.useProgram(Te),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,ge),h.uniform1i(b.uLines,0),h.uniform2f(b.uResolution,X,q),h.uniform1f(b.uFade,L.fade),h.uniform1f(b.uOpacity,L.opacity),h.uniform1f(b.uCurve,2/L.brightness),h.bindVertexArray(W),h.drawArrays(h.TRIANGLES,0,3),h.bindVertexArray(null)},ye=L=>{if(ue=0,!Fe||!he||document.hidden)return;let X=B.current,q=Pe?Math.min(.05,(L-Pe)/1e3):1/60;Pe=L;let M=!X.paused&&!H;M&&(k.time+=q*X.speed);let g=1-Math.exp(-q*3);k.mouse[0]+=(k.targetMouse[0]-k.mouse[0])*g,k.mouse[1]+=(k.targetMouse[1]-k.mouse[1])*g;let w=1-Math.exp(-q*10);k.pointer[0]+=(k.targetPointer[0]-k.pointer[0])*w,k.pointer[1]+=(k.targetPointer[1]-k.pointer[1])*w,k.presence+=((k.inside&&X.parting>0?1:0)-k.presence)*(1-Math.exp(-q*4)),ce();let K=Math.abs(k.targetMouse[0]-k.mouse[0])>5e-4||Math.abs(k.targetMouse[1]-k.mouse[1])>5e-4||Math.abs(k.targetPointer[0]-k.pointer[0])>.05||Math.abs(k.targetPointer[1]-k.pointer[1])>.05||Math.abs((k.inside&&X.parting>0?1:0)-k.presence)>.002;M||K?ue=requestAnimationFrame(ye):Pe=0},Y=()=>{!ue&&Fe&&he&&!document.hidden&&(ue=requestAnimationFrame(ye))},Q=L=>{let X=c.getBoundingClientRect(),q=(L.clientX-X.left)/Math.max(1,X.width),M=(L.clientY-X.top)/Math.max(1,X.height),g=q>=0&&q<=1&&M>=0&&M<=1;g?(k.targetMouse=[q,1-M],k.targetPointer=[L.clientX-X.left-X.width/2,X.height/2-(L.clientY-X.top)],!k.inside&&k.presence<.01&&(k.pointer=[...k.targetPointer])):k.inside&&(k.targetMouse=[.5,.5]),k.inside=g,Y()},_=()=>{k.inside=!1,k.targetMouse=[.5,.5],Y()},v=()=>{Pe=0,Y()},G=new ResizeObserver(ae);G.observe(c);let ke=new IntersectionObserver(L=>{he=L.some(X=>X.isIntersecting),he&&(Pe=0,Y())});return ke.observe(c),window.addEventListener("pointermove",Q,{passive:!0}),document.documentElement.addEventListener("pointerleave",_),document.addEventListener("visibilitychange",v),ae(),O.current=()=>{ue||ce(),Y()},()=>{Fe=!1,cancelAnimationFrame(ue),O.current=null,G.disconnect(),ke.disconnect(),window.removeEventListener("pointermove",Q),document.documentElement.removeEventListener("pointerleave",_),document.removeEventListener("visibilitychange",v),h.deleteFramebuffer(j),h.deleteTexture(ge),h.deleteBuffer(ee),h.deleteBuffer(J),h.deleteVertexArray(s),h.deleteVertexArray(W),h.deleteProgram(Ce),h.deleteProgram(Te)}},[]),(0,Zn.useEffect)(()=>{O.current?.()});let{className:C="",...T}=E;return(0,Ya.jsx)("div",{ref:I,className:`threads-container${C?` ${C}`:""}`,...T,children:(0,Ya.jsx)("canvas",{ref:U,className:"threads-canvas","aria-hidden":"true"})})},sd=P1;var Jn=Ge(Ht(),1);var Qa=Ge(Rt(),1),k1=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,R1=`#version 300 es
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
}`,M1=`#version 300 es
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
}`,T1=1.8,cd=9e5,jo=(e,t,n)=>Math.min(n,Math.max(t,e)),_1=e=>{let t=Number(e)||0;if(!t)return[0,0,0];let n=r=>{let o=Math.sin(t*12.9898+r*78.233)*43758.5453;return o-Math.floor(o)-.5};return[n(1),n(2),n(3)]},fd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},dd=(e,t)=>{let n=fd(e,e.VERTEX_SHADER,k1),r=fd(e,e.FRAGMENT_SHADER,t),o=e.createProgram();if(!n||!r||!o)return null;if(e.attachShader(o,n),e.attachShader(o,r),e.bindAttribLocation(o,0,"aPosition"),e.linkProgram(o),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(o,e.LINK_STATUS))return e.deleteProgram(o),null;let i={},l=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let u=0;u<l;u++){let a=e.getActiveUniform(o,u);a&&(i[a.name]=e.getUniformLocation(o,a.name))}return{program:o,uniforms:i}},C1=({color:e="#6b12ff",speed:t=.5,scale:n=1,rotation:r=0,flow:o=1,warp:i=0,variation:l=0,brightness:u=1,sheen:a=0,glow:m=.4,grain:x=.03,quality:S=.5,mouseInteraction:y=!0,mouseStrength:A=1,intro:N=!0,fade:D=0,opacity:de=1,lightMode:d=!1,paused:f=!1,dpr:p,className:E="",...I})=>{let U=(0,Jn.useRef)(null),O=(0,Jn.useRef)(null),z=(0,Jn.useRef)(null),se={color:String(e),speed:t,scale:Math.max(.1,n),rotation:r,flow:Math.max(0,o),warp:Math.max(0,i),variation:l,brightness:Math.max(0,u),sheen:Math.max(0,a),glow:Math.max(0,m),grain:Math.max(0,x),quality:jo(S,.25,1),mouseInteraction:y,mouseStrength:Math.max(0,A),intro:N,fade:jo(D,0,1),opacity:jo(de,0,1),lightMode:d,paused:f,dpr:p},B=(0,Jn.useRef)(se);return B.current=se,(0,Jn.useEffect)(()=>{let C=U.current,T=O.current,c=T?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!C||!T||!c)return;let te=!!c.getExtension("EXT_color_buffer_float"),h=dd(c,R1),Ce=dd(c,M1);if(!h||!Ce)return;let Te=c.createBuffer(),$=c.createVertexArray();c.bindVertexArray($),c.bindBuffer(c.ARRAY_BUFFER,Te),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0);let b=c.createTexture(),s=c.createFramebuffer(),ee={width:0,height:0},re=(_,v)=>{if(ee.width===_&&ee.height===v)return;ee.width=_,ee.height=v,c.bindTexture(c.TEXTURE_2D,b);let G=Math.floor(Math.log2(Math.max(_,v)))+1;c.texStorage2D(c.TEXTURE_2D,G,te?c.RGBA16F:c.RGBA8,_,v),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.bindFramebuffer(c.FRAMEBUFFER,s),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,b,0)},W=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),J=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,oe=new Map,ge=_=>{let v=oe.get(_);if(v)return v;let G=[1,1,1];if(W){W.clearRect(0,0,1,1),W.fillStyle="#ffffff",W.fillStyle=_,W.fillRect(0,0,1,1);let[ke,L,X]=W.getImageData(0,0,1,1).data;G=[ke,L,X].map(q=>Math.pow(q/255,2.2))}return oe.set(_,G),G},j={width:1,height:1,fieldWidth:1,fieldHeight:1},le={x:0,y:0,inside:!1},F={clock:0,intro:B.current.intro&&!J?0:1,touch:0,x:0,y:0,vx:0,vy:0,dragX:0,dragY:0,lightX:.5,lightY:.15},H=0,k=0,ue=!0,Pe=()=>{let _=B.current,v=F.intro*F.intro*F.intro*(F.intro*(F.intro*6-15)+10);c.bindVertexArray($),re(j.fieldWidth,j.fieldHeight);let G=h.uniforms;c.bindFramebuffer(c.FRAMEBUFFER,s),c.viewport(0,0,ee.width,ee.height),c.useProgram(h.program);let ke=_.rotation*Math.PI/180,[L,X,q]=_1(_.variation);c.uniform2f(G.uView,j.width,j.height),c.uniform2f(G.uScale,j.width/ee.width,j.height/ee.height),c.uniform1f(G.uZoom,_.scale),c.uniform2f(G.uTurn,Math.cos(ke),Math.sin(ke)),c.uniform1f(G.uTime,F.clock),c.uniform1f(G.uFlow,_.flow),c.uniform1f(G.uWarp,_.warp),c.uniform3f(G.uSeed,.3948333106474662+L,.36+X,.14+q),c.uniform4f(G.uPointer,F.x,F.y,F.touch*_.mouseStrength*.9,.42),c.uniform2f(G.uDrag,F.dragX*2/j.height,F.dragY*2/j.height),c.uniform1f(G.uUnfold,(1-v)*.45),c.uniform1f(G.uDither,te?0:1/255),c.drawArrays(c.TRIANGLES,0,3),c.bindTexture(c.TEXTURE_2D,b),c.generateMipmap(c.TEXTURE_2D);let M=Ce.uniforms,g=ge(_.color),w=.2126*g[0]+.7152*g[1]+.0722*g[2],K=Math.min(1,.2/Math.max(w,.001)),ve=g.map(Ie=>Math.pow(Math.min(1,Ie*K),1/2.2));c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,T.width,T.height),c.useProgram(Ce.program),c.uniform2f(M.uResolution,T.width,T.height),c.uniform2f(M.uTexel,1/ee.width,1/ee.height),c.uniform3fv(M.uColor,g),c.uniform3fv(M.uInk,ve),c.uniform1f(M.uGain,1.15*_.brightness),c.uniform1f(M.uSheen,.5*_.sheen),c.uniform1f(M.uGlow,_.glow),c.uniform1f(M.uPresence,v),c.uniform1f(M.uGrain,_.grain),c.uniform1f(M.uFade,_.fade),c.uniform1f(M.uOpacity,_.opacity),c.uniform1f(M.uTime,F.clock%1e3),c.uniform1f(M.uLightMode,_.lightMode?1:0),c.uniform4f(M.uLight,F.lightX*j.width/j.height,1-F.lightY,F.touch*_.mouseStrength,0),c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,b),c.uniform1i(M.uField,0),c.drawArrays(c.TRIANGLES,0,3)},he=_=>{if(H=0,!ue||document.hidden)return;let v=B.current,G=k?Math.min(.05,(_-k)/1e3):1/60;k=_;let ke=!v.paused&&!J;ke&&(F.clock+=G*v.speed),!v.intro||J?F.intro=1:F.intro<1&&(F.intro=Math.min(1,F.intro+G/T1));let L=v.mouseInteraction&&le.inside&&!J;L&&F.touch<.01&&(F.x=le.x,F.y=le.y);let X=1-Math.exp(-G*9),q=F.x,M=F.y;F.x+=(le.x-F.x)*X,F.y+=(le.y-F.y)*X;let g=(F.x-q)/Math.max(G,.001),w=(F.y-M)/Math.max(G,.001),K=1-Math.exp(-G*5);F.dragX+=(jo(g*.12,-120,120)-F.dragX)*K,F.dragY+=(jo(-w*.12,-120,120)-F.dragY)*K,F.touch+=((L?1:0)-F.touch)*(1-Math.exp(-G*(L?3:1.6)));let ve=L?le.x/j.width:.5,Ie=L?le.y/j.height:.15,Ne=1-Math.exp(-G*4);F.lightX+=(ve-F.lightX)*Ne,F.lightY+=(Ie-F.lightY)*Ne,Pe();let Re=F.intro<1||Math.abs((L?1:0)-F.touch)>.002||Math.abs(F.dragX)+Math.abs(F.dragY)>.05||Math.abs(le.x-F.x)+Math.abs(le.y-F.y)>.3||Math.abs(ve-F.lightX)+Math.abs(Ie-F.lightY)>5e-4;ke||Re?H=requestAnimationFrame(he):k=0},Fe=()=>{!H&&ue&&!document.hidden&&(H=requestAnimationFrame(he))},Ue=()=>{let _=B.current,v=Math.max(1,C.clientWidth),G=Math.max(1,C.clientHeight),ke=Math.min(_.dpr||window.devicePixelRatio||1,2);j.width=v,j.height=G,T.width=Math.max(1,Math.round(v*ke)),T.height=Math.max(1,Math.round(G*ke));let L=_.quality;v*G*L*L>cd&&(L=Math.sqrt(cd/(v*G))),j.fieldWidth=Math.max(1,Math.round(v*L)),j.fieldHeight=Math.max(1,Math.round(G*L)),Pe(),Fe()},Be=_=>{let v=C.getBoundingClientRect();le.x=_.clientX-v.left,le.y=_.clientY-v.top,le.inside=le.x>=0&&le.y>=0&&le.x<=v.width&&le.y<=v.height,Fe()},ne=()=>{le.inside=!1,Fe()},ae=()=>{k=0,Fe()},ce=new ResizeObserver(Ue);ce.observe(C);let ye=new IntersectionObserver(_=>{ue=_.some(v=>v.isIntersecting),ue&&(k=0,Fe())});ye.observe(C),window.addEventListener("pointermove",Be,{passive:!0}),document.documentElement.addEventListener("pointerleave",ne),document.addEventListener("visibilitychange",ae),Ue();let Y=B.current.quality,Q=B.current.dpr;return z.current=()=>{let _=B.current;if(_.quality!==Y||_.dpr!==Q){Y=_.quality,Q=_.dpr,Ue();return}H||Pe(),Fe()},()=>{cancelAnimationFrame(H),z.current=null,ce.disconnect(),ye.disconnect(),window.removeEventListener("pointermove",Be),document.documentElement.removeEventListener("pointerleave",ne),document.removeEventListener("visibilitychange",ae),c.deleteTexture(b),c.deleteFramebuffer(s),c.deleteProgram(h.program),c.deleteProgram(Ce.program),c.deleteBuffer(Te),c.deleteVertexArray($),T.isConnected||c.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,Jn.useEffect)(()=>{z.current?.()}),(0,Qa.jsx)("div",{ref:U,className:`dark-veil-container${E?` ${E}`:""}`,...I,children:(0,Qa.jsx)("canvas",{ref:O,className:"dark-veil-canvas","aria-hidden":"true"})})},md=C1;var er=Ge(Ht(),1);var qa=Ge(Rt(),1),Ka=5,hd=3,L1=2.4,A1=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,F1=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[${Ka}];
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
  for (int k = 0; k < ${hd}; k++) {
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
}`,Go=(e,t,n)=>Math.min(n,Math.max(t,e)),b1=e=>{let[t,n,r]=e.map(a=>a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4)),o=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),l=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r),u=[.2104542553*o+.793617785*i-.0040720468*l,1.9779984951*o-2.428592205*i+.4505937099*l,.0259040371*o+.7827717662*i-.808675766*l];return[u[0],Math.hypot(u[1],u[2]),Math.atan2(u[2],u[1])]},N1=e=>{let t=e.findIndex(o=>o[1]>.02),r=t===-1?0:e[t][2];return e.map(o=>{let i=o[1]>.02?o[2]:r;for(;i-r>Math.PI;)i-=Math.PI*2;for(;i-r<-Math.PI;)i+=Math.PI*2;return r=i,[o[0],o[1],i]})},pd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},D1=e=>{let t=pd(e,e.VERTEX_SHADER,A1),n=pd(e,e.FRAGMENT_SHADER,F1),r=e.createProgram();if(!t||!n||!r)return null;if(e.attachShader(r,t),e.attachShader(r,n),e.bindAttribLocation(r,0,"aPosition"),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS))return e.deleteProgram(r),null;let o={},i=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let l=0;l<i;l++){let u=e.getActiveUniform(r,l);u&&(o[u.name.replace("[0]","")]=e.getUniformLocation(r,u.name))}return{program:r,uniforms:o}},I1=({colorStops:e=["#5227FF","#7cff67","#5227FF"],amplitude:t=1,blend:n=.5,speed:r=1,time:o,height:i=.45,scale:l=1,glow:u=.6,brightness:a=1,layers:m=1,direction:x="top",mouseInteraction:S=!0,intro:y=!0,opacity:A=1,lightMode:N=!1,paused:D=!1,dpr:de,className:d="",style:f})=>{let p=(0,er.useRef)(null),E=(0,er.useRef)(null),I=(0,er.useRef)(null),U=(Array.isArray(e)?e:[]).filter(Boolean).map(String).slice(0,Ka),O={stops:U.length>=2?U:U.length===1?[U[0],U[0]]:["#5227FF","#7cff67"],amplitude:Math.max(0,t),blend:Go(n,0,1),speed:r,time:o,height:Go(i,0,1),scale:Math.max(.1,l),glow:Math.max(0,u),brightness:Math.max(0,a),layers:Go(Math.round(m),1,hd),flip:x==="bottom"?1:0,mouseInteraction:S,intro:y,opacity:Go(A,0,1),lightMode:N,paused:D,dpr:de},z=(0,er.useRef)(O);return z.current=O,(0,er.useEffect)(()=>{let se=p.current,B=E.current,C=B?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!se||!B||!C)return;let T=D1(C);if(!T)return;let c=T.uniforms,te=C.createBuffer(),h=C.createVertexArray();C.bindVertexArray(h),C.bindBuffer(C.ARRAY_BUFFER,te),C.bufferData(C.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),C.STATIC_DRAW),C.enableVertexAttribArray(0),C.vertexAttribPointer(0,2,C.FLOAT,!1,0,0);let Ce=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),Te=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,$=new Map,b=ne=>{let ae=$.get(ne);if(ae)return ae;let ce=[1,1,1];if(Ce){Ce.clearRect(0,0,1,1),Ce.fillStyle="#ffffff",Ce.fillStyle=ne,Ce.fillRect(0,0,1,1);let[ye,Y,Q]=Ce.getImageData(0,0,1,1).data;ce=[ye/255,Y/255,Q/255]}return $.set(ne,ce),ce},s=new Float32Array(Ka*3),ee={width:1,height:1},re={x:0,y:0,inside:!1},W={clock:0,px:0,py:.5,reach:0,reveal:z.current.intro&&!Te?0:1},J=0,oe=0,ge=!0,j=()=>{let ne=z.current;N1(ne.stops.map(ce=>b1(b(ce)))).forEach((ce,ye)=>s.set(ce,ye*3));let ae=W.reveal;C.viewport(0,0,B.width,B.height),C.useProgram(T.program),C.bindVertexArray(h),C.uniform2f(c.uResolution,B.width,B.height),C.uniform1f(c.uTime,ne.time!==void 0?ne.time*ne.speed*.1:W.clock),C.uniform3fv(c.uStops,s),C.uniform1i(c.uStopCount,ne.stops.length),C.uniform1f(c.uAmplitude,ne.amplitude),C.uniform1f(c.uBlend,ne.blend),C.uniform1f(c.uHeight,ne.height),C.uniform1f(c.uScale,ne.scale),C.uniform1f(c.uGlow,ne.glow),C.uniform1f(c.uBrightness,ne.brightness),C.uniform1i(c.uLayers,ne.layers),C.uniform1f(c.uFlip,ne.flip),C.uniform3f(c.uPointer,W.px,W.py,W.reach),C.uniform1f(c.uReveal,1-Math.pow(1-ae,3)),C.uniform1f(c.uOpacity,ne.opacity),C.uniform1f(c.uLightMode,ne.lightMode?1:0),C.drawArrays(C.TRIANGLES,0,3)},le=ne=>{if(J=0,!ge||document.hidden)return;let ae=z.current,ce=oe?Go((ne-oe)/1e3,5e-4,.05):1/60;if(oe=ne,ae.paused){W.reveal=1,j(),oe=0;return}let ye=Te?0:1;W.clock+=ce*ae.speed*ye;let Y=ae.mouseInteraction&&re.inside&&!Te,Q=1-Math.exp(-ce/.6);if(Y){let _=(re.x-ee.width/2)/ee.height,v=ae.flip?1-re.y/ee.height:re.y/ee.height;W.px+=(_-W.px)*Q,W.py+=(v-W.py)*Q}W.reach+=((Y?1:0)-W.reach)*(1-Math.exp(-ce/(Y?.9:1.4))),!ae.intro||Te?W.reveal=1:W.reveal<1&&(W.reveal=Math.min(1,W.reveal+ce/L1)),j(),J=requestAnimationFrame(le)},F=()=>{!J&&ge&&!document.hidden&&(J=requestAnimationFrame(le))},H=()=>{let ne=z.current,ae=Math.max(1,se.clientWidth),ce=Math.max(1,se.clientHeight),ye=Math.min(ne.dpr||window.devicePixelRatio||1,2);ee.width=ae,ee.height=ce,B.width=Math.max(1,Math.round(ae*ye)),B.height=Math.max(1,Math.round(ce*ye)),j(),F()},k=ne=>{let ae=se.getBoundingClientRect();re.x=ne.clientX-ae.left,re.y=ne.clientY-ae.top;let ce=re.inside;if(re.inside=re.x>=0&&re.y>=0&&re.x<=ae.width&&re.y<=ae.height,re.inside&&!ce){let ye=z.current;W.px=(re.x-ae.width/2)/Math.max(1,ae.height),W.py=ye.flip?1-re.y/Math.max(1,ae.height):re.y/Math.max(1,ae.height)}z.current.paused||F()},ue=ne=>{ne.pointerType!=="mouse"&&(re.inside=!1)},Pe=()=>{re.inside=!1},he=()=>{oe=0,F()},Fe=new ResizeObserver(H);Fe.observe(se);let Ue=new IntersectionObserver(ne=>{ge=ne.some(ae=>ae.isIntersecting),ge&&(oe=0,F())});Ue.observe(se),window.addEventListener("pointermove",k,{passive:!0}),window.addEventListener("pointerdown",k,{passive:!0}),window.addEventListener("pointerup",ue,{passive:!0}),window.addEventListener("pointercancel",ue,{passive:!0}),document.documentElement.addEventListener("pointerleave",Pe),document.addEventListener("visibilitychange",he),H();let Be=z.current.dpr;return I.current=()=>{let ne=z.current;if(ne.dpr!==Be){Be=ne.dpr,H();return}J||j(),F()},()=>{cancelAnimationFrame(J),I.current=null,Fe.disconnect(),Ue.disconnect(),window.removeEventListener("pointermove",k),window.removeEventListener("pointerdown",k),window.removeEventListener("pointerup",ue),window.removeEventListener("pointercancel",ue),document.documentElement.removeEventListener("pointerleave",Pe),document.removeEventListener("visibilitychange",he),C.deleteProgram(T.program),C.deleteBuffer(te),C.deleteVertexArray(h),B.isConnected||C.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,er.useEffect)(()=>{I.current?.()}),(0,qa.jsx)("div",{ref:p,className:`aurora-container${d?` ${d}`:""}`,style:f,children:(0,qa.jsx)("canvas",{ref:E,className:"aurora-canvas","aria-hidden":"true"})})},vd=I1;var z1={LightRays:V0,Lightning:G0,DotGrid:Q0,PrismaticBurst:od,Threads:sd,DarkVeil:md,Aurora:vd},Ho=null;function O1(e,t,n){Ho||(Ho=(0,yd.createRoot)(e)),Ho.render((0,gd.createElement)(z1[t],{key:t,...n,style:{width:"100%",height:"100%"}}))}function U1(){Ho&&Ho.render(null)}return Rd(B1);})();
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
