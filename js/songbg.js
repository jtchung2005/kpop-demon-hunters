var SongBG=(()=>{var e_=Object.create;var sl=Object.defineProperty;var t_=Object.getOwnPropertyDescriptor;var n_=Object.getOwnPropertyNames;var i_=Object.getPrototypeOf,r_=Object.prototype.hasOwnProperty;var Li=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},s_=(t,e)=>{for(var n in e)sl(t,n,{get:e[n],enumerable:!0})},$m=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of n_(e))!r_.call(t,r)&&r!==n&&sl(t,r,{get:()=>e[r],enumerable:!(i=t_(e,r))||i.enumerable});return t};var lt=(t,e,n)=>(n=t!=null?e_(i_(t)):{},$m(e||!t||!t.__esModule?sl(n,"default",{value:t,enumerable:!0}):n,t)),o_=t=>$m(sl({},"__esModule",{value:!0}),t);var o0=Li(ot=>{"use strict";var zo=Symbol.for("react.element"),a_=Symbol.for("react.portal"),l_=Symbol.for("react.fragment"),c_=Symbol.for("react.strict_mode"),u_=Symbol.for("react.profiler"),h_=Symbol.for("react.provider"),f_=Symbol.for("react.context"),d_=Symbol.for("react.forward_ref"),p_=Symbol.for("react.suspense"),m_=Symbol.for("react.memo"),g_=Symbol.for("react.lazy"),Zm=Symbol.iterator;function v_(t){return t===null||typeof t!="object"?null:(t=Zm&&t[Zm]||t["@@iterator"],typeof t=="function"?t:null)}var jm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Qm=Object.assign,e0={};function Rs(t,e,n){this.props=t,this.context=e,this.refs=e0,this.updater=n||jm}Rs.prototype.isReactComponent={};Rs.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Rs.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function t0(){}t0.prototype=Rs.prototype;function Wu(t,e,n){this.props=t,this.context=e,this.refs=e0,this.updater=n||jm}var Xu=Wu.prototype=new t0;Xu.constructor=Wu;Qm(Xu,Rs.prototype);Xu.isPureReactComponent=!0;var Km=Array.isArray,n0=Object.prototype.hasOwnProperty,qu={current:null},i0={key:!0,ref:!0,__self:!0,__source:!0};function r0(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)n0.call(e,i)&&!i0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:zo,type:t,key:s,ref:o,props:r,_owner:qu.current}}function x_(t,e){return{$$typeof:zo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Yu(t){return typeof t=="object"&&t!==null&&t.$$typeof===zo}function y_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Jm=/\/+/g;function Gu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?y_(""+t.key):e.toString(36)}function al(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case zo:case a_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Gu(o,0):i,Km(r)?(n="",t!=null&&(n=t.replace(Jm,"$&/")+"/"),al(r,e,n,"",function(c){return c})):r!=null&&(Yu(r)&&(r=x_(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Jm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Km(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Gu(s,a);o+=al(s,e,n,l,r)}else if(l=v_(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Gu(s,a++),o+=al(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ol(t,e,n){if(t==null)return t;var i=[],r=0;return al(t,i,"","",function(s){return e.call(n,s,r++)}),i}function __(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var hn={current:null},ll={transition:null},M_={ReactCurrentDispatcher:hn,ReactCurrentBatchConfig:ll,ReactCurrentOwner:qu};function s0(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:ol,forEach:function(t,e,n){ol(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ol(t,function(){e++}),e},toArray:function(t){return ol(t,function(e){return e})||[]},only:function(t){if(!Yu(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ot.Component=Rs;ot.Fragment=l_;ot.Profiler=u_;ot.PureComponent=Wu;ot.StrictMode=c_;ot.Suspense=p_;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=M_;ot.act=s0;ot.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Qm({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=qu.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)n0.call(e,l)&&!i0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:zo,type:t.type,key:r,ref:s,props:i,_owner:o}};ot.createContext=function(t){return t={$$typeof:f_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:h_,_context:t},t.Consumer=t};ot.createElement=r0;ot.createFactory=function(t){var e=r0.bind(null,t);return e.type=t,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(t){return{$$typeof:d_,render:t}};ot.isValidElement=Yu;ot.lazy=function(t){return{$$typeof:g_,_payload:{_status:-1,_result:t},_init:__}};ot.memo=function(t,e){return{$$typeof:m_,type:t,compare:e===void 0?null:e}};ot.startTransition=function(t){var e=ll.transition;ll.transition={};try{t()}finally{ll.transition=e}};ot.unstable_act=s0;ot.useCallback=function(t,e){return hn.current.useCallback(t,e)};ot.useContext=function(t){return hn.current.useContext(t)};ot.useDebugValue=function(){};ot.useDeferredValue=function(t){return hn.current.useDeferredValue(t)};ot.useEffect=function(t,e){return hn.current.useEffect(t,e)};ot.useId=function(){return hn.current.useId()};ot.useImperativeHandle=function(t,e,n){return hn.current.useImperativeHandle(t,e,n)};ot.useInsertionEffect=function(t,e){return hn.current.useInsertionEffect(t,e)};ot.useLayoutEffect=function(t,e){return hn.current.useLayoutEffect(t,e)};ot.useMemo=function(t,e){return hn.current.useMemo(t,e)};ot.useReducer=function(t,e,n){return hn.current.useReducer(t,e,n)};ot.useRef=function(t){return hn.current.useRef(t)};ot.useState=function(t){return hn.current.useState(t)};ot.useSyncExternalStore=function(t,e,n){return hn.current.useSyncExternalStore(t,e,n)};ot.useTransition=function(){return hn.current.useTransition()};ot.version="18.3.1"});var fn=Li((f3,a0)=>{"use strict";a0.exports=o0()});var v0=Li(Mt=>{"use strict";function Ju(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<cl(r,e))t[i]=e,t[n]=r,n=i;else break e}}function Jn(t){return t.length===0?null:t[0]}function hl(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var o=2*(i+1)-1,a=t[o],l=o+1,c=t[l];if(0>cl(a,n))l<r&&0>cl(c,a)?(t[i]=c,t[l]=n,i=l):(t[i]=a,t[o]=n,i=o);else if(l<r&&0>cl(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function cl(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(l0=performance,Mt.unstable_now=function(){return l0.now()}):($u=Date,c0=$u.now(),Mt.unstable_now=function(){return $u.now()-c0});var l0,$u,c0,vi=[],or=[],S_=1,kn=null,tn=3,fl=!1,qr=!1,Ho=!1,f0=typeof setTimeout=="function"?setTimeout:null,d0=typeof clearTimeout=="function"?clearTimeout:null,u0=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ju(t){for(var e=Jn(or);e!==null;){if(e.callback===null)hl(or);else if(e.startTime<=t)hl(or),e.sortIndex=e.expirationTime,Ju(vi,e);else break;e=Jn(or)}}function Qu(t){if(Ho=!1,ju(t),!qr)if(Jn(vi)!==null)qr=!0,th(eh);else{var e=Jn(or);e!==null&&nh(Qu,e.startTime-t)}}function eh(t,e){qr=!1,Ho&&(Ho=!1,d0(Go),Go=-1),fl=!0;var n=tn;try{for(ju(e),kn=Jn(vi);kn!==null&&(!(kn.expirationTime>e)||t&&!g0());){var i=kn.callback;if(typeof i=="function"){kn.callback=null,tn=kn.priorityLevel;var r=i(kn.expirationTime<=e);e=Mt.unstable_now(),typeof r=="function"?kn.callback=r:kn===Jn(vi)&&hl(vi),ju(e)}else hl(vi);kn=Jn(vi)}if(kn!==null)var s=!0;else{var o=Jn(or);o!==null&&nh(Qu,o.startTime-e),s=!1}return s}finally{kn=null,tn=n,fl=!1}}var dl=!1,ul=null,Go=-1,p0=5,m0=-1;function g0(){return!(Mt.unstable_now()-m0<p0)}function Zu(){if(ul!==null){var t=Mt.unstable_now();m0=t;var e=!0;try{e=ul(!0,t)}finally{e?Vo():(dl=!1,ul=null)}}else dl=!1}var Vo;typeof u0=="function"?Vo=function(){u0(Zu)}:typeof MessageChannel<"u"?(Ku=new MessageChannel,h0=Ku.port2,Ku.port1.onmessage=Zu,Vo=function(){h0.postMessage(null)}):Vo=function(){f0(Zu,0)};var Ku,h0;function th(t){ul=t,dl||(dl=!0,Vo())}function nh(t,e){Go=f0(function(){t(Mt.unstable_now())},e)}Mt.unstable_IdlePriority=5;Mt.unstable_ImmediatePriority=1;Mt.unstable_LowPriority=4;Mt.unstable_NormalPriority=3;Mt.unstable_Profiling=null;Mt.unstable_UserBlockingPriority=2;Mt.unstable_cancelCallback=function(t){t.callback=null};Mt.unstable_continueExecution=function(){qr||fl||(qr=!0,th(eh))};Mt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):p0=0<t?Math.floor(1e3/t):5};Mt.unstable_getCurrentPriorityLevel=function(){return tn};Mt.unstable_getFirstCallbackNode=function(){return Jn(vi)};Mt.unstable_next=function(t){switch(tn){case 1:case 2:case 3:var e=3;break;default:e=tn}var n=tn;tn=e;try{return t()}finally{tn=n}};Mt.unstable_pauseExecution=function(){};Mt.unstable_requestPaint=function(){};Mt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=tn;tn=t;try{return e()}finally{tn=n}};Mt.unstable_scheduleCallback=function(t,e,n){var i=Mt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:S_++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,Ju(or,t),Jn(vi)===null&&t===Jn(or)&&(Ho?(d0(Go),Go=-1):Ho=!0,nh(Qu,n-i))):(t.sortIndex=r,Ju(vi,t),qr||fl||(qr=!0,th(eh))),t};Mt.unstable_shouldYield=g0;Mt.unstable_wrapCallback=function(t){var e=tn;return function(){var n=tn;tn=e;try{return t.apply(this,arguments)}finally{tn=n}}}});var y0=Li((p3,x0)=>{"use strict";x0.exports=v0()});var wx=Li(In=>{"use strict";var w_=fn(),Cn=y0();function Ue(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Tg=new Set,ha={};function ss(t,e){Zs(t,e),Zs(t+"Capture",e)}function Zs(t,e){for(ha[t]=e,t=0;t<e.length;t++)Tg.add(e[t])}var ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Eh=Object.prototype.hasOwnProperty,b_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_0={},M0={};function E_(t){return Eh.call(M0,t)?!0:Eh.call(_0,t)?!1:b_.test(t)?M0[t]=!0:(_0[t]=!0,!1)}function T_(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function A_(t,e,n,i){if(e===null||typeof e>"u"||T_(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function mn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var jt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){jt[t]=new mn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];jt[e]=new mn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){jt[t]=new mn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){jt[t]=new mn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){jt[t]=new mn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){jt[t]=new mn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){jt[t]=new mn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){jt[t]=new mn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){jt[t]=new mn(t,5,!1,t.toLowerCase(),null,!1,!1)});var xf=/[\-:]([a-z])/g;function yf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(xf,yf);jt[e]=new mn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(xf,yf);jt[e]=new mn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(xf,yf);jt[e]=new mn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){jt[t]=new mn(t,1,!1,t.toLowerCase(),null,!1,!1)});jt.xlinkHref=new mn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){jt[t]=new mn(t,1,!1,t.toLowerCase(),null,!0,!0)});function _f(t,e,n,i){var r=jt.hasOwnProperty(e)?jt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(A_(e,n,r,i)&&(n=null),i||r===null?E_(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Hi=w_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,pl=Symbol.for("react.element"),Is=Symbol.for("react.portal"),Ls=Symbol.for("react.fragment"),Mf=Symbol.for("react.strict_mode"),Th=Symbol.for("react.profiler"),Ag=Symbol.for("react.provider"),Rg=Symbol.for("react.context"),Sf=Symbol.for("react.forward_ref"),Ah=Symbol.for("react.suspense"),Rh=Symbol.for("react.suspense_list"),wf=Symbol.for("react.memo"),lr=Symbol.for("react.lazy"),Cg=Symbol.for("react.offscreen"),S0=Symbol.iterator;function Wo(t){return t===null||typeof t!="object"?null:(t=S0&&t[S0]||t["@@iterator"],typeof t=="function"?t:null)}var It=Object.assign,ih;function jo(t){if(ih===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ih=e&&e[1]||""}return`
`+ih+t}var rh=!1;function sh(t,e){if(!t||rh)return"";rh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{rh=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?jo(t):""}function R_(t){switch(t.tag){case 5:return jo(t.type);case 16:return jo("Lazy");case 13:return jo("Suspense");case 19:return jo("SuspenseList");case 0:case 2:case 15:return t=sh(t.type,!1),t;case 11:return t=sh(t.type.render,!1),t;case 1:return t=sh(t.type,!0),t;default:return""}}function Ch(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ls:return"Fragment";case Is:return"Portal";case Th:return"Profiler";case Mf:return"StrictMode";case Ah:return"Suspense";case Rh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Rg:return(t.displayName||"Context")+".Consumer";case Ag:return(t._context.displayName||"Context")+".Provider";case Sf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case wf:return e=t.displayName||null,e!==null?e:Ch(t.type)||"Memo";case lr:e=t._payload,t=t._init;try{return Ch(t(e))}catch{}}return null}function C_(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ch(e);case 8:return e===Mf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Sr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function P_(t){var e=Pg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ml(t){t._valueTracker||(t._valueTracker=P_(t))}function Ig(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Pg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Gl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ph(t,e){var n=e.checked;return It({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function w0(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Sr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Lg(t,e){e=e.checked,e!=null&&_f(t,"checked",e,!1)}function Ih(t,e){Lg(t,e);var n=Sr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Lh(t,e.type,n):e.hasOwnProperty("defaultValue")&&Lh(t,e.type,Sr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function b0(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Lh(t,e,n){(e!=="number"||Gl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Qo=Array.isArray;function Gs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Sr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Dh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ue(91));return It({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function E0(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Ue(92));if(Qo(n)){if(1<n.length)throw Error(Ue(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Sr(n)}}function Dg(t,e){var n=Sr(e.value),i=Sr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function T0(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Ug(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Uh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Ug(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var gl,Fg=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(gl=gl||document.createElement("div"),gl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=gl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function fa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var na={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I_=["Webkit","ms","Moz","O"];Object.keys(na).forEach(function(t){I_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),na[e]=na[t]})});function Ng(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||na.hasOwnProperty(t)&&na[t]?(""+e).trim():e+"px"}function Og(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Ng(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var L_=It({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Fh(t,e){if(e){if(L_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ue(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ue(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ue(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ue(62))}}function Nh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Oh=null;function bf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var kh=null,Ws=null,Xs=null;function A0(t){if(t=Pa(t)){if(typeof kh!="function")throw Error(Ue(280));var e=t.stateNode;e&&(e=vc(e),kh(t.stateNode,t.type,e))}}function kg(t){Ws?Xs?Xs.push(t):Xs=[t]:Ws=t}function Bg(){if(Ws){var t=Ws,e=Xs;if(Xs=Ws=null,A0(t),e)for(t=0;t<e.length;t++)A0(e[t])}}function zg(t,e){return t(e)}function Vg(){}var oh=!1;function Hg(t,e,n){if(oh)return t(e,n);oh=!0;try{return zg(t,e,n)}finally{oh=!1,(Ws!==null||Xs!==null)&&(Vg(),Bg())}}function da(t,e){var n=t.stateNode;if(n===null)return null;var i=vc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Ue(231,e,typeof n));return n}var Bh=!1;if(ki)try{Cs={},Object.defineProperty(Cs,"passive",{get:function(){Bh=!0}}),window.addEventListener("test",Cs,Cs),window.removeEventListener("test",Cs,Cs)}catch{Bh=!1}var Cs;function D_(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var ia=!1,Wl=null,Xl=!1,zh=null,U_={onError:function(t){ia=!0,Wl=t}};function F_(t,e,n,i,r,s,o,a,l){ia=!1,Wl=null,D_.apply(U_,arguments)}function N_(t,e,n,i,r,s,o,a,l){if(F_.apply(this,arguments),ia){if(ia){var c=Wl;ia=!1,Wl=null}else throw Error(Ue(198));Xl||(Xl=!0,zh=c)}}function os(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Gg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function R0(t){if(os(t)!==t)throw Error(Ue(188))}function O_(t){var e=t.alternate;if(!e){if(e=os(t),e===null)throw Error(Ue(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return R0(r),t;if(s===i)return R0(r),e;s=s.sibling}throw Error(Ue(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Ue(189))}}if(n.alternate!==i)throw Error(Ue(190))}if(n.tag!==3)throw Error(Ue(188));return n.stateNode.current===n?t:e}function Wg(t){return t=O_(t),t!==null?Xg(t):null}function Xg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Xg(t);if(e!==null)return e;t=t.sibling}return null}var qg=Cn.unstable_scheduleCallback,C0=Cn.unstable_cancelCallback,k_=Cn.unstable_shouldYield,B_=Cn.unstable_requestPaint,Nt=Cn.unstable_now,z_=Cn.unstable_getCurrentPriorityLevel,Ef=Cn.unstable_ImmediatePriority,Yg=Cn.unstable_UserBlockingPriority,ql=Cn.unstable_NormalPriority,V_=Cn.unstable_LowPriority,$g=Cn.unstable_IdlePriority,dc=null,Mi=null;function H_(t){if(Mi&&typeof Mi.onCommitFiberRoot=="function")try{Mi.onCommitFiberRoot(dc,t,void 0,(t.current.flags&128)===128)}catch{}}var ni=Math.clz32?Math.clz32:X_,G_=Math.log,W_=Math.LN2;function X_(t){return t>>>=0,t===0?32:31-(G_(t)/W_|0)|0}var vl=64,xl=4194304;function ea(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Yl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=ea(a):(s&=o,s!==0&&(i=ea(s)))}else o=n&~r,o!==0?i=ea(o):s!==0&&(i=ea(s));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ni(e),r=1<<n,i|=t[n],e&=~r;return i}function q_(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Y_(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ni(s),a=1<<o,l=r[o];l===-1?((a&n)===0||(a&i)!==0)&&(r[o]=q_(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Vh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Zg(){var t=vl;return vl<<=1,(vl&4194240)===0&&(vl=64),t}function ah(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ra(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ni(e),t[e]=n}function $_(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ni(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Tf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ni(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var gt=0;function Kg(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Jg,Af,jg,Qg,ev,Hh=!1,yl=[],pr=null,mr=null,gr=null,pa=new Map,ma=new Map,ur=[],Z_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function P0(t,e){switch(t){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":pa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ma.delete(e.pointerId)}}function Xo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Pa(e),e!==null&&Af(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function K_(t,e,n,i,r){switch(e){case"focusin":return pr=Xo(pr,t,e,n,i,r),!0;case"dragenter":return mr=Xo(mr,t,e,n,i,r),!0;case"mouseover":return gr=Xo(gr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return pa.set(s,Xo(pa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ma.set(s,Xo(ma.get(s)||null,t,e,n,i,r)),!0}return!1}function tv(t){var e=Zr(t.target);if(e!==null){var n=os(e);if(n!==null){if(e=n.tag,e===13){if(e=Gg(n),e!==null){t.blockedOn=e,ev(t.priority,function(){jg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Dl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Gh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Oh=i,n.target.dispatchEvent(i),Oh=null}else return e=Pa(n),e!==null&&Af(e),t.blockedOn=n,!1;e.shift()}return!0}function I0(t,e,n){Dl(t)&&n.delete(e)}function J_(){Hh=!1,pr!==null&&Dl(pr)&&(pr=null),mr!==null&&Dl(mr)&&(mr=null),gr!==null&&Dl(gr)&&(gr=null),pa.forEach(I0),ma.forEach(I0)}function qo(t,e){t.blockedOn===e&&(t.blockedOn=null,Hh||(Hh=!0,Cn.unstable_scheduleCallback(Cn.unstable_NormalPriority,J_)))}function ga(t){function e(r){return qo(r,t)}if(0<yl.length){qo(yl[0],t);for(var n=1;n<yl.length;n++){var i=yl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(pr!==null&&qo(pr,t),mr!==null&&qo(mr,t),gr!==null&&qo(gr,t),pa.forEach(e),ma.forEach(e),n=0;n<ur.length;n++)i=ur[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ur.length&&(n=ur[0],n.blockedOn===null);)tv(n),n.blockedOn===null&&ur.shift()}var qs=Hi.ReactCurrentBatchConfig,$l=!0;function j_(t,e,n,i){var r=gt,s=qs.transition;qs.transition=null;try{gt=1,Rf(t,e,n,i)}finally{gt=r,qs.transition=s}}function Q_(t,e,n,i){var r=gt,s=qs.transition;qs.transition=null;try{gt=4,Rf(t,e,n,i)}finally{gt=r,qs.transition=s}}function Rf(t,e,n,i){if($l){var r=Gh(t,e,n,i);if(r===null)ph(t,e,i,Zl,n),P0(t,i);else if(K_(r,t,e,n,i))i.stopPropagation();else if(P0(t,i),e&4&&-1<Z_.indexOf(t)){for(;r!==null;){var s=Pa(r);if(s!==null&&Jg(s),s=Gh(t,e,n,i),s===null&&ph(t,e,i,Zl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else ph(t,e,i,null,n)}}var Zl=null;function Gh(t,e,n,i){if(Zl=null,t=bf(i),t=Zr(t),t!==null)if(e=os(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Gg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Zl=t,null}function nv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(z_()){case Ef:return 1;case Yg:return 4;case ql:case V_:return 16;case $g:return 536870912;default:return 16}default:return 16}}var fr=null,Cf=null,Ul=null;function iv(){if(Ul)return Ul;var t,e=Cf,n=e.length,i,r="value"in fr?fr.value:fr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Ul=r.slice(t,1<i?1-i:void 0)}function Fl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function _l(){return!0}function L0(){return!1}function Pn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?_l:L0,this.isPropagationStopped=L0,this}return It(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=_l)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=_l)},persist:function(){},isPersistent:_l}),e}var no={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pf=Pn(no),Ca=It({},no,{view:0,detail:0}),eM=Pn(Ca),lh,ch,Yo,pc=It({},Ca,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:If,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Yo&&(Yo&&t.type==="mousemove"?(lh=t.screenX-Yo.screenX,ch=t.screenY-Yo.screenY):ch=lh=0,Yo=t),lh)},movementY:function(t){return"movementY"in t?t.movementY:ch}}),D0=Pn(pc),tM=It({},pc,{dataTransfer:0}),nM=Pn(tM),iM=It({},Ca,{relatedTarget:0}),uh=Pn(iM),rM=It({},no,{animationName:0,elapsedTime:0,pseudoElement:0}),sM=Pn(rM),oM=It({},no,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),aM=Pn(oM),lM=It({},no,{data:0}),U0=Pn(lM),cM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},uM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=hM[t])?!!e[t]:!1}function If(){return fM}var dM=It({},Ca,{key:function(t){if(t.key){var e=cM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?uM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:If,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),pM=Pn(dM),mM=It({},pc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),F0=Pn(mM),gM=It({},Ca,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:If}),vM=Pn(gM),xM=It({},no,{propertyName:0,elapsedTime:0,pseudoElement:0}),yM=Pn(xM),_M=It({},pc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),MM=Pn(_M),SM=[9,13,27,32],Lf=ki&&"CompositionEvent"in window,ra=null;ki&&"documentMode"in document&&(ra=document.documentMode);var wM=ki&&"TextEvent"in window&&!ra,rv=ki&&(!Lf||ra&&8<ra&&11>=ra),N0=" ",O0=!1;function sv(t,e){switch(t){case"keyup":return SM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ov(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ds=!1;function bM(t,e){switch(t){case"compositionend":return ov(e);case"keypress":return e.which!==32?null:(O0=!0,N0);case"textInput":return t=e.data,t===N0&&O0?null:t;default:return null}}function EM(t,e){if(Ds)return t==="compositionend"||!Lf&&sv(t,e)?(t=iv(),Ul=Cf=fr=null,Ds=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return rv&&e.locale!=="ko"?null:e.data;default:return null}}var TM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function k0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!TM[t.type]:e==="textarea"}function av(t,e,n,i){kg(i),e=Kl(e,"onChange"),0<e.length&&(n=new Pf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var sa=null,va=null;function AM(t){xv(t,0)}function mc(t){var e=Ns(t);if(Ig(e))return t}function RM(t,e){if(t==="change")return e}var lv=!1;ki&&(ki?(Sl="oninput"in document,Sl||(hh=document.createElement("div"),hh.setAttribute("oninput","return;"),Sl=typeof hh.oninput=="function"),Ml=Sl):Ml=!1,lv=Ml&&(!document.documentMode||9<document.documentMode));var Ml,Sl,hh;function B0(){sa&&(sa.detachEvent("onpropertychange",cv),va=sa=null)}function cv(t){if(t.propertyName==="value"&&mc(va)){var e=[];av(e,va,t,bf(t)),Hg(AM,e)}}function CM(t,e,n){t==="focusin"?(B0(),sa=e,va=n,sa.attachEvent("onpropertychange",cv)):t==="focusout"&&B0()}function PM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return mc(va)}function IM(t,e){if(t==="click")return mc(e)}function LM(t,e){if(t==="input"||t==="change")return mc(e)}function DM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ri=typeof Object.is=="function"?Object.is:DM;function xa(t,e){if(ri(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Eh.call(e,r)||!ri(t[r],e[r]))return!1}return!0}function z0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function V0(t,e){var n=z0(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=z0(n)}}function uv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?uv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function hv(){for(var t=window,e=Gl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Gl(t.document)}return e}function Df(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function UM(t){var e=hv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&uv(n.ownerDocument.documentElement,n)){if(i!==null&&Df(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=V0(n,s);var o=V0(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var FM=ki&&"documentMode"in document&&11>=document.documentMode,Us=null,Wh=null,oa=null,Xh=!1;function H0(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xh||Us==null||Us!==Gl(i)||(i=Us,"selectionStart"in i&&Df(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),oa&&xa(oa,i)||(oa=i,i=Kl(Wh,"onSelect"),0<i.length&&(e=new Pf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Us)))}function wl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Fs={animationend:wl("Animation","AnimationEnd"),animationiteration:wl("Animation","AnimationIteration"),animationstart:wl("Animation","AnimationStart"),transitionend:wl("Transition","TransitionEnd")},fh={},fv={};ki&&(fv=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function gc(t){if(fh[t])return fh[t];if(!Fs[t])return t;var e=Fs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in fv)return fh[t]=e[n];return t}var dv=gc("animationend"),pv=gc("animationiteration"),mv=gc("animationstart"),gv=gc("transitionend"),vv=new Map,G0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function br(t,e){vv.set(t,e),ss(e,[t])}for(bl=0;bl<G0.length;bl++)El=G0[bl],W0=El.toLowerCase(),X0=El[0].toUpperCase()+El.slice(1),br(W0,"on"+X0);var El,W0,X0,bl;br(dv,"onAnimationEnd");br(pv,"onAnimationIteration");br(mv,"onAnimationStart");br("dblclick","onDoubleClick");br("focusin","onFocus");br("focusout","onBlur");br(gv,"onTransitionEnd");Zs("onMouseEnter",["mouseout","mouseover"]);Zs("onMouseLeave",["mouseout","mouseover"]);Zs("onPointerEnter",["pointerout","pointerover"]);Zs("onPointerLeave",["pointerout","pointerover"]);ss("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ss("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ss("onBeforeInput",["compositionend","keypress","textInput","paste"]);ss("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ss("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ss("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),NM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ta));function q0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,N_(i,e,void 0,t),t.currentTarget=null}function xv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;q0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;q0(r,a,c),s=l}}}if(Xl)throw t=zh,Xl=!1,zh=null,t}function bt(t,e){var n=e[Kh];n===void 0&&(n=e[Kh]=new Set);var i=t+"__bubble";n.has(i)||(yv(e,t,2,!1),n.add(i))}function dh(t,e,n){var i=0;e&&(i|=4),yv(n,t,i,e)}var Tl="_reactListening"+Math.random().toString(36).slice(2);function ya(t){if(!t[Tl]){t[Tl]=!0,Tg.forEach(function(n){n!=="selectionchange"&&(NM.has(n)||dh(n,!1,t),dh(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Tl]||(e[Tl]=!0,dh("selectionchange",!1,e))}}function yv(t,e,n,i){switch(nv(e)){case 1:var r=j_;break;case 4:r=Q_;break;default:r=Rf}n=r.bind(null,e,n,t),r=void 0,!Bh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function ph(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Zr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Hg(function(){var c=s,h=bf(n),d=[];e:{var f=vv.get(t);if(f!==void 0){var p=Pf,v=t;switch(t){case"keypress":if(Fl(n)===0)break e;case"keydown":case"keyup":p=pM;break;case"focusin":v="focus",p=uh;break;case"focusout":v="blur",p=uh;break;case"beforeblur":case"afterblur":p=uh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=D0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=nM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=vM;break;case dv:case pv:case mv:p=sM;break;case gv:p=yM;break;case"scroll":p=eM;break;case"wheel":p=MM;break;case"copy":case"cut":case"paste":p=aM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=F0}var S=(e&4)!==0,m=!S&&t==="scroll",u=S?f!==null?f+"Capture":null:f;S=[];for(var _=c,y;_!==null;){y=_;var w=y.stateNode;if(y.tag===5&&w!==null&&(y=w,u!==null&&(w=da(_,u),w!=null&&S.push(_a(_,w,y)))),m)break;_=_.return}0<S.length&&(f=new p(f,v,null,n,h),d.push({event:f,listeners:S}))}}if((e&7)===0){e:{if(f=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",f&&n!==Oh&&(v=n.relatedTarget||n.fromElement)&&(Zr(v)||v[Bi]))break e;if((p||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=c,v=v?Zr(v):null,v!==null&&(m=os(v),v!==m||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=c),p!==v)){if(S=D0,w="onMouseLeave",u="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(S=F0,w="onPointerLeave",u="onPointerEnter",_="pointer"),m=p==null?f:Ns(p),y=v==null?f:Ns(v),f=new S(w,_+"leave",p,n,h),f.target=m,f.relatedTarget=y,w=null,Zr(h)===c&&(S=new S(u,_+"enter",v,n,h),S.target=y,S.relatedTarget=m,w=S),m=w,p&&v)t:{for(S=p,u=v,_=0,y=S;y;y=Ps(y))_++;for(y=0,w=u;w;w=Ps(w))y++;for(;0<_-y;)S=Ps(S),_--;for(;0<y-_;)u=Ps(u),y--;for(;_--;){if(S===u||u!==null&&S===u.alternate)break t;S=Ps(S),u=Ps(u)}S=null}else S=null;p!==null&&Y0(d,f,p,S,!1),v!==null&&m!==null&&Y0(d,m,v,S,!0)}}e:{if(f=c?Ns(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var H=RM;else if(k0(f))if(lv)H=LM;else{H=PM;var U=CM}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(H=IM);if(H&&(H=H(t,c))){av(d,H,n,h);break e}U&&U(t,f,c),t==="focusout"&&(U=f._wrapperState)&&U.controlled&&f.type==="number"&&Lh(f,"number",f.value)}switch(U=c?Ns(c):window,t){case"focusin":(k0(U)||U.contentEditable==="true")&&(Us=U,Wh=c,oa=null);break;case"focusout":oa=Wh=Us=null;break;case"mousedown":Xh=!0;break;case"contextmenu":case"mouseup":case"dragend":Xh=!1,H0(d,n,h);break;case"selectionchange":if(FM)break;case"keydown":case"keyup":H0(d,n,h)}var F;if(Lf)e:{switch(t){case"compositionstart":var k="onCompositionStart";break e;case"compositionend":k="onCompositionEnd";break e;case"compositionupdate":k="onCompositionUpdate";break e}k=void 0}else Ds?sv(t,n)&&(k="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(k="onCompositionStart");k&&(rv&&n.locale!=="ko"&&(Ds||k!=="onCompositionStart"?k==="onCompositionEnd"&&Ds&&(F=iv()):(fr=h,Cf="value"in fr?fr.value:fr.textContent,Ds=!0)),U=Kl(c,k),0<U.length&&(k=new U0(k,t,null,n,h),d.push({event:k,listeners:U}),F?k.data=F:(F=ov(n),F!==null&&(k.data=F)))),(F=wM?bM(t,n):EM(t,n))&&(c=Kl(c,"onBeforeInput"),0<c.length&&(h=new U0("onBeforeInput","beforeinput",null,n,h),d.push({event:h,listeners:c}),h.data=F))}xv(d,e)})}function _a(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Kl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=da(t,n),s!=null&&i.unshift(_a(t,s,r)),s=da(t,e),s!=null&&i.push(_a(t,s,r))),t=t.return}return i}function Ps(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Y0(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=da(n,s),l!=null&&o.unshift(_a(n,l,a))):r||(l=da(n,s),l!=null&&o.push(_a(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var OM=/\r\n?/g,kM=/\u0000|\uFFFD/g;function $0(t){return(typeof t=="string"?t:""+t).replace(OM,`
`).replace(kM,"")}function Al(t,e,n){if(e=$0(e),$0(t)!==e&&n)throw Error(Ue(425))}function Jl(){}var qh=null,Yh=null;function $h(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zh=typeof setTimeout=="function"?setTimeout:void 0,BM=typeof clearTimeout=="function"?clearTimeout:void 0,Z0=typeof Promise=="function"?Promise:void 0,zM=typeof queueMicrotask=="function"?queueMicrotask:typeof Z0<"u"?function(t){return Z0.resolve(null).then(t).catch(VM)}:Zh;function VM(t){setTimeout(function(){throw t})}function mh(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ga(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ga(e)}function vr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function K0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var io=Math.random().toString(36).slice(2),_i="__reactFiber$"+io,Ma="__reactProps$"+io,Bi="__reactContainer$"+io,Kh="__reactEvents$"+io,HM="__reactListeners$"+io,GM="__reactHandles$"+io;function Zr(t){var e=t[_i];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Bi]||n[_i]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=K0(t);t!==null;){if(n=t[_i])return n;t=K0(t)}return e}t=n,n=t.parentNode}return null}function Pa(t){return t=t[_i]||t[Bi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ns(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Ue(33))}function vc(t){return t[Ma]||null}var Jh=[],Os=-1;function Er(t){return{current:t}}function Et(t){0>Os||(t.current=Jh[Os],Jh[Os]=null,Os--)}function St(t,e){Os++,Jh[Os]=t.current,t.current=e}var wr={},on=Er(wr),_n=Er(!1),es=wr;function Ks(t,e){var n=t.type.contextTypes;if(!n)return wr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Mn(t){return t=t.childContextTypes,t!=null}function jl(){Et(_n),Et(on)}function J0(t,e,n){if(on.current!==wr)throw Error(Ue(168));St(on,e),St(_n,n)}function _v(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ue(108,C_(t)||"Unknown",r));return It({},n,i)}function Ql(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||wr,es=on.current,St(on,t),St(_n,_n.current),!0}function j0(t,e,n){var i=t.stateNode;if(!i)throw Error(Ue(169));n?(t=_v(t,e,es),i.__reactInternalMemoizedMergedChildContext=t,Et(_n),Et(on),St(on,t)):Et(_n),St(_n,n)}var Ui=null,xc=!1,gh=!1;function Mv(t){Ui===null?Ui=[t]:Ui.push(t)}function WM(t){xc=!0,Mv(t)}function Tr(){if(!gh&&Ui!==null){gh=!0;var t=0,e=gt;try{var n=Ui;for(gt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ui=null,xc=!1}catch(r){throw Ui!==null&&(Ui=Ui.slice(t+1)),qg(Ef,Tr),r}finally{gt=e,gh=!1}}return null}var ks=[],Bs=0,ec=null,tc=0,Bn=[],zn=0,ts=null,Fi=1,Ni="";function Yr(t,e){ks[Bs++]=tc,ks[Bs++]=ec,ec=t,tc=e}function Sv(t,e,n){Bn[zn++]=Fi,Bn[zn++]=Ni,Bn[zn++]=ts,ts=t;var i=Fi;t=Ni;var r=32-ni(i)-1;i&=~(1<<r),n+=1;var s=32-ni(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Fi=1<<32-ni(e)+r|n<<r|i,Ni=s+t}else Fi=1<<s|n<<r|i,Ni=t}function Uf(t){t.return!==null&&(Yr(t,1),Sv(t,1,0))}function Ff(t){for(;t===ec;)ec=ks[--Bs],ks[Bs]=null,tc=ks[--Bs],ks[Bs]=null;for(;t===ts;)ts=Bn[--zn],Bn[zn]=null,Ni=Bn[--zn],Bn[zn]=null,Fi=Bn[--zn],Bn[zn]=null}var Rn=null,An=null,At=!1,ti=null;function wv(t,e){var n=Vn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Q0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Rn=t,An=vr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Rn=t,An=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ts!==null?{id:Fi,overflow:Ni}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Vn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Rn=t,An=null,!0):!1;default:return!1}}function jh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Qh(t){if(At){var e=An;if(e){var n=e;if(!Q0(t,e)){if(jh(t))throw Error(Ue(418));e=vr(n.nextSibling);var i=Rn;e&&Q0(t,e)?wv(i,n):(t.flags=t.flags&-4097|2,At=!1,Rn=t)}}else{if(jh(t))throw Error(Ue(418));t.flags=t.flags&-4097|2,At=!1,Rn=t}}}function eg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Rn=t}function Rl(t){if(t!==Rn)return!1;if(!At)return eg(t),At=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!$h(t.type,t.memoizedProps)),e&&(e=An)){if(jh(t))throw bv(),Error(Ue(418));for(;e;)wv(t,e),e=vr(e.nextSibling)}if(eg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Ue(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){An=vr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}An=null}}else An=Rn?vr(t.stateNode.nextSibling):null;return!0}function bv(){for(var t=An;t;)t=vr(t.nextSibling)}function Js(){An=Rn=null,At=!1}function Nf(t){ti===null?ti=[t]:ti.push(t)}var XM=Hi.ReactCurrentBatchConfig;function $o(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Ue(309));var i=n.stateNode}if(!i)throw Error(Ue(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Ue(284));if(!n._owner)throw Error(Ue(290,t))}return t}function Cl(t,e){throw t=Object.prototype.toString.call(e),Error(Ue(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function tg(t){var e=t._init;return e(t._payload)}function Ev(t){function e(u,_){if(t){var y=u.deletions;y===null?(u.deletions=[_],u.flags|=16):y.push(_)}}function n(u,_){if(!t)return null;for(;_!==null;)e(u,_),_=_.sibling;return null}function i(u,_){for(u=new Map;_!==null;)_.key!==null?u.set(_.key,_):u.set(_.index,_),_=_.sibling;return u}function r(u,_){return u=Mr(u,_),u.index=0,u.sibling=null,u}function s(u,_,y){return u.index=y,t?(y=u.alternate,y!==null?(y=y.index,y<_?(u.flags|=2,_):y):(u.flags|=2,_)):(u.flags|=1048576,_)}function o(u){return t&&u.alternate===null&&(u.flags|=2),u}function a(u,_,y,w){return _===null||_.tag!==6?(_=wh(y,u.mode,w),_.return=u,_):(_=r(_,y),_.return=u,_)}function l(u,_,y,w){var H=y.type;return H===Ls?h(u,_,y.props.children,w,y.key):_!==null&&(_.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===lr&&tg(H)===_.type)?(w=r(_,y.props),w.ref=$o(u,_,y),w.return=u,w):(w=Hl(y.type,y.key,y.props,null,u.mode,w),w.ref=$o(u,_,y),w.return=u,w)}function c(u,_,y,w){return _===null||_.tag!==4||_.stateNode.containerInfo!==y.containerInfo||_.stateNode.implementation!==y.implementation?(_=bh(y,u.mode,w),_.return=u,_):(_=r(_,y.children||[]),_.return=u,_)}function h(u,_,y,w,H){return _===null||_.tag!==7?(_=Qr(y,u.mode,w,H),_.return=u,_):(_=r(_,y),_.return=u,_)}function d(u,_,y){if(typeof _=="string"&&_!==""||typeof _=="number")return _=wh(""+_,u.mode,y),_.return=u,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case pl:return y=Hl(_.type,_.key,_.props,null,u.mode,y),y.ref=$o(u,null,_),y.return=u,y;case Is:return _=bh(_,u.mode,y),_.return=u,_;case lr:var w=_._init;return d(u,w(_._payload),y)}if(Qo(_)||Wo(_))return _=Qr(_,u.mode,y,null),_.return=u,_;Cl(u,_)}return null}function f(u,_,y,w){var H=_!==null?_.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return H!==null?null:a(u,_,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case pl:return y.key===H?l(u,_,y,w):null;case Is:return y.key===H?c(u,_,y,w):null;case lr:return H=y._init,f(u,_,H(y._payload),w)}if(Qo(y)||Wo(y))return H!==null?null:h(u,_,y,w,null);Cl(u,y)}return null}function p(u,_,y,w,H){if(typeof w=="string"&&w!==""||typeof w=="number")return u=u.get(y)||null,a(_,u,""+w,H);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case pl:return u=u.get(w.key===null?y:w.key)||null,l(_,u,w,H);case Is:return u=u.get(w.key===null?y:w.key)||null,c(_,u,w,H);case lr:var U=w._init;return p(u,_,y,U(w._payload),H)}if(Qo(w)||Wo(w))return u=u.get(y)||null,h(_,u,w,H,null);Cl(_,w)}return null}function v(u,_,y,w){for(var H=null,U=null,F=_,k=_=0,A=null;F!==null&&k<y.length;k++){F.index>k?(A=F,F=null):A=F.sibling;var b=f(u,F,y[k],w);if(b===null){F===null&&(F=A);break}t&&F&&b.alternate===null&&e(u,F),_=s(b,_,k),U===null?H=b:U.sibling=b,U=b,F=A}if(k===y.length)return n(u,F),At&&Yr(u,k),H;if(F===null){for(;k<y.length;k++)F=d(u,y[k],w),F!==null&&(_=s(F,_,k),U===null?H=F:U.sibling=F,U=F);return At&&Yr(u,k),H}for(F=i(u,F);k<y.length;k++)A=p(F,u,k,y[k],w),A!==null&&(t&&A.alternate!==null&&F.delete(A.key===null?k:A.key),_=s(A,_,k),U===null?H=A:U.sibling=A,U=A);return t&&F.forEach(function(R){return e(u,R)}),At&&Yr(u,k),H}function S(u,_,y,w){var H=Wo(y);if(typeof H!="function")throw Error(Ue(150));if(y=H.call(y),y==null)throw Error(Ue(151));for(var U=H=null,F=_,k=_=0,A=null,b=y.next();F!==null&&!b.done;k++,b=y.next()){F.index>k?(A=F,F=null):A=F.sibling;var R=f(u,F,b.value,w);if(R===null){F===null&&(F=A);break}t&&F&&R.alternate===null&&e(u,F),_=s(R,_,k),U===null?H=R:U.sibling=R,U=R,F=A}if(b.done)return n(u,F),At&&Yr(u,k),H;if(F===null){for(;!b.done;k++,b=y.next())b=d(u,b.value,w),b!==null&&(_=s(b,_,k),U===null?H=b:U.sibling=b,U=b);return At&&Yr(u,k),H}for(F=i(u,F);!b.done;k++,b=y.next())b=p(F,u,k,b.value,w),b!==null&&(t&&b.alternate!==null&&F.delete(b.key===null?k:b.key),_=s(b,_,k),U===null?H=b:U.sibling=b,U=b);return t&&F.forEach(function(g){return e(u,g)}),At&&Yr(u,k),H}function m(u,_,y,w){if(typeof y=="object"&&y!==null&&y.type===Ls&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case pl:e:{for(var H=y.key,U=_;U!==null;){if(U.key===H){if(H=y.type,H===Ls){if(U.tag===7){n(u,U.sibling),_=r(U,y.props.children),_.return=u,u=_;break e}}else if(U.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===lr&&tg(H)===U.type){n(u,U.sibling),_=r(U,y.props),_.ref=$o(u,U,y),_.return=u,u=_;break e}n(u,U);break}else e(u,U);U=U.sibling}y.type===Ls?(_=Qr(y.props.children,u.mode,w,y.key),_.return=u,u=_):(w=Hl(y.type,y.key,y.props,null,u.mode,w),w.ref=$o(u,_,y),w.return=u,u=w)}return o(u);case Is:e:{for(U=y.key;_!==null;){if(_.key===U)if(_.tag===4&&_.stateNode.containerInfo===y.containerInfo&&_.stateNode.implementation===y.implementation){n(u,_.sibling),_=r(_,y.children||[]),_.return=u,u=_;break e}else{n(u,_);break}else e(u,_);_=_.sibling}_=bh(y,u.mode,w),_.return=u,u=_}return o(u);case lr:return U=y._init,m(u,_,U(y._payload),w)}if(Qo(y))return v(u,_,y,w);if(Wo(y))return S(u,_,y,w);Cl(u,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,_!==null&&_.tag===6?(n(u,_.sibling),_=r(_,y),_.return=u,u=_):(n(u,_),_=wh(y,u.mode,w),_.return=u,u=_),o(u)):n(u,_)}return m}var js=Ev(!0),Tv=Ev(!1),nc=Er(null),ic=null,zs=null,Of=null;function kf(){Of=zs=ic=null}function Bf(t){var e=nc.current;Et(nc),t._currentValue=e}function ef(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ys(t,e){ic=t,Of=zs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(yn=!0),t.firstContext=null)}function Gn(t){var e=t._currentValue;if(Of!==t)if(t={context:t,memoizedValue:e,next:null},zs===null){if(ic===null)throw Error(Ue(308));zs=t,ic.dependencies={lanes:0,firstContext:t}}else zs=zs.next=t;return e}var Kr=null;function zf(t){Kr===null?Kr=[t]:Kr.push(t)}function Av(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,zf(e)):(n.next=r.next,r.next=n),e.interleaved=n,zi(t,i)}function zi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var cr=!1;function Vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Rv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Oi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function xr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(ft&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,zi(t,n)}return r=i.interleaved,r===null?(e.next=e,zf(i)):(e.next=r.next,r.next=e),i.interleaved=e,zi(t,n)}function Nl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Tf(t,n)}}function ng(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function rc(t,e,n,i){var r=t.updateQueue;cr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,h=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){h!==null&&(h=h.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,S=a;switch(f=e,p=n,S.tag){case 1:if(v=S.payload,typeof v=="function"){d=v.call(p,d,f);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,f=typeof v=="function"?v.call(p,d,f):v,f==null)break e;d=It({},d,f);break e;case 2:cr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=p,l=d):h=h.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(h===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);is|=o,t.lanes=o,t.memoizedState=d}}function ig(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Ue(191,r));r.call(i)}}}var Ia={},Si=Er(Ia),Sa=Er(Ia),wa=Er(Ia);function Jr(t){if(t===Ia)throw Error(Ue(174));return t}function Hf(t,e){switch(St(wa,e),St(Sa,t),St(Si,Ia),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Uh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Uh(e,t)}Et(Si),St(Si,e)}function Qs(){Et(Si),Et(Sa),Et(wa)}function Cv(t){Jr(wa.current);var e=Jr(Si.current),n=Uh(e,t.type);e!==n&&(St(Sa,t),St(Si,n))}function Gf(t){Sa.current===t&&(Et(Si),Et(Sa))}var Ct=Er(0);function sc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var vh=[];function Wf(){for(var t=0;t<vh.length;t++)vh[t]._workInProgressVersionPrimary=null;vh.length=0}var Ol=Hi.ReactCurrentDispatcher,xh=Hi.ReactCurrentBatchConfig,ns=0,Pt=null,Gt=null,Yt=null,oc=!1,aa=!1,ba=0,qM=0;function nn(){throw Error(Ue(321))}function Xf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ri(t[n],e[n]))return!1;return!0}function qf(t,e,n,i,r,s){if(ns=s,Pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ol.current=t===null||t.memoizedState===null?KM:JM,t=n(i,r),aa){s=0;do{if(aa=!1,ba=0,25<=s)throw Error(Ue(301));s+=1,Yt=Gt=null,e.updateQueue=null,Ol.current=jM,t=n(i,r)}while(aa)}if(Ol.current=ac,e=Gt!==null&&Gt.next!==null,ns=0,Yt=Gt=Pt=null,oc=!1,e)throw Error(Ue(300));return t}function Yf(){var t=ba!==0;return ba=0,t}function yi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yt===null?Pt.memoizedState=Yt=t:Yt=Yt.next=t,Yt}function Wn(){if(Gt===null){var t=Pt.alternate;t=t!==null?t.memoizedState:null}else t=Gt.next;var e=Yt===null?Pt.memoizedState:Yt.next;if(e!==null)Yt=e,Gt=t;else{if(t===null)throw Error(Ue(310));Gt=t,t={memoizedState:Gt.memoizedState,baseState:Gt.baseState,baseQueue:Gt.baseQueue,queue:Gt.queue,next:null},Yt===null?Pt.memoizedState=Yt=t:Yt=Yt.next=t}return Yt}function Ea(t,e){return typeof e=="function"?e(t):e}function yh(t){var e=Wn(),n=e.queue;if(n===null)throw Error(Ue(311));n.lastRenderedReducer=t;var i=Gt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var h=c.lane;if((ns&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var d={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Pt.lanes|=h,is|=h}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,ri(i,e.memoizedState)||(yn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Pt.lanes|=s,is|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function _h(t){var e=Wn(),n=e.queue;if(n===null)throw Error(Ue(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);ri(s,e.memoizedState)||(yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Pv(){}function Iv(t,e){var n=Pt,i=Wn(),r=e(),s=!ri(i.memoizedState,r);if(s&&(i.memoizedState=r,yn=!0),i=i.queue,$f(Uv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Yt!==null&&Yt.memoizedState.tag&1){if(n.flags|=2048,Ta(9,Dv.bind(null,n,i,r,e),void 0,null),$t===null)throw Error(Ue(349));(ns&30)!==0||Lv(n,e,r)}return r}function Lv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Dv(t,e,n,i){e.value=n,e.getSnapshot=i,Fv(e)&&Nv(t)}function Uv(t,e,n){return n(function(){Fv(e)&&Nv(t)})}function Fv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ri(t,n)}catch{return!0}}function Nv(t){var e=zi(t,1);e!==null&&ii(e,t,1,-1)}function rg(t){var e=yi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:t},e.queue=t,t=t.dispatch=ZM.bind(null,Pt,t),[e.memoizedState,t]}function Ta(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Ov(){return Wn().memoizedState}function kl(t,e,n,i){var r=yi();Pt.flags|=t,r.memoizedState=Ta(1|e,n,void 0,i===void 0?null:i)}function yc(t,e,n,i){var r=Wn();i=i===void 0?null:i;var s=void 0;if(Gt!==null){var o=Gt.memoizedState;if(s=o.destroy,i!==null&&Xf(i,o.deps)){r.memoizedState=Ta(e,n,s,i);return}}Pt.flags|=t,r.memoizedState=Ta(1|e,n,s,i)}function sg(t,e){return kl(8390656,8,t,e)}function $f(t,e){return yc(2048,8,t,e)}function kv(t,e){return yc(4,2,t,e)}function Bv(t,e){return yc(4,4,t,e)}function zv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Vv(t,e,n){return n=n!=null?n.concat([t]):null,yc(4,4,zv.bind(null,e,t),n)}function Zf(){}function Hv(t,e){var n=Wn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Gv(t,e){var n=Wn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Wv(t,e,n){return(ns&21)===0?(t.baseState&&(t.baseState=!1,yn=!0),t.memoizedState=n):(ri(n,e)||(n=Zg(),Pt.lanes|=n,is|=n,t.baseState=!0),e)}function YM(t,e){var n=gt;gt=n!==0&&4>n?n:4,t(!0);var i=xh.transition;xh.transition={};try{t(!1),e()}finally{gt=n,xh.transition=i}}function Xv(){return Wn().memoizedState}function $M(t,e,n){var i=_r(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},qv(t))Yv(e,n);else if(n=Av(t,e,n,i),n!==null){var r=pn();ii(n,t,i,r),$v(n,e,i)}}function ZM(t,e,n){var i=_r(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(qv(t))Yv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,ri(a,o)){var l=e.interleaved;l===null?(r.next=r,zf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}n=Av(t,e,r,i),n!==null&&(r=pn(),ii(n,t,i,r),$v(n,e,i))}}function qv(t){var e=t.alternate;return t===Pt||e!==null&&e===Pt}function Yv(t,e){aa=oc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function $v(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Tf(t,n)}}var ac={readContext:Gn,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useInsertionEffect:nn,useLayoutEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useMutableSource:nn,useSyncExternalStore:nn,useId:nn,unstable_isNewReconciler:!1},KM={readContext:Gn,useCallback:function(t,e){return yi().memoizedState=[t,e===void 0?null:e],t},useContext:Gn,useEffect:sg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,kl(4194308,4,zv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return kl(4194308,4,t,e)},useInsertionEffect:function(t,e){return kl(4,2,t,e)},useMemo:function(t,e){var n=yi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=yi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=$M.bind(null,Pt,t),[i.memoizedState,t]},useRef:function(t){var e=yi();return t={current:t},e.memoizedState=t},useState:rg,useDebugValue:Zf,useDeferredValue:function(t){return yi().memoizedState=t},useTransition:function(){var t=rg(!1),e=t[0];return t=YM.bind(null,t[1]),yi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Pt,r=yi();if(At){if(n===void 0)throw Error(Ue(407));n=n()}else{if(n=e(),$t===null)throw Error(Ue(349));(ns&30)!==0||Lv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,sg(Uv.bind(null,i,s,t),[t]),i.flags|=2048,Ta(9,Dv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=yi(),e=$t.identifierPrefix;if(At){var n=Ni,i=Fi;n=(i&~(1<<32-ni(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ba++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=qM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},JM={readContext:Gn,useCallback:Hv,useContext:Gn,useEffect:$f,useImperativeHandle:Vv,useInsertionEffect:kv,useLayoutEffect:Bv,useMemo:Gv,useReducer:yh,useRef:Ov,useState:function(){return yh(Ea)},useDebugValue:Zf,useDeferredValue:function(t){var e=Wn();return Wv(e,Gt.memoizedState,t)},useTransition:function(){var t=yh(Ea)[0],e=Wn().memoizedState;return[t,e]},useMutableSource:Pv,useSyncExternalStore:Iv,useId:Xv,unstable_isNewReconciler:!1},jM={readContext:Gn,useCallback:Hv,useContext:Gn,useEffect:$f,useImperativeHandle:Vv,useInsertionEffect:kv,useLayoutEffect:Bv,useMemo:Gv,useReducer:_h,useRef:Ov,useState:function(){return _h(Ea)},useDebugValue:Zf,useDeferredValue:function(t){var e=Wn();return Gt===null?e.memoizedState=t:Wv(e,Gt.memoizedState,t)},useTransition:function(){var t=_h(Ea)[0],e=Wn().memoizedState;return[t,e]},useMutableSource:Pv,useSyncExternalStore:Iv,useId:Xv,unstable_isNewReconciler:!1};function Qn(t,e){if(t&&t.defaultProps){e=It({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function tf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:It({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var _c={isMounted:function(t){return(t=t._reactInternals)?os(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=pn(),r=_r(t),s=Oi(i,r);s.payload=e,n!=null&&(s.callback=n),e=xr(t,s,r),e!==null&&(ii(e,t,r,i),Nl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=pn(),r=_r(t),s=Oi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=xr(t,s,r),e!==null&&(ii(e,t,r,i),Nl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=pn(),i=_r(t),r=Oi(n,i);r.tag=2,e!=null&&(r.callback=e),e=xr(t,r,i),e!==null&&(ii(e,t,i,n),Nl(e,t,i))}};function og(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!xa(n,i)||!xa(r,s):!0}function Zv(t,e,n){var i=!1,r=wr,s=e.contextType;return typeof s=="object"&&s!==null?s=Gn(s):(r=Mn(e)?es:on.current,i=e.contextTypes,s=(i=i!=null)?Ks(t,r):wr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=_c,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function ag(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&_c.enqueueReplaceState(e,e.state,null)}function nf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Vf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Gn(s):(s=Mn(e)?es:on.current,r.context=Ks(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(tf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&_c.enqueueReplaceState(r,r.state,null),rc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function eo(t,e){try{var n="",i=e;do n+=R_(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Mh(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function rf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var QM=typeof WeakMap=="function"?WeakMap:Map;function Kv(t,e,n){n=Oi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){cc||(cc=!0,pf=i),rf(t,e)},n}function Jv(t,e,n){n=Oi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){rf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){rf(t,e),typeof i!="function"&&(yr===null?yr=new Set([this]):yr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function lg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new QM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=dS.bind(null,t,e,n),e.then(t,t))}function cg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function ug(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Oi(-1,1),e.tag=2,xr(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var eS=Hi.ReactCurrentOwner,yn=!1;function dn(t,e,n,i){e.child=t===null?Tv(e,null,n,i):js(e,t.child,n,i)}function hg(t,e,n,i,r){n=n.render;var s=e.ref;return Ys(e,r),i=qf(t,e,n,i,s,r),n=Yf(),t!==null&&!yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Vi(t,e,r)):(At&&n&&Uf(e),e.flags|=1,dn(t,e,i,r),e.child)}function fg(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!id(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,jv(t,e,s,i,r)):(t=Hl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,(t.lanes&r)===0){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:xa,n(o,i)&&t.ref===e.ref)return Vi(t,e,r)}return e.flags|=1,t=Mr(s,i),t.ref=e.ref,t.return=e,e.child=t}function jv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(xa(s,i)&&t.ref===e.ref)if(yn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)(t.flags&131072)!==0&&(yn=!0);else return e.lanes=t.lanes,Vi(t,e,r)}return sf(t,e,n,i,r)}function Qv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},St(Hs,Tn),Tn|=n;else{if((n&1073741824)===0)return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,St(Hs,Tn),Tn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,St(Hs,Tn),Tn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,St(Hs,Tn),Tn|=i;return dn(t,e,r,n),e.child}function ex(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function sf(t,e,n,i,r){var s=Mn(n)?es:on.current;return s=Ks(e,s),Ys(e,r),n=qf(t,e,n,i,s,r),i=Yf(),t!==null&&!yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Vi(t,e,r)):(At&&i&&Uf(e),e.flags|=1,dn(t,e,n,r),e.child)}function dg(t,e,n,i,r){if(Mn(n)){var s=!0;Ql(e)}else s=!1;if(Ys(e,r),e.stateNode===null)Bl(t,e),Zv(e,n,i),nf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Gn(c):(c=Mn(n)?es:on.current,c=Ks(e,c));var h=n.getDerivedStateFromProps,d=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&ag(e,o,i,c),cr=!1;var f=e.memoizedState;o.state=f,rc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||_n.current||cr?(typeof h=="function"&&(tf(e,n,h,i),l=e.memoizedState),(a=cr||og(e,n,a,i,f,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Rv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Qn(e.type,a),o.props=c,d=e.pendingProps,f=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Gn(l):(l=Mn(n)?es:on.current,l=Ks(e,l));var p=n.getDerivedStateFromProps;(h=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==l)&&ag(e,o,i,l),cr=!1,f=e.memoizedState,o.state=f,rc(e,i,o,r);var v=e.memoizedState;a!==d||f!==v||_n.current||cr?(typeof p=="function"&&(tf(e,n,p,i),v=e.memoizedState),(c=cr||og(e,n,c,i,f,v,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return of(t,e,n,i,s,r)}function of(t,e,n,i,r,s){ex(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&j0(e,n,!1),Vi(t,e,s);i=e.stateNode,eS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=js(e,t.child,null,s),e.child=js(e,null,a,s)):dn(t,e,a,s),e.memoizedState=i.state,r&&j0(e,n,!0),e.child}function tx(t){var e=t.stateNode;e.pendingContext?J0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&J0(t,e.context,!1),Hf(t,e.containerInfo)}function pg(t,e,n,i,r){return Js(),Nf(r),e.flags|=256,dn(t,e,n,i),e.child}var af={dehydrated:null,treeContext:null,retryLane:0};function lf(t){return{baseLanes:t,cachePool:null,transitions:null}}function nx(t,e,n){var i=e.pendingProps,r=Ct.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),St(Ct,r&1),t===null)return Qh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},(i&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=o):s=wc(o,i,0,null),t=Qr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=lf(n),e.memoizedState=af,t):Kf(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return tS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return(o&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Mr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Mr(a,s):(s=Qr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?lf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=af,i}return s=t.child,t=s.sibling,i=Mr(s,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Kf(t,e){return e=wc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Pl(t,e,n,i){return i!==null&&Nf(i),js(e,t.child,null,n),t=Kf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function tS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Mh(Error(Ue(422))),Pl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=wc({mode:"visible",children:i.children},r,0,null),s=Qr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,(e.mode&1)!==0&&js(e,t.child,null,o),e.child.memoizedState=lf(o),e.memoizedState=af,s);if((e.mode&1)===0)return Pl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ue(419)),i=Mh(s,i,void 0),Pl(t,e,o,i)}if(a=(o&t.childLanes)!==0,yn||a){if(i=$t,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|o))!==0?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,zi(t,r),ii(i,t,r,-1))}return nd(),i=Mh(Error(Ue(421))),Pl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=pS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,An=vr(r.nextSibling),Rn=e,At=!0,ti=null,t!==null&&(Bn[zn++]=Fi,Bn[zn++]=Ni,Bn[zn++]=ts,Fi=t.id,Ni=t.overflow,ts=e),e=Kf(e,i.children),e.flags|=4096,e)}function mg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),ef(t.return,e,n)}function Sh(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function ix(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(dn(t,e,i.children,n),i=Ct.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&mg(t,n,e);else if(t.tag===19)mg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(St(Ct,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&sc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Sh(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&sc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Sh(e,!0,n,null,s);break;case"together":Sh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Bl(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Vi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),is|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(Ue(153));if(e.child!==null){for(t=e.child,n=Mr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Mr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function nS(t,e,n){switch(e.tag){case 3:tx(e),Js();break;case 5:Cv(e);break;case 1:Mn(e.type)&&Ql(e);break;case 4:Hf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;St(nc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(St(Ct,Ct.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?nx(t,e,n):(St(Ct,Ct.current&1),t=Vi(t,e,n),t!==null?t.sibling:null);St(Ct,Ct.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return ix(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),St(Ct,Ct.current),i)break;return null;case 22:case 23:return e.lanes=0,Qv(t,e,n)}return Vi(t,e,n)}var rx,cf,sx,ox;rx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};cf=function(){};sx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Jr(Si.current);var s=null;switch(n){case"input":r=Ph(t,r),i=Ph(t,i),s=[];break;case"select":r=It({},r,{value:void 0}),i=It({},i,{value:void 0}),s=[];break;case"textarea":r=Dh(t,r),i=Dh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Jl)}Fh(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ha.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r?.[c],i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ha.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&bt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};ox=function(t,e,n,i){n!==i&&(e.flags|=4)};function Zo(t,e){if(!At)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function rn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function iS(t,e,n){var i=e.pendingProps;switch(Ff(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(e),null;case 1:return Mn(e.type)&&jl(),rn(e),null;case 3:return i=e.stateNode,Qs(),Et(_n),Et(on),Wf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Rl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ti!==null&&(vf(ti),ti=null))),cf(t,e),rn(e),null;case 5:Gf(e);var r=Jr(wa.current);if(n=e.type,t!==null&&e.stateNode!=null)sx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ue(166));return rn(e),null}if(t=Jr(Si.current),Rl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[_i]=e,i[Ma]=s,t=(e.mode&1)!==0,n){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<ta.length;r++)bt(ta[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":w0(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":E0(i,s),bt("invalid",i)}Fh(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,a,t),r=["children",""+a]):ha.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&bt("scroll",i)}switch(n){case"input":ml(i),b0(i,s,!0);break;case"textarea":ml(i),T0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Jl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ug(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[_i]=e,t[Ma]=i,rx(t,e,!1,!1),e.stateNode=t;e:{switch(o=Nh(n,i),n){case"dialog":bt("cancel",t),bt("close",t),r=i;break;case"iframe":case"object":case"embed":bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ta.length;r++)bt(ta[r],t);r=i;break;case"source":bt("error",t),r=i;break;case"img":case"image":case"link":bt("error",t),bt("load",t),r=i;break;case"details":bt("toggle",t),r=i;break;case"input":w0(t,i),r=Ph(t,i),bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=It({},i,{value:void 0}),bt("invalid",t);break;case"textarea":E0(t,i),r=Dh(t,i),bt("invalid",t);break;default:r=i}Fh(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Og(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Fg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&fa(t,l):typeof l=="number"&&fa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ha.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",t):l!=null&&_f(t,s,l,o))}switch(n){case"input":ml(t),b0(t,i,!1);break;case"textarea":ml(t),T0(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Sr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Gs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Gs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Jl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return rn(e),null;case 6:if(t&&e.stateNode!=null)ox(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ue(166));if(n=Jr(wa.current),Jr(Si.current),Rl(e)){if(i=e.stateNode,n=e.memoizedProps,i[_i]=e,(s=i.nodeValue!==n)&&(t=Rn,t!==null))switch(t.tag){case 3:Al(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Al(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[_i]=e,e.stateNode=i}return rn(e),null;case 13:if(Et(Ct),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(At&&An!==null&&(e.mode&1)!==0&&(e.flags&128)===0)bv(),Js(),e.flags|=98560,s=!1;else if(s=Rl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Ue(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ue(317));s[_i]=e}else Js(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;rn(e),s=!1}else ti!==null&&(vf(ti),ti=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(Ct.current&1)!==0?Wt===0&&(Wt=3):nd())),e.updateQueue!==null&&(e.flags|=4),rn(e),null);case 4:return Qs(),cf(t,e),t===null&&ya(e.stateNode.containerInfo),rn(e),null;case 10:return Bf(e.type._context),rn(e),null;case 17:return Mn(e.type)&&jl(),rn(e),null;case 19:if(Et(Ct),s=e.memoizedState,s===null)return rn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Zo(s,!1);else{if(Wt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(o=sc(t),o!==null){for(e.flags|=128,Zo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return St(Ct,Ct.current&1|2),e.child}t=t.sibling}s.tail!==null&&Nt()>to&&(e.flags|=128,i=!0,Zo(s,!1),e.lanes=4194304)}else{if(!i)if(t=sc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Zo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!At)return rn(e),null}else 2*Nt()-s.renderingStartTime>to&&n!==1073741824&&(e.flags|=128,i=!0,Zo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Nt(),e.sibling=null,n=Ct.current,St(Ct,i?n&1|2:n&1),e):(rn(e),null);case 22:case 23:return td(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(Tn&1073741824)!==0&&(rn(e),e.subtreeFlags&6&&(e.flags|=8192)):rn(e),null;case 24:return null;case 25:return null}throw Error(Ue(156,e.tag))}function rS(t,e){switch(Ff(e),e.tag){case 1:return Mn(e.type)&&jl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Qs(),Et(_n),Et(on),Wf(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return Gf(e),null;case 13:if(Et(Ct),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Ue(340));Js()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Et(Ct),null;case 4:return Qs(),null;case 10:return Bf(e.type._context),null;case 22:case 23:return td(),null;case 24:return null;default:return null}}var Il=!1,sn=!1,sS=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function Vs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ft(t,e,i)}else n.current=null}function uf(t,e,n){try{n()}catch(i){Ft(t,e,i)}}var gg=!1;function oS(t,e){if(qh=$l,t=hv(),Df(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,h=0,d=t,f=null;t:for(;;){for(var p;d!==n||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===t)break t;if(f===n&&++c===r&&(a=o),f===s&&++h===i&&(l=o),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Yh={focusedElem:t,selectionRange:n},$l=!1,Xe=e;Xe!==null;)if(e=Xe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Xe=t;else for(;Xe!==null;){e=Xe;try{var v=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var S=v.memoizedProps,m=v.memoizedState,u=e.stateNode,_=u.getSnapshotBeforeUpdate(e.elementType===e.type?S:Qn(e.type,S),m);u.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ue(163))}}catch(w){Ft(e,e.return,w)}if(t=e.sibling,t!==null){t.return=e.return,Xe=t;break}Xe=e.return}return v=gg,gg=!1,v}function la(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&uf(e,n,s)}r=r.next}while(r!==i)}}function Mc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function hf(t){var e=t.ref;if(e!==null){var n=t.stateNode;t.tag,t=n,typeof e=="function"?e(t):e.current=t}}function ax(t){var e=t.alternate;e!==null&&(t.alternate=null,ax(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[_i],delete e[Ma],delete e[Kh],delete e[HM],delete e[GM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function lx(t){return t.tag===5||t.tag===3||t.tag===4}function vg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||lx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ff(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Jl));else if(i!==4&&(t=t.child,t!==null))for(ff(t,e,n),t=t.sibling;t!==null;)ff(t,e,n),t=t.sibling}function df(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(df(t,e,n),t=t.sibling;t!==null;)df(t,e,n),t=t.sibling}var Kt=null,ei=!1;function ar(t,e,n){for(n=n.child;n!==null;)cx(t,e,n),n=n.sibling}function cx(t,e,n){if(Mi&&typeof Mi.onCommitFiberUnmount=="function")try{Mi.onCommitFiberUnmount(dc,n)}catch{}switch(n.tag){case 5:sn||Vs(n,e);case 6:var i=Kt,r=ei;Kt=null,ar(t,e,n),Kt=i,ei=r,Kt!==null&&(ei?(t=Kt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Kt.removeChild(n.stateNode));break;case 18:Kt!==null&&(ei?(t=Kt,n=n.stateNode,t.nodeType===8?mh(t.parentNode,n):t.nodeType===1&&mh(t,n),ga(t)):mh(Kt,n.stateNode));break;case 4:i=Kt,r=ei,Kt=n.stateNode.containerInfo,ei=!0,ar(t,e,n),Kt=i,ei=r;break;case 0:case 11:case 14:case 15:if(!sn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&((s&2)!==0||(s&4)!==0)&&uf(n,e,o),r=r.next}while(r!==i)}ar(t,e,n);break;case 1:if(!sn&&(Vs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Ft(n,e,a)}ar(t,e,n);break;case 21:ar(t,e,n);break;case 22:n.mode&1?(sn=(i=sn)||n.memoizedState!==null,ar(t,e,n),sn=i):ar(t,e,n);break;default:ar(t,e,n)}}function xg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new sS),e.forEach(function(i){var r=mS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function jn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Kt=a.stateNode,ei=!1;break e;case 3:Kt=a.stateNode.containerInfo,ei=!0;break e;case 4:Kt=a.stateNode.containerInfo,ei=!0;break e}a=a.return}if(Kt===null)throw Error(Ue(160));cx(s,o,r),Kt=null,ei=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Ft(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ux(e,t),e=e.sibling}function ux(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(jn(e,t),xi(t),i&4){try{la(3,t,t.return),Mc(3,t)}catch(S){Ft(t,t.return,S)}try{la(5,t,t.return)}catch(S){Ft(t,t.return,S)}}break;case 1:jn(e,t),xi(t),i&512&&n!==null&&Vs(n,n.return);break;case 5:if(jn(e,t),xi(t),i&512&&n!==null&&Vs(n,n.return),t.flags&32){var r=t.stateNode;try{fa(r,"")}catch(S){Ft(t,t.return,S)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Lg(r,s),Nh(a,o);var c=Nh(a,s);for(o=0;o<l.length;o+=2){var h=l[o],d=l[o+1];h==="style"?Og(r,d):h==="dangerouslySetInnerHTML"?Fg(r,d):h==="children"?fa(r,d):_f(r,h,d,c)}switch(a){case"input":Ih(r,s);break;case"textarea":Dg(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Gs(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Gs(r,!!s.multiple,s.defaultValue,!0):Gs(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ma]=s}catch(S){Ft(t,t.return,S)}}break;case 6:if(jn(e,t),xi(t),i&4){if(t.stateNode===null)throw Error(Ue(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(S){Ft(t,t.return,S)}}break;case 3:if(jn(e,t),xi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ga(e.containerInfo)}catch(S){Ft(t,t.return,S)}break;case 4:jn(e,t),xi(t);break;case 13:jn(e,t),xi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Qf=Nt())),i&4&&xg(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(sn=(c=sn)||h,jn(e,t),sn=c):jn(e,t),xi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&(t.mode&1)!==0)for(Xe=t,h=t.child;h!==null;){for(d=Xe=h;Xe!==null;){switch(f=Xe,p=f.child,f.tag){case 0:case 11:case 14:case 15:la(4,f,f.return);break;case 1:Vs(f,f.return);var v=f.stateNode;if(typeof v.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(S){Ft(i,n,S)}}break;case 5:Vs(f,f.return);break;case 22:if(f.memoizedState!==null){_g(d);continue}}p!==null?(p.return=f,Xe=p):_g(d)}h=h.sibling}e:for(h=null,d=t;;){if(d.tag===5){if(h===null){h=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Ng("display",o))}catch(S){Ft(t,t.return,S)}}}else if(d.tag===6){if(h===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(S){Ft(t,t.return,S)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;h===d&&(h=null),d=d.return}h===d&&(h=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:jn(e,t),xi(t),i&4&&xg(t);break;case 21:break;default:jn(e,t),xi(t)}}function xi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(lx(n)){var i=n;break e}n=n.return}throw Error(Ue(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(fa(r,""),i.flags&=-33);var s=vg(t);df(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=vg(t);ff(t,a,o);break;default:throw Error(Ue(161))}}catch(l){Ft(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function aS(t,e,n){Xe=t,hx(t,e,n)}function hx(t,e,n){for(var i=(t.mode&1)!==0;Xe!==null;){var r=Xe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Il;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||sn;a=Il;var c=sn;if(Il=o,(sn=l)&&!c)for(Xe=r;Xe!==null;)o=Xe,l=o.child,o.tag===22&&o.memoizedState!==null?Mg(r):l!==null?(l.return=o,Xe=l):Mg(r);for(;s!==null;)Xe=s,hx(s,e,n),s=s.sibling;Xe=r,Il=a,sn=c}yg(t,e,n)}else(r.subtreeFlags&8772)!==0&&s!==null?(s.return=r,Xe=s):yg(t,e,n)}}function yg(t){for(;Xe!==null;){var e=Xe;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:sn||Mc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!sn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Qn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&ig(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}ig(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var d=h.dehydrated;d!==null&&ga(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ue(163))}sn||e.flags&512&&hf(e)}catch(f){Ft(e,e.return,f)}}if(e===t){Xe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Xe=n;break}Xe=e.return}}function _g(t){for(;Xe!==null;){var e=Xe;if(e===t){Xe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Xe=n;break}Xe=e.return}}function Mg(t){for(;Xe!==null;){var e=Xe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Mc(4,e)}catch(l){Ft(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ft(e,r,l)}}var s=e.return;try{hf(e)}catch(l){Ft(e,s,l)}break;case 5:var o=e.return;try{hf(e)}catch(l){Ft(e,o,l)}}}catch(l){Ft(e,e.return,l)}if(e===t){Xe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Xe=a;break}Xe=e.return}}var lS=Math.ceil,lc=Hi.ReactCurrentDispatcher,Jf=Hi.ReactCurrentOwner,Hn=Hi.ReactCurrentBatchConfig,ft=0,$t=null,zt=null,Jt=0,Tn=0,Hs=Er(0),Wt=0,Aa=null,is=0,Sc=0,jf=0,ca=null,xn=null,Qf=0,to=1/0,Di=null,cc=!1,pf=null,yr=null,Ll=!1,dr=null,uc=0,ua=0,mf=null,zl=-1,Vl=0;function pn(){return(ft&6)!==0?Nt():zl!==-1?zl:zl=Nt()}function _r(t){return(t.mode&1)===0?1:(ft&2)!==0&&Jt!==0?Jt&-Jt:XM.transition!==null?(Vl===0&&(Vl=Zg()),Vl):(t=gt,t!==0||(t=window.event,t=t===void 0?16:nv(t.type)),t)}function ii(t,e,n,i){if(50<ua)throw ua=0,mf=null,Error(Ue(185));Ra(t,n,i),((ft&2)===0||t!==$t)&&(t===$t&&((ft&2)===0&&(Sc|=n),Wt===4&&hr(t,Jt)),Sn(t,i),n===1&&ft===0&&(e.mode&1)===0&&(to=Nt()+500,xc&&Tr()))}function Sn(t,e){var n=t.callbackNode;Y_(t,e);var i=Yl(t,t===$t?Jt:0);if(i===0)n!==null&&C0(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&C0(n),e===1)t.tag===0?WM(Sg.bind(null,t)):Mv(Sg.bind(null,t)),zM(function(){(ft&6)===0&&Tr()}),n=null;else{switch(Kg(i)){case 1:n=Ef;break;case 4:n=Yg;break;case 16:n=ql;break;case 536870912:n=$g;break;default:n=ql}n=yx(n,fx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function fx(t,e){if(zl=-1,Vl=0,(ft&6)!==0)throw Error(Ue(327));var n=t.callbackNode;if($s()&&t.callbackNode!==n)return null;var i=Yl(t,t===$t?Jt:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=hc(t,i);else{e=i;var r=ft;ft|=2;var s=px();($t!==t||Jt!==e)&&(Di=null,to=Nt()+500,jr(t,e));do try{hS();break}catch(a){dx(t,a)}while(!0);kf(),lc.current=s,ft=r,zt!==null?e=0:($t=null,Jt=0,e=Wt)}if(e!==0){if(e===2&&(r=Vh(t),r!==0&&(i=r,e=gf(t,r))),e===1)throw n=Aa,jr(t,0),hr(t,i),Sn(t,Nt()),n;if(e===6)hr(t,i);else{if(r=t.current.alternate,(i&30)===0&&!cS(r)&&(e=hc(t,i),e===2&&(s=Vh(t),s!==0&&(i=s,e=gf(t,s))),e===1))throw n=Aa,jr(t,0),hr(t,i),Sn(t,Nt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Ue(345));case 2:$r(t,xn,Di);break;case 3:if(hr(t,i),(i&130023424)===i&&(e=Qf+500-Nt(),10<e)){if(Yl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){pn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Zh($r.bind(null,t,xn,Di),e);break}$r(t,xn,Di);break;case 4:if(hr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ni(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Nt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*lS(i/1960))-i,10<i){t.timeoutHandle=Zh($r.bind(null,t,xn,Di),i);break}$r(t,xn,Di);break;case 5:$r(t,xn,Di);break;default:throw Error(Ue(329))}}}return Sn(t,Nt()),t.callbackNode===n?fx.bind(null,t):null}function gf(t,e){var n=ca;return t.current.memoizedState.isDehydrated&&(jr(t,e).flags|=256),t=hc(t,e),t!==2&&(e=xn,xn=n,e!==null&&vf(e)),t}function vf(t){xn===null?xn=t:xn.push.apply(xn,t)}function cS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ri(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function hr(t,e){for(e&=~jf,e&=~Sc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ni(e),i=1<<n;t[n]=-1,e&=~i}}function Sg(t){if((ft&6)!==0)throw Error(Ue(327));$s();var e=Yl(t,0);if((e&1)===0)return Sn(t,Nt()),null;var n=hc(t,e);if(t.tag!==0&&n===2){var i=Vh(t);i!==0&&(e=i,n=gf(t,i))}if(n===1)throw n=Aa,jr(t,0),hr(t,e),Sn(t,Nt()),n;if(n===6)throw Error(Ue(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,$r(t,xn,Di),Sn(t,Nt()),null}function ed(t,e){var n=ft;ft|=1;try{return t(e)}finally{ft=n,ft===0&&(to=Nt()+500,xc&&Tr())}}function rs(t){dr!==null&&dr.tag===0&&(ft&6)===0&&$s();var e=ft;ft|=1;var n=Hn.transition,i=gt;try{if(Hn.transition=null,gt=1,t)return t()}finally{gt=i,Hn.transition=n,ft=e,(ft&6)===0&&Tr()}}function td(){Tn=Hs.current,Et(Hs)}function jr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,BM(n)),zt!==null)for(n=zt.return;n!==null;){var i=n;switch(Ff(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&jl();break;case 3:Qs(),Et(_n),Et(on),Wf();break;case 5:Gf(i);break;case 4:Qs();break;case 13:Et(Ct);break;case 19:Et(Ct);break;case 10:Bf(i.type._context);break;case 22:case 23:td()}n=n.return}if($t=t,zt=t=Mr(t.current,null),Jt=Tn=e,Wt=0,Aa=null,jf=Sc=is=0,xn=ca=null,Kr!==null){for(e=0;e<Kr.length;e++)if(n=Kr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Kr=null}return t}function dx(t,e){do{var n=zt;try{if(kf(),Ol.current=ac,oc){for(var i=Pt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}oc=!1}if(ns=0,Yt=Gt=Pt=null,aa=!1,ba=0,Jf.current=null,n===null||n.return===null){Wt=1,Aa=e,zt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Jt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,d=h.tag;if((h.mode&1)===0&&(d===0||d===11||d===15)){var f=h.alternate;f?(h.updateQueue=f.updateQueue,h.memoizedState=f.memoizedState,h.lanes=f.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=cg(o);if(p!==null){p.flags&=-257,ug(p,o,a,s,e),p.mode&1&&lg(s,c,e),e=p,l=c;var v=e.updateQueue;if(v===null){var S=new Set;S.add(l),e.updateQueue=S}else v.add(l);break e}else{if((e&1)===0){lg(s,c,e),nd();break e}l=Error(Ue(426))}}else if(At&&a.mode&1){var m=cg(o);if(m!==null){(m.flags&65536)===0&&(m.flags|=256),ug(m,o,a,s,e),Nf(eo(l,a));break e}}s=l=eo(l,a),Wt!==4&&(Wt=2),ca===null?ca=[s]:ca.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=Kv(s,l,e);ng(s,u);break e;case 1:a=l;var _=s.type,y=s.stateNode;if((s.flags&128)===0&&(typeof _.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(yr===null||!yr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var w=Jv(s,a,e);ng(s,w);break e}}s=s.return}while(s!==null)}gx(n)}catch(H){e=H,zt===n&&n!==null&&(zt=n=n.return);continue}break}while(!0)}function px(){var t=lc.current;return lc.current=ac,t===null?ac:t}function nd(){(Wt===0||Wt===3||Wt===2)&&(Wt=4),$t===null||(is&268435455)===0&&(Sc&268435455)===0||hr($t,Jt)}function hc(t,e){var n=ft;ft|=2;var i=px();($t!==t||Jt!==e)&&(Di=null,jr(t,e));do try{uS();break}catch(r){dx(t,r)}while(!0);if(kf(),ft=n,lc.current=i,zt!==null)throw Error(Ue(261));return $t=null,Jt=0,Wt}function uS(){for(;zt!==null;)mx(zt)}function hS(){for(;zt!==null&&!k_();)mx(zt)}function mx(t){var e=xx(t.alternate,t,Tn);t.memoizedProps=t.pendingProps,e===null?gx(t):zt=e,Jf.current=null}function gx(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=iS(n,e,Tn),n!==null){zt=n;return}}else{if(n=rS(n,e),n!==null){n.flags&=32767,zt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Wt=6,zt=null;return}}if(e=e.sibling,e!==null){zt=e;return}zt=e=t}while(e!==null);Wt===0&&(Wt=5)}function $r(t,e,n){var i=gt,r=Hn.transition;try{Hn.transition=null,gt=1,fS(t,e,n,i)}finally{Hn.transition=r,gt=i}return null}function fS(t,e,n,i){do $s();while(dr!==null);if((ft&6)!==0)throw Error(Ue(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Ue(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if($_(t,s),t===$t&&(zt=$t=null,Jt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Ll||(Ll=!0,yx(ql,function(){return $s(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=Hn.transition,Hn.transition=null;var o=gt;gt=1;var a=ft;ft|=4,Jf.current=null,oS(t,n),ux(n,t),UM(Yh),$l=!!qh,Yh=qh=null,t.current=n,aS(n,t,r),B_(),ft=a,gt=o,Hn.transition=s}else t.current=n;if(Ll&&(Ll=!1,dr=t,uc=r),s=t.pendingLanes,s===0&&(yr=null),H_(n.stateNode,i),Sn(t,Nt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(cc)throw cc=!1,t=pf,pf=null,t;return(uc&1)!==0&&t.tag!==0&&$s(),s=t.pendingLanes,(s&1)!==0?t===mf?ua++:(ua=0,mf=t):ua=0,Tr(),null}function $s(){if(dr!==null){var t=Kg(uc),e=Hn.transition,n=gt;try{if(Hn.transition=null,gt=16>t?16:t,dr===null)var i=!1;else{if(t=dr,dr=null,uc=0,(ft&6)!==0)throw Error(Ue(331));var r=ft;for(ft|=4,Xe=t.current;Xe!==null;){var s=Xe,o=s.child;if((Xe.flags&16)!==0){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Xe=c;Xe!==null;){var h=Xe;switch(h.tag){case 0:case 11:case 15:la(8,h,s)}var d=h.child;if(d!==null)d.return=h,Xe=d;else for(;Xe!==null;){h=Xe;var f=h.sibling,p=h.return;if(ax(h),h===c){Xe=null;break}if(f!==null){f.return=p,Xe=f;break}Xe=p}}}var v=s.alternate;if(v!==null){var S=v.child;if(S!==null){v.child=null;do{var m=S.sibling;S.sibling=null,S=m}while(S!==null)}}Xe=s}}if((s.subtreeFlags&2064)!==0&&o!==null)o.return=s,Xe=o;else e:for(;Xe!==null;){if(s=Xe,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:la(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,Xe=u;break e}Xe=s.return}}var _=t.current;for(Xe=_;Xe!==null;){o=Xe;var y=o.child;if((o.subtreeFlags&2064)!==0&&y!==null)y.return=o,Xe=y;else e:for(o=_;Xe!==null;){if(a=Xe,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:Mc(9,a)}}catch(H){Ft(a,a.return,H)}if(a===o){Xe=null;break e}var w=a.sibling;if(w!==null){w.return=a.return,Xe=w;break e}Xe=a.return}}if(ft=r,Tr(),Mi&&typeof Mi.onPostCommitFiberRoot=="function")try{Mi.onPostCommitFiberRoot(dc,t)}catch{}i=!0}return i}finally{gt=n,Hn.transition=e}}return!1}function wg(t,e,n){e=eo(n,e),e=Kv(t,e,1),t=xr(t,e,1),e=pn(),t!==null&&(Ra(t,1,e),Sn(t,e))}function Ft(t,e,n){if(t.tag===3)wg(t,t,n);else for(;e!==null;){if(e.tag===3){wg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(yr===null||!yr.has(i))){t=eo(n,t),t=Jv(e,t,1),e=xr(e,t,1),t=pn(),e!==null&&(Ra(e,1,t),Sn(e,t));break}}e=e.return}}function dS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=pn(),t.pingedLanes|=t.suspendedLanes&n,$t===t&&(Jt&n)===n&&(Wt===4||Wt===3&&(Jt&130023424)===Jt&&500>Nt()-Qf?jr(t,0):jf|=n),Sn(t,e)}function vx(t,e){e===0&&((t.mode&1)===0?e=1:(e=xl,xl<<=1,(xl&130023424)===0&&(xl=4194304)));var n=pn();t=zi(t,e),t!==null&&(Ra(t,e,n),Sn(t,n))}function pS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),vx(t,n)}function mS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Ue(314))}i!==null&&i.delete(e),vx(t,n)}var xx;xx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||_n.current)yn=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return yn=!1,nS(t,e,n);yn=(t.flags&131072)!==0}else yn=!1,At&&(e.flags&1048576)!==0&&Sv(e,tc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Bl(t,e),t=e.pendingProps;var r=Ks(e,on.current);Ys(e,n),r=qf(null,e,i,t,r,n);var s=Yf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Mn(i)?(s=!0,Ql(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Vf(e),r.updater=_c,e.stateNode=r,r._reactInternals=e,nf(e,i,t,n),e=of(null,e,i,!0,s,n)):(e.tag=0,At&&s&&Uf(e),dn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Bl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=vS(i),t=Qn(i,t),r){case 0:e=sf(null,e,i,t,n);break e;case 1:e=dg(null,e,i,t,n);break e;case 11:e=hg(null,e,i,t,n);break e;case 14:e=fg(null,e,i,Qn(i.type,t),n);break e}throw Error(Ue(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Qn(i,r),sf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Qn(i,r),dg(t,e,i,r,n);case 3:e:{if(tx(e),t===null)throw Error(Ue(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Rv(t,e),rc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=eo(Error(Ue(423)),e),e=pg(t,e,i,n,r);break e}else if(i!==r){r=eo(Error(Ue(424)),e),e=pg(t,e,i,n,r);break e}else for(An=vr(e.stateNode.containerInfo.firstChild),Rn=e,At=!0,ti=null,n=Tv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Js(),i===r){e=Vi(t,e,n);break e}dn(t,e,i,n)}e=e.child}return e;case 5:return Cv(e),t===null&&Qh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,$h(i,r)?o=null:s!==null&&$h(i,s)&&(e.flags|=32),ex(t,e),dn(t,e,o,n),e.child;case 6:return t===null&&Qh(e),null;case 13:return nx(t,e,n);case 4:return Hf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=js(e,null,i,n):dn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Qn(i,r),hg(t,e,i,r,n);case 7:return dn(t,e,e.pendingProps,n),e.child;case 8:return dn(t,e,e.pendingProps.children,n),e.child;case 12:return dn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,St(nc,i._currentValue),i._currentValue=o,s!==null)if(ri(s.value,o)){if(s.children===r.children&&!_n.current){e=Vi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Oi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),ef(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ue(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ef(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}dn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ys(e,n),r=Gn(r),i=i(r),e.flags|=1,dn(t,e,i,n),e.child;case 14:return i=e.type,r=Qn(i,e.pendingProps),r=Qn(i.type,r),fg(t,e,i,r,n);case 15:return jv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Qn(i,r),Bl(t,e),e.tag=1,Mn(i)?(t=!0,Ql(e)):t=!1,Ys(e,n),Zv(e,i,r),nf(e,i,r,n),of(null,e,i,!0,t,n);case 19:return ix(t,e,n);case 22:return Qv(t,e,n)}throw Error(Ue(156,e.tag))};function yx(t,e){return qg(t,e)}function gS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,e,n,i){return new gS(t,e,n,i)}function id(t){return t=t.prototype,!(!t||!t.isReactComponent)}function vS(t){if(typeof t=="function")return id(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sf)return 11;if(t===wf)return 14}return 2}function Mr(t,e){var n=t.alternate;return n===null?(n=Vn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Hl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")id(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Ls:return Qr(n.children,r,s,e);case Mf:o=8,r|=8;break;case Th:return t=Vn(12,n,e,r|2),t.elementType=Th,t.lanes=s,t;case Ah:return t=Vn(13,n,e,r),t.elementType=Ah,t.lanes=s,t;case Rh:return t=Vn(19,n,e,r),t.elementType=Rh,t.lanes=s,t;case Cg:return wc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ag:o=10;break e;case Rg:o=9;break e;case Sf:o=11;break e;case wf:o=14;break e;case lr:o=16,i=null;break e}throw Error(Ue(130,t==null?t:typeof t,""))}return e=Vn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Qr(t,e,n,i){return t=Vn(7,t,i,e),t.lanes=n,t}function wc(t,e,n,i){return t=Vn(22,t,i,e),t.elementType=Cg,t.lanes=n,t.stateNode={isHidden:!1},t}function wh(t,e,n){return t=Vn(6,t,null,e),t.lanes=n,t}function bh(t,e,n){return e=Vn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function xS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ah(0),this.expirationTimes=ah(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ah(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function rd(t,e,n,i,r,s,o,a,l){return t=new xS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Vn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vf(s),t}function yS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Is,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function _x(t){if(!t)return wr;t=t._reactInternals;e:{if(os(t)!==t||t.tag!==1)throw Error(Ue(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Mn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ue(171))}if(t.tag===1){var n=t.type;if(Mn(n))return _v(t,n,e)}return e}function Mx(t,e,n,i,r,s,o,a,l){return t=rd(n,i,!0,t,r,s,o,a,l),t.context=_x(null),n=t.current,i=pn(),r=_r(n),s=Oi(i,r),s.callback=e??null,xr(n,s,r),t.current.lanes=r,Ra(t,r,i),Sn(t,i),t}function bc(t,e,n,i){var r=e.current,s=pn(),o=_r(r);return n=_x(n),e.context===null?e.context=n:e.pendingContext=n,e=Oi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=xr(r,e,o),t!==null&&(ii(t,r,o,s),Nl(t,r,o)),o}function fc(t){return t=t.current,t.child?(t.child.tag===5,t.child.stateNode):null}function bg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function sd(t,e){bg(t,e),(t=t.alternate)&&bg(t,e)}function _S(){return null}var Sx=typeof reportError=="function"?reportError:function(t){console.error(t)};function od(t){this._internalRoot=t}Ec.prototype.render=od.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Ue(409));bc(t,e,null,null)};Ec.prototype.unmount=od.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;rs(function(){bc(null,t,null,null)}),e[Bi]=null}};function Ec(t){this._internalRoot=t}Ec.prototype.unstable_scheduleHydration=function(t){if(t){var e=Qg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ur.length&&e!==0&&e<ur[n].priority;n++);ur.splice(n,0,t),n===0&&tv(t)}};function ad(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Tc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Eg(){}function MS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=fc(o);s.call(c)}}var o=Mx(e,i,t,0,null,!1,!1,"",Eg);return t._reactRootContainer=o,t[Bi]=o.current,ya(t.nodeType===8?t.parentNode:t),rs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=fc(l);a.call(c)}}var l=rd(t,0,!1,null,null,!1,!1,"",Eg);return t._reactRootContainer=l,t[Bi]=l.current,ya(t.nodeType===8?t.parentNode:t),rs(function(){bc(e,l,n,i)}),l}function Ac(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=fc(o);a.call(l)}}bc(e,o,t,r)}else o=MS(n,e,t,r,i);return fc(o)}Jg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ea(e.pendingLanes);n!==0&&(Tf(e,n|1),Sn(e,Nt()),(ft&6)===0&&(to=Nt()+500,Tr()))}break;case 13:rs(function(){var i=zi(t,1);if(i!==null){var r=pn();ii(i,t,1,r)}}),sd(t,1)}};Af=function(t){if(t.tag===13){var e=zi(t,134217728);if(e!==null){var n=pn();ii(e,t,134217728,n)}sd(t,134217728)}};jg=function(t){if(t.tag===13){var e=_r(t),n=zi(t,e);if(n!==null){var i=pn();ii(n,t,e,i)}sd(t,e)}};Qg=function(){return gt};ev=function(t,e){var n=gt;try{return gt=t,e()}finally{gt=n}};kh=function(t,e,n){switch(e){case"input":if(Ih(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=vc(i);if(!r)throw Error(Ue(90));Ig(i),Ih(i,r)}}}break;case"textarea":Dg(t,n);break;case"select":e=n.value,e!=null&&Gs(t,!!n.multiple,e,!1)}};zg=ed;Vg=rs;var SS={usingClientEntryPoint:!1,Events:[Pa,Ns,vc,kg,Bg,ed]},Ko={findFiberByHostInstance:Zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wS={bundleType:Ko.bundleType,version:Ko.version,rendererPackageName:Ko.rendererPackageName,rendererConfig:Ko.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Hi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Wg(t),t===null?null:t.stateNode},findFiberByHostInstance:Ko.findFiberByHostInstance||_S,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Jo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Jo.isDisabled&&Jo.supportsFiber))try{dc=Jo.inject(wS),Mi=Jo}catch{}var Jo;In.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=SS;In.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ad(e))throw Error(Ue(200));return yS(t,e,null,n)};In.createRoot=function(t,e){if(!ad(t))throw Error(Ue(299));var n=!1,i="",r=Sx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=rd(t,1,!1,null,null,n,!1,i,r),t[Bi]=e.current,ya(t.nodeType===8?t.parentNode:t),new od(e)};In.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Ue(188)):(t=Object.keys(t).join(","),Error(Ue(268,t)));return t=Wg(e),t=t===null?null:t.stateNode,t};In.flushSync=function(t){return rs(t)};In.hydrate=function(t,e,n){if(!Tc(e))throw Error(Ue(200));return Ac(null,t,e,!0,n)};In.hydrateRoot=function(t,e,n){if(!ad(t))throw Error(Ue(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Sx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Mx(e,null,t,1,n??null,r,!1,s,o),t[Bi]=e.current,ya(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Ec(e)};In.render=function(t,e,n){if(!Tc(e))throw Error(Ue(200));return Ac(null,t,e,!1,n)};In.unmountComponentAtNode=function(t){if(!Tc(t))throw Error(Ue(40));return t._reactRootContainer?(rs(function(){Ac(null,null,t,!1,function(){t._reactRootContainer=null,t[Bi]=null})}),!0):!1};In.unstable_batchedUpdates=ed;In.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Tc(n))throw Error(Ue(200));if(t==null||t._reactInternals===void 0)throw Error(Ue(38));return Ac(t,e,n,!1,i)};In.version="18.3.1-next-f1338f8080-20240426"});var ld=Li((g3,Ex)=>{"use strict";function bx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bx)}catch(t){console.error(t)}}bx(),Ex.exports=wx()});var Ax=Li(cd=>{"use strict";var Tx=ld();cd.createRoot=Tx.createRoot,cd.hydrateRoot=Tx.hydrateRoot;var v3});var Cx=Li(Rc=>{"use strict";var bS=fn(),ES=Symbol.for("react.element"),TS=Symbol.for("react.fragment"),AS=Object.prototype.hasOwnProperty,RS=bS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,CS={key:!0,ref:!0,__self:!0,__source:!0};function Rx(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)AS.call(e,i)&&!CS.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:ES,type:t,key:s,ref:o,props:r,_owner:RS.current}}Rc.Fragment=TS;Rc.jsx=Rx;Rc.jsxs=Rx});var Lt=Li((S3,Px)=>{"use strict";Px.exports=Cx()});var c3={};s_(c3,{clear:()=>l3,show:()=>a3,showIn:()=>o3});var Zn=lt(fn()),qm=lt(Ax()),j1=lt(ld());var wi=lt(fn(),1);var hd=lt(Lt(),1),PS=24e5,Cc=4,Ix={"top-left":{anchor:[0,-.2],dir:[0,1]},"top-center":{anchor:[.5,-.2],dir:[0,1]},"top-right":{anchor:[1,-.2],dir:[0,1]},left:{anchor:[-.2,.5],dir:[1,0]},right:{anchor:[1.2,.5],dir:[-1,0]},"bottom-left":{anchor:[0,1.2],dir:[0,-1]},"bottom-center":{anchor:[.5,1.2],dir:[0,-1]},"bottom-right":{anchor:[1,1.2],dir:[0,-1]}},IS=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,LS=`#version 300 es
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
uniform vec4 uPulses[${Cc}];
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
  for (int i = 0; i < ${Cc}; i++) {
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
}`,Ln=(t,e,n)=>Math.min(n,Math.max(e,t)),DS=t=>{let e=String(t||"").trim(),n=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(n){let r=n[1].length===3?n[1].replace(/./g,s=>s+s):n[1];return[0,2,4].map(s=>parseInt(r.slice(s,s+2),16)/255)}let i=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(e);return i?[i[1],i[2],i[3]].map(r=>Ln(parseFloat(r)/255,0,1)):null},Lx=(t,e,n)=>{let i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:(console.error(t.getShaderInfoLog(i)),t.deleteShader(i),null)):null},US=t=>{let e=Lx(t,t.VERTEX_SHADER,IS),n=Lx(t,t.FRAGMENT_SHADER,LS),i=e&&n?t.createProgram():null;if(!e||!n||!i)return e&&t.deleteShader(e),n&&t.deleteShader(n),null;if(t.attachShader(i,e),t.attachShader(i,n),t.linkProgram(i),t.deleteShader(e),t.deleteShader(n),!t.getProgramParameter(i,t.LINK_STATUS))return console.error(t.getProgramInfoLog(i)),t.deleteProgram(i),null;let r={},s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;o++){let a=t.getActiveUniform(i,o);a&&(r[a.name.replace(/\[0\]$/,"")]=t.getUniformLocation(i,a.name))}return{program:i,uniforms:r}},ud=t=>{let e=Ln(t,0,1);return e*e*e*(e*(e*6-15)+10)},FS=({raysOrigin:t="top-center",raysColor:e="#ffffff",raysSpeed:n=1,lightSpread:i=.5,rayLength:r=3,rayDensity:s=1,tilt:o=0,raySharpness:a=.35,glow:l=.6,haze:c=.25,atmosphere:h=1,intensity:d=1,pulsating:f=!1,fadeDistance:p=1,saturation:v=1,followMouse:S=!0,mouseInfluence:m=.1,cursorShadow:u=!0,clickPulse:_=!0,noiseAmount:y=0,distortion:w=0,intro:H=!0,lightMode:U=!1,opacity:F=1,maxDevicePixelRatio:k=2,className:A="",style:b})=>{let R=(0,wi.useRef)(null),g=(0,wi.useRef)(null),E=(0,wi.useRef)(null),[j,D]=(0,wi.useState)(0),oe={origin:Ix[t]||Ix["top-center"],color:DS(e)||[1,1,1],speed:Math.max(0,n),spread:Math.max(.001,i),length:Math.max(.01,r),density:Ln(s,.1,6),tilt:Ln(o,-90,90)*Math.PI/180,sharpness:Ln(a,0,1),glow:Math.max(0,l),haze:Ln(c,0,1),atmosphere:Ln(h,0,1),intensity:Math.max(0,d),pulsating:f,fade:Math.max(.01,p),saturation:Math.max(0,v),follow:S,influence:Ln(m,0,1),cursorShadow:u,clickPulse:_,noise:Ln(y,0,1),distortion:w,intro:H,light:U,opacity:Ln(F,0,1),maxRatio:Ln(k,.5,3)},me=(0,wi.useRef)(oe);return me.current=oe,(0,wi.useEffect)(()=>{E.current?.()}),(0,wi.useEffect)(()=>{let Z=R.current,O=g.current;if(!Z||!O)return;let L=O.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),de=L?US(L):null;if(!L||!de)return;let ge=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Me=L.createVertexArray(),q={width:1,height:1,ratio:1},le={x:.5,y:.5,inside:!1,seen:!1},be={x:.5,y:.5},re={x:.5,y:.5,presence:0},we=[],ne=new Float32Array(Cc*4),Se=0,ve=me.current.intro&&!ge&&j===0?0:1,pe=0,Fe=0,G=!0,$e=document.visibilityState!=="hidden",ke=!1,Be=!1,Ee=()=>{let V=me.current,$=Z.getBoundingClientRect(),ae=Math.max(1,$.width),fe=Math.max(1,$.height),Le=V.density*(.35+.65*V.sharpness),ue=Math.max(Ln(.35+.3*Le,.5,2),V.noise>0?1:0),_e=Math.min(window.devicePixelRatio||1,V.maxRatio,ue,Math.sqrt(PS/(ae*fe))),B=Math.max(1,Math.round(ae*_e)),xe=Math.max(1,Math.round(fe*_e));(O.width!==B||O.height!==xe)&&(O.width=B,O.height=xe),q.width=ae,q.height=fe,q.ratio=B/ae},Ne=()=>{Be=!0,P()},Te=V=>{if(pe=0,Be&&(Be=!1,Ee()),ke)return;let $=me.current,ae=Ln((V-Fe)/1e3||0,0,.05);Fe=Math.max(Fe,V),Se+=ae*$.speed*(ge?.35:1),ve<1&&(ve=Math.min(1,ve+ae/1.8));let fe=1-Math.exp(-ae/.2),Le=$.follow&&le.seen?le.x:.5,ue=$.follow&&le.seen?le.y:.5;be.x+=(Le-be.x)*fe,be.y+=(ue-be.y)*fe;let _e=1-Math.exp(-ae/.08);re.x+=(le.x-re.x)*_e,re.y+=(le.y-re.y)*_e;let B=le.inside&&$.cursorShadow&&!ge;re.presence+=((B?1:0)-re.presence)*(1-Math.exp(-ae/(B?.25:.5)));for(let xt=we.length-1;xt>=0;xt--)we[xt].age+=ae,we[xt].age>=2&&we.splice(xt,1);ne.fill(0),we.forEach((xt,it)=>{let ct=xt.age;ne[it*4]=.05+ct*1.05,ne[it*4+1]=.14+ct*.14,ne[it*4+2]=.9*ud(ct/.15)*(1-ud(ct/2))});let xe=q.width,se=q.height,he=$.origin.anchor[0]*xe,De=$.origin.anchor[1]*se,K=Math.cos($.tilt),Ce=Math.sin($.tilt),ye=$.origin.dir[0]*K-$.origin.dir[1]*Ce,ze=$.origin.dir[0]*Ce+$.origin.dir[1]*K;if($.follow&&$.influence>0){let xt=be.x*xe-he,it=be.y*se-De,ct=Math.hypot(xt,it)||1,Ht=ye+(xt/ct-ye)*$.influence,kt=ze+(it/ct-ze)*$.influence,et=Math.hypot(Ht,kt)||1;ye=Ht/et,ze=kt/et}let Ge=1-Math.pow(1-ve,3);L.viewport(0,0,O.width,O.height),L.clearColor(0,0,0,0),L.clear(L.COLOR_BUFFER_BIT),L.useProgram(de.program),L.bindVertexArray(Me);let qe=de.uniforms;L.uniform2f(qe.uResolution,O.width,O.height),L.uniform1f(qe.uScale,q.ratio),L.uniform1f(qe.uTime,Se),L.uniform2f(qe.uSource,he,De),L.uniform2f(qe.uAim,ye,ze),L.uniform1f(qe.uReach,Math.max(xe,se)),L.uniform3f(qe.uColor,$.color[0],$.color[1],$.color[2]),L.uniform1f(qe.uSpread,$.spread),L.uniform1f(qe.uLength,$.length),L.uniform1f(qe.uFade,$.fade),L.uniform1f(qe.uSaturation,$.saturation),L.uniform1f(qe.uPulsating,$.pulsating?1:0),L.uniform1f(qe.uNoise,$.noise),L.uniform1f(qe.uDistortion,$.distortion),L.uniform1f(qe.uDensity,$.density),L.uniform1f(qe.uSharpness,$.sharpness),L.uniform1f(qe.uGlow,$.glow),L.uniform1f(qe.uHaze,$.haze),L.uniform1f(qe.uAtmosphere,$.atmosphere),L.uniform1f(qe.uIntensity,$.intensity),L.uniform4f(qe.uShadow,re.x*xe,re.y*se,re.presence,16),L.uniform4fv(qe.uPulses,ne),L.uniform2f(qe.uIntro,Ge*2.6,ud(ve/.5)),L.uniform1f(qe.uLight,$.light?1:0),L.uniform1f(qe.uOpacity,$.opacity),L.drawArrays(L.TRIANGLES,0,3);let st=Math.abs(be.x-Le)>1e-4||Math.abs(be.y-ue)>1e-4||re.presence>.001&&Math.abs(re.x-le.x)+Math.abs(re.y-le.y)>1e-4||Math.abs((B?1:0)-re.presence)>.001||we.length>0;($.speed>0||ve<1||st)&&G&&$e&&(pe=requestAnimationFrame(Te))},P=()=>{pe||ke||!G||!$e||(Fe=performance.now(),pe=requestAnimationFrame(Te))};E.current=()=>{Ne(),P()};let M=V=>{let $=Z.getBoundingClientRect();return{x:(V.clientX-$.left)/Math.max(1,$.width),y:(V.clientY-$.top)/Math.max(1,$.height),inside:V.clientX>=$.left&&V.clientX<=$.right&&V.clientY>=$.top&&V.clientY<=$.bottom}},X=V=>{let $=M(V);!le.inside&&$.inside&&(re.x=$.x,re.y=$.y),le.x=$.x,le.y=$.y,le.inside=$.inside,le.seen=!0,P()},z=V=>{let $=me.current;!M(V).inside||!$.clickPulse||ge||(we.push({age:0}),we.length>Cc&&we.shift(),P())},W=()=>{le.inside=!1,P()},Q=V=>{V.pointerType!=="mouse"&&W()};window.addEventListener("pointermove",X,{passive:!0}),window.addEventListener("pointerdown",z,{passive:!0}),window.addEventListener("pointerup",Q,{passive:!0}),window.addEventListener("pointercancel",Q,{passive:!0}),document.documentElement.addEventListener("pointerleave",W);let Re=V=>{V.preventDefault(),ke=!0,cancelAnimationFrame(pe),pe=0},ie=()=>D(V=>V+1);O.addEventListener("webglcontextlost",Re),O.addEventListener("webglcontextrestored",ie);let ce=new ResizeObserver(()=>{Ne(),P()});ce.observe(Z);let Ie=new IntersectionObserver(V=>{G=V.some($=>$.isIntersecting),P()});Ie.observe(Z);let J=()=>{$e=document.visibilityState!=="hidden",P()};return document.addEventListener("visibilitychange",J),Ne(),P(),()=>{cancelAnimationFrame(pe),E.current=null,ce.disconnect(),Ie.disconnect(),window.removeEventListener("pointermove",X),window.removeEventListener("pointerdown",z),window.removeEventListener("pointerup",Q),window.removeEventListener("pointercancel",Q),document.documentElement.removeEventListener("pointerleave",W),document.removeEventListener("visibilitychange",J),O.removeEventListener("webglcontextlost",Re),O.removeEventListener("webglcontextrestored",ie),L.isContextLost()||(L.deleteVertexArray(Me),L.deleteProgram(de.program))}},[j]),(0,hd.jsx)("div",{ref:R,className:`light-rays${A?` ${A}`:""}`,style:b,children:(0,hd.jsx)("canvas",{ref:g,className:"light-rays__canvas","aria-hidden":"true"})})},Dx=FS;var as=lt(fn(),1);var kx=lt(Lt(),1),Nx=4,Ar=4,Ux=.11,fd=1.3,NS=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,OS=`#version 300 es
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
uniform vec4 uStrikes[${Ar}];
uniform vec4 uStrikeInfo[${Ar}];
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

  for (int b = 0; b < ${Nx}; b++) {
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

  for (int j = 0; j < ${Ar}; j++) {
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
`,kS=t=>{let e=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(t).trim());if(!e)return[.5,.6,1];let n=e[1].length===3?e[1].replace(/./g,i=>i+i):e[1];return[0,2,4].map(i=>parseInt(n.slice(i,i+2),16)/255)},BS=t=>{let e=Math.min(1,Math.max(0,t));return e*e*e*(e*(e*6-15)+10)},Fx=(t,e,n)=>{let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i},zS=["uResolution","uPhase","uColor","uIntensity","uSize","uThickness","uGlow","uFlicker","uBranches","uXOffset","uAngle","uSpread","uBolts","uPointer","uStrikes","uStrikeInfo","uFlash","uIntro","uLight","uFade","uOpacity"],VS=({color:t="#4d6bff",bolts:e=1,spread:n=.6,branches:i=.5,xOffset:r=0,angle:s=0,size:o=1,thickness:a=1,glow:l=1,intensity:c=1,speed:h=1,flicker:d=.6,mouseInteraction:f=!0,mouseStrength:p=1,clickStrike:v=!0,intro:S=!0,fade:m=0,opacity:u=1,lightMode:_=!1,paused:y=!1,dpr:w,className:H="",style:U})=>{let F=(0,as.useRef)(null),k=(0,as.useRef)(null),A={color:t,bolts:e,spread:n,branches:i,xOffset:r,angle:s,size:o,thickness:a,glow:l,intensity:c,speed:h,flicker:d,mouseInteraction:f,mouseStrength:p,clickStrike:v,intro:S,fade:m,opacity:u,lightMode:_,paused:y,dpr:w},b=(0,as.useRef)(A);return b.current=A,(0,as.useEffect)(()=>{let R=F.current;if(!R)return;let g=R.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!g)return;let E=g.createProgram();if(g.attachShader(E,Fx(g,g.VERTEX_SHADER,NS)),g.attachShader(E,Fx(g,g.FRAGMENT_SHADER,OS)),g.linkProgram(E),!g.getProgramParameter(E,g.LINK_STATUS))return;let j=Object.fromEntries(zS.map(M=>[M,g.getUniformLocation(E,M)])),D=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,D),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);let oe=g.getAttribLocation(E,"aPosition"),me=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Z={width:1,height:1,left:0,top:0},O={x:0,y:0,vx:0,vy:0,tx:0,ty:0,presence:0,inside:!1},L=Array.from({length:Ar},()=>({x:0,y:0,born:-1,seed:0,reach:2})),de=new Float32Array(Ar*4),ge=new Float32Array(Ar*4),Me=0,q=.21,le=b.current.intro&&!me?-1:null,be=!0,re=0,we=0,ne=!1,Se=()=>{let M=R.getBoundingClientRect(),X=Math.min(b.current.dpr??window.devicePixelRatio??1,2);Z.width=Math.max(1,M.width),Z.height=Math.max(1,M.height),Z.left=M.left,Z.top=M.top;let z=Math.max(1,Math.round(Z.width*X)),W=Math.max(1,Math.round(Z.height*X));(R.width!==z||R.height!==W)&&(R.width=z,R.height=W)},ve=(M,X)=>[(2*M-Z.width)/Z.height,(Z.height-2*X)/Z.height],pe=M=>{let X=b.current,z=kS(X.color),W=0;for(let ce=0;ce<Ar;ce++){let Ie=L[ce],J=Ie.born<0?-1:(M-Ie.born)/1e3,V=ce*4;if(J<0||J>fd){de.fill(0,V,V+4),ge.fill(0,V,V+4);continue}let $=Math.min(1,J/Ux),ae=J-Ux,fe=.45+.35*$;ae>=0&&(fe=1.8*Math.exp(-ae*5.5)*(.85+.2*Math.sin(ae*70)),ae>.17&&(fe+=Math.exp(-(ae-.17)*9)),ae>.33&&(fe+=.7*Math.exp(-(ae-.33)*10)),W+=.5*Math.exp(-ae*9),ae>.17&&(W+=.25*Math.exp(-(ae-.17)*12))),fe*=1-BS((J-(fd-.4))/.4),de[V]=Ie.x,de[V+1]=Ie.y,de[V+2]=Ie.reach*(1-$**1.6),de[V+3]=fe,ge[V]=Ie.seed,ge[V+1]=Ie.reach,ge[V+2]=ae>=0?1:0,ge[V+3]=0}let Q=le===null?1:le<0?0:Math.min(1,(M-le)/420),[Re,ie]=ve(O.x,O.y);g.viewport(0,0,R.width,R.height),g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT),g.useProgram(E),g.bindBuffer(g.ARRAY_BUFFER,D),g.enableVertexAttribArray(oe),g.vertexAttribPointer(oe,2,g.FLOAT,!1,0,0),g.uniform2f(j.uResolution,R.width,R.height),g.uniform1f(j.uPhase,q),g.uniform3f(j.uColor,z[0],z[1],z[2]),g.uniform1f(j.uIntensity,Math.max(0,X.intensity)),g.uniform1f(j.uSize,Math.max(.05,X.size)),g.uniform1f(j.uThickness,Math.max(0,X.thickness)),g.uniform1f(j.uGlow,Math.max(.01,X.glow)),g.uniform1f(j.uFlicker,me?0:Math.min(1,Math.max(0,X.flicker))),g.uniform1f(j.uBranches,Math.min(1,Math.max(0,X.branches))),g.uniform1f(j.uXOffset,X.xOffset),g.uniform1f(j.uAngle,X.angle*Math.PI/180),g.uniform1f(j.uSpread,X.spread),g.uniform1i(j.uBolts,Math.min(Nx,Math.max(1,Math.round(X.bolts)))),g.uniform4f(j.uPointer,Re,ie,O.presence,Math.max(0,X.mouseStrength)),g.uniform4fv(j.uStrikes,de),g.uniform4fv(j.uStrikeInfo,ge),g.uniform1f(j.uFlash,Math.min(1,W)),g.uniform1f(j.uIntro,Q),g.uniform1f(j.uLight,X.lightMode?1:0),g.uniform1f(j.uFade,Math.min(1,Math.max(0,X.fade))),g.uniform1f(j.uOpacity,Math.min(1,Math.max(0,X.opacity))),g.drawArrays(g.TRIANGLE_STRIP,0,4)},Fe=M=>{if(re=0,ne||!be||document.hidden)return;let X=b.current,z=Math.min(.05,(M-we)/1e3||0);we=M,le!==null&&le<0&&(le=M),!X.paused&&!me&&(q=(q+z*Math.max(0,X.speed)/10)%1);let W=Math.max(1,Math.ceil(z/(1/120))),Q=z/W;for(let V=0;V<W;V++)O.vx+=(120*(O.tx-O.x)-19*O.vx)*Q,O.vy+=(120*(O.ty-O.y)-19*O.vy)*Q,O.x+=O.vx*Q,O.y+=O.vy*Q;let Re=X.mouseInteraction&&O.inside&&!me?1:0;O.presence+=(Re-O.presence)*(1-Math.exp(-z/(Re>O.presence?.3:.55))),pe(M);let ie=L.some(V=>V.born>=0&&M-V.born<fd*1e3+50),ce=le!==null&&M-le<450,Ie=!X.paused&&!me&&X.speed>0,J=Math.abs(Re-O.presence)>.002||Math.abs(O.vx)+Math.abs(O.vy)>.5;(Ie||ie||ce||J)&&(re=requestAnimationFrame(Fe))},G=()=>{re||ne||!be||document.hidden||(we=performance.now(),re=requestAnimationFrame(Fe))},$e=M=>{let X=R.getBoundingClientRect(),z=M.clientX-X.left,W=M.clientY-X.top;return[z,W,z>=0&&W>=0&&z<=X.width&&W<=X.height]},ke=M=>{let[X,z,W]=$e(M);W&&!O.inside&&O.presence<.02&&(O.x=X,O.y=z,O.vx=O.vy=0),O.tx=X,O.ty=z,O.inside=W,b.current.mouseInteraction&&G()},Be=M=>{M.relatedTarget||(O.inside=!1,G())},Ee=M=>{if(!b.current.clickStrike||me)return;let[X,z,W]=$e(M);if(!W)return;let[Q,Re]=ve(X,z),ie=b.current.angle*Math.PI/180,ce=Math.sin(ie),Ie=Math.cos(ie),J=Z.width/Z.height*Math.abs(ce)+Math.abs(Ie),V=L[Me];Me=(Me+1)%Ar,V.x=Q,V.y=Re,V.reach=J-(-ce*Q+Ie*Re)+.2,V.born=performance.now(),V.seed=Math.random()*100,G()};window.addEventListener("pointermove",ke,{passive:!0}),window.addEventListener("pointerdown",Ee,{passive:!0}),window.addEventListener("pointerout",Be);let Ne=new ResizeObserver(()=>{Se(),pe(performance.now()),G()});Ne.observe(R);let Te=new IntersectionObserver(([M])=>{be=M.isIntersecting,be&&G()});Te.observe(R);let P=()=>{document.hidden||G()};return document.addEventListener("visibilitychange",P),Se(),pe(performance.now()),G(),k.current={refresh:()=>{Se(),pe(performance.now()),G()}},()=>{ne=!0,cancelAnimationFrame(re),Ne.disconnect(),Te.disconnect(),window.removeEventListener("pointermove",ke),window.removeEventListener("pointerdown",Ee),window.removeEventListener("pointerout",Be),document.removeEventListener("visibilitychange",P),g.deleteBuffer(D),g.deleteProgram(E),k.current=null}},[]),(0,as.useEffect)(()=>{k.current?.refresh()},[t,e,n,i,r,s,o,a,l,c,h,d,m,u,_,y,w]),(0,kx.jsx)("canvas",{ref:F,className:`lightning-container ${H}`.trim(),style:U})},Ox=VS;var Rr=lt(fn(),1);var pd=lt(Lt(),1),HS=`#version 300 es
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
`,GS=`#version 300 es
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
`,Bx=t=>{let e=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(t).trim());if(!e)return[1,1,1];let n=e[1].length===3?e[1].replace(/./g,i=>i+i):e[1];return[0,2,4].map(i=>parseInt(n.slice(i,i+2),16)/255)},dd=t=>{let e=Math.min(1,Math.max(0,t));return e*e*e*(e*(e*6-15)+10)},WS=t=>{let n=t-1;return 1+n*n*((1.9+1)*n+1.9)},zx=(t,e,n)=>{let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i},XS=({dotSize:t=5,gap:e=18,baseColor:n="#3a3446",activeColor:i="#ffffff",proximity:r=140,strength:s=1,bounce:o=.6,tension:a=.4,returnDuration:l=.8,shockRadius:c=320,shockStrength:h=5,swell:d=.8,stretch:f=.5,glow:p=.5,shape:v="circle",fade:S=0,opacity:m=1,intro:u=!0,mouseInteraction:_=!0,clickShock:y=!0,paused:w=!1,dpr:H,className:U="",style:F})=>{let k=(0,Rr.useRef)(null),A=(0,Rr.useRef)(null),b={dotSize:t,gap:e,baseColor:n,activeColor:i,proximity:r,strength:s,bounce:o,tension:a,returnDuration:l,shockRadius:c,shockStrength:h,swell:d,stretch:f,glow:p,shape:v,fade:S,opacity:m,intro:u,mouseInteraction:_,clickShock:y,paused:w,dpr:H},R=(0,Rr.useRef)(b);return R.current=b,(0,Rr.useEffect)(()=>{let g=k.current;if(!g)return;let E=g.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!E)return;let j=E.createProgram();if(E.attachShader(j,zx(E,E.VERTEX_SHADER,HS)),E.attachShader(j,zx(E,E.FRAGMENT_SHADER,GS)),E.linkProgram(j),!E.getProgramParameter(j,E.LINK_STATUS))return;let D={};for(let J of["uResolution","uSize","uSwell","uStretch","uGlow","uBase","uActive","uOpacity","uFade","uShape"])D[J]=E.getUniformLocation(j,J);let oe=E.createVertexArray();E.bindVertexArray(oe);let me=E.createBuffer();E.bindBuffer(E.ARRAY_BUFFER,me),E.bufferData(E.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),E.STATIC_DRAW),E.enableVertexAttribArray(0),E.vertexAttribPointer(0,2,E.FLOAT,!1,0,0);let Z=E.createBuffer();E.bindBuffer(E.ARRAY_BUFFER,Z),E.enableVertexAttribArray(1),E.vertexAttribPointer(1,4,E.FLOAT,!1,24,0),E.vertexAttribDivisor(1,1),E.enableVertexAttribArray(2),E.vertexAttribPointer(2,2,E.FLOAT,!1,24,16),E.vertexAttribDivisor(2,1),E.bindVertexArray(null);let O=window.matchMedia("(prefers-reduced-motion: reduce)").matches,L={width:0,height:0,left:0,top:0,ratio:1},de={count:0,cols:1,rows:1,cell:1,centerX:0,centerY:0,reach:1},ge=new Float32Array(0),Me=new Float32Array(0),q=new Float32Array(0),le=new Float32Array(0),be=new Float32Array(0),re=new Float32Array(0),we=new Float32Array(0),ne=new Float32Array(0),Se={x:0,y:0,vx:0,vy:0,time:0,inside:!1,presence:0},ve=[],pe=R.current.intro&&!O?-1:null,Fe=!0,G=0,$e=0,ke=()=>{let{dotSize:J,gap:V}=R.current,$=Math.max(2,J+V),ae=Math.max(1,Math.floor((L.width+V)/$)),fe=Math.max(1,Math.floor((L.height+V)/$)),Le=(L.width-(ae*$-V))/2+J/2,ue=(L.height-(fe*$-V))/2+J/2,_e=ae*fe;ge=new Float32Array(_e*2),Me=new Float32Array(_e*2),q=new Float32Array(_e*2),le=new Float32Array(_e*2),be=new Float32Array(_e*2),re=new Float32Array(_e*4),we=new Float32Array(_e),ne=new Float32Array(_e*6);for(let B=0;B<fe;B++)for(let xe=0;xe<ae;xe++){let se=(B*ae+xe)*2;ge[se]=Le+xe*$,ge[se+1]=ue+B*$}Object.assign(de,{count:_e,cols:ae,rows:fe,cell:$,centerX:L.width/2,centerY:L.height/2,reach:Math.hypot(L.width,L.height)/2}),E.bindBuffer(E.ARRAY_BUFFER,Z),E.bufferData(E.ARRAY_BUFFER,ne.byteLength,E.DYNAMIC_DRAW)},Be=()=>{let J=g.getBoundingClientRect(),V=Math.min(R.current.dpr??window.devicePixelRatio??1,2),$=Math.max(1,Math.round(J.width)),ae=Math.max(1,Math.round(J.height));Object.assign(L,{width:$,height:ae,left:J.left,top:J.top,ratio:V}),g.width=Math.round($*V),g.height=Math.round(ae*V),ke(),Ne(performance.now())},Ee=(J,V)=>{let $=R.current,ae=O?0:1,fe=1-.85*Math.min(1,Math.max(0,$.bounce)),Le=4/(fe*Math.max(.2,$.returnDuration)),ue=Le*Le,_e=2*fe*Le,B=Math.max(1,$.proximity),xe=Math.hypot(Se.vx,Se.vy),se=$.mouseInteraction&&Se.inside?6500*Math.tanh(xe/900)*$.strength*ae:0,he=xe>.001?Se.vx/xe:0,De=xe>.001?Se.vy/xe:0,K=de.cell*1.4,Ce=650,ye=ve.map(et=>{let tt=(V-et.start)/1e3*Ce,ut=dd(1-tt/Math.max(1,$.shockRadius));return{...et,front:tt,amplitude:ut*$.shockStrength*de.cell*.24*ae}}),ze=(Math.max(0,$.tension)*900)**2/(de.cell*de.cell),Ge=Math.sqrt(ze)*.06,qe=Math.sqrt(ue+8*ze)+_e+8*Ge,st=Math.min(24,Math.max(1,Math.ceil(J/Math.min(1/120,1.2/qe)))),vt=J/st;for(let et=0;et<de.count;et++){let tt=et*2,ut=ge[tt],Ze=ge[tt+1],yt=0,Ut=0;if(se>0){let C=ut+Me[tt]-Se.x,I=Ze+Me[tt+1]-Se.y,Y=Math.hypot(C,I);if(Y<B){let ee=dd(1-Y/B)*se,Pe=Y>.001?C/Y:0,Ae=Y>.001?I/Y:0;yt+=ee*(he+Pe*.6),Ut+=ee*(De+Ae*.6)}}let Bt=0,Tt=0,T=0,N=0;for(let C of ye){if(C.amplitude<=0)continue;let I=ut-C.x,Y=Ze-C.y,ee=Math.hypot(I,Y),Pe=(ee-C.front)/K;if(Math.abs(Pe)<3&&ee>.001){let Ae=I/ee,He=Y/ee,We=Math.exp(-Pe*Pe),Oe=C.amplitude*We,je=C.amplitude*2*Pe*We/K*Ce;Bt+=Ae*Oe,Tt+=He*Oe,T+=Ae*je,N+=He*je,yt+=Ae*Oe*ue*.35,Ut+=He*Oe*ue*.35}}le[tt]=yt,le[tt+1]=Ut;let x=et*4;re[x]=Bt,re[x+1]=Tt,re[x+2]=T,re[x+3]=N}let{cols:xt,rows:it}=de,ct=xt*2;for(let et=0;et<st;et++){for(let tt=0;tt<it;tt++)for(let ut=0;ut<xt;ut++){let Ze=(tt*xt+ut)*2,yt=le[Ze]-ue*Me[Ze]-_e*q[Ze],Ut=le[Ze+1]-ue*Me[Ze+1]-_e*q[Ze+1];if(ze>0){let Bt=-4*Me[Ze],Tt=-4*Me[Ze+1],T=-4*q[Ze],N=-4*q[Ze+1];ut>0&&(Bt+=Me[Ze-2],Tt+=Me[Ze-1],T+=q[Ze-2],N+=q[Ze-1]),ut<xt-1&&(Bt+=Me[Ze+2],Tt+=Me[Ze+3],T+=q[Ze+2],N+=q[Ze+3]),tt>0&&(Bt+=Me[Ze-ct],Tt+=Me[Ze-ct+1],T+=q[Ze-ct],N+=q[Ze-ct+1]),tt<it-1&&(Bt+=Me[Ze+ct],Tt+=Me[Ze+ct+1],T+=q[Ze+ct],N+=q[Ze+ct+1]),yt+=ze*Bt+Ge*T,Ut+=ze*Tt+Ge*N}be[Ze]=q[Ze]+yt*vt,be[Ze+1]=q[Ze+1]+Ut*vt}for(let tt=0;tt<Me.length;tt++)q[tt]=be[tt],Me[tt]+=q[tt]*vt}for(let et=0;et<de.count;et++){let tt=et*2,ut=et*4;we[et]=Math.min(1,Math.hypot(q[tt]+re[ut+2],q[tt+1]+re[ut+3])/380*.85+Math.hypot(Me[tt]+re[ut],Me[tt+1]+re[ut+1])/(de.cell*2.2)*.35)}for(let et=ve.length-1;et>=0;et--)ye[et].front>$.shockRadius+K*3&&ve.splice(et,1);let Ht=1-Math.exp(-J/.08);Se.vx-=Se.vx*Ht,Se.vy-=Se.vy*Ht;let kt=$.mouseInteraction&&Se.inside?1:0;Se.presence+=(kt-Se.presence)*(1-Math.exp(-J/.2))},Ne=J=>{let V=R.current,$=Math.max(1,V.proximity),fe=(pe===null?1/0:pe<0?0:(J-pe)/1e3)*de.reach*1.25,Le=de.cell*4;for(let B=0;B<de.count;B++){let xe=B*2,se=B*4,he=ge[xe]+Me[xe]+re[se],De=ge[xe+1]+Me[xe+1]+re[se+1],K=we[B];if(Se.presence>.001){let ze=Math.hypot(he-Se.x,De-Se.y);ze<$&&(K=Math.max(K,dd(1-ze/$)*.4*Se.presence))}let Ce=1;if(pe!==null){let ze=Math.hypot(ge[xe]-de.centerX,ge[xe+1]-de.centerY),Ge=Math.min(1,Math.max(0,(fe-ze)/Le));Ce=Ge>=1?1:Math.max(0,WS(Ge)),K=Math.max(K,Math.sin(Ge*Math.PI)*.6)}let ye=B*6;ne[ye]=he,ne[ye+1]=De,ne[ye+2]=q[xe]+re[se+2],ne[ye+3]=q[xe+1]+re[se+3],ne[ye+4]=K,ne[ye+5]=Ce}let ue=Bx(V.baseColor),_e=Bx(V.activeColor);E.viewport(0,0,g.width,g.height),E.clearColor(0,0,0,0),E.clear(E.COLOR_BUFFER_BIT),E.enable(E.BLEND),E.blendFunc(E.ONE,E.ONE_MINUS_SRC_ALPHA),E.useProgram(j),E.uniform2f(D.uResolution,L.width,L.height),E.uniform1f(D.uSize,Math.max(.5,V.dotSize)),E.uniform1f(D.uSwell,O?0:Math.max(0,V.swell)),E.uniform1f(D.uStretch,O?0:Math.max(0,V.stretch)),E.uniform1f(D.uGlow,Math.max(0,V.glow)),E.uniform3f(D.uBase,ue[0],ue[1],ue[2]),E.uniform3f(D.uActive,_e[0],_e[1],_e[2]),E.uniform1f(D.uOpacity,Math.min(1,Math.max(0,V.opacity))),E.uniform1f(D.uFade,Math.min(1,Math.max(0,V.fade))),E.uniform1i(D.uShape,V.shape==="square"?1:0),E.bindVertexArray(oe),E.bindBuffer(E.ARRAY_BUFFER,Z),E.bufferSubData(E.ARRAY_BUFFER,0,ne),E.drawArraysInstanced(E.TRIANGLE_STRIP,0,4,de.count),E.bindVertexArray(null)},Te=J=>{if(ve.length)return!1;if(pe!==null){if(pe<0||(J-pe)/1e3<1.6)return!1;pe=null}if(Math.abs(Se.vx)+Math.abs(Se.vy)>1)return!1;let V=R.current.mouseInteraction&&Se.inside?1:0;if(Math.abs(V-Se.presence)>.002)return!1;for(let $=0;$<Me.length;$++)if(Math.abs(Me[$])>.02||Math.abs(q[$])>.5)return!1;return!0},P=J=>{if(G=0,R.current.paused||!Fe)return;pe!==null&&pe<0&&(pe=J);let V=Math.min(.05,(J-$e)/1e3||0);$e=J,Ee(V,J),Ne(J),Te(J)||(G=requestAnimationFrame(P))},M=()=>{G||R.current.paused||!Fe||($e=performance.now(),G=requestAnimationFrame(P))},X=J=>{let V=g.getBoundingClientRect();return L.left=V.left,L.top=V.top,[J.clientX-V.left,J.clientY-V.top]},z=J=>{if(!R.current.mouseInteraction)return;let[V,$]=X(J),ae=V>=0&&$>=0&&V<=L.width&&$<=L.height,fe=J.timeStamp||performance.now();if(ae&&Se.inside&&Se.time){let Le=Math.max(4,fe-Se.time)/1e3,ue=(V-Se.x)/Le,_e=($-Se.y)/Le;Se.vx+=(ue-Se.vx)*.6,Se.vy+=(_e-Se.vy)*.6}else Se.vx=0,Se.vy=0;Se.x=V,Se.y=$,Se.time=fe,(ae!==Se.inside||ae)&&(Se.inside=ae,M())},W=()=>{Se.inside=!1,Se.time=0,M()},Q=J=>{J.relatedTarget||W()},Re=J=>{if(!R.current.clickShock||O)return;let[V,$]=X(J);V<0||$<0||V>L.width||$>L.height||(ve.push({x:V,y:$,start:performance.now()}),ve.length>6&&ve.shift(),M())};window.addEventListener("pointermove",z,{passive:!0}),window.addEventListener("pointerdown",Re,{passive:!0}),window.addEventListener("pointerout",Q),window.addEventListener("blur",W);let ie=new ResizeObserver(()=>{Be(),M()});ie.observe(g);let ce=new IntersectionObserver(([J])=>{Fe=J.isIntersecting,Fe&&M()});ce.observe(g);let Ie=()=>{document.hidden?(cancelAnimationFrame(G),G=0):M()};return document.addEventListener("visibilitychange",Ie),Be(),M(),A.current={rebuild:()=>{ke(),Ne(performance.now()),M()},refresh:()=>{Ne(performance.now()),M()}},()=>{cancelAnimationFrame(G),ie.disconnect(),ce.disconnect(),window.removeEventListener("pointermove",z),window.removeEventListener("pointerdown",Re),window.removeEventListener("pointerout",Q),window.removeEventListener("blur",W),document.removeEventListener("visibilitychange",Ie),E.deleteBuffer(me),E.deleteBuffer(Z),E.deleteVertexArray(oe),E.deleteProgram(j),A.current=null}},[]),(0,Rr.useEffect)(()=>{A.current?.rebuild()},[t,e]),(0,Rr.useEffect)(()=>{A.current?.refresh()},[n,i,d,f,p,v,S,m,w,r,_]),(0,pd.jsx)("div",{className:`dot-grid ${U}`.trim(),style:F,children:(0,pd.jsx)("canvas",{ref:k,className:"dot-grid__canvas"})})},Vx=XS;var bi=lt(fn(),1);var vd=lt(Lt(),1),Hx=4,Gx=4,qS=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,YS=`#version 300 es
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
}`,$S=`#version 300 es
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
}`,ZS=`#version 300 es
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
}`,KS=`#version 300 es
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
}`,Wx={low:.35,medium:.5,high:.7},Xx=.2,JS=2.4,qx=1.5,Yx={rotate:0,rotate3d:1,hover:2},Cr=(t,e,n)=>Math.min(n,Math.max(e,t)),$x=t=>{if(t==null)return 0;if(typeof t=="number")return t;let e=parseFloat(String(t).trim().replace("px",""));return Number.isNaN(e)?0:e},md=t=>{let e=Math.cos(t),n=Math.sin(t);return[1,0,0,0,e,-n,0,n,e]},gd=t=>{let e=Math.cos(t),n=Math.sin(t);return[e,0,n,0,1,0,-n,0,e]},jS=t=>{let e=Math.cos(t),n=Math.sin(t);return[e,-n,0,n,e,0,0,0,1]},La=(t,e)=>{let n=new Float32Array(9);for(let i=0;i<3;i++)for(let r=0;r<3;r++)n[i*3+r]=t[r]*e[i*3]+t[3+r]*e[i*3+1]+t[6+r]*e[i*3+2];return n},Zx=(t,e,n)=>{let i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:(t.deleteShader(i),null)):null},Pc=(t,e)=>{let n=Zx(t,t.VERTEX_SHADER,qS),i=Zx(t,t.FRAGMENT_SHADER,e),r=t.createProgram();if(!n||!i||!r)return null;if(t.attachShader(r,n),t.attachShader(r,i),t.bindAttribLocation(r,0,"aPosition"),t.linkProgram(r),t.deleteShader(n),t.deleteShader(i),!t.getProgramParameter(r,t.LINK_STATUS))return t.deleteProgram(r),null;let s={},o=t.getProgramParameter(r,t.ACTIVE_UNIFORMS);for(let a=0;a<o;a++){let l=t.getActiveUniform(r,a);l&&(s[l.name.replace(/\[0\]$/,"")]=t.getUniformLocation(r,l.name))}return{program:r,uniforms:s}},QS=({colors:t,intensity:e=2,speed:n=.5,animationType:i="rotate3d",distort:r=0,rayCount:s=0,rayWidth:o=1,zoom:a=1,twist:l=0,flow:c=0,centerFade:h=1,grain:d=.8,glow:f=0,offset:p,mouseInteraction:v=!0,mouseStrength:S=.5,hoverDampness:m=.25,clickBurst:u=!0,intro:_=!0,fade:y=0,quality:w="high",resolution:H,lightMode:U=!1,mixBlendMode:F,paused:k=!1,dpr:A,className:b="",style:R})=>{let g=(0,bi.useRef)(null),E=(0,bi.useRef)(null),j=(0,bi.useRef)(null),D=(0,bi.useRef)(null),[oe,me]=(0,bi.useState)(0);return D.current={colors:Array.isArray(t)?t.slice(0,64).map(String):[],intensity:Math.max(0,e),speed:n,animation:Yx[i]??Yx.rotate3d,distort:Math.max(0,r),rayCount:Math.max(0,Math.floor(s??0)),rayWidth:Cr(o,.2,2.5),zoom:Math.max(.05,a),twist:l,flow:c,centerFade:Cr(h,.5,3),grain:Cr(d,.3,1),glow:Math.max(0,f),offsetX:$x(p?.x),offsetY:$x(p?.y),mouseInteraction:v,mouseStrength:Math.max(0,S),hoverDampness:Cr(m,0,1),clickBurst:u,intro:_,fade:Cr(y,0,1),scale:Cr(H??Wx[w]??Wx.high,Xx,1),lightMode:U,paused:k,dpr:A},(0,bi.useEffect)(()=>{let Z=g.current,O=E.current,L=O?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!Z||!O||!L)return;let de=!!L.getExtension("EXT_color_buffer_float"),ge=Pc(L,YS),Me=Pc(L,$S),q=Pc(L,ZS),le=Pc(L,KS);if(!ge||!Me||!q||!le)return;let be=K=>{K.preventDefault()},re=()=>me(K=>K+1);O.addEventListener("webglcontextlost",be),O.addEventListener("webglcontextrestored",re);let we=L.createBuffer(),ne=L.createVertexArray();L.bindVertexArray(ne),L.bindBuffer(L.ARRAY_BUFFER,we),L.bufferData(L.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),L.STATIC_DRAW),L.enableVertexAttribArray(0),L.vertexAttribPointer(0,2,L.FLOAT,!1,0,0);let Se=de?L.RGBA16F:L.RGBA8,ve=de?1:.25,pe=()=>({texture:null,framebuffer:L.createFramebuffer(),width:0,height:0}),Fe=pe(),G=Array.from({length:Hx},()=>[pe(),pe()]),$e=(K,Ce,ye)=>{K.texture&&K.width===Ce&&K.height===ye||(K.texture&&L.deleteTexture(K.texture),K.texture=L.createTexture(),K.width=Ce,K.height=ye,L.bindTexture(L.TEXTURE_2D,K.texture),L.texStorage2D(L.TEXTURE_2D,1,Se,Ce,ye),L.texParameteri(L.TEXTURE_2D,L.TEXTURE_MIN_FILTER,L.LINEAR),L.texParameteri(L.TEXTURE_2D,L.TEXTURE_MAG_FILTER,L.LINEAR),L.texParameteri(L.TEXTURE_2D,L.TEXTURE_WRAP_S,L.CLAMP_TO_EDGE),L.texParameteri(L.TEXTURE_2D,L.TEXTURE_WRAP_T,L.CLAMP_TO_EDGE),L.bindFramebuffer(L.FRAMEBUFFER,K.framebuffer),L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,K.texture,0))},ke=(K,Ce)=>(L.bindFramebuffer(L.FRAMEBUFFER,K?K.framebuffer:null),L.viewport(0,0,K?K.width:O.width,K?K.height:O.height),L.useProgram(Ce.program),Ce.uniforms),Be=(K,Ce)=>{L.activeTexture(L.TEXTURE0+K),L.bindTexture(L.TEXTURE_2D,Ce)},Ee=L.createTexture(),Ne=null,Te=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),P=K=>{if(!Te)return[255,255,255];Te.clearRect(0,0,1,1),Te.fillStyle="#ffffff",Te.fillStyle=K,Te.fillRect(0,0,1,1);let[Ce,ye,ze]=Te.getImageData(0,0,1,1).data;return[Ce,ye,ze]},M=K=>{let Ce=K.join("|");if(Ce===Ne)return;Ne=Ce;let ye=Math.max(1,K.length),ze=new Uint8Array(ye*4).fill(255);K.forEach((Ge,qe)=>ze.set(P(Ge),qe*4)),L.bindTexture(L.TEXTURE_2D,Ee),L.pixelStorei(L.UNPACK_ALIGNMENT,1),L.texImage2D(L.TEXTURE_2D,0,L.RGBA,ye,1,0,L.RGBA,L.UNSIGNED_BYTE,ze),L.texParameteri(L.TEXTURE_2D,L.TEXTURE_MIN_FILTER,L.LINEAR),L.texParameteri(L.TEXTURE_2D,L.TEXTURE_MAG_FILTER,L.LINEAR),L.texParameteri(L.TEXTURE_2D,L.TEXTURE_WRAP_S,L.CLAMP_TO_EDGE),L.texParameteri(L.TEXTURE_2D,L.TEXTURE_WRAP_T,L.CLAMP_TO_EDGE)},X=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,z={x:0,y:0,inside:!1},W={time:0,phase:0,flow:0,kick:0,intro:D.current.intro&&!X?0:1,hoverX:.5,hoverY:.5,smoothX:0,smoothY:0,touch:0,governor:1,slow:0,quick:0},Q=[],Re=new Float32Array(Gx*4),ie=0,ce=0,Ie=!0,J=()=>{let K=D.current,Ce=O.width,ye=O.height,ze=Math.max(1,Z.clientWidth),Ge=Math.max(1,Z.clientHeight),qe=Math.max(Xx,K.scale*W.governor),st=Math.max(1,Math.round(Ce*qe)),vt=Math.max(1,Math.round(ye*qe)),xt=st===Ce&&vt===ye;L.bindVertexArray(ne),$e(Fe,st,vt),G.forEach((x,C)=>{let I=Math.max(1,Math.round(ze/2**(C+1))),Y=Math.max(1,Math.round(Ge/2**(C+1)));$e(x[0],I,Y),$e(x[1],I,Y)}),M(K.colors);let it=st/ze,ct=K.mouseInteraction?W.touch:0,Ht=ze>0?W.smoothX/ze*2-1:0,kt=Ge>0?W.smoothY/Ge*2-1:0,et=.06*K.mouseStrength*ct*Math.min(st,vt)*.5,tt=K.offsetX*it+Ht*et,ut=K.offsetY*it-kt*et,Ze=W.phase,yt;if(K.animation===0){let x=Ze*.2,C=Math.cos(x);yt=[C,0,Math.cos(x+11),0,1,0,Math.cos(x+33),0,C]}else if(K.animation===1)yt=La(La(jS(Ze*.17),gd(Ze*.21)),md(Ze*.31));else{let x=W.hoverX*2-1,C=W.hoverY*2-1;yt=La(gd(x*.6),md(C*.6))}if(K.animation!==2&&ct>0){let x=.3*K.mouseStrength*ct;yt=La(yt,La(gd(Ht*x),md(kt*x)))}Re.fill(0),Q.forEach((x,C)=>{let I=x.age/qx;Re.set([x.age*1.7,1.6*Math.pow(1-I,1.6),.2+x.age*.16,.35*Math.exp(-x.age*7)],C*4)});let Ut=.5*Math.min(st,vt),Bt=Math.hypot(st*.5+Math.abs(tt),vt*.5+Math.abs(ut))/Math.max(Ut,1),Tt=1-Math.pow(1-W.intro,3),T=ke(Fe,ge);if(Be(0,Ee),L.uniform1i(T.uGradient,0),L.uniform2f(T.uResolution,st,vt),L.uniform1f(T.uTime,W.time),L.uniform1f(T.uPhase,Ze),L.uniform1f(T.uIntensity,K.intensity),L.uniformMatrix3fv(T.uOrient,!1,yt),L.uniform1i(T.uColorCount,K.colors.length),L.uniform1f(T.uDistort,K.distort),L.uniform2f(T.uOffset,tt,ut),L.uniform1f(T.uNoiseAmount,K.grain),L.uniform1i(T.uRayCount,K.rayCount),L.uniform1f(T.uZoom,K.zoom),L.uniform1f(T.uRayWidth,K.rayWidth),L.uniform1f(T.uTwist,K.twist),L.uniform1f(T.uFlow,W.flow),L.uniform1f(T.uCenterFade,K.centerFade*Math.max(1,K.zoom)),L.uniform4f(T.uPointer,W.smoothX*it,(Ge-W.smoothY)*it,K.mouseInteraction?.7*K.mouseStrength*ct:0,.45),L.uniform4fv(T.uPulses,Re),L.uniform3f(T.uIntro,Tt*(Bt+.6)/.7,1.6*(1-W.intro),W.intro<1?1:0),L.uniform1f(T.uEncode,ve),L.drawArrays(L.TRIANGLES,0,3),K.glow>0){let x=Fe;G.forEach(([C,I])=>{let Y=ke(C,Me);Be(0,x.texture),L.uniform1i(Y.uSource,0),L.uniform2f(Y.uTarget,C.width,C.height),L.uniform2f(Y.uTexel,1/x.width,1/x.height),L.uniform1f(Y.uLimit,3*ve),L.drawArrays(L.TRIANGLES,0,3);let ee=ke(I,q);Be(0,C.texture),L.uniform1i(ee.uSource,0),L.uniform2f(ee.uTarget,I.width,I.height),L.uniform2f(ee.uStep,1/C.width,0),L.drawArrays(L.TRIANGLES,0,3),ee=ke(C,q),Be(0,I.texture),L.uniform1i(ee.uSource,0),L.uniform2f(ee.uTarget,C.width,C.height),L.uniform2f(ee.uStep,0,1/I.height),L.drawArrays(L.TRIANGLES,0,3),x=C})}let N=ke(null,le);Be(0,Fe.texture),L.uniform1i(N.uScene,0),G.forEach(([x],C)=>{Be(C+1,x.texture),L.uniform1i(N[`uBloom${C}`],C+1)}),L.uniform2f(N.uSceneSize,st,vt),L.uniform2f(N.uView,Ce,ye),L.uniform1f(N.uExact,xt?1:0),L.uniform1f(N.uDecode,1/ve),L.uniform1f(N.uBloom,K.glow),L.uniform1f(N.uFade,K.fade),L.uniform1f(N.uLightMode,K.lightMode?1:0),L.drawArrays(L.TRIANGLES,0,3);for(let x=Hx;x>=0;x--)Be(x,null)},V=K=>{K>1/40?(W.slow+=1,W.quick=0):K<1/55&&(W.quick+=1,W.slow=0),W.slow>20?(W.governor=Math.max(.5,W.governor*.85),W.slow=0):W.quick>180&&W.governor<1&&(W.governor=Math.min(1,W.governor*1.1),W.quick=0)},$=K=>{if(ie=0,!Ie||document.hidden)return;let Ce=D.current,ye=ce?Math.min(.05,(K-ce)/1e3):1/60;ce&&V((K-ce)/1e3),ce=K,!Ce.intro||X?W.intro=1:W.intro<1&&(W.intro=Math.min(1,W.intro+ye/JS));let ze=3*Math.pow(1-W.intro,2),Ge=!Ce.paused&&!X;Ge&&(W.time+=ye,W.phase+=ye*Ce.speed*(1+ze)+W.kick*ye,W.flow+=ye*Ce.flow*1.2),W.kick*=Math.exp(-ye*3.5),W.kick<.001&&(W.kick=0);let qe=Ce.mouseInteraction&&z.inside&&!X,st=.02+Ce.hoverDampness*.5,vt=1-Math.exp(-ye/st);if(qe&&W.touch<.01&&(W.smoothX=z.x,W.smoothY=z.y),W.smoothX+=(z.x-W.smoothX)*vt,W.smoothY+=(z.y-W.smoothY)*vt,W.touch+=((qe?1:0)-W.touch)*(1-Math.exp(-ye*(qe?5:2.5))),Ce.animation===2&&z.inside){let it=Math.max(1,Z.clientWidth),ct=Math.max(1,Z.clientHeight);W.hoverX+=(Cr(z.x/it,0,1)-W.hoverX)*vt,W.hoverY+=(Cr(z.y/ct,0,1)-W.hoverY)*vt}for(let it=Q.length-1;it>=0;it--)Q[it].age+=ye,Q[it].age>qx&&Q.splice(it,1);J();let xt=W.intro<1||Q.length>0||W.kick>0||Math.abs((qe?1:0)-W.touch)>.002||Math.abs(z.x-W.smoothX)+Math.abs(z.y-W.smoothY)>.2;Ge&&(Ce.speed!==0||Ce.grain>0||Ce.flow!==0)||xt?ie=requestAnimationFrame($):ce=0},ae=()=>{!ie&&Ie&&!document.hidden&&(ie=requestAnimationFrame($))},fe=()=>{let K=D.current,Ce=Math.max(1,Z.clientWidth),ye=Math.max(1,Z.clientHeight),ze=Math.min(K.dpr||window.devicePixelRatio||1,2);O.width=Math.max(1,Math.round(Ce*ze)),O.height=Math.max(1,Math.round(ye*ze)),J(),ae()},Le=K=>{let Ce=Z.getBoundingClientRect(),ye=K.clientX-Ce.left,ze=K.clientY-Ce.top;return{x:ye,y:ze,inside:ye>=0&&ze>=0&&ye<=Ce.width&&ze<=Ce.height}},ue=K=>{let Ce=Le(K);z.x=Ce.x,z.y=Ce.y,z.inside=Ce.inside,ae()},_e=K=>{let Ce=Le(K);if(!Ce.inside)return;z.x=Ce.x,z.y=Ce.y,z.inside=!0;let ye=D.current;ye.mouseInteraction&&ye.clickBurst&&!X&&(Q.length>=Gx&&Q.shift(),Q.push({age:0}),W.kick=Math.min(5,W.kick+2.4)),ae()},B=()=>{z.inside=!1,ae()},xe=()=>{ce=0,ae()},se=new ResizeObserver(fe);se.observe(Z);let he=new IntersectionObserver(K=>{Ie=K.some(Ce=>Ce.isIntersecting),Ie&&(ce=0,ae())});he.observe(Z),window.addEventListener("pointermove",ue,{passive:!0}),window.addEventListener("pointerdown",_e,{passive:!0}),document.documentElement.addEventListener("pointerleave",B),document.addEventListener("visibilitychange",xe),fe();let De=D.current.dpr;return j.current=()=>{let K=D.current;if(K.dpr!==De){De=K.dpr,fe();return}ie||J(),ae()},()=>{cancelAnimationFrame(ie),j.current=null,O.removeEventListener("webglcontextlost",be),O.removeEventListener("webglcontextrestored",re),se.disconnect(),he.disconnect(),window.removeEventListener("pointermove",ue),window.removeEventListener("pointerdown",_e),document.documentElement.removeEventListener("pointerleave",B),document.removeEventListener("visibilitychange",xe),[Fe,...G.flat()].forEach(K=>{K.texture&&L.deleteTexture(K.texture),L.deleteFramebuffer(K.framebuffer)}),L.deleteTexture(Ee),[ge,Me,q,le].forEach(K=>L.deleteProgram(K.program)),L.deleteBuffer(we),L.deleteVertexArray(ne),!O.isConnected&&!L.isContextLost()&&L.getExtension("WEBGL_lose_context")?.loseContext()}},[oe]),(0,bi.useEffect)(()=>{j.current?.()}),(0,vd.jsx)("div",{ref:g,className:`prismatic-burst-container${b?` ${b}`:""}`,style:R,children:(0,vd.jsx)("canvas",{ref:E,className:"prismatic-burst-canvas",style:F&&F!=="none"?{mixBlendMode:F}:void 0,"aria-hidden":"true"})})},Kx=QS;var Pr=lt(fn(),1);var xd=lt(Lt(),1),ew=`#version 300 es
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
}`,tw=`#version 300 es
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
}`,nw=`#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,iw=`#version 300 es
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
}`,Jx=1920,Ei=(t,e,n)=>Math.min(n,Math.max(e,t)),jx=(t,e,n)=>{let i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:(t.deleteShader(i),null)):null},Qx=(t,e,n)=>{let i=jx(t,t.VERTEX_SHADER,e),r=jx(t,t.FRAGMENT_SHADER,n),s=t.createProgram();return!i||!r||!s?null:(t.attachShader(s,i),t.attachShader(s,r),t.linkProgram(s),t.deleteShader(i),t.deleteShader(r),t.getProgramParameter(s,t.LINK_STATUS)?s:(t.deleteProgram(s),null))},ey=(t,e,n)=>{let i={};for(let r of n)i[r]=t.getUniformLocation(e,r);return i},rw=({color:t=[1,1,1],accentColor:e,amplitude:n=1.7,distance:i=.4,enableMouseInteraction:r=!1,lineCount:s=90,thickness:o=.6,softness:a=1.3,speed:l=.6,waves:c=1.05,split:h=.04,fray:d=.5,angle:f=25,seed:p=0,parting:v=0,taper:S=.85,brightness:m=1.4,fade:u=0,opacity:_=1,paused:y=!1,...w})=>{let H=(0,Pr.useRef)(null),U=(0,Pr.useRef)(null),F=(0,Pr.useRef)(null),k=`${Array.isArray(t)?t.join(","):String(t)}|${Array.isArray(e)?e.join(","):String(e??"")}`,A={color:t,accentColor:e,colorKey:k,amplitude:n,distance:i,enableMouseInteraction:r,lineCount:Ei(Math.round(s),1,400),thickness:Math.max(0,o),softness:Math.max(0,a),speed:l,waves:Math.max(0,c),split:Ei(h,0,1),fray:Ei(d,0,1),angle:f,seed:p,parting:Ei(v,0,1),taper:Ei(S,0,1),brightness:Ei(m,.25,2),fade:Ei(u,0,1),opacity:Ei(_,0,1),paused:y},b=(0,Pr.useRef)(A);b.current=A,(0,Pr.useEffect)(()=>{let E=H.current,j=U.current,D=j?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!E||!j||!D)return;let oe=Qx(D,ew,tw),me=Qx(D,nw,iw);if(!oe||!me)return;let Z=ey(D,oe,["uTime","uResolution","uFrame","uAmplitude","uDistance","uMouse","uCount","uThickness","uSoftness","uWaves","uSplit","uFray","uSeed","uTurn","uPart","uTaper","uColor","uAccent"]),O=ey(D,me,["uLines","uResolution","uFade","uOpacity","uCurve"]),L=D.createVertexArray(),de=D.createBuffer();D.bindVertexArray(L),D.bindBuffer(D.ARRAY_BUFFER,de);let ge=D.getAttribLocation(oe,"aPoint");D.enableVertexAttribArray(ge),D.vertexAttribPointer(ge,2,D.FLOAT,!1,0,0);let Me=D.createVertexArray(),q=D.createBuffer();D.bindVertexArray(Me),D.bindBuffer(D.ARRAY_BUFFER,q),D.bufferData(D.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),D.STATIC_DRAW);let le=D.getAttribLocation(me,"aPosition");D.enableVertexAttribArray(le),D.vertexAttribPointer(le,2,D.FLOAT,!1,0,0),D.bindVertexArray(null);let be=D.createTexture(),re=D.createFramebuffer();D.bindTexture(D.TEXTURE_2D,be),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MIN_FILTER,D.NEAREST),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MAG_FILTER,D.NEAREST),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_S,D.CLAMP_TO_EDGE),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_T,D.CLAMP_TO_EDGE);let we=document.createElement("canvas");we.width=1,we.height=1;let ne=we.getContext("2d",{willReadFrequently:!0}),Se=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,ve={time:0,width:1,height:1,segments:0,colorKey:"",color:[1,1,1],accent:[1,1,1],mouse:[.5,.5],targetMouse:[.5,.5],pointer:[0,0],targetPointer:[0,0],presence:0,inside:!1},pe=0,Fe=0,G=!0,$e=!0,ke=ie=>{if(Array.isArray(ie))return[0,1,2].map(V=>Ei(Number(ie[V]??1),0,1));if(!ne)return[1,1,1];ne.clearRect(0,0,1,1),ne.fillStyle="#ffffff",ne.fillStyle=String(ie),ne.fillRect(0,0,1,1);let[ce,Ie,J]=ne.getImageData(0,0,1,1).data;return[ce/255,Ie/255,J/255]},Be=ie=>{ie.colorKey!==ve.colorKey&&(ve.colorKey=ie.colorKey,ve.color=ke(ie.color),ve.accent=ie.accentColor===void 0||ie.accentColor===null?ve.color:ke(ie.accentColor))},Ee=ie=>{if(ie===ve.segments)return;ve.segments=ie;let ce=new Float32Array((ie+1)*4);for(let Ie=0;Ie<=ie;Ie++){let J=Ie/ie;ce.set([J,-1,J,1],Ie*4)}D.bindBuffer(D.ARRAY_BUFFER,de),D.bufferData(D.ARRAY_BUFFER,ce,D.STATIC_DRAW)},Ne=()=>{let ie=Math.max(1,E.clientWidth),ce=Math.max(1,E.clientHeight),Ie=Math.min(window.devicePixelRatio||1,2),J=Math.max(ie,ce)*Ie,V=J>Jx?Ie*Jx/J:Ie;j.width=Math.max(1,Math.round(ie*V)),j.height=Math.max(1,Math.round(ce*V)),ve.width=ie,ve.height=ce,D.bindTexture(D.TEXTURE_2D,be),D.texImage2D(D.TEXTURE_2D,0,D.RGBA,j.width,j.height,0,D.RGBA,D.UNSIGNED_BYTE,null),D.bindFramebuffer(D.FRAMEBUFFER,re),D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be,0),D.bindFramebuffer(D.FRAMEBUFFER,null),Ee(Ei(Math.round(ie/3),96,640)),Te()},Te=()=>{let ie=b.current;Be(ie);let ce=j.width,Ie=j.height,J=ie.angle*Math.PI/180,V=Math.cos(J),$=Math.sin(J),ae=Math.abs(ce*V)+Math.abs(Ie*$),fe=Math.abs(ce*$)+Math.abs(Ie*V),Le=ce/ve.width,ue=ie.enableMouseInteraction?ve.mouse:[.5,.5],_e=ie.parting*ve.presence*2,B=ve.pointer[0]*Le,xe=ve.pointer[1]*Le,se=[B*V+xe*$,-B*$+xe*V];D.bindFramebuffer(D.FRAMEBUFFER,re),D.viewport(0,0,ce,Ie),D.clearColor(0,0,0,0),D.clear(D.COLOR_BUFFER_BIT),D.enable(D.BLEND),D.blendFunc(D.ONE,D.ONE_MINUS_SRC_ALPHA),D.useProgram(oe),D.uniform1f(Z.uTime,ve.time),D.uniform2f(Z.uResolution,ce,Ie),D.uniform2f(Z.uFrame,ae,fe),D.uniform1f(Z.uAmplitude,ie.amplitude),D.uniform1f(Z.uDistance,ie.distance),D.uniform2f(Z.uMouse,ue[0],ue[1]),D.uniform1f(Z.uCount,ie.lineCount),D.uniform1f(Z.uThickness,ie.thickness),D.uniform1f(Z.uSoftness,ie.softness),D.uniform1f(Z.uWaves,ie.waves),D.uniform1f(Z.uSplit,ie.split),D.uniform1f(Z.uFray,ie.fray),D.uniform1f(Z.uSeed,ie.seed*13.37),D.uniform2f(Z.uTurn,V,$),D.uniform4f(Z.uPart,se[0],se[1],_e,Math.min(ce,Ie)*.16),D.uniform1f(Z.uTaper,ie.taper),D.uniform3f(Z.uColor,ve.color[0],ve.color[1],ve.color[2]),D.uniform3f(Z.uAccent,ve.accent[0],ve.accent[1],ve.accent[2]),D.bindVertexArray(L),D.drawArraysInstanced(D.TRIANGLE_STRIP,0,(ve.segments+1)*2,ie.lineCount),D.bindFramebuffer(D.FRAMEBUFFER,null),D.viewport(0,0,ce,Ie),D.disable(D.BLEND),D.clear(D.COLOR_BUFFER_BIT),D.useProgram(me),D.activeTexture(D.TEXTURE0),D.bindTexture(D.TEXTURE_2D,be),D.uniform1i(O.uLines,0),D.uniform2f(O.uResolution,ce,Ie),D.uniform1f(O.uFade,ie.fade),D.uniform1f(O.uOpacity,ie.opacity),D.uniform1f(O.uCurve,2/ie.brightness),D.bindVertexArray(Me),D.drawArrays(D.TRIANGLES,0,3),D.bindVertexArray(null)},P=ie=>{if(pe=0,!$e||!G||document.hidden)return;let ce=b.current,Ie=Fe?Math.min(.05,(ie-Fe)/1e3):1/60;Fe=ie;let J=!ce.paused&&!Se;J&&(ve.time+=Ie*ce.speed);let V=1-Math.exp(-Ie*3);ve.mouse[0]+=(ve.targetMouse[0]-ve.mouse[0])*V,ve.mouse[1]+=(ve.targetMouse[1]-ve.mouse[1])*V;let $=1-Math.exp(-Ie*10);ve.pointer[0]+=(ve.targetPointer[0]-ve.pointer[0])*$,ve.pointer[1]+=(ve.targetPointer[1]-ve.pointer[1])*$,ve.presence+=((ve.inside&&ce.parting>0?1:0)-ve.presence)*(1-Math.exp(-Ie*4)),Te();let ae=Math.abs(ve.targetMouse[0]-ve.mouse[0])>5e-4||Math.abs(ve.targetMouse[1]-ve.mouse[1])>5e-4||Math.abs(ve.targetPointer[0]-ve.pointer[0])>.05||Math.abs(ve.targetPointer[1]-ve.pointer[1])>.05||Math.abs((ve.inside&&ce.parting>0?1:0)-ve.presence)>.002;J||ae?pe=requestAnimationFrame(P):Fe=0},M=()=>{!pe&&$e&&G&&!document.hidden&&(pe=requestAnimationFrame(P))},X=ie=>{let ce=E.getBoundingClientRect(),Ie=(ie.clientX-ce.left)/Math.max(1,ce.width),J=(ie.clientY-ce.top)/Math.max(1,ce.height),V=Ie>=0&&Ie<=1&&J>=0&&J<=1;V?(ve.targetMouse=[Ie,1-J],ve.targetPointer=[ie.clientX-ce.left-ce.width/2,ce.height/2-(ie.clientY-ce.top)],!ve.inside&&ve.presence<.01&&(ve.pointer=[...ve.targetPointer])):ve.inside&&(ve.targetMouse=[.5,.5]),ve.inside=V,M()},z=()=>{ve.inside=!1,ve.targetMouse=[.5,.5],M()},W=()=>{Fe=0,M()},Q=new ResizeObserver(Ne);Q.observe(E);let Re=new IntersectionObserver(ie=>{G=ie.some(ce=>ce.isIntersecting),G&&(Fe=0,M())});return Re.observe(E),window.addEventListener("pointermove",X,{passive:!0}),document.documentElement.addEventListener("pointerleave",z),document.addEventListener("visibilitychange",W),Ne(),F.current=()=>{pe||Te(),M()},()=>{$e=!1,cancelAnimationFrame(pe),F.current=null,Q.disconnect(),Re.disconnect(),window.removeEventListener("pointermove",X),document.documentElement.removeEventListener("pointerleave",z),document.removeEventListener("visibilitychange",W),D.deleteFramebuffer(re),D.deleteTexture(be),D.deleteBuffer(de),D.deleteBuffer(q),D.deleteVertexArray(L),D.deleteVertexArray(Me),D.deleteProgram(oe),D.deleteProgram(me)}},[]),(0,Pr.useEffect)(()=>{F.current?.()});let{className:R="",...g}=w;return(0,xd.jsx)("div",{ref:H,className:`threads-container${R?` ${R}`:""}`,...g,children:(0,xd.jsx)("canvas",{ref:U,className:"threads-canvas","aria-hidden":"true"})})},ty=rw;var Ir=lt(fn(),1);var yd=lt(Lt(),1),sw=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,ow=`#version 300 es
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
}`,aw=`#version 300 es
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
}`,lw=1.8,ny=9e5,Da=(t,e,n)=>Math.min(n,Math.max(e,t)),cw=t=>{let e=Number(t)||0;if(!e)return[0,0,0];let n=i=>{let r=Math.sin(e*12.9898+i*78.233)*43758.5453;return r-Math.floor(r)-.5};return[n(1),n(2),n(3)]},iy=(t,e,n)=>{let i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:(t.deleteShader(i),null)):null},ry=(t,e)=>{let n=iy(t,t.VERTEX_SHADER,sw),i=iy(t,t.FRAGMENT_SHADER,e),r=t.createProgram();if(!n||!i||!r)return null;if(t.attachShader(r,n),t.attachShader(r,i),t.bindAttribLocation(r,0,"aPosition"),t.linkProgram(r),t.deleteShader(n),t.deleteShader(i),!t.getProgramParameter(r,t.LINK_STATUS))return t.deleteProgram(r),null;let s={},o=t.getProgramParameter(r,t.ACTIVE_UNIFORMS);for(let a=0;a<o;a++){let l=t.getActiveUniform(r,a);l&&(s[l.name]=t.getUniformLocation(r,l.name))}return{program:r,uniforms:s}},uw=({color:t="#6b12ff",speed:e=.5,scale:n=1,rotation:i=0,flow:r=1,warp:s=0,variation:o=0,brightness:a=1,sheen:l=0,glow:c=.4,grain:h=.03,quality:d=.5,mouseInteraction:f=!0,mouseStrength:p=1,intro:v=!0,fade:S=0,opacity:m=1,lightMode:u=!1,paused:_=!1,dpr:y,className:w="",...H})=>{let U=(0,Ir.useRef)(null),F=(0,Ir.useRef)(null),k=(0,Ir.useRef)(null),A={color:String(t),speed:e,scale:Math.max(.1,n),rotation:i,flow:Math.max(0,r),warp:Math.max(0,s),variation:o,brightness:Math.max(0,a),sheen:Math.max(0,l),glow:Math.max(0,c),grain:Math.max(0,h),quality:Da(d,.25,1),mouseInteraction:f,mouseStrength:Math.max(0,p),intro:v,fade:Da(S,0,1),opacity:Da(m,0,1),lightMode:u,paused:_,dpr:y},b=(0,Ir.useRef)(A);return b.current=A,(0,Ir.useEffect)(()=>{let R=U.current,g=F.current,E=g?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!R||!g||!E)return;let j=!!E.getExtension("EXT_color_buffer_float"),D=ry(E,ow),oe=ry(E,aw);if(!D||!oe)return;let me=E.createBuffer(),Z=E.createVertexArray();E.bindVertexArray(Z),E.bindBuffer(E.ARRAY_BUFFER,me),E.bufferData(E.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),E.STATIC_DRAW),E.enableVertexAttribArray(0),E.vertexAttribPointer(0,2,E.FLOAT,!1,0,0);let O=E.createTexture(),L=E.createFramebuffer(),de={width:0,height:0},ge=(z,W)=>{if(de.width===z&&de.height===W)return;de.width=z,de.height=W,E.bindTexture(E.TEXTURE_2D,O);let Q=Math.floor(Math.log2(Math.max(z,W)))+1;E.texStorage2D(E.TEXTURE_2D,Q,j?E.RGBA16F:E.RGBA8,z,W),E.texParameteri(E.TEXTURE_2D,E.TEXTURE_MIN_FILTER,E.LINEAR_MIPMAP_LINEAR),E.texParameteri(E.TEXTURE_2D,E.TEXTURE_MAG_FILTER,E.LINEAR),E.texParameteri(E.TEXTURE_2D,E.TEXTURE_WRAP_S,E.CLAMP_TO_EDGE),E.texParameteri(E.TEXTURE_2D,E.TEXTURE_WRAP_T,E.CLAMP_TO_EDGE),E.bindFramebuffer(E.FRAMEBUFFER,L),E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,O,0)},Me=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),q=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,le=new Map,be=z=>{let W=le.get(z);if(W)return W;let Q=[1,1,1];if(Me){Me.clearRect(0,0,1,1),Me.fillStyle="#ffffff",Me.fillStyle=z,Me.fillRect(0,0,1,1);let[Re,ie,ce]=Me.getImageData(0,0,1,1).data;Q=[Re,ie,ce].map(Ie=>Math.pow(Ie/255,2.2))}return le.set(z,Q),Q},re={width:1,height:1,fieldWidth:1,fieldHeight:1},we={x:0,y:0,inside:!1},ne={clock:0,intro:b.current.intro&&!q?0:1,touch:0,x:0,y:0,vx:0,vy:0,dragX:0,dragY:0,lightX:.5,lightY:.15},Se=0,ve=0,pe=!0,Fe=()=>{let z=b.current,W=ne.intro*ne.intro*ne.intro*(ne.intro*(ne.intro*6-15)+10);E.bindVertexArray(Z),ge(re.fieldWidth,re.fieldHeight);let Q=D.uniforms;E.bindFramebuffer(E.FRAMEBUFFER,L),E.viewport(0,0,de.width,de.height),E.useProgram(D.program);let Re=z.rotation*Math.PI/180,[ie,ce,Ie]=cw(z.variation);E.uniform2f(Q.uView,re.width,re.height),E.uniform2f(Q.uScale,re.width/de.width,re.height/de.height),E.uniform1f(Q.uZoom,z.scale),E.uniform2f(Q.uTurn,Math.cos(Re),Math.sin(Re)),E.uniform1f(Q.uTime,ne.clock),E.uniform1f(Q.uFlow,z.flow),E.uniform1f(Q.uWarp,z.warp),E.uniform3f(Q.uSeed,.3948333106474662+ie,.36+ce,.14+Ie),E.uniform4f(Q.uPointer,ne.x,ne.y,ne.touch*z.mouseStrength*.9,.42),E.uniform2f(Q.uDrag,ne.dragX*2/re.height,ne.dragY*2/re.height),E.uniform1f(Q.uUnfold,(1-W)*.45),E.uniform1f(Q.uDither,j?0:1/255),E.drawArrays(E.TRIANGLES,0,3),E.bindTexture(E.TEXTURE_2D,O),E.generateMipmap(E.TEXTURE_2D);let J=oe.uniforms,V=be(z.color),$=.2126*V[0]+.7152*V[1]+.0722*V[2],ae=Math.min(1,.2/Math.max($,.001)),fe=V.map(Le=>Math.pow(Math.min(1,Le*ae),1/2.2));E.bindFramebuffer(E.FRAMEBUFFER,null),E.viewport(0,0,g.width,g.height),E.useProgram(oe.program),E.uniform2f(J.uResolution,g.width,g.height),E.uniform2f(J.uTexel,1/de.width,1/de.height),E.uniform3fv(J.uColor,V),E.uniform3fv(J.uInk,fe),E.uniform1f(J.uGain,1.15*z.brightness),E.uniform1f(J.uSheen,.5*z.sheen),E.uniform1f(J.uGlow,z.glow),E.uniform1f(J.uPresence,W),E.uniform1f(J.uGrain,z.grain),E.uniform1f(J.uFade,z.fade),E.uniform1f(J.uOpacity,z.opacity),E.uniform1f(J.uTime,ne.clock%1e3),E.uniform1f(J.uLightMode,z.lightMode?1:0),E.uniform4f(J.uLight,ne.lightX*re.width/re.height,1-ne.lightY,ne.touch*z.mouseStrength,0),E.activeTexture(E.TEXTURE0),E.bindTexture(E.TEXTURE_2D,O),E.uniform1i(J.uField,0),E.drawArrays(E.TRIANGLES,0,3)},G=z=>{if(Se=0,!pe||document.hidden)return;let W=b.current,Q=ve?Math.min(.05,(z-ve)/1e3):1/60;ve=z;let Re=!W.paused&&!q;Re&&(ne.clock+=Q*W.speed),!W.intro||q?ne.intro=1:ne.intro<1&&(ne.intro=Math.min(1,ne.intro+Q/lw));let ie=W.mouseInteraction&&we.inside&&!q;ie&&ne.touch<.01&&(ne.x=we.x,ne.y=we.y);let ce=1-Math.exp(-Q*9),Ie=ne.x,J=ne.y;ne.x+=(we.x-ne.x)*ce,ne.y+=(we.y-ne.y)*ce;let V=(ne.x-Ie)/Math.max(Q,.001),$=(ne.y-J)/Math.max(Q,.001),ae=1-Math.exp(-Q*5);ne.dragX+=(Da(V*.12,-120,120)-ne.dragX)*ae,ne.dragY+=(Da(-$*.12,-120,120)-ne.dragY)*ae,ne.touch+=((ie?1:0)-ne.touch)*(1-Math.exp(-Q*(ie?3:1.6)));let fe=ie?we.x/re.width:.5,Le=ie?we.y/re.height:.15,ue=1-Math.exp(-Q*4);ne.lightX+=(fe-ne.lightX)*ue,ne.lightY+=(Le-ne.lightY)*ue,Fe();let _e=ne.intro<1||Math.abs((ie?1:0)-ne.touch)>.002||Math.abs(ne.dragX)+Math.abs(ne.dragY)>.05||Math.abs(we.x-ne.x)+Math.abs(we.y-ne.y)>.3||Math.abs(fe-ne.lightX)+Math.abs(Le-ne.lightY)>5e-4;Re||_e?Se=requestAnimationFrame(G):ve=0},$e=()=>{!Se&&pe&&!document.hidden&&(Se=requestAnimationFrame(G))},ke=()=>{let z=b.current,W=Math.max(1,R.clientWidth),Q=Math.max(1,R.clientHeight),Re=Math.min(z.dpr||window.devicePixelRatio||1,2);re.width=W,re.height=Q,g.width=Math.max(1,Math.round(W*Re)),g.height=Math.max(1,Math.round(Q*Re));let ie=z.quality;W*Q*ie*ie>ny&&(ie=Math.sqrt(ny/(W*Q))),re.fieldWidth=Math.max(1,Math.round(W*ie)),re.fieldHeight=Math.max(1,Math.round(Q*ie)),Fe(),$e()},Be=z=>{let W=R.getBoundingClientRect();we.x=z.clientX-W.left,we.y=z.clientY-W.top,we.inside=we.x>=0&&we.y>=0&&we.x<=W.width&&we.y<=W.height,$e()},Ee=()=>{we.inside=!1,$e()},Ne=()=>{ve=0,$e()},Te=new ResizeObserver(ke);Te.observe(R);let P=new IntersectionObserver(z=>{pe=z.some(W=>W.isIntersecting),pe&&(ve=0,$e())});P.observe(R),window.addEventListener("pointermove",Be,{passive:!0}),document.documentElement.addEventListener("pointerleave",Ee),document.addEventListener("visibilitychange",Ne),ke();let M=b.current.quality,X=b.current.dpr;return k.current=()=>{let z=b.current;if(z.quality!==M||z.dpr!==X){M=z.quality,X=z.dpr,ke();return}Se||Fe(),$e()},()=>{cancelAnimationFrame(Se),k.current=null,Te.disconnect(),P.disconnect(),window.removeEventListener("pointermove",Be),document.documentElement.removeEventListener("pointerleave",Ee),document.removeEventListener("visibilitychange",Ne),E.deleteTexture(O),E.deleteFramebuffer(L),E.deleteProgram(D.program),E.deleteProgram(oe.program),E.deleteBuffer(me),E.deleteVertexArray(Z),g.isConnected||E.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,Ir.useEffect)(()=>{k.current?.()}),(0,yd.jsx)("div",{ref:U,className:`dark-veil-container${w?` ${w}`:""}`,...H,children:(0,yd.jsx)("canvas",{ref:F,className:"dark-veil-canvas","aria-hidden":"true"})})},sy=uw;var Lr=lt(fn(),1);var Md=lt(Lt(),1),_d=5,ay=3,hw=2.4,fw=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,dw=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[${_d}];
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
  for (int k = 0; k < ${ay}; k++) {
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
}`,Ua=(t,e,n)=>Math.min(n,Math.max(e,t)),pw=t=>{let[e,n,i]=t.map(l=>l<=.04045?l/12.92:Math.pow((l+.055)/1.055,2.4)),r=Math.cbrt(.4122214708*e+.5363325363*n+.0514459929*i),s=Math.cbrt(.2119034982*e+.6806995451*n+.1073969566*i),o=Math.cbrt(.0883024619*e+.2817188376*n+.6299787005*i),a=[.2104542553*r+.793617785*s-.0040720468*o,1.9779984951*r-2.428592205*s+.4505937099*o,.0259040371*r+.7827717662*s-.808675766*o];return[a[0],Math.hypot(a[1],a[2]),Math.atan2(a[2],a[1])]},mw=t=>{let e=t.findIndex(r=>r[1]>.02),i=e===-1?0:t[e][2];return t.map(r=>{let s=r[1]>.02?r[2]:i;for(;s-i>Math.PI;)s-=Math.PI*2;for(;s-i<-Math.PI;)s+=Math.PI*2;return i=s,[r[0],r[1],s]})},oy=(t,e,n)=>{let i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:(t.deleteShader(i),null)):null},gw=t=>{let e=oy(t,t.VERTEX_SHADER,fw),n=oy(t,t.FRAGMENT_SHADER,dw),i=t.createProgram();if(!e||!n||!i)return null;if(t.attachShader(i,e),t.attachShader(i,n),t.bindAttribLocation(i,0,"aPosition"),t.linkProgram(i),t.deleteShader(e),t.deleteShader(n),!t.getProgramParameter(i,t.LINK_STATUS))return t.deleteProgram(i),null;let r={},s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;o++){let a=t.getActiveUniform(i,o);a&&(r[a.name.replace("[0]","")]=t.getUniformLocation(i,a.name))}return{program:i,uniforms:r}},vw=({colorStops:t=["#5227FF","#7cff67","#5227FF"],amplitude:e=1,blend:n=.5,speed:i=1,time:r,height:s=.45,scale:o=1,glow:a=.6,brightness:l=1,layers:c=1,direction:h="top",mouseInteraction:d=!0,intro:f=!0,opacity:p=1,lightMode:v=!1,paused:S=!1,dpr:m,className:u="",style:_})=>{let y=(0,Lr.useRef)(null),w=(0,Lr.useRef)(null),H=(0,Lr.useRef)(null),U=(Array.isArray(t)?t:[]).filter(Boolean).map(String).slice(0,_d),F={stops:U.length>=2?U:U.length===1?[U[0],U[0]]:["#5227FF","#7cff67"],amplitude:Math.max(0,e),blend:Ua(n,0,1),speed:i,time:r,height:Ua(s,0,1),scale:Math.max(.1,o),glow:Math.max(0,a),brightness:Math.max(0,l),layers:Ua(Math.round(c),1,ay),flip:h==="bottom"?1:0,mouseInteraction:d,intro:f,opacity:Ua(p,0,1),lightMode:v,paused:S,dpr:m},k=(0,Lr.useRef)(F);return k.current=F,(0,Lr.useEffect)(()=>{let A=y.current,b=w.current,R=b?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!A||!b||!R)return;let g=gw(R);if(!g)return;let E=g.uniforms,j=R.createBuffer(),D=R.createVertexArray();R.bindVertexArray(D),R.bindBuffer(R.ARRAY_BUFFER,j),R.bufferData(R.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),R.STATIC_DRAW),R.enableVertexAttribArray(0),R.vertexAttribPointer(0,2,R.FLOAT,!1,0,0);let oe=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),me=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,Z=new Map,O=Ee=>{let Ne=Z.get(Ee);if(Ne)return Ne;let Te=[1,1,1];if(oe){oe.clearRect(0,0,1,1),oe.fillStyle="#ffffff",oe.fillStyle=Ee,oe.fillRect(0,0,1,1);let[P,M,X]=oe.getImageData(0,0,1,1).data;Te=[P/255,M/255,X/255]}return Z.set(Ee,Te),Te},L=new Float32Array(_d*3),de={width:1,height:1},ge={x:0,y:0,inside:!1},Me={clock:0,px:0,py:.5,reach:0,reveal:k.current.intro&&!me?0:1},q=0,le=0,be=!0,re=()=>{let Ee=k.current;mw(Ee.stops.map(Te=>pw(O(Te)))).forEach((Te,P)=>L.set(Te,P*3));let Ne=Me.reveal;R.viewport(0,0,b.width,b.height),R.useProgram(g.program),R.bindVertexArray(D),R.uniform2f(E.uResolution,b.width,b.height),R.uniform1f(E.uTime,Ee.time!==void 0?Ee.time*Ee.speed*.1:Me.clock),R.uniform3fv(E.uStops,L),R.uniform1i(E.uStopCount,Ee.stops.length),R.uniform1f(E.uAmplitude,Ee.amplitude),R.uniform1f(E.uBlend,Ee.blend),R.uniform1f(E.uHeight,Ee.height),R.uniform1f(E.uScale,Ee.scale),R.uniform1f(E.uGlow,Ee.glow),R.uniform1f(E.uBrightness,Ee.brightness),R.uniform1i(E.uLayers,Ee.layers),R.uniform1f(E.uFlip,Ee.flip),R.uniform3f(E.uPointer,Me.px,Me.py,Me.reach),R.uniform1f(E.uReveal,1-Math.pow(1-Ne,3)),R.uniform1f(E.uOpacity,Ee.opacity),R.uniform1f(E.uLightMode,Ee.lightMode?1:0),R.drawArrays(R.TRIANGLES,0,3)},we=Ee=>{if(q=0,!be||document.hidden)return;let Ne=k.current,Te=le?Ua((Ee-le)/1e3,5e-4,.05):1/60;if(le=Ee,Ne.paused){Me.reveal=1,re(),le=0;return}let P=me?0:1;Me.clock+=Te*Ne.speed*P;let M=Ne.mouseInteraction&&ge.inside&&!me,X=1-Math.exp(-Te/.6);if(M){let z=(ge.x-de.width/2)/de.height,W=Ne.flip?1-ge.y/de.height:ge.y/de.height;Me.px+=(z-Me.px)*X,Me.py+=(W-Me.py)*X}Me.reach+=((M?1:0)-Me.reach)*(1-Math.exp(-Te/(M?.9:1.4))),!Ne.intro||me?Me.reveal=1:Me.reveal<1&&(Me.reveal=Math.min(1,Me.reveal+Te/hw)),re(),q=requestAnimationFrame(we)},ne=()=>{!q&&be&&!document.hidden&&(q=requestAnimationFrame(we))},Se=()=>{let Ee=k.current,Ne=Math.max(1,A.clientWidth),Te=Math.max(1,A.clientHeight),P=Math.min(Ee.dpr||window.devicePixelRatio||1,2);de.width=Ne,de.height=Te,b.width=Math.max(1,Math.round(Ne*P)),b.height=Math.max(1,Math.round(Te*P)),re(),ne()},ve=Ee=>{let Ne=A.getBoundingClientRect();ge.x=Ee.clientX-Ne.left,ge.y=Ee.clientY-Ne.top;let Te=ge.inside;if(ge.inside=ge.x>=0&&ge.y>=0&&ge.x<=Ne.width&&ge.y<=Ne.height,ge.inside&&!Te){let P=k.current;Me.px=(ge.x-Ne.width/2)/Math.max(1,Ne.height),Me.py=P.flip?1-ge.y/Math.max(1,Ne.height):ge.y/Math.max(1,Ne.height)}k.current.paused||ne()},pe=Ee=>{Ee.pointerType!=="mouse"&&(ge.inside=!1)},Fe=()=>{ge.inside=!1},G=()=>{le=0,ne()},$e=new ResizeObserver(Se);$e.observe(A);let ke=new IntersectionObserver(Ee=>{be=Ee.some(Ne=>Ne.isIntersecting),be&&(le=0,ne())});ke.observe(A),window.addEventListener("pointermove",ve,{passive:!0}),window.addEventListener("pointerdown",ve,{passive:!0}),window.addEventListener("pointerup",pe,{passive:!0}),window.addEventListener("pointercancel",pe,{passive:!0}),document.documentElement.addEventListener("pointerleave",Fe),document.addEventListener("visibilitychange",G),Se();let Be=k.current.dpr;return H.current=()=>{let Ee=k.current;if(Ee.dpr!==Be){Be=Ee.dpr,Se();return}q||re(),ne()},()=>{cancelAnimationFrame(q),H.current=null,$e.disconnect(),ke.disconnect(),window.removeEventListener("pointermove",ve),window.removeEventListener("pointerdown",ve),window.removeEventListener("pointerup",pe),window.removeEventListener("pointercancel",pe),document.documentElement.removeEventListener("pointerleave",Fe),document.removeEventListener("visibilitychange",G),R.deleteProgram(g.program),R.deleteBuffer(j),R.deleteVertexArray(D),b.isConnected||R.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,Lr.useEffect)(()=>{H.current?.()}),(0,Md.jsx)("div",{ref:y,className:`aurora-container${u?` ${u}`:""}`,style:_,children:(0,Md.jsx)("canvas",{ref:w,className:"aurora-canvas","aria-hidden":"true"})})},ly=vw;var Dr=lt(fn(),1);var bd=lt(Lt(),1),Fa=8,Sd=4,xw=1.8,wd=1.6,yw=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,_w=`#version 300 es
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
    if (age < 0.0 || age > ${wd.toFixed(2)}) continue;
    float life = age / ${wd.toFixed(2)};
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
}`,Gi=(t,e,n)=>Math.min(n,Math.max(e,t)),cy=(t,e,n)=>{let i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:(t.deleteShader(i),null)):null},Mw=t=>{let e=cy(t,t.VERTEX_SHADER,yw),n=cy(t,t.FRAGMENT_SHADER,_w),i=t.createProgram();if(!e||!n||!i)return null;if(t.attachShader(i,e),t.attachShader(i,n),t.linkProgram(i),t.deleteShader(e),t.deleteShader(n),!t.getProgramParameter(i,t.LINK_STATUS))return t.deleteProgram(i),null;let r={},s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;o++){let a=t.getActiveUniform(i,o);if(!a)continue;let l=a.name.replace(/\[0\]$/,"");r[l]=t.getUniformLocation(i,l)}return{program:i,uniforms:r}},hy=t=>{let e=String(t||"").replace("#","").padEnd(6,"0"),n=parseInt(e.slice(0,2),16)/255,i=parseInt(e.slice(2,4),16)/255,r=parseInt(e.slice(4,6),16)/255;return[n||0,i||0,r||0]},uy=t=>{let e=(t&&t.length?t:["#FF9FFC","#5227FF"]).slice(0,Fa);for(e.length===1&&e.push(e[0]);e.length<Fa;)e.push(e[e.length-1]);let n=new Float32Array(Fa*3);for(let r=0;r<Fa;r++)n.set(hy(e[r]),r*3);let i=Math.max(2,Math.min(Fa,t?.length??2));return{flat:n,count:i}},Sw=({className:t="",style:e,dpr:n,paused:i=!1,gradientColors:r,angle:s=0,noise:o=.3,blindCount:a=16,blindMinWidth:l=60,mouseDampening:c=.15,mirrorGradient:h=!1,spotlightRadius:d=.5,spotlightSoftness:f=1,spotlightOpacity:p=1,distortAmount:v=0,shineDirection:S="left",lightColor:m="#ffffff",perspective:u=0,gradientSpeed:_=0,shine:y=.4,relief:w=.5,glow:H=.4,sway:U=.35,speed:F=1,hoverTilt:k=.6,clickEffect:A="ripple",idle:b="drift",intro:R=!0,mixBlendMode:g="lighten",lightMode:E=!1})=>{let j=(0,Dr.useRef)(null),D=(0,Dr.useRef)(null),oe=(0,Dr.useRef)(null),me=(r&&r.length?r:["#FF9FFC","#5227FF"]).join(","),Z={paused:i,colorKey:me,gradientColors:r,angle:s,noise:Gi(o,0,2),blindCount:Math.max(1,a||1),blindMinWidth:l,mouseDampening:Math.max(0,c),mirrorGradient:h,spotlightRadius:d,spotlightSoftness:f,spotlightOpacity:p,distortAmount:v,shineDirection:S,lightColor:m,perspective:Gi(u,-1,1),gradientSpeed:_,shine:Gi(y,0,2),relief:Gi(w,0,1),glow:Gi(H,0,2),sway:Gi(U,0,1),speed:Gi(F,0,4),hoverTilt:Gi(k,0,1.5),clickEffect:A,idle:b,intro:R,lightMode:E,dpr:n},O=(0,Dr.useRef)(Z);return O.current=Z,(0,Dr.useEffect)(()=>{let L=j.current,de=D.current,ge=de?.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!L||!de||!ge)return;let Me=Mw(ge);if(!Me)return;let q=Me.uniforms,le=ge.createVertexArray(),be=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,re={width:1,height:1,ratio:1,count:1},we={x:0,y:0,inside:!1},ne={x:0,y:0,vx:0,vy:0,tx:0,ty:0,ready:!1},Se=new Float32Array(Sd*4),ve=0,pe=0,Fe=0,G=0,$e=0,ke=0,Be=O.current.intro&&!be?0:1,Ee="",Ne=uy(O.current.gradientColors),Te=0,P=0,M=!0,X=ue=>{if(ue.blindMinWidth&&ue.blindMinWidth>0){let _e=Math.max(1,Math.floor(re.width/ue.blindMinWidth));return Math.max(1,ue.blindCount?Math.min(ue.blindCount,_e):_e)}return Math.max(1,ue.blindCount)},z=()=>{let ue=O.current;Ee!==ue.colorKey&&(Ne=uy(ue.gradientColors),Ee=ue.colorKey),ge.viewport(0,0,de.width,de.height),ge.useProgram(Me.program),ge.bindVertexArray(le),ge.uniform2f(q.uResolution,de.width,de.height),ge.uniform1f(q.uTime,Fe),ge.uniform2f(q.uMouse,ne.x*re.ratio,(re.height-ne.y)*re.ratio),ge.uniform1f(q.uAngle,ue.angle*Math.PI/180),ge.uniform1f(q.uNoise,ue.noise),ge.uniform1f(q.uBlindCount,X(ue)),ge.uniform1f(q.uSpotlightRadius,ue.spotlightRadius),ge.uniform1f(q.uSpotlightSoftness,ue.spotlightSoftness),ge.uniform1f(q.uSpotlightOpacity,ue.spotlightOpacity),ge.uniform1f(q.uMirror,ue.mirrorGradient?1:0),ge.uniform1f(q.uDistort,ue.distortAmount),ge.uniform1f(q.uShineFlip,ue.shineDirection==="right"?1:0),ge.uniform3fv(q.uColors,Ne.flat),ge.uniform1i(q.uColorCount,Ne.count),ge.uniform1f(q.uLightMode,ue.lightMode?1:0),ge.uniform1f(q.uShine,ue.shine),ge.uniform1f(q.uRelief,ue.relief),ge.uniform1f(q.uGlow,ue.glow),ge.uniform1f(q.uSway,be?0:ue.sway),ge.uniform1f(q.uSwayTime,G),ge.uniform1f(q.uHover,pe*ue.hoverTilt),ge.uniform4fv(q.uWaves,Se),ge.uniform1f(q.uIntro,Be),ge.uniform1f(q.uGrainTime,ke),ge.uniform3fv(q.uLightColor,hy(ue.lightColor||"#ffffff")),ge.uniform1f(q.uPerspective,ue.perspective),ge.uniform1f(q.uGradientShift,$e),ge.drawArrays(ge.TRIANGLES,0,3),ge.bindVertexArray(null)},W=ue=>{we.inside?(ne.tx=we.x,ne.ty=we.y):ue.idle==="center"?(ne.tx=re.width/2,ne.ty=re.height/2):ue.idle==="drift"&&!be&&(ne.tx=re.width*(.5+.22*Math.sin(G*.23)+.05*Math.sin(G*.61+1.3)),ne.ty=re.height*(.5+.16*Math.sin(G*.31+.7)+.04*Math.sin(G*.83)))},Q=(ue,_e)=>{let B=ue.mouseDampening;if(B<=0){ne.x=ne.tx,ne.y=ne.ty,ne.vx=0,ne.vy=0;return}let xe=2.4/B,se=xe*xe,he=2*xe,De=Math.max(1,Math.ceil(_e/.008)),K=_e/De;for(let Ce=0;Ce<De;Ce++)ne.vx+=(se*(ne.tx-ne.x)-he*ne.vx)*K,ne.vy+=(se*(ne.ty-ne.y)-he*ne.vy)*K,ne.x+=ne.vx*K,ne.y+=ne.vy*K},Re=()=>{let ue=O.current;re.width=Math.max(1,L.clientWidth),re.height=Math.max(1,L.clientHeight),re.ratio=Math.min(ue.dpr||window.devicePixelRatio||1,2),de.width=Math.max(1,Math.round(re.width*re.ratio)),de.height=Math.max(1,Math.round(re.height*re.ratio)),ne.ready||(ne.ready=!0,ne.x=ne.tx=re.width/2,ne.y=ne.ty=re.height/2),z(),ce()},ie=ue=>{if(Te=0,!M||document.hidden)return;let _e=O.current,B=P?Gi((ue-P)/1e3,.001,1/20):1/60;if(P=ue,_e.paused)return;Fe+=B,be||(G+=B*_e.speed,$e=($e+B*_e.gradientSpeed*.06)%2),ke=Math.floor(Fe*24)*17.13,Be<1&&(Be=Math.min(1,Be+B/xw)),pe+=((we.inside?1:0)-pe)*(1-Math.exp(-B/.35)),W(_e),Q(_e,B);for(let he=0;he<Sd;he++)Se[he*4+3]>0&&Fe-Se[he*4+2]>wd&&(Se[he*4+3]=0);z(),(Math.abs(ne.tx-ne.x)>.05||Math.abs(ne.ty-ne.y)>.05||Math.abs(ne.vx)+Math.abs(ne.vy)>.05||Math.abs((we.inside?1:0)-pe)>.002||Be<1||Se.some((he,De)=>De%4===3&&he>0)||!be&&(_e.noise>0||_e.gradientSpeed!==0||_e.sway>0&&_e.speed>0||_e.idle==="drift"&&!we.inside))&&(Te=requestAnimationFrame(ie))};function ce(){!Te&&M&&!document.hidden&&(P=0,Te=requestAnimationFrame(ie))}let Ie=ue=>{let _e=L.getBoundingClientRect(),B=ue.clientX-_e.left,xe=ue.clientY-_e.top;return{x:B,y:xe,inside:B>=0&&xe>=0&&B<=_e.width&&xe<=_e.height}},J=ue=>{let{x:_e,y:B,inside:xe}=Ie(ue);we.x=_e,we.y=B,we.inside=xe,xe&&ce()},V=ue=>{let _e=O.current,{x:B,y:xe,inside:se}=Ie(ue);if(!se||be||_e.clickEffect!=="ripple")return;let he=ve*4;Se[he]=B*re.ratio,Se[he+1]=(re.height-xe)*re.ratio,Se[he+2]=Fe,Se[he+3]=1,ve=(ve+1)%Sd,ce()},$=()=>{we.inside=!1,ce()},ae=()=>{P=0,ce()},fe=new ResizeObserver(Re);fe.observe(L);let Le=new IntersectionObserver(ue=>{M=ue.some(_e=>_e.isIntersecting),M&&ce()});return Le.observe(L),window.addEventListener("pointermove",J,{passive:!0}),window.addEventListener("pointerdown",V,{passive:!0}),document.documentElement.addEventListener("pointerleave",$),document.addEventListener("visibilitychange",ae),Re(),oe.current=ce,()=>{cancelAnimationFrame(Te),oe.current=null,fe.disconnect(),Le.disconnect(),window.removeEventListener("pointermove",J),window.removeEventListener("pointerdown",V),document.documentElement.removeEventListener("pointerleave",$),document.removeEventListener("visibilitychange",ae),ge.deleteVertexArray(le),ge.deleteProgram(Me.program),de.isConnected||ge.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,Dr.useEffect)(()=>{oe.current?.()}),(0,bd.jsx)("div",{ref:j,className:`gradient-blinds-container${t?` ${t}`:""}`,style:{...!E&&g?{mixBlendMode:g}:null,...e},children:(0,bd.jsx)("canvas",{ref:D,className:"gradient-blinds-canvas","aria-hidden":"true"})})},fy=Sw;var Oo=lt(fn(),1);var ww=0,dy=1,bw=2;var v1=1,Ew=2,Zi=3,Gr=0,bn=1,Ji=2,Ri=0,Vr=1,au=2,py=3,my=4,Du=5,ms=100,Tw=101,Aw=102,Rw=103,Cw=104,Tm=200,Pi=201,Pw=202,Iw=203,sp=204,bo=205,Lw=206,Dw=207,Uw=208,Fw=209,Nw=210,Ow=211,kw=212,Bw=213,zw=214,op=0,ap=1,lp=2,Eo=3,cp=4,up=5,hp=6,fp=7,x1=0,Vw=1,Hw=2,Hr=0,Gw=1,Ww=2,Xw=3,qw=4,Yw=5,$w=6,Zw=7;var y1=300,To=301,Ao=302,dp=303,pp=304,Uu=306,mp=1e3,xs=1001,gp=1002,ci=1003,Kw=1004;var Ic=1005;var Ai=1006,Ed=1007;var ys=1008;var ui=1009,_1=1010,M1=1011,Ya=1012,Am=1013,_s=1014,ji=1015,Ts=1016,Rm=1017,Cm=1018,Ro=1020,S1=35902,w1=1021,b1=1022,li=1023,E1=1024,T1=1025,Mo=1026,Co=1027,A1=1028,Pm=1029,R1=1030,Im=1031;var Lm=1033,nu=33776,iu=33777,ru=33778,su=33779,vp=35840,xp=35841,yp=35842,_p=35843,Mp=36196,Sp=37492,wp=37496,bp=37808,Ep=37809,Tp=37810,Ap=37811,Rp=37812,Cp=37813,Pp=37814,Ip=37815,Lp=37816,Dp=37817,Up=37818,Fp=37819,Np=37820,Op=37821,ou=36492,kp=36494,Bp=36495,C1=36283,zp=36284,Vp=36285,Hp=36286;var lu=2300,Gp=2301,Td=2302,gy=2400,vy=2401,xy=2402;var Jw=3200,jw=3201;var Qw=0,eb=1,zr="",qn="srgb",nr="srgb-linear",Fu="linear",_t="srgb";var ro=7680;var yy=519,tb=512,nb=513,ib=514,P1=515,rb=516,sb=517,ob=518,ab=519,_y=35044;var My="300 es",Qi=2e3,cu=2001,Wr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ad=Math.PI/180,Wp=180/Math.PI;function ja(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[t&255]+an[t>>8&255]+an[t>>16&255]+an[t>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[n&63|128]+an[n>>8&255]+"-"+an[n>>16&255]+an[n>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function cn(t,e,n){return Math.max(e,Math.min(n,t))}function lb(t,e){return(t%e+e)%e}function Rd(t,e,n){return(1-n)*t+n*e}function Na(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function wn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Je=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class t{constructor(e,n,i,r,s,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],v=i[8],S=r[0],m=r[3],u=r[6],_=r[1],y=r[4],w=r[7],H=r[2],U=r[5],F=r[8];return s[0]=o*S+a*_+l*H,s[3]=o*m+a*y+l*U,s[6]=o*u+a*w+l*F,s[1]=c*S+h*_+d*H,s[4]=c*m+h*y+d*U,s[7]=c*u+h*w+d*F,s[2]=f*S+p*_+v*H,s[5]=f*m+p*y+v*U,s[8]=f*u+p*w+v*F,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*s,p=c*s-o*l,v=n*d+i*f+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=d*S,e[1]=(r*c-h*i)*S,e[2]=(a*i-r*o)*S,e[3]=f*S,e[4]=(h*n-r*l)*S,e[5]=(r*s-a*n)*S,e[6]=p*S,e[7]=(i*l-c*n)*S,e[8]=(o*n-i*s)*S,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Cd.makeScale(e,n)),this}rotate(e){return this.premultiply(Cd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Cd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cd=new nt;function I1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function uu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function cb(){let t=uu("canvas");return t.style.display="block",t}var Sy={};function Ha(t){t in Sy||(Sy[t]=!0,console.warn(t))}function ub(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function hb(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fb(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var dt={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===_t&&(t.r=er(t.r),t.g=er(t.g),t.b=er(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===_t&&(t.r=So(t.r),t.g=So(t.g),t.b=So(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===zr?Fu:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function er(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function So(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var wy=[.64,.33,.3,.6,.15,.06],by=[.2126,.7152,.0722],Ey=[.3127,.329],Ty=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ay=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[nr]:{primaries:wy,whitePoint:Ey,transfer:Fu,toXYZ:Ty,fromXYZ:Ay,luminanceCoefficients:by,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:wy,whitePoint:Ey,transfer:_t,toXYZ:Ty,fromXYZ:Ay,luminanceCoefficients:by,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}});var so,Xp=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{so===void 0&&(so=uu("canvas")),so.width=e.width,so.height=e.height;let i=so.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=so}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=uu("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=er(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(er(n[i]/255)*255):n[i]=er(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},db=0,hu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=ja(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pd(r[o].image)):s.push(Pd(r[o]))}else s=Pd(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function Pd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Xp.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pb=0,Yn=class t extends Wr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=xs,r=xs,s=Ai,o=ys,a=li,l=ui,c=t.DEFAULT_ANISOTROPY,h=zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=ja(),this.name="",this.source=new hu(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==y1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mp:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case gp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mp:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case gp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=y1;Yn.DEFAULT_ANISOTROPY=1;var Dt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],v=l[9],S=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-S)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+S)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,w=(p+1)/2,H=(u+1)/2,U=(h+f)/4,F=(d+S)/4,k=(v+m)/4;return y>w&&y>H?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=U/i,s=F/i):w>H?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=U/r,s=k/r):H<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(H),i=F/s,r=k/s),this.set(i,r,s,n),this}let _=Math.sqrt((m-v)*(m-v)+(d-S)*(d-S)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(d-S)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qp=class extends Wr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Dt(0,0,e,n),this.scissorTest=!1,this.viewport=new Dt(0,0,e,n);let r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Yn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new hu(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends qp{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},fu=class extends Yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ci,this.minFilter=ci,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yp=class extends Yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ci,this.minFilter=ci,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],f=s[o+0],p=s[o+1],v=s[o+2],S=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d;return}if(a===1){e[n+0]=f,e[n+1]=p,e[n+2]=v,e[n+3]=S;return}if(d!==S||l!==f||c!==p||h!==v){let m=1-a,u=l*f+c*p+h*v+d*S,_=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let H=Math.sqrt(y),U=Math.atan2(H,u*_);m=Math.sin(m*U)/H,a=Math.sin(a*U)/H}let w=a*_;if(l=l*m+f*w,c=c*m+p*w,h=h*m+v*w,d=d*m+S*w,m===1-a){let H=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=H,c*=H,h*=H,d*=H}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[o],f=s[o+1],p=s[o+2],v=s[o+3];return e[n]=a*v+h*d+l*p-c*f,e[n+1]=l*v+h*f+c*d-a*p,e[n+2]=c*v+h*p+a*f-l*d,e[n+3]=h*v-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),d=a(s/2),f=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"YXZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"ZXY":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"ZYX":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"YZX":this._x=f*h*d+c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d-f*p*v;break;case"XZY":this._x=f*h*d-c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],d=n[10],f=i+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},te=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Ry.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Ry.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*n-s*r),d=2*(s*i-o*n);return this.x=n+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Id.copy(this).projectOnVector(e),this.sub(Id)}reflect(e){return this.sub(Id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Id=new te,Ry=new Xr,Ms=class{constructor(e=new te(1/0,1/0,1/0),n=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(s,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(e.matrixWorld),this.union(Lc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),Dc.subVectors(this.max,Oa),oo.subVectors(e.a,Oa),ao.subVectors(e.b,Oa),lo.subVectors(e.c,Oa),Ur.subVectors(ao,oo),Fr.subVectors(lo,ao),ls.subVectors(oo,lo);let n=[0,-Ur.z,Ur.y,0,-Fr.z,Fr.y,0,-ls.z,ls.y,Ur.z,0,-Ur.x,Fr.z,0,-Fr.x,ls.z,0,-ls.x,-Ur.y,Ur.x,0,-Fr.y,Fr.x,0,-ls.y,ls.x,0];return!Ld(n,oo,ao,lo,Dc)||(n=[1,0,0,0,1,0,0,0,1],!Ld(n,oo,ao,lo,Dc))?!1:(Uc.crossVectors(Ur,Fr),n=[Uc.x,Uc.y,Uc.z],Ld(n,oo,ao,lo,Dc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wi=[new te,new te,new te,new te,new te,new te,new te,new te],si=new te,Lc=new Ms,oo=new te,ao=new te,lo=new te,Ur=new te,Fr=new te,ls=new te,Oa=new te,Dc=new te,Uc=new te,cs=new te;function Ld(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){cs.fromArray(t,s);let a=r.x*Math.abs(cs.x)+r.y*Math.abs(cs.y)+r.z*Math.abs(cs.z),l=e.dot(cs),c=n.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mb=new Ms,ka=new te,Dd=new te,Po=class{constructor(e=new te,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):mb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let n=ka.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ka,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(Dd)),this.expandByPoint(ka.copy(e.center).sub(Dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new te,Ud=new te,Fc=new te,Nr=new te,Fd=new te,Nc=new te,Nd=new te,du=class{constructor(e=new te,n=new te(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Xi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,n),Xi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Ud.copy(e).add(n).multiplyScalar(.5),Fc.copy(n).sub(e).normalize(),Nr.copy(this.origin).sub(Ud);let s=e.distanceTo(n)*.5,o=-this.direction.dot(Fc),a=Nr.dot(this.direction),l=-Nr.dot(Fc),c=Nr.lengthSq(),h=Math.abs(1-o*o),d,f,p,v;if(h>0)if(d=o*l-a,f=o*a-l,v=s*h,d>=0)if(f>=-v)if(f<=v){let S=1/h;d*=S,f*=S,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ud).addScaledVector(Fc,f),p}intersectSphere(e,n){Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),r=Xi.dot(Xi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,n,i,r,s){Fd.subVectors(n,e),Nc.subVectors(i,e),Nd.crossVectors(Fd,Nc);let o=this.direction.dot(Nd),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nr.subVectors(this.origin,e);let l=a*this.direction.dot(Nc.crossVectors(Nr,Nc));if(l<0)return null;let c=a*this.direction.dot(Fd.cross(Nr));if(c<0||l+c>o)return null;let h=-a*Nr.dot(Nd);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class t{constructor(e,n,i,r,s,o,a,l,c,h,d,f,p,v,S,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,h,d,f,p,v,S,m)}set(e,n,i,r,s,o,a,l,c,h,d,f,p,v,S,m){let u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=v,u[11]=S,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/co.setFromMatrixColumn(e,0).length(),s=1/co.setFromMatrixColumn(e,1).length(),o=1/co.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*h,p=o*d,v=a*h,S=a*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=p+v*c,n[5]=f-S*c,n[9]=-a*l,n[2]=S-f*c,n[6]=v+p*c,n[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,v=c*h,S=c*d;n[0]=f+S*a,n[4]=v*a-p,n[8]=o*c,n[1]=o*d,n[5]=o*h,n[9]=-a,n[2]=p*a-v,n[6]=S+f*a,n[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,v=c*h,S=c*d;n[0]=f-S*a,n[4]=-o*d,n[8]=v+p*a,n[1]=p+v*a,n[5]=o*h,n[9]=S-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*d,v=a*h,S=a*d;n[0]=l*h,n[4]=v*c-p,n[8]=f*c+S,n[1]=l*d,n[5]=S*c+f,n[9]=p*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,v=a*l,S=a*c;n[0]=l*h,n[4]=S-f*d,n[8]=v*d+p,n[1]=d,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=p*d+v,n[10]=f-S*d}else if(e.order==="XZY"){let f=o*l,p=o*c,v=a*l,S=a*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=f*d+S,n[5]=o*h,n[9]=p*d-v,n[2]=v*d-p,n[6]=a*h,n[10]=S*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gb,e,vb)}lookAt(e,n,i){let r=this.elements;return Dn.subVectors(e,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Or.crossVectors(i,Dn),Or.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Or.crossVectors(i,Dn)),Or.normalize(),Oc.crossVectors(Dn,Or),r[0]=Or.x,r[4]=Oc.x,r[8]=Dn.x,r[1]=Or.y,r[5]=Oc.y,r[9]=Dn.y,r[2]=Or.z,r[6]=Oc.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],v=i[2],S=i[6],m=i[10],u=i[14],_=i[3],y=i[7],w=i[11],H=i[15],U=r[0],F=r[4],k=r[8],A=r[12],b=r[1],R=r[5],g=r[9],E=r[13],j=r[2],D=r[6],oe=r[10],me=r[14],Z=r[3],O=r[7],L=r[11],de=r[15];return s[0]=o*U+a*b+l*j+c*Z,s[4]=o*F+a*R+l*D+c*O,s[8]=o*k+a*g+l*oe+c*L,s[12]=o*A+a*E+l*me+c*de,s[1]=h*U+d*b+f*j+p*Z,s[5]=h*F+d*R+f*D+p*O,s[9]=h*k+d*g+f*oe+p*L,s[13]=h*A+d*E+f*me+p*de,s[2]=v*U+S*b+m*j+u*Z,s[6]=v*F+S*R+m*D+u*O,s[10]=v*k+S*g+m*oe+u*L,s[14]=v*A+S*E+m*me+u*de,s[3]=_*U+y*b+w*j+H*Z,s[7]=_*F+y*R+w*D+H*O,s[11]=_*k+y*g+w*oe+H*L,s[15]=_*A+y*E+w*me+H*de,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],v=e[3],S=e[7],m=e[11],u=e[15];return v*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*p-i*l*p)+S*(+n*l*p-n*c*f+s*o*f-r*o*p+r*c*h-s*l*h)+m*(+n*c*d-n*a*p-s*o*d+i*o*p+s*a*h-i*c*h)+u*(-r*a*h-n*l*d+n*a*f+r*o*d-i*o*f+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],v=e[12],S=e[13],m=e[14],u=e[15],_=d*m*c-S*f*c+S*l*p-a*m*p-d*l*u+a*f*u,y=v*f*c-h*m*c-v*l*p+o*m*p+h*l*u-o*f*u,w=h*S*c-v*d*c+v*a*p-o*S*p-h*a*u+o*d*u,H=v*d*l-h*S*l-v*a*f+o*S*f+h*a*m-o*d*m,U=n*_+i*y+r*w+s*H;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return e[0]=_*F,e[1]=(S*f*s-d*m*s-S*r*p+i*m*p+d*r*u-i*f*u)*F,e[2]=(a*m*s-S*l*s+S*r*c-i*m*c-a*r*u+i*l*u)*F,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*p-i*l*p)*F,e[4]=y*F,e[5]=(h*m*s-v*f*s+v*r*p-n*m*p-h*r*u+n*f*u)*F,e[6]=(v*l*s-o*m*s-v*r*c+n*m*c+o*r*u-n*l*u)*F,e[7]=(o*f*s-h*l*s+h*r*c-n*f*c-o*r*p+n*l*p)*F,e[8]=w*F,e[9]=(v*d*s-h*S*s-v*i*p+n*S*p+h*i*u-n*d*u)*F,e[10]=(o*S*s-v*a*s+v*i*c-n*S*c-o*i*u+n*a*u)*F,e[11]=(h*a*s-o*d*s-h*i*c+n*d*c+o*i*p-n*a*p)*F,e[12]=H*F,e[13]=(h*S*r-v*d*r+v*i*f-n*S*f-h*i*m+n*d*m)*F,e[14]=(v*a*r-o*S*r-v*i*l+n*S*l+o*i*m-n*a*m)*F,e[15]=(o*d*r-h*a*r+h*i*l-n*d*l-o*i*f+n*a*f)*F,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,d=a+a,f=s*c,p=s*h,v=s*d,S=o*h,m=o*d,u=a*d,_=l*c,y=l*h,w=l*d,H=i.x,U=i.y,F=i.z;return r[0]=(1-(S+u))*H,r[1]=(p+w)*H,r[2]=(v-y)*H,r[3]=0,r[4]=(p-w)*U,r[5]=(1-(f+u))*U,r[6]=(m+_)*U,r[7]=0,r[8]=(v+y)*F,r[9]=(m-_)*F,r[10]=(1-(f+S))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=co.set(r[0],r[1],r[2]).length(),o=co.set(r[4],r[5],r[6]).length(),a=co.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],oi.copy(this);let c=1/s,h=1/o,d=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,n.setFromRotationMatrix(oi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Qi){let l=this.elements,c=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),p,v;if(a===Qi)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===cu)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Qi){let l=this.elements,c=1/(n-e),h=1/(i-r),d=1/(o-s),f=(n+e)*c,p=(i+r)*h,v,S;if(a===Qi)v=(o+s)*d,S=-2*d;else if(a===cu)v=s*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=S,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},co=new te,oi=new Ot,gb=new te(0,0,0),vb=new te(1,1,1),Or=new te,Oc=new te,Dn=new te,Cy=new Ot,Py=new Xr,tr=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-cn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Cy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cy,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Py.setFromEuler(this),this.setFromQuaternion(Py,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tr.DEFAULT_ORDER="XYZ";var pu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xb=0,Iy=new te,uo=new Xr,qi=new Ot,kc=new te,Ba=new te,yb=new te,_b=new Xr,Ly=new te(1,0,0),Dy=new te(0,1,0),Uy=new te(0,0,1),Fy={type:"added"},Mb={type:"removed"},ho={type:"childadded",child:null},Od={type:"childremoved",child:null},$n=class t extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new te,n=new tr,i=new Xr,r=new te(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new nt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return uo.setFromAxisAngle(e,n),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,n){return uo.setFromAxisAngle(e,n),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(Ly,e)}rotateY(e){return this.rotateOnAxis(Dy,e)}rotateZ(e){return this.rotateOnAxis(Uy,e)}translateOnAxis(e,n){return Iy.copy(e).applyQuaternion(this.quaternion),this.position.add(Iy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ly,e)}translateY(e){return this.translateOnAxis(Dy,e)}translateZ(e){return this.translateOnAxis(Uy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?kc.copy(e):kc.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ba,kc,this.up):qi.lookAt(kc,Ba,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),uo.setFromRotationMatrix(qi),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fy),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Mb),Od.child=e,this.dispatchEvent(Od),Od.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fy),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,yb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,_b,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};$n.DEFAULT_UP=new te(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new te,Yi=new te,kd=new te,$i=new te,fo=new te,po=new te,Ny=new te,Bd=new te,zd=new te,Vd=new te,Hd=new Dt,Gd=new Dt,Wd=new Dt,gs=class t{constructor(e=new te,n=new te,i=new te){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ai.subVectors(e,n),r.cross(ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ai.subVectors(r,n),Yi.subVectors(i,n),kd.subVectors(e,n);let o=ai.dot(ai),a=ai.dot(Yi),l=ai.dot(kd),c=Yi.dot(Yi),h=Yi.dot(kd),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,v=(o*h-a*l)*f;return s.set(1-p-v,v,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Hd.setScalar(0),Gd.setScalar(0),Wd.setScalar(0),Hd.fromBufferAttribute(e,n),Gd.fromBufferAttribute(e,i),Wd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hd,s.x),o.addScaledVector(Gd,s.y),o.addScaledVector(Wd,s.z),o}static isFrontFacing(e,n,i,r){return ai.subVectors(i,n),Yi.subVectors(e,n),ai.cross(Yi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),ai.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,o,a;fo.subVectors(r,i),po.subVectors(s,i),Bd.subVectors(e,i);let l=fo.dot(Bd),c=po.dot(Bd);if(l<=0&&c<=0)return n.copy(i);zd.subVectors(e,r);let h=fo.dot(zd),d=po.dot(zd);if(h>=0&&d<=h)return n.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(fo,o);Vd.subVectors(e,s);let p=fo.dot(Vd),v=po.dot(Vd);if(v>=0&&p<=v)return n.copy(s);let S=p*c-l*v;if(S<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(po,a);let m=h*v-p*d;if(m<=0&&d-h>=0&&p-v>=0)return Ny.subVectors(s,r),a=(d-h)/(d-h+(p-v)),n.copy(r).addScaledVector(Ny,a);let u=1/(m+S+f);return o=S*u,a=f*u,n.copy(i).addScaledVector(fo,o).addScaledVector(po,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},L1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},Bc={h:0,s:0,l:0};function Xd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var pt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=dt.workingColorSpace){return this.r=e,this.g=n,this.b=i,dt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=dt.workingColorSpace){if(e=lb(e,1),n=cn(n,0,1),i=cn(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Xd(o,s,e+1/3),this.g=Xd(o,s,e),this.b=Xd(o,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,n=qn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=qn){let i=L1[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return dt.fromWorkingColorSpace(ln.copy(this),e),Math.round(cn(ln.r*255,0,255))*65536+Math.round(cn(ln.g*255,0,255))*256+Math.round(cn(ln.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=dt.workingColorSpace){dt.fromWorkingColorSpace(ln.copy(this),n);let i=ln.r,r=ln.g,s=ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=dt.workingColorSpace){return dt.fromWorkingColorSpace(ln.copy(this),n),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=qn){dt.fromWorkingColorSpace(ln.copy(this),e);let n=ln.r,i=ln.g,r=ln.b;return e!==qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+n,kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(kr),e.getHSL(Bc);let i=Rd(kr.h,Bc.h,n),r=Rd(kr.s,Bc.s,n),s=Rd(kr.l,Bc.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new pt;pt.NAMES=L1;var Sb=0,Ss=class extends Wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=ja(),this.name="",this.blending=Vr,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=bo,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==Gr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sp&&(i.blendSrc=this.blendSrc),this.blendDst!==bo&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Eo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yy&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ro&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ro&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ro&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mu=class extends Ss{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=x1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new te,zc=new Je,Qt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=_y,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)zc.fromBufferAttribute(this,n),zc.applyMatrix3(e),this.setXY(n,zc.x,zc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix3(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix4(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyNormalMatrix(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.transformDirection(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Na(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=wn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Na(n,this.array)),n}setX(e,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Na(n,this.array)),n}setY(e,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Na(n,this.array)),n}setZ(e,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Na(n,this.array)),n}setW(e,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array),r=wn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array),r=wn(r,this.array),s=wn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_y&&(e.usage=this.usage),e}};var gu=class extends Qt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var vu=class extends Qt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var en=class extends Qt{constructor(e,n,i){super(new Float32Array(e),n,i)}},wb=0,Xn=new Ot,qd=new $n,mo=new te,Un=new Ms,za=new Ms,Zt=new te,Fn=class t extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I1(e)?vu:gu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,n,i){return Xn.makeTranslation(e,n,i),this.applyMatrix4(Xn),this}scale(e,n,i){return Xn.makeScale(e,n,i),this.applyMatrix4(Xn),this}lookAt(e){return qd.lookAt(e),qd.updateMatrix(),this.applyMatrix4(qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new en(i,3))}else{for(let i=0,r=n.count;i<r;i++){let s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];za.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Un.min,za.min),Un.expandByPoint(Zt),Zt.addVectors(Un.max,za.max),Un.expandByPoint(Zt)):(Un.expandByPoint(za.min),Un.expandByPoint(za.max))}Un.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Zt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Zt));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zt.fromBufferAttribute(a,c),l&&(mo.fromBufferAttribute(e,c),Zt.add(mo)),r=Math.max(r,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<i.count;k++)a[k]=new te,l[k]=new te;let c=new te,h=new te,d=new te,f=new Je,p=new Je,v=new Je,S=new te,m=new te;function u(k,A,b){c.fromBufferAttribute(i,k),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,b),f.fromBufferAttribute(s,k),p.fromBufferAttribute(s,A),v.fromBufferAttribute(s,b),h.sub(c),d.sub(c),p.sub(f),v.sub(f);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(S.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),a[k].add(S),a[A].add(S),a[b].add(S),l[k].add(m),l[A].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let k=0,A=_.length;k<A;++k){let b=_[k],R=b.start,g=b.count;for(let E=R,j=R+g;E<j;E+=3)u(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let y=new te,w=new te,H=new te,U=new te;function F(k){H.fromBufferAttribute(r,k),U.copy(H);let A=a[k];y.copy(A),y.sub(H.multiplyScalar(H.dot(A))).normalize(),w.crossVectors(U,A);let R=w.dot(l[k])<0?-1:1;o.setXYZW(k,y.x,y.y,y.z,R)}for(let k=0,A=_.length;k<A;++k){let b=_[k],R=b.start,g=b.count;for(let E=R,j=R+g;E<j;E+=3)F(e.getX(E+0)),F(e.getX(E+1)),F(e.getX(E+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new te,s=new te,o=new te,a=new te,l=new te,c=new te,h=new te,d=new te;if(e)for(let f=0,p=e.count;f<p;f+=3){let v=e.getX(f+0),S=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,S),o.fromBufferAttribute(n,m),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Zt.fromBufferAttribute(e,n),Zt.normalize(),e.setXYZ(n,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,v=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*h;for(let u=0;u<h;u++)f[v++]=c[p++]}return new Qt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oy=new Ot,us=new du,Vc=new Po,ky=new te,Hc=new te,Gc=new te,Wc=new te,Yd=new te,Xc=new te,By=new te,qc=new te,un=class extends $n{constructor(e=new Fn,n=new mu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Xc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(Yd.fromBufferAttribute(d,e),o?Xc.addScaledVector(Yd,h):Xc.addScaledVector(Yd.sub(n),h))}n.add(Xc)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vc.copy(i.boundingSphere),Vc.applyMatrix4(s),us.copy(e.ray).recast(e.near),!(Vc.containsPoint(us.origin)===!1&&(us.intersectSphere(Vc,ky)===null||us.origin.distanceToSquared(ky)>(e.far-e.near)**2))&&(Oy.copy(s).invert(),us.copy(e.ray).applyMatrix4(Oy),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,us)))}_computeIntersections(e,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,S=f.length;v<S;v++){let m=f[v],u=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let w=_,H=y;w<H;w+=3){let U=a.getX(w),F=a.getX(w+1),k=a.getX(w+2);r=Yc(this,u,e,i,c,h,d,U,F,k),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let v=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let m=v,u=S;m<u;m+=3){let _=a.getX(m),y=a.getX(m+1),w=a.getX(m+2);r=Yc(this,o,e,i,c,h,d,_,y,w),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,S=f.length;v<S;v++){let m=f[v],u=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=_,H=y;w<H;w+=3){let U=w,F=w+1,k=w+2;r=Yc(this,u,e,i,c,h,d,U,F,k),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let v=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=v,u=S;m<u;m+=3){let _=m,y=m+1,w=m+2;r=Yc(this,o,e,i,c,h,d,_,y,w),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}};function bb(t,e,n,i,r,s,o,a){let l;if(e.side===bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Gr,a),l===null)return null;qc.copy(a),qc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(qc);return c<n.near||c>n.far?null:{distance:c,point:qc.clone(),object:t}}function Yc(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Hc),t.getVertexPosition(l,Gc),t.getVertexPosition(c,Wc);let h=bb(t,e,n,i,Hc,Gc,Wc,By);if(h){let d=new te;gs.getBarycoord(By,Hc,Gc,Wc,d),r&&(h.uv=gs.getInterpolatedAttribute(r,a,l,c,d,new Je)),s&&(h.uv1=gs.getInterpolatedAttribute(s,a,l,c,d,new Je)),o&&(h.normal=gs.getInterpolatedAttribute(o,a,l,c,d,new te),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new te,materialIndex:0};gs.getNormal(Hc,Gc,Wc,f.normal),h.face=f,h.barycoord=d}return h}var $a=class t extends Fn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,p=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(h,3)),this.setAttribute("uv",new en(d,2));function v(S,m,u,_,y,w,H,U,F,k,A){let b=w/F,R=H/k,g=w/2,E=H/2,j=U/2,D=F+1,oe=k+1,me=0,Z=0,O=new te;for(let L=0;L<oe;L++){let de=L*R-E;for(let ge=0;ge<D;ge++){let Me=ge*b-g;O[S]=Me*_,O[m]=de*y,O[u]=j,c.push(O.x,O.y,O.z),O[S]=0,O[m]=0,O[u]=U>0?1:-1,h.push(O.x,O.y,O.z),d.push(ge/F),d.push(1-L/k),me+=1}}for(let L=0;L<k;L++)for(let de=0;de<F;de++){let ge=f+de+D*L,Me=f+de+D*(L+1),q=f+(de+1)+D*(L+1),le=f+(de+1)+D*L;l.push(ge,Me,le),l.push(Me,q,le),Z+=6}a.addGroup(p,Z,A),p+=Z,f+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Io(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function gn(t){let e={};for(let n=0;n<t.length;n++){let i=Io(t[n]);for(let r in i)e[r]=i[r]}return e}function Eb(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function D1(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Tb={clone:Io,merge:gn},Ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Ss{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ab,this.fragmentShader=Rb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Io(e.uniforms),this.uniformsGroups=Eb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},xu=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Qi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Br=new te,zy=new Je,Vy=new Je,vn=class extends xu{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Wp*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wp*2*Math.atan(Math.tan(Ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,n){return this.getViewBounds(e,zy,Vy),n.subVectors(Vy,zy)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Ad*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},go=-90,vo=1,$p=class extends $n{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(go,vo,e,n);r.layers=this.layers,this.add(r);let s=new vn(go,vo,e,n);s.layers=this.layers,this.add(s);let o=new vn(go,vo,e,n);o.layers=this.layers,this.add(o);let a=new vn(go,vo,e,n);a.layers=this.layers,this.add(a);let l=new vn(go,vo,e,n);l.layers=this.layers,this.add(l);let c=new vn(go,vo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(e===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cu)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(d,f,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},yu=class extends Yn{constructor(e,n,i,r,s,o,a,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:To,super(e,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zp=class extends hi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new yu(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ai}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $a(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:Io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Ri});s.uniforms.tEquirect.value=n;let o=new un(r,s),a=n.minFilter;return n.minFilter===ys&&(n.minFilter=Ai),new $p(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}},$d=new te,Cb=new te,Pb=new nt,Ki=class{constructor(e=new te(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=$d.subVectors(i,n).cross(Cb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta($d),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Pb.getNormalMatrix(e),r=this.coplanarPoint($d).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new Po,$c=new te,_u=class{constructor(e=new Ki,n=new Ki,i=new Ki,r=new Ki,s=new Ki,o=new Ki){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Qi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],S=r[10],m=r[11],u=r[12],_=r[13],y=r[14],w=r[15];if(i[0].setComponents(l-s,f-c,m-p,w-u).normalize(),i[1].setComponents(l+s,f+c,m+p,w+u).normalize(),i[2].setComponents(l+o,f+h,m+v,w+_).normalize(),i[3].setComponents(l-o,f-h,m-v,w-_).normalize(),i[4].setComponents(l-a,f-d,m-S,w-y).normalize(),n===Qi)i[5].setComponents(l+a,f+d,m+S,w+y).normalize();else if(n===cu)i[5].setComponents(a,d,S,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if($c.x=r.normal.x>0?e.max.x:e.min.x,$c.y=r.normal.y>0?e.max.y:e.min.y,$c.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($c)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function U1(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Ib(t){let e=new WeakMap;function n(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(t.bindBuffer(c,a),d.length===0)t.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){let v=d[f],S=d[p];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++f,d[f]=S)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let S=d[p];t.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ws=class t extends Fn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,d=e/a,f=n/l,p=[],v=[],S=[],m=[];for(let u=0;u<h;u++){let _=u*f-o;for(let y=0;y<c;y++){let w=y*d-s;v.push(w,-_,0),S.push(0,0,1),m.push(y/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<a;_++){let y=_+c*u,w=_+c*(u+1),H=_+1+c*(u+1),U=_+1+c*u;p.push(y,w,U),p.push(w,H,U)}this.setIndex(p),this.setAttribute("position",new en(v,3)),this.setAttribute("normal",new en(S,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Lb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Db=`#ifdef USE_ALPHAHASH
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
#endif`,Ub=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ob=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kb=`#ifdef USE_AOMAP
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
#endif`,Bb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xb=`#ifdef USE_IRIDESCENCE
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
#endif`,qb=`#ifdef USE_BUMPMAP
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
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tE=`#define PI 3.141592653589793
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
} // validated`,nE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iE=`vec3 transformedNormal = objectNormal;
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
#endif`,rE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lE="gl_FragColor = linearToOutputTexel( gl_FragColor );",cE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uE=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,hE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pE=`#ifdef USE_ENVMAP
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
#endif`,mE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yE=`#ifdef USE_GRADIENTMAP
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
}`,_E=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ME=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wE=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,bE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,EE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CE=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,PE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,IE=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,LE=`#if defined( RE_IndirectDiffuse )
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
#endif`,DE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,VE=`#if defined( USE_POINTS_UV )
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
#endif`,HE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`#ifdef USE_MORPHTARGETS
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
#endif`,$E=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e2=`#ifdef USE_NORMALMAP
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
#endif`,t2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,a2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,m2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,v2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x2=`#ifdef USE_SKINNING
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
#endif`,y2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,M2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L2=`uniform sampler2D t2D;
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`#include <common>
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
}`,k2=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B2=`#define DISTANCE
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
}`,z2=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G2=`uniform float scale;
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#define LAMBERT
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
}`,$2=`#define LAMBERT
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
}`,Z2=`#define MATCAP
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
}`,K2=`#define MATCAP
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
}`,J2=`#define NORMAL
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
}`,j2=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q2=`#define PHONG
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
}`,eT=`#define PHONG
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
}`,tT=`#define STANDARD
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
}`,nT=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,iT=`#define TOON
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
}`,rT=`#define TOON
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
}`,sT=`uniform float size;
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
}`,oT=`uniform vec3 diffuse;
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
}`,aT=`#include <common>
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
}`,lT=`uniform vec3 color;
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
}`,cT=`uniform float rotation;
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
}`,uT=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Lb,alphahash_pars_fragment:Db,alphamap_fragment:Ub,alphamap_pars_fragment:Fb,alphatest_fragment:Nb,alphatest_pars_fragment:Ob,aomap_fragment:kb,aomap_pars_fragment:Bb,batching_pars_vertex:zb,batching_vertex:Vb,begin_vertex:Hb,beginnormal_vertex:Gb,bsdfs:Wb,iridescence_fragment:Xb,bumpmap_pars_fragment:qb,clipping_planes_fragment:Yb,clipping_planes_pars_fragment:$b,clipping_planes_pars_vertex:Zb,clipping_planes_vertex:Kb,color_fragment:Jb,color_pars_fragment:jb,color_pars_vertex:Qb,color_vertex:eE,common:tE,cube_uv_reflection_fragment:nE,defaultnormal_vertex:iE,displacementmap_pars_vertex:rE,displacementmap_vertex:sE,emissivemap_fragment:oE,emissivemap_pars_fragment:aE,colorspace_fragment:lE,colorspace_pars_fragment:cE,envmap_fragment:uE,envmap_common_pars_fragment:hE,envmap_pars_fragment:fE,envmap_pars_vertex:dE,envmap_physical_pars_fragment:bE,envmap_vertex:pE,fog_vertex:mE,fog_pars_vertex:gE,fog_fragment:vE,fog_pars_fragment:xE,gradientmap_pars_fragment:yE,lightmap_pars_fragment:_E,lights_lambert_fragment:ME,lights_lambert_pars_fragment:SE,lights_pars_begin:wE,lights_toon_fragment:EE,lights_toon_pars_fragment:TE,lights_phong_fragment:AE,lights_phong_pars_fragment:RE,lights_physical_fragment:CE,lights_physical_pars_fragment:PE,lights_fragment_begin:IE,lights_fragment_maps:LE,lights_fragment_end:DE,logdepthbuf_fragment:UE,logdepthbuf_pars_fragment:FE,logdepthbuf_pars_vertex:NE,logdepthbuf_vertex:OE,map_fragment:kE,map_pars_fragment:BE,map_particle_fragment:zE,map_particle_pars_fragment:VE,metalnessmap_fragment:HE,metalnessmap_pars_fragment:GE,morphinstance_vertex:WE,morphcolor_vertex:XE,morphnormal_vertex:qE,morphtarget_pars_vertex:YE,morphtarget_vertex:$E,normal_fragment_begin:ZE,normal_fragment_maps:KE,normal_pars_fragment:JE,normal_pars_vertex:jE,normal_vertex:QE,normalmap_pars_fragment:e2,clearcoat_normal_fragment_begin:t2,clearcoat_normal_fragment_maps:n2,clearcoat_pars_fragment:i2,iridescence_pars_fragment:r2,opaque_fragment:s2,packing:o2,premultiplied_alpha_fragment:a2,project_vertex:l2,dithering_fragment:c2,dithering_pars_fragment:u2,roughnessmap_fragment:h2,roughnessmap_pars_fragment:f2,shadowmap_pars_fragment:d2,shadowmap_pars_vertex:p2,shadowmap_vertex:m2,shadowmask_pars_fragment:g2,skinbase_vertex:v2,skinning_pars_vertex:x2,skinning_vertex:y2,skinnormal_vertex:_2,specularmap_fragment:M2,specularmap_pars_fragment:S2,tonemapping_fragment:w2,tonemapping_pars_fragment:b2,transmission_fragment:E2,transmission_pars_fragment:T2,uv_pars_fragment:A2,uv_pars_vertex:R2,uv_vertex:C2,worldpos_vertex:P2,background_vert:I2,background_frag:L2,backgroundCube_vert:D2,backgroundCube_frag:U2,cube_vert:F2,cube_frag:N2,depth_vert:O2,depth_frag:k2,distanceRGBA_vert:B2,distanceRGBA_frag:z2,equirect_vert:V2,equirect_frag:H2,linedashed_vert:G2,linedashed_frag:W2,meshbasic_vert:X2,meshbasic_frag:q2,meshlambert_vert:Y2,meshlambert_frag:$2,meshmatcap_vert:Z2,meshmatcap_frag:K2,meshnormal_vert:J2,meshnormal_frag:j2,meshphong_vert:Q2,meshphong_frag:eT,meshphysical_vert:tT,meshphysical_frag:nT,meshtoon_vert:iT,meshtoon_frag:rT,points_vert:sT,points_frag:oT,shadow_vert:aT,shadow_frag:lT,sprite_vert:cT,sprite_frag:uT},Ve={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ti={basic:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new pt(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new pt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([Ve.points,Ve.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([Ve.common,Ve.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([Ve.sprite,Ve.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:gn([Ve.common,Ve.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:gn([Ve.lights,Ve.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ti.physical={uniforms:gn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Zc={r:0,b:0,g:0},fs=new tr,hT=new Ot;function fT(t,e,n,i,r,s,o){let a=new pt(0),l=s===!0?0:1,c,h,d=null,f=0,p=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function S(_){let y=!1,w=v(_);w===null?u(a,l):w&&w.isColor&&(u(w,1),y=!0);let H=t.xr.getEnvironmentBlendMode();H==="additive"?i.buffers.color.setClear(0,0,0,1,o):H==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(_,y){let w=v(y);w&&(w.isCubeTexture||w.mapping===Uu)?(h===void 0&&(h=new un(new $a(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Io(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(H,U,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),fs.copy(y.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hT.makeRotationFromEuler(fs)),h.material.toneMapped=dt.getTransfer(w.colorSpace)!==_t,(d!==w||f!==w.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,d=w,f=w.version,p=t.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new un(new ws(2,2),new Nn({name:"BackgroundMaterial",uniforms:Io(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(w.colorSpace)!==_t,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,d=w,f=w.version,p=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,y){_.getRGB(Zc,D1(t)),i.buffers.color.setClear(Zc.r,Zc.g,Zc.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(a,l)},render:S,addToRenderList:m}}function dT(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(b,R,g,E,j){let D=!1,oe=d(E,g,R);s!==oe&&(s=oe,c(s.object)),D=p(b,E,g,j),D&&v(b,E,g,j),j!==null&&e.update(j,t.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,w(b,R,g,E),j!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return t.createVertexArray()}function c(b){return t.bindVertexArray(b)}function h(b){return t.deleteVertexArray(b)}function d(b,R,g){let E=g.wireframe===!0,j=i[b.id];j===void 0&&(j={},i[b.id]=j);let D=j[R.id];D===void 0&&(D={},j[R.id]=D);let oe=D[E];return oe===void 0&&(oe=f(l()),D[E]=oe),oe}function f(b){let R=[],g=[],E=[];for(let j=0;j<n;j++)R[j]=0,g[j]=0,E[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:g,attributeDivisors:E,object:b,attributes:{},index:null}}function p(b,R,g,E){let j=s.attributes,D=R.attributes,oe=0,me=g.getAttributes();for(let Z in me)if(me[Z].location>=0){let L=j[Z],de=D[Z];if(de===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),L===void 0||L.attribute!==de||de&&L.data!==de.data)return!0;oe++}return s.attributesNum!==oe||s.index!==E}function v(b,R,g,E){let j={},D=R.attributes,oe=0,me=g.getAttributes();for(let Z in me)if(me[Z].location>=0){let L=D[Z];L===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(L=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(L=b.instanceColor));let de={};de.attribute=L,L&&L.data&&(de.data=L.data),j[Z]=de,oe++}s.attributes=j,s.attributesNum=oe,s.index=E}function S(){let b=s.newAttributes;for(let R=0,g=b.length;R<g;R++)b[R]=0}function m(b){u(b,0)}function u(b,R){let g=s.newAttributes,E=s.enabledAttributes,j=s.attributeDivisors;g[b]=1,E[b]===0&&(t.enableVertexAttribArray(b),E[b]=1),j[b]!==R&&(t.vertexAttribDivisor(b,R),j[b]=R)}function _(){let b=s.newAttributes,R=s.enabledAttributes;for(let g=0,E=R.length;g<E;g++)R[g]!==b[g]&&(t.disableVertexAttribArray(g),R[g]=0)}function y(b,R,g,E,j,D,oe){oe===!0?t.vertexAttribIPointer(b,R,g,j,D):t.vertexAttribPointer(b,R,g,E,j,D)}function w(b,R,g,E){S();let j=E.attributes,D=g.getAttributes(),oe=R.defaultAttributeValues;for(let me in D){let Z=D[me];if(Z.location>=0){let O=j[me];if(O===void 0&&(me==="instanceMatrix"&&b.instanceMatrix&&(O=b.instanceMatrix),me==="instanceColor"&&b.instanceColor&&(O=b.instanceColor)),O!==void 0){let L=O.normalized,de=O.itemSize,ge=e.get(O);if(ge===void 0)continue;let Me=ge.buffer,q=ge.type,le=ge.bytesPerElement,be=q===t.INT||q===t.UNSIGNED_INT||O.gpuType===Am;if(O.isInterleavedBufferAttribute){let re=O.data,we=re.stride,ne=O.offset;if(re.isInstancedInterleavedBuffer){for(let Se=0;Se<Z.locationSize;Se++)u(Z.location+Se,re.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Se=0;Se<Z.locationSize;Se++)m(Z.location+Se);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let Se=0;Se<Z.locationSize;Se++)y(Z.location+Se,de/Z.locationSize,q,L,we*le,(ne+de/Z.locationSize*Se)*le,be)}else{if(O.isInstancedBufferAttribute){for(let re=0;re<Z.locationSize;re++)u(Z.location+re,O.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let re=0;re<Z.locationSize;re++)m(Z.location+re);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let re=0;re<Z.locationSize;re++)y(Z.location+re,de/Z.locationSize,q,L,de*le,de/Z.locationSize*re*le,be)}}else if(oe!==void 0){let L=oe[me];if(L!==void 0)switch(L.length){case 2:t.vertexAttrib2fv(Z.location,L);break;case 3:t.vertexAttrib3fv(Z.location,L);break;case 4:t.vertexAttrib4fv(Z.location,L);break;default:t.vertexAttrib1fv(Z.location,L)}}}}_()}function H(){k();for(let b in i){let R=i[b];for(let g in R){let E=R[g];for(let j in E)h(E[j].object),delete E[j];delete R[g]}delete i[b]}}function U(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let g in R){let E=R[g];for(let j in E)h(E[j].object),delete E[j];delete R[g]}delete i[b.id]}function F(b){for(let R in i){let g=i[R];if(g[b.id]===void 0)continue;let E=g[b.id];for(let j in E)h(E[j].object),delete E[j];delete g[b.id]}}function k(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:k,resetDefaultState:A,dispose:H,releaseStatesOfGeometry:U,releaseStatesOfProgram:F,initAttributes:S,enableAttribute:m,disableUnusedAttributes:_}}function pT(t,e,n){let i;function r(c){i=c}function s(c,h){t.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,d){d!==0&&(t.drawArraysInstanced(i,c,h,d),n.update(h,i,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v];n.update(p,i,1)}function l(c,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],h[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let v=0;for(let S=0;S<d;S++)v+=h[S]*f[S];n.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(F){return!(F!==li&&i.convert(F)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let k=F===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==ui&&i.convert(F)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ji&&!k)}function l(F){if(F==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),H=v>0,U=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:w,vertexTextures:H,maxSamples:U}}function gT(t){let e=this,n=null,i=0,r=!1,s=!1,o=new Ki,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){n=h(d,f,0)},this.setState=function(d,f,p){let v=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,u=t.get(d);if(!r||v===null||v.length===0||s&&!m)s?h(null):c();else{let _=s?0:i,y=_*4,w=u.clippingState||null;l.value=w,w=h(v,f,y,p);for(let H=0;H!==y;++H)w[H]=n[H];u.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,p,v){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=l.value,v!==!0||m===null){let u=p+S*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,w=p;y!==S;++y,w+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}function vT(t){let e=new WeakMap;function n(o,a){return a===dp?o.mapping=To:a===pp&&(o.mapping=Ao),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===dp||a===pp)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zp(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Za=class extends xu{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},yo=4,Hy=[.125,.215,.35,.446,.526,.582],vs=20,Zd=new Za,Gy=new pt,Kd=null,Jd=0,jd=0,Qd=!1,ps=(1+Math.sqrt(5))/2,xo=1/ps,Wy=[new te(-ps,xo,0),new te(ps,xo,0),new te(-xo,0,ps),new te(xo,0,ps),new te(0,ps,-xo),new te(0,ps,xo),new te(-1,1,-1),new te(1,1,-1),new te(-1,1,1),new te(1,1,1)],Mu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Kd=this._renderer.getRenderTarget(),Jd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kd,Jd,jd),this._renderer.xr.enabled=Qd,e.scissorTest=!1,Kc(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===To||e.mapping===Ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kd=this._renderer.getRenderTarget(),Jd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Ts,format:li,colorSpace:nr,depthBuffer:!1},r=Xy(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xy(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xT(s)),this._blurMaterial=yT(s,e,n)}return r}_compileMaterial(e){let n=new un(this._lodPlanes[0],e);this._renderer.compile(n,Zd)}_sceneToCubeUV(e,n,i,r){let a=new vn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Gy),h.toneMapping=Hr,h.autoClear=!1;let p=new mu({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),v=new un(new $a,p),S=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,S=!0):(p.color.copy(Gy),S=!0);for(let u=0;u<6;u++){let _=u%3;_===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):_===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let y=this._cubeSize;Kc(r,_*y,u>2?y:0,y,y),h.setRenderTarget(r),S&&h.render(v,a),h.render(e,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===To||e.mapping===Ao;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qy());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new un(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Kc(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Zd)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wy[(r-s-1)%Wy.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new un(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*vs-1),S=s/v,m=isFinite(s)?1+Math.floor(h*S):vs;m>vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let u=[],_=0;for(let F=0;F<vs;++F){let k=F/S,A=Math.exp(-k*k/2);u.push(A),F===0?_+=A:F<m&&(_+=2*A)}for(let F=0;F<u.length;F++)u[F]=u[F]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-i;let w=this._sizeLods[r],H=3*w*(r>y-yo?r-y+yo:0),U=4*(this._cubeSize-w);Kc(n,H,U,3*w,2*w),l.setRenderTarget(n),l.render(d,Zd)}};function xT(t){let e=[],n=[],i=[],r=t,s=t-yo+1+Hy.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>t-yo?l=Hy[o-t+yo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,v=6,S=3,m=2,u=1,_=new Float32Array(S*v*p),y=new Float32Array(m*v*p),w=new Float32Array(u*v*p);for(let U=0;U<p;U++){let F=U%3*2/3-1,k=U>2?0:-1,A=[F,k,0,F+2/3,k,0,F+2/3,k+1,0,F,k,0,F+2/3,k+1,0,F,k+1,0];_.set(A,S*v*U),y.set(f,m*v*U);let b=[U,U,U,U,U,U];w.set(b,u*v*U)}let H=new Fn;H.setAttribute("position",new Qt(_,S)),H.setAttribute("uv",new Qt(y,m)),H.setAttribute("faceIndex",new Qt(w,u)),e.push(H),r>yo&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Xy(t,e,n){let i=new hi(t,e,n);return i.texture.mapping=Uu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kc(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function yT(t,e,n){let i=new Float32Array(vs),r=new te(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function qy(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Yy(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Dm(){return`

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
	`}function _T(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===dp||l===pp,h=l===To||l===Ao;if(c||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new Mu(t)),d=c?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(n===null&&(n=new Mu(t)),d=c?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function MT(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ha("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ST(t,e,n,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);for(let v in f.morphAttributes){let S=f.morphAttributes[v];for(let m=0,u=S.length;m<u;m++)e.remove(S[m])}f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let v in f)e.update(f[v],t.ARRAY_BUFFER);let p=d.morphAttributes;for(let v in p){let S=p[v];for(let m=0,u=S.length;m<u;m++)e.update(S[m],t.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,v=d.attributes.position,S=0;if(p!==null){let _=p.array;S=p.version;for(let y=0,w=_.length;y<w;y+=3){let H=_[y+0],U=_[y+1],F=_[y+2];f.push(H,U,U,F,F,H)}}else if(v!==void 0){let _=v.array;S=v.version;for(let y=0,w=_.length/3-1;y<w;y+=3){let H=y+0,U=y+1,F=y+2;f.push(H,U,U,F,F,H)}}else return;let m=new(I1(f)?vu:gu)(f,1);m.version=S;let u=s.get(d);u&&e.remove(u),s.set(d,m)}function h(d){let f=s.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function wT(t,e,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){t.drawElements(i,p,s,f*o),n.update(p,i,1)}function c(f,p,v){v!==0&&(t.drawElementsInstanced(i,p,s,f*o,v),n.update(p,i,v))}function h(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,v);let m=0;for(let u=0;u<v;u++)m+=p[u];n.update(m,i,1)}function d(f,p,v,S){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],S[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,S,0,v);let u=0;for(let _=0;_<v;_++)u+=p[_]*S[_];n.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function bT(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function ET(t,e,n){let i=new WeakMap,r=new Dt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let A=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),v===!0&&(y=2),S===!0&&(y=3);let w=a.attributes.position.count*y,H=1;w>e.maxTextureSize&&(H=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let U=new Float32Array(w*H*4*d),F=new fu(U,w,H,d);F.type=ji,F.needsUpdate=!0;let k=y*4;for(let b=0;b<d;b++){let R=m[b],g=u[b],E=_[b],j=w*H*4*b;for(let D=0;D<R.count;D++){let oe=D*k;p===!0&&(r.fromBufferAttribute(R,D),U[j+oe+0]=r.x,U[j+oe+1]=r.y,U[j+oe+2]=r.z,U[j+oe+3]=0),v===!0&&(r.fromBufferAttribute(g,D),U[j+oe+4]=r.x,U[j+oe+5]=r.y,U[j+oe+6]=r.z,U[j+oe+7]=0),S===!0&&(r.fromBufferAttribute(E,D),U[j+oe+8]=r.x,U[j+oe+9]=r.y,U[j+oe+10]=r.z,U[j+oe+11]=E.itemSize===4?r.w:1)}}f={count:d,texture:F,size:new Je(w,H)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function TT(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var Su=class extends Yn{constructor(e,n,i,r,s,o,a,l,c,h=Mo){if(h!==Mo&&h!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Mo&&(i=_s),i===void 0&&h===Co&&(i=Ro),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},F1=new Yn,$y=new Su(1,1),N1=new fu,O1=new Yp,k1=new yu,Zy=[],Ky=[],Jy=new Float32Array(16),jy=new Float32Array(9),Qy=new Float32Array(4);function Do(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Zy[r];if(s===void 0&&(s=new Float32Array(r),Zy[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Xt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Nu(t,e){let n=Ky[e];n===void 0&&(n=new Int32Array(e),Ky[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function AT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function RT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2fv(this.addr,e),qt(n,e)}}function CT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Xt(n,e))return;t.uniform3fv(this.addr,e),qt(n,e)}}function PT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4fv(this.addr,e),qt(n,e)}}function IT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;Qy.set(i),t.uniformMatrix2fv(this.addr,!1,Qy),qt(n,i)}}function LT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;jy.set(i),t.uniformMatrix3fv(this.addr,!1,jy),qt(n,i)}}function DT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;Jy.set(i),t.uniformMatrix4fv(this.addr,!1,Jy),qt(n,i)}}function UT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function FT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2iv(this.addr,e),qt(n,e)}}function NT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Xt(n,e))return;t.uniform3iv(this.addr,e),qt(n,e)}}function OT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4iv(this.addr,e),qt(n,e)}}function kT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function BT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2uiv(this.addr,e),qt(n,e)}}function zT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Xt(n,e))return;t.uniform3uiv(this.addr,e),qt(n,e)}}function VT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4uiv(this.addr,e),qt(n,e)}}function HT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?($y.compareFunction=P1,s=$y):s=F1,n.setTexture2D(e||s,r)}function GT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||O1,r)}function WT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||k1,r)}function XT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||N1,r)}function qT(t){switch(t){case 5126:return AT;case 35664:return RT;case 35665:return CT;case 35666:return PT;case 35674:return IT;case 35675:return LT;case 35676:return DT;case 5124:case 35670:return UT;case 35667:case 35671:return FT;case 35668:case 35672:return NT;case 35669:case 35673:return OT;case 5125:return kT;case 36294:return BT;case 36295:return zT;case 36296:return VT;case 35678:case 36198:case 36298:case 36306:case 35682:return HT;case 35679:case 36299:case 36307:return GT;case 35680:case 36300:case 36308:case 36293:return WT;case 36289:case 36303:case 36311:case 36292:return XT}}function YT(t,e){t.uniform1fv(this.addr,e)}function $T(t,e){let n=Do(e,this.size,2);t.uniform2fv(this.addr,n)}function ZT(t,e){let n=Do(e,this.size,3);t.uniform3fv(this.addr,n)}function KT(t,e){let n=Do(e,this.size,4);t.uniform4fv(this.addr,n)}function JT(t,e){let n=Do(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function jT(t,e){let n=Do(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function QT(t,e){let n=Do(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function eA(t,e){t.uniform1iv(this.addr,e)}function tA(t,e){t.uniform2iv(this.addr,e)}function nA(t,e){t.uniform3iv(this.addr,e)}function iA(t,e){t.uniform4iv(this.addr,e)}function rA(t,e){t.uniform1uiv(this.addr,e)}function sA(t,e){t.uniform2uiv(this.addr,e)}function oA(t,e){t.uniform3uiv(this.addr,e)}function aA(t,e){t.uniform4uiv(this.addr,e)}function lA(t,e,n){let i=this.cache,r=e.length,s=Nu(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||F1,s[o])}function cA(t,e,n){let i=this.cache,r=e.length,s=Nu(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||O1,s[o])}function uA(t,e,n){let i=this.cache,r=e.length,s=Nu(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||k1,s[o])}function hA(t,e,n){let i=this.cache,r=e.length,s=Nu(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||N1,s[o])}function fA(t){switch(t){case 5126:return YT;case 35664:return $T;case 35665:return ZT;case 35666:return KT;case 35674:return JT;case 35675:return jT;case 35676:return QT;case 5124:case 35670:return eA;case 35667:case 35671:return tA;case 35668:case 35672:return nA;case 35669:case 35673:return iA;case 5125:return rA;case 36294:return sA;case 36295:return oA;case 36296:return aA;case 35678:case 36198:case 36298:case 36306:case 35682:return lA;case 35679:case 36299:case 36307:return cA;case 35680:case 36300:case 36308:case 36293:return uA;case 36289:case 36303:case 36311:case 36292:return hA}}var Kp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=qT(n.type)}},Jp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=fA(n.type)}},jp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,n[a.id],i)}}},ep=/(\w+)(\])?(\[|\.)?/g;function e1(t,e){t.seq.push(e),t.map[e.id]=e}function dA(t,e,n){let i=t.name,r=i.length;for(ep.lastIndex=0;;){let s=ep.exec(i),o=ep.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){e1(n,c===void 0?new Kp(a,t,e):new Jp(a,t,e));break}else{let d=n.map[a];d===void 0&&(d=new jp(a),e1(n,d)),n=d}}}var wo=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);dA(s,o,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in n&&i.push(o)}return i}};function t1(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var pA=37297,mA=0;function gA(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var n1=new nt;function vA(t){dt._getMatrix(n1,dt.workingColorSpace,t);let e=`mat3( ${n1.elements.map(n=>n.toFixed(4))} )`;switch(dt.getTransfer(t)){case Fu:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function i1(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+gA(t.getShaderSource(e),o)}else return r}function xA(t,e){let n=vA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function yA(t,e){let n;switch(e){case Gw:n="Linear";break;case Ww:n="Reinhard";break;case Xw:n="Cineon";break;case qw:n="ACESFilmic";break;case $w:n="AgX";break;case Zw:n="Neutral";break;case Yw:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Jc=new te;function _A(){dt.getLuminanceCoefficients(Jc);let t=Jc.x.toFixed(4),e=Jc.y.toFixed(4),n=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function SA(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wA(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),o=s.name,a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ga(t){return t!==""}function r1(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function s1(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qp(t){return t.replace(bA,TA)}var EA=new Map;function TA(t,e){let n=rt[e];if(n===void 0){let i=EA.get(e);if(i!==void 0)n=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qp(n)}var AA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o1(t){return t.replace(AA,RA)}function RA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function a1(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function CA(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===v1?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Ew?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function PA(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case To:case Ao:e="ENVMAP_TYPE_CUBE";break;case Uu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function IA(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Ao&&(e="ENVMAP_MODE_REFRACTION"),e}function LA(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case x1:e="ENVMAP_BLENDING_MULTIPLY";break;case Vw:e="ENVMAP_BLENDING_MIX";break;case Hw:e="ENVMAP_BLENDING_ADD";break}return e}function DA(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function UA(t,e,n,i){let r=t.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=CA(n),c=PA(n),h=IA(n),d=LA(n),f=DA(n),p=MA(n),v=SA(s),S=r.createProgram(),m,u,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ga).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ga).join(`
`),u.length>0&&(u+=`
`)):(m=[a1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),u=[a1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Hr?"#define TONE_MAPPING":"",n.toneMapping!==Hr?rt.tonemapping_pars_fragment:"",n.toneMapping!==Hr?yA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,xA("linearToOutputTexel",n.outputColorSpace),_A(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ga).join(`
`)),o=Qp(o),o=r1(o,n),o=s1(o,n),a=Qp(a),a=r1(a,n),a=s1(a,n),o=o1(o),a=o1(a),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",n.glslVersion===My?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===My?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=_+m+o,w=_+u+a,H=t1(r,r.VERTEX_SHADER,y),U=t1(r,r.FRAGMENT_SHADER,w);r.attachShader(S,H),r.attachShader(S,U),n.index0AttributeName!==void 0?r.bindAttribLocation(S,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function F(R){if(t.debug.checkShaderErrors){let g=r.getProgramInfoLog(S).trim(),E=r.getShaderInfoLog(H).trim(),j=r.getShaderInfoLog(U).trim(),D=!0,oe=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(D=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,S,H,U);else{let me=i1(r,H,"vertex"),Z=i1(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+g+`
`+me+`
`+Z)}else g!==""?console.warn("THREE.WebGLProgram: Program Info Log:",g):(E===""||j==="")&&(oe=!1);oe&&(R.diagnostics={runnable:D,programLog:g,vertexShader:{log:E,prefix:m},fragmentShader:{log:j,prefix:u}})}r.deleteShader(H),r.deleteShader(U),k=new wo(r,S),A=wA(r,S)}let k;this.getUniforms=function(){return k===void 0&&F(this),k};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(S,pA)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mA++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=H,this.fragmentShader=U,this}var FA=0,em=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new tm(e),n.set(e,i)),i}},tm=class{constructor(e){this.id=FA++,this.code=e,this.usedTimes=0}};function NA(t,e,n,i,r,s,o){let a=new pu,l=new em,c=new Set,h=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,b,R,g,E){let j=g.fog,D=E.geometry,oe=A.isMeshStandardMaterial?g.environment:null,me=(A.isMeshStandardMaterial?n:e).get(A.envMap||oe),Z=me&&me.mapping===Uu?me.image.height:null,O=v[A.type];A.precision!==null&&(p=r.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,de=L!==void 0?L.length:0,ge=0;D.morphAttributes.position!==void 0&&(ge=1),D.morphAttributes.normal!==void 0&&(ge=2),D.morphAttributes.color!==void 0&&(ge=3);let Me,q,le,be;if(O){let Ge=Ti[O];Me=Ge.vertexShader,q=Ge.fragmentShader}else Me=A.vertexShader,q=A.fragmentShader,l.update(A),le=l.getVertexShaderID(A),be=l.getFragmentShaderID(A);let re=t.getRenderTarget(),we=t.state.buffers.depth.getReversed(),ne=E.isInstancedMesh===!0,Se=E.isBatchedMesh===!0,ve=!!A.map,pe=!!A.matcap,Fe=!!me,G=!!A.aoMap,$e=!!A.lightMap,ke=!!A.bumpMap,Be=!!A.normalMap,Ee=!!A.displacementMap,Ne=!!A.emissiveMap,Te=!!A.metalnessMap,P=!!A.roughnessMap,M=A.anisotropy>0,X=A.clearcoat>0,z=A.dispersion>0,W=A.iridescence>0,Q=A.sheen>0,Re=A.transmission>0,ie=M&&!!A.anisotropyMap,ce=X&&!!A.clearcoatMap,Ie=X&&!!A.clearcoatNormalMap,J=X&&!!A.clearcoatRoughnessMap,V=W&&!!A.iridescenceMap,$=W&&!!A.iridescenceThicknessMap,ae=Q&&!!A.sheenColorMap,fe=Q&&!!A.sheenRoughnessMap,Le=!!A.specularMap,ue=!!A.specularColorMap,_e=!!A.specularIntensityMap,B=Re&&!!A.transmissionMap,xe=Re&&!!A.thicknessMap,se=!!A.gradientMap,he=!!A.alphaMap,De=A.alphaTest>0,K=!!A.alphaHash,Ce=!!A.extensions,ye=Hr;A.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ye=t.toneMapping);let ze={shaderID:O,shaderType:A.type,shaderName:A.name,vertexShader:Me,fragmentShader:q,defines:A.defines,customVertexShaderID:le,customFragmentShaderID:be,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Se,batchingColor:Se&&E._colorsTexture!==null,instancing:ne,instancingColor:ne&&E.instanceColor!==null,instancingMorph:ne&&E.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?t.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:nr,alphaToCoverage:!!A.alphaToCoverage,map:ve,matcap:pe,envMap:Fe,envMapMode:Fe&&me.mapping,envMapCubeUVHeight:Z,aoMap:G,lightMap:$e,bumpMap:ke,normalMap:Be,displacementMap:f&&Ee,emissiveMap:Ne,normalMapObjectSpace:Be&&A.normalMapType===eb,normalMapTangentSpace:Be&&A.normalMapType===Qw,metalnessMap:Te,roughnessMap:P,anisotropy:M,anisotropyMap:ie,clearcoat:X,clearcoatMap:ce,clearcoatNormalMap:Ie,clearcoatRoughnessMap:J,dispersion:z,iridescence:W,iridescenceMap:V,iridescenceThicknessMap:$,sheen:Q,sheenColorMap:ae,sheenRoughnessMap:fe,specularMap:Le,specularColorMap:ue,specularIntensityMap:_e,transmission:Re,transmissionMap:B,thicknessMap:xe,gradientMap:se,opaque:A.transparent===!1&&A.blending===Vr&&A.alphaToCoverage===!1,alphaMap:he,alphaTest:De,alphaHash:K,combine:A.combine,mapUv:ve&&S(A.map.channel),aoMapUv:G&&S(A.aoMap.channel),lightMapUv:$e&&S(A.lightMap.channel),bumpMapUv:ke&&S(A.bumpMap.channel),normalMapUv:Be&&S(A.normalMap.channel),displacementMapUv:Ee&&S(A.displacementMap.channel),emissiveMapUv:Ne&&S(A.emissiveMap.channel),metalnessMapUv:Te&&S(A.metalnessMap.channel),roughnessMapUv:P&&S(A.roughnessMap.channel),anisotropyMapUv:ie&&S(A.anisotropyMap.channel),clearcoatMapUv:ce&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:$&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:fe&&S(A.sheenRoughnessMap.channel),specularMapUv:Le&&S(A.specularMap.channel),specularColorMapUv:ue&&S(A.specularColorMap.channel),specularIntensityMapUv:_e&&S(A.specularIntensityMap.channel),transmissionMapUv:B&&S(A.transmissionMap.channel),thicknessMapUv:xe&&S(A.thicknessMap.channel),alphaMapUv:he&&S(A.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Be||M),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(ve||he),fog:!!j,useFog:A.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:E.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ge,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:ye,decodeVideoTexture:ve&&A.map.isVideoTexture===!0&&dt.getTransfer(A.map.colorSpace)===_t,decodeVideoTextureEmissive:Ne&&A.emissiveMap.isVideoTexture===!0&&dt.getTransfer(A.emissiveMap.colorSpace)===_t,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ji,flipSided:A.side===bn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ce&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&A.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function u(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let R in A.defines)b.push(R),b.push(A.defines[R]);return A.isRawShaderMaterial===!1&&(_(b,A),y(b,A),b.push(t.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function _(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function y(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function w(A){let b=v[A.type],R;if(b){let g=Ti[b];R=Tb.clone(g.uniforms)}else R=A.uniforms;return R}function H(A,b){let R;for(let g=0,E=h.length;g<E;g++){let j=h[g];if(j.cacheKey===b){R=j,++R.usedTimes;break}}return R===void 0&&(R=new UA(t,b,A,s),h.push(R)),R}function U(A){if(--A.usedTimes===0){let b=h.indexOf(A);h[b]=h[h.length-1],h.pop(),A.destroy()}}function F(A){l.remove(A)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:w,acquireProgram:H,releaseProgram:U,releaseShaderCache:F,programs:h,dispose:k}}function OA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function kA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function l1(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function c1(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d,f,p,v,S,m){let u=t[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:v,renderOrder:d.renderOrder,z:S,group:m},t[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=S,u.group=m),e++,u}function a(d,f,p,v,S,m){let u=o(d,f,p,v,S,m);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):n.push(u)}function l(d,f,p,v,S,m){let u=o(d,f,p,v,S,m);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):n.unshift(u)}function c(d,f){n.length>1&&n.sort(d||kA),i.length>1&&i.sort(f||l1),r.length>1&&r.sort(f||l1)}function h(){for(let d=e,f=t.length;d<f;d++){let p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function BA(){let t=new WeakMap;function e(i,r){let s=t.get(i),o;return s===void 0?(o=new c1,t.set(i,[o])):r>=s.length?(o=new c1,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function zA(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new te,color:new pt};break;case"SpotLight":n={position:new te,direction:new te,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new te,color:new pt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new te,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":n={color:new pt,position:new te,halfWidth:new te,halfHeight:new te};break}return t[e.id]=n,n}}}function VA(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var HA=0;function GA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function WA(t){let e=new zA,n=VA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new te);let r=new te,s=new Ot,o=new Ot;function a(c){let h=0,d=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,v=0,S=0,m=0,u=0,_=0,y=0,w=0,H=0,U=0,F=0;c.sort(GA);for(let A=0,b=c.length;A<b;A++){let R=c[A],g=R.color,E=R.intensity,j=R.distance,D=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=g.r*E,d+=g.g*E,f+=g.b*E;else if(R.isLightProbe){for(let oe=0;oe<9;oe++)i.probe[oe].addScaledVector(R.sh.coefficients[oe],E);F++}else if(R.isDirectionalLight){let oe=e.get(R);if(oe.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let me=R.shadow,Z=n.get(R);Z.shadowIntensity=me.intensity,Z.shadowBias=me.bias,Z.shadowNormalBias=me.normalBias,Z.shadowRadius=me.radius,Z.shadowMapSize=me.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=R.shadow.matrix,_++}i.directional[p]=oe,p++}else if(R.isSpotLight){let oe=e.get(R);oe.position.setFromMatrixPosition(R.matrixWorld),oe.color.copy(g).multiplyScalar(E),oe.distance=j,oe.coneCos=Math.cos(R.angle),oe.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),oe.decay=R.decay,i.spot[S]=oe;let me=R.shadow;if(R.map&&(i.spotLightMap[H]=R.map,H++,me.updateMatrices(R),R.castShadow&&U++),i.spotLightMatrix[S]=me.matrix,R.castShadow){let Z=n.get(R);Z.shadowIntensity=me.intensity,Z.shadowBias=me.bias,Z.shadowNormalBias=me.normalBias,Z.shadowRadius=me.radius,Z.shadowMapSize=me.mapSize,i.spotShadow[S]=Z,i.spotShadowMap[S]=D,w++}S++}else if(R.isRectAreaLight){let oe=e.get(R);oe.color.copy(g).multiplyScalar(E),oe.halfWidth.set(R.width*.5,0,0),oe.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=oe,m++}else if(R.isPointLight){let oe=e.get(R);if(oe.color.copy(R.color).multiplyScalar(R.intensity),oe.distance=R.distance,oe.decay=R.decay,R.castShadow){let me=R.shadow,Z=n.get(R);Z.shadowIntensity=me.intensity,Z.shadowBias=me.bias,Z.shadowNormalBias=me.normalBias,Z.shadowRadius=me.radius,Z.shadowMapSize=me.mapSize,Z.shadowCameraNear=me.camera.near,Z.shadowCameraFar=me.camera.far,i.pointShadow[v]=Z,i.pointShadowMap[v]=D,i.pointShadowMatrix[v]=R.shadow.matrix,y++}i.point[v]=oe,v++}else if(R.isHemisphereLight){let oe=e.get(R);oe.skyColor.copy(R.color).multiplyScalar(E),oe.groundColor.copy(R.groundColor).multiplyScalar(E),i.hemi[u]=oe,u++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let k=i.hash;(k.directionalLength!==p||k.pointLength!==v||k.spotLength!==S||k.rectAreaLength!==m||k.hemiLength!==u||k.numDirectionalShadows!==_||k.numPointShadows!==y||k.numSpotShadows!==w||k.numSpotMaps!==H||k.numLightProbes!==F)&&(i.directional.length=p,i.spot.length=S,i.rectArea.length=m,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=w+H-U,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=F,k.directionalLength=p,k.pointLength=v,k.spotLength=S,k.rectAreaLength=m,k.hemiLength=u,k.numDirectionalShadows=_,k.numPointShadows=y,k.numSpotShadows=w,k.numSpotMaps=H,k.numLightProbes=F,i.version=HA++)}function l(c,h){let d=0,f=0,p=0,v=0,S=0,m=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let y=c[u];if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let w=i.hemi[S];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),S++}}}return{setup:a,setupView:l,state:i}}function u1(t){let e=new WA(t),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){e.setup(n)}function l(h){e.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function XA(t){let e=new WeakMap;function n(r,s=0){let o=e.get(r),a;return o===void 0?(a=new u1(t),e.set(r,[a])):s>=o.length?(a=new u1(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}var nm=class extends Ss{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},im=class extends Ss{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},qA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YA=`uniform sampler2D shadow_pass;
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
}`;function $A(t,e,n){let i=new _u,r=new Je,s=new Je,o=new Dt,a=new nm({depthPacking:jw}),l=new im,c={},h=n.maxTextureSize,d={[Gr]:bn,[bn]:Gr,[Ji]:Ji},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:qA,fragmentShader:YA}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new Fn;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new un(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=v1;let u=this.type;this.render=function(U,F,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;let A=t.getRenderTarget(),b=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),g=t.state;g.setBlending(Ri),g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let E=u!==Zi&&this.type===Zi,j=u===Zi&&this.type!==Zi;for(let D=0,oe=U.length;D<oe;D++){let me=U[D],Z=me.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let O=Z.getFrameExtents();if(r.multiply(O),s.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/O.x),r.x=s.x*O.x,Z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/O.y),r.y=s.y*O.y,Z.mapSize.y=s.y)),Z.map===null||E===!0||j===!0){let de=this.type!==Zi?{minFilter:ci,magFilter:ci}:{};Z.map!==null&&Z.map.dispose(),Z.map=new hi(r.x,r.y,de),Z.map.texture.name=me.name+".shadowMap",Z.camera.updateProjectionMatrix()}t.setRenderTarget(Z.map),t.clear();let L=Z.getViewportCount();for(let de=0;de<L;de++){let ge=Z.getViewport(de);o.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),g.viewport(o),Z.updateMatrices(me,de),i=Z.getFrustum(),w(F,k,Z.camera,me,this.type)}Z.isPointLightShadow!==!0&&this.type===Zi&&_(Z,k),Z.needsUpdate=!1}u=this.type,m.needsUpdate=!1,t.setRenderTarget(A,b,R)};function _(U,F){let k=e.update(S);f.defines.VSM_SAMPLES!==U.blurSamples&&(f.defines.VSM_SAMPLES=U.blurSamples,p.defines.VSM_SAMPLES=U.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new hi(r.x,r.y)),f.uniforms.shadow_pass.value=U.map.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,t.setRenderTarget(U.mapPass),t.clear(),t.renderBufferDirect(F,null,k,f,S,null),p.uniforms.shadow_pass.value=U.mapPass.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,t.setRenderTarget(U.map),t.clear(),t.renderBufferDirect(F,null,k,p,S,null)}function y(U,F,k,A){let b=null,R=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(R!==void 0)b=R;else if(b=k.isPointLight===!0?l:a,t.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let g=b.uuid,E=F.uuid,j=c[g];j===void 0&&(j={},c[g]=j);let D=j[E];D===void 0&&(D=b.clone(),j[E]=D,F.addEventListener("dispose",H)),b=D}if(b.visible=F.visible,b.wireframe=F.wireframe,A===Zi?b.side=F.shadowSide!==null?F.shadowSide:F.side:b.side=F.shadowSide!==null?F.shadowSide:d[F.side],b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,k.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let g=t.properties.get(b);g.light=k}return b}function w(U,F,k,A,b){if(U.visible===!1)return;if(U.layers.test(F.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&b===Zi)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);let E=e.update(U),j=U.material;if(Array.isArray(j)){let D=E.groups;for(let oe=0,me=D.length;oe<me;oe++){let Z=D[oe],O=j[Z.materialIndex];if(O&&O.visible){let L=y(U,O,A,b);U.onBeforeShadow(t,U,F,k,E,L,Z),t.renderBufferDirect(k,null,E,L,U,Z),U.onAfterShadow(t,U,F,k,E,L,Z)}}}else if(j.visible){let D=y(U,j,A,b);U.onBeforeShadow(t,U,F,k,E,D,null),t.renderBufferDirect(k,null,E,D,U,null),U.onAfterShadow(t,U,F,k,E,D,null)}}let g=U.children;for(let E=0,j=g.length;E<j;E++)w(g[E],F,k,A,b)}function H(U){U.target.removeEventListener("dispose",H);for(let k in c){let A=c[k],b=U.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}var ZA={[op]:ap,[lp]:hp,[cp]:fp,[Eo]:up,[ap]:op,[hp]:lp,[fp]:cp,[up]:Eo};function KA(t,e){function n(){let B=!1,xe=new Dt,se=null,he=new Dt(0,0,0,0);return{setMask:function(De){se!==De&&!B&&(t.colorMask(De,De,De,De),se=De)},setLocked:function(De){B=De},setClear:function(De,K,Ce,ye,ze){ze===!0&&(De*=ye,K*=ye,Ce*=ye),xe.set(De,K,Ce,ye),he.equals(xe)===!1&&(t.clearColor(De,K,Ce,ye),he.copy(xe))},reset:function(){B=!1,se=null,he.set(-1,0,0,0)}}}function i(){let B=!1,xe=!1,se=null,he=null,De=null;return{setReversed:function(K){if(xe!==K){let Ce=e.get("EXT_clip_control");xe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);let ye=De;De=null,this.setClear(ye)}xe=K},getReversed:function(){return xe},setTest:function(K){K?re(t.DEPTH_TEST):we(t.DEPTH_TEST)},setMask:function(K){se!==K&&!B&&(t.depthMask(K),se=K)},setFunc:function(K){if(xe&&(K=ZA[K]),he!==K){switch(K){case op:t.depthFunc(t.NEVER);break;case ap:t.depthFunc(t.ALWAYS);break;case lp:t.depthFunc(t.LESS);break;case Eo:t.depthFunc(t.LEQUAL);break;case cp:t.depthFunc(t.EQUAL);break;case up:t.depthFunc(t.GEQUAL);break;case hp:t.depthFunc(t.GREATER);break;case fp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=K}},setLocked:function(K){B=K},setClear:function(K){De!==K&&(xe&&(K=1-K),t.clearDepth(K),De=K)},reset:function(){B=!1,se=null,he=null,De=null,xe=!1}}}function r(){let B=!1,xe=null,se=null,he=null,De=null,K=null,Ce=null,ye=null,ze=null;return{setTest:function(Ge){B||(Ge?re(t.STENCIL_TEST):we(t.STENCIL_TEST))},setMask:function(Ge){xe!==Ge&&!B&&(t.stencilMask(Ge),xe=Ge)},setFunc:function(Ge,qe,st){(se!==Ge||he!==qe||De!==st)&&(t.stencilFunc(Ge,qe,st),se=Ge,he=qe,De=st)},setOp:function(Ge,qe,st){(K!==Ge||Ce!==qe||ye!==st)&&(t.stencilOp(Ge,qe,st),K=Ge,Ce=qe,ye=st)},setLocked:function(Ge){B=Ge},setClear:function(Ge){ze!==Ge&&(t.clearStencil(Ge),ze=Ge)},reset:function(){B=!1,xe=null,se=null,he=null,De=null,K=null,Ce=null,ye=null,ze=null}}}let s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],v=null,S=!1,m=null,u=null,_=null,y=null,w=null,H=null,U=null,F=new pt(0,0,0),k=0,A=!1,b=null,R=null,g=null,E=null,j=null,D=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,me=0,Z=t.getParameter(t.VERSION);Z.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(Z)[1]),oe=me>=1):Z.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),oe=me>=2);let O=null,L={},de=t.getParameter(t.SCISSOR_BOX),ge=t.getParameter(t.VIEWPORT),Me=new Dt().fromArray(de),q=new Dt().fromArray(ge);function le(B,xe,se,he){let De=new Uint8Array(4),K=t.createTexture();t.bindTexture(B,K),t.texParameteri(B,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(B,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ce=0;Ce<se;Ce++)B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY?t.texImage3D(xe,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,De):t.texImage2D(xe+Ce,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,De);return K}let be={};be[t.TEXTURE_2D]=le(t.TEXTURE_2D,t.TEXTURE_2D,1),be[t.TEXTURE_CUBE_MAP]=le(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[t.TEXTURE_2D_ARRAY]=le(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),be[t.TEXTURE_3D]=le(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(t.DEPTH_TEST),o.setFunc(Eo),ke(!1),Be(dy),re(t.CULL_FACE),G(Ri);function re(B){h[B]!==!0&&(t.enable(B),h[B]=!0)}function we(B){h[B]!==!1&&(t.disable(B),h[B]=!1)}function ne(B,xe){return d[B]!==xe?(t.bindFramebuffer(B,xe),d[B]=xe,B===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=xe),B===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=xe),!0):!1}function Se(B,xe){let se=p,he=!1;if(B){se=f.get(xe),se===void 0&&(se=[],f.set(xe,se));let De=B.textures;if(se.length!==De.length||se[0]!==t.COLOR_ATTACHMENT0){for(let K=0,Ce=De.length;K<Ce;K++)se[K]=t.COLOR_ATTACHMENT0+K;se.length=De.length,he=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,he=!0);he&&t.drawBuffers(se)}function ve(B){return v!==B?(t.useProgram(B),v=B,!0):!1}let pe={[ms]:t.FUNC_ADD,[Tw]:t.FUNC_SUBTRACT,[Aw]:t.FUNC_REVERSE_SUBTRACT};pe[Rw]=t.MIN,pe[Cw]=t.MAX;let Fe={[Tm]:t.ZERO,[Pi]:t.ONE,[Pw]:t.SRC_COLOR,[sp]:t.SRC_ALPHA,[Nw]:t.SRC_ALPHA_SATURATE,[Uw]:t.DST_COLOR,[Lw]:t.DST_ALPHA,[Iw]:t.ONE_MINUS_SRC_COLOR,[bo]:t.ONE_MINUS_SRC_ALPHA,[Fw]:t.ONE_MINUS_DST_COLOR,[Dw]:t.ONE_MINUS_DST_ALPHA,[Ow]:t.CONSTANT_COLOR,[kw]:t.ONE_MINUS_CONSTANT_COLOR,[Bw]:t.CONSTANT_ALPHA,[zw]:t.ONE_MINUS_CONSTANT_ALPHA};function G(B,xe,se,he,De,K,Ce,ye,ze,Ge){if(B===Ri){S===!0&&(we(t.BLEND),S=!1);return}if(S===!1&&(re(t.BLEND),S=!0),B!==Du){if(B!==m||Ge!==A){if((u!==ms||w!==ms)&&(t.blendEquation(t.FUNC_ADD),u=ms,w=ms),Ge)switch(B){case Vr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case au:t.blendFunc(t.ONE,t.ONE);break;case py:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case my:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Vr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case au:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case py:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case my:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,y=null,H=null,U=null,F.set(0,0,0),k=0,m=B,A=Ge}return}De=De||xe,K=K||se,Ce=Ce||he,(xe!==u||De!==w)&&(t.blendEquationSeparate(pe[xe],pe[De]),u=xe,w=De),(se!==_||he!==y||K!==H||Ce!==U)&&(t.blendFuncSeparate(Fe[se],Fe[he],Fe[K],Fe[Ce]),_=se,y=he,H=K,U=Ce),(ye.equals(F)===!1||ze!==k)&&(t.blendColor(ye.r,ye.g,ye.b,ze),F.copy(ye),k=ze),m=B,A=!1}function $e(B,xe){B.side===Ji?we(t.CULL_FACE):re(t.CULL_FACE);let se=B.side===bn;xe&&(se=!se),ke(se),B.blending===Vr&&B.transparent===!1?G(Ri):G(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let he=B.stencilWrite;a.setTest(he),he&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ne(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?re(t.SAMPLE_ALPHA_TO_COVERAGE):we(t.SAMPLE_ALPHA_TO_COVERAGE)}function ke(B){b!==B&&(B?t.frontFace(t.CW):t.frontFace(t.CCW),b=B)}function Be(B){B!==ww?(re(t.CULL_FACE),B!==R&&(B===dy?t.cullFace(t.BACK):B===bw?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):we(t.CULL_FACE),R=B}function Ee(B){B!==g&&(oe&&t.lineWidth(B),g=B)}function Ne(B,xe,se){B?(re(t.POLYGON_OFFSET_FILL),(E!==xe||j!==se)&&(t.polygonOffset(xe,se),E=xe,j=se)):we(t.POLYGON_OFFSET_FILL)}function Te(B){B?re(t.SCISSOR_TEST):we(t.SCISSOR_TEST)}function P(B){B===void 0&&(B=t.TEXTURE0+D-1),O!==B&&(t.activeTexture(B),O=B)}function M(B,xe,se){se===void 0&&(O===null?se=t.TEXTURE0+D-1:se=O);let he=L[se];he===void 0&&(he={type:void 0,texture:void 0},L[se]=he),(he.type!==B||he.texture!==xe)&&(O!==se&&(t.activeTexture(se),O=se),t.bindTexture(B,xe||be[B]),he.type=B,he.texture=xe)}function X(){let B=L[O];B!==void 0&&B.type!==void 0&&(t.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function z(){try{t.compressedTexImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{t.compressedTexImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{t.texSubImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{t.texSubImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{t.texStorage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{t.texStorage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{t.texImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{t.texImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(B){Me.equals(B)===!1&&(t.scissor(B.x,B.y,B.z,B.w),Me.copy(B))}function fe(B){q.equals(B)===!1&&(t.viewport(B.x,B.y,B.z,B.w),q.copy(B))}function Le(B,xe){let se=c.get(xe);se===void 0&&(se=new WeakMap,c.set(xe,se));let he=se.get(B);he===void 0&&(he=t.getUniformBlockIndex(xe,B.name),se.set(B,he))}function ue(B,xe){let he=c.get(xe).get(B);l.get(xe)!==he&&(t.uniformBlockBinding(xe,he,B.__bindingPointIndex),l.set(xe,he))}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},O=null,L={},d={},f=new WeakMap,p=[],v=null,S=!1,m=null,u=null,_=null,y=null,w=null,H=null,U=null,F=new pt(0,0,0),k=0,A=!1,b=null,R=null,g=null,E=null,j=null,Me.set(0,0,t.canvas.width,t.canvas.height),q.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:we,bindFramebuffer:ne,drawBuffers:Se,useProgram:ve,setBlending:G,setMaterial:$e,setFlipSided:ke,setCullFace:Be,setLineWidth:Ee,setPolygonOffset:Ne,setScissorTest:Te,activeTexture:P,bindTexture:M,unbindTexture:X,compressedTexImage2D:z,compressedTexImage3D:W,texImage2D:V,texImage3D:$,updateUBOMapping:Le,uniformBlockBinding:ue,texStorage2D:Ie,texStorage3D:J,texSubImage2D:Q,texSubImage3D:Re,compressedTexSubImage2D:ie,compressedTexSubImage3D:ce,scissor:ae,viewport:fe,reset:_e}}function h1(t,e,n,i){let r=JA(i);switch(n){case w1:return t*e;case E1:return t*e;case T1:return t*e*2;case A1:return t*e/r.components*r.byteLength;case Pm:return t*e/r.components*r.byteLength;case R1:return t*e*2/r.components*r.byteLength;case Im:return t*e*2/r.components*r.byteLength;case b1:return t*e*3/r.components*r.byteLength;case li:return t*e*4/r.components*r.byteLength;case Lm:return t*e*4/r.components*r.byteLength;case nu:case iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ru:case su:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xp:case _p:return Math.max(t,16)*Math.max(e,8)/4;case vp:case yp:return Math.max(t,8)*Math.max(e,8)/2;case Mp:case Sp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Pp:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ip:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Up:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Fp:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Np:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Op:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ou:case kp:case Bp:return Math.ceil(t/4)*Math.ceil(e/4)*16;case C1:case zp:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Vp:case Hp:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function JA(t){switch(t){case ui:case _1:return{byteLength:1,components:1};case Ya:case M1:case Ts:return{byteLength:2,components:1};case Rm:case Cm:return{byteLength:2,components:4};case _s:case Am:case ji:return{byteLength:4,components:1};case S1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function jA(t,e,n,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,M){return p?new OffscreenCanvas(P,M):uu("canvas")}function S(P,M,X){let z=1,W=Te(P);if((W.width>X||W.height>X)&&(z=X/Math.max(W.width,W.height)),z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(z*W.width),Re=Math.floor(z*W.height);d===void 0&&(d=v(Q,Re));let ie=M?v(Q,Re):d;return ie.width=Q,ie.height=Re,ie.getContext("2d").drawImage(P,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+Q+"x"+Re+")."),ie}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),P;return P}function m(P){return P.generateMipmaps}function u(P){t.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(P,M,X,z,W=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=M;if(M===t.RED&&(X===t.FLOAT&&(Q=t.R32F),X===t.HALF_FLOAT&&(Q=t.R16F),X===t.UNSIGNED_BYTE&&(Q=t.R8)),M===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.R8UI),X===t.UNSIGNED_SHORT&&(Q=t.R16UI),X===t.UNSIGNED_INT&&(Q=t.R32UI),X===t.BYTE&&(Q=t.R8I),X===t.SHORT&&(Q=t.R16I),X===t.INT&&(Q=t.R32I)),M===t.RG&&(X===t.FLOAT&&(Q=t.RG32F),X===t.HALF_FLOAT&&(Q=t.RG16F),X===t.UNSIGNED_BYTE&&(Q=t.RG8)),M===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RG8UI),X===t.UNSIGNED_SHORT&&(Q=t.RG16UI),X===t.UNSIGNED_INT&&(Q=t.RG32UI),X===t.BYTE&&(Q=t.RG8I),X===t.SHORT&&(Q=t.RG16I),X===t.INT&&(Q=t.RG32I)),M===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),X===t.UNSIGNED_INT&&(Q=t.RGB32UI),X===t.BYTE&&(Q=t.RGB8I),X===t.SHORT&&(Q=t.RGB16I),X===t.INT&&(Q=t.RGB32I)),M===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),X===t.UNSIGNED_INT&&(Q=t.RGBA32UI),X===t.BYTE&&(Q=t.RGBA8I),X===t.SHORT&&(Q=t.RGBA16I),X===t.INT&&(Q=t.RGBA32I)),M===t.RGB&&X===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),M===t.RGBA){let Re=W?Fu:dt.getTransfer(z);X===t.FLOAT&&(Q=t.RGBA32F),X===t.HALF_FLOAT&&(Q=t.RGBA16F),X===t.UNSIGNED_BYTE&&(Q=Re===_t?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function w(P,M){let X;return P?M===null||M===_s||M===Ro?X=t.DEPTH24_STENCIL8:M===ji?X=t.DEPTH32F_STENCIL8:M===Ya&&(X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_s||M===Ro?X=t.DEPTH_COMPONENT24:M===ji?X=t.DEPTH_COMPONENT32F:M===Ya&&(X=t.DEPTH_COMPONENT16),X}function H(P,M){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ci&&P.minFilter!==Ai?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function U(P){let M=P.target;M.removeEventListener("dispose",U),k(M),M.isVideoTexture&&h.delete(M)}function F(P){let M=P.target;M.removeEventListener("dispose",F),b(M)}function k(P){let M=i.get(P);if(M.__webglInit===void 0)return;let X=P.source,z=f.get(X);if(z){let W=z[M.__cacheKey];W.usedTimes--,W.usedTimes===0&&A(P),Object.keys(z).length===0&&f.delete(X)}i.remove(P)}function A(P){let M=i.get(P);t.deleteTexture(M.__webglTexture);let X=P.source,z=f.get(X);delete z[M.__cacheKey],o.memory.textures--}function b(P){let M=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(M.__webglFramebuffer[z]))for(let W=0;W<M.__webglFramebuffer[z].length;W++)t.deleteFramebuffer(M.__webglFramebuffer[z][W]);else t.deleteFramebuffer(M.__webglFramebuffer[z]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[z])}else{if(Array.isArray(M.__webglFramebuffer))for(let z=0;z<M.__webglFramebuffer.length;z++)t.deleteFramebuffer(M.__webglFramebuffer[z]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let z=0;z<M.__webglColorRenderbuffer.length;z++)M.__webglColorRenderbuffer[z]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[z]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=P.textures;for(let z=0,W=X.length;z<W;z++){let Q=i.get(X[z]);Q.__webglTexture&&(t.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(X[z])}i.remove(P)}let R=0;function g(){R=0}function E(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function j(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function D(P,M){let X=i.get(P);if(P.isVideoTexture&&Ee(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let z=P.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,P,M);return}}n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+M)}function oe(P,M){let X=i.get(P);if(P.version>0&&X.__version!==P.version){q(X,P,M);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+M)}function me(P,M){let X=i.get(P);if(P.version>0&&X.__version!==P.version){q(X,P,M);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+M)}function Z(P,M){let X=i.get(P);if(P.version>0&&X.__version!==P.version){le(X,P,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+M)}let O={[mp]:t.REPEAT,[xs]:t.CLAMP_TO_EDGE,[gp]:t.MIRRORED_REPEAT},L={[ci]:t.NEAREST,[Kw]:t.NEAREST_MIPMAP_NEAREST,[Ic]:t.NEAREST_MIPMAP_LINEAR,[Ai]:t.LINEAR,[Ed]:t.LINEAR_MIPMAP_NEAREST,[ys]:t.LINEAR_MIPMAP_LINEAR},de={[tb]:t.NEVER,[ab]:t.ALWAYS,[nb]:t.LESS,[P1]:t.LEQUAL,[ib]:t.EQUAL,[ob]:t.GEQUAL,[rb]:t.GREATER,[sb]:t.NOTEQUAL};function ge(P,M){if(M.type===ji&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ai||M.magFilter===Ed||M.magFilter===Ic||M.magFilter===ys||M.minFilter===Ai||M.minFilter===Ed||M.minFilter===Ic||M.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,O[M.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,O[M.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,O[M.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,L[M.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,L[M.minFilter]),M.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,de[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ci||M.minFilter!==Ic&&M.minFilter!==ys||M.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Me(P,M){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",U));let z=M.source,W=f.get(z);W===void 0&&(W={},f.set(z,W));let Q=j(M);if(Q!==P.__cacheKey){W[Q]===void 0&&(W[Q]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,X=!0),W[Q].usedTimes++;let Re=W[P.__cacheKey];Re!==void 0&&(W[P.__cacheKey].usedTimes--,Re.usedTimes===0&&A(M)),P.__cacheKey=Q,P.__webglTexture=W[Q].texture}return X}function q(P,M,X){let z=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(z=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(z=t.TEXTURE_3D);let W=Me(P,M),Q=M.source;n.bindTexture(z,P.__webglTexture,t.TEXTURE0+X);let Re=i.get(Q);if(Q.version!==Re.__version||W===!0){n.activeTexture(t.TEXTURE0+X);let ie=dt.getPrimaries(dt.workingColorSpace),ce=M.colorSpace===zr?null:dt.getPrimaries(M.colorSpace),Ie=M.colorSpace===zr||ie===ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let J=S(M.image,!1,r.maxTextureSize);J=Ne(M,J);let V=s.convert(M.format,M.colorSpace),$=s.convert(M.type),ae=y(M.internalFormat,V,$,M.colorSpace,M.isVideoTexture);ge(z,M);let fe,Le=M.mipmaps,ue=M.isVideoTexture!==!0,_e=Re.__version===void 0||W===!0,B=Q.dataReady,xe=H(M,J);if(M.isDepthTexture)ae=w(M.format===Co,M.type),_e&&(ue?n.texStorage2D(t.TEXTURE_2D,1,ae,J.width,J.height):n.texImage2D(t.TEXTURE_2D,0,ae,J.width,J.height,0,V,$,null));else if(M.isDataTexture)if(Le.length>0){ue&&_e&&n.texStorage2D(t.TEXTURE_2D,xe,ae,Le[0].width,Le[0].height);for(let se=0,he=Le.length;se<he;se++)fe=Le[se],ue?B&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,fe.width,fe.height,V,$,fe.data):n.texImage2D(t.TEXTURE_2D,se,ae,fe.width,fe.height,0,V,$,fe.data);M.generateMipmaps=!1}else ue?(_e&&n.texStorage2D(t.TEXTURE_2D,xe,ae,J.width,J.height),B&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,J.width,J.height,V,$,J.data)):n.texImage2D(t.TEXTURE_2D,0,ae,J.width,J.height,0,V,$,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ue&&_e&&n.texStorage3D(t.TEXTURE_2D_ARRAY,xe,ae,Le[0].width,Le[0].height,J.depth);for(let se=0,he=Le.length;se<he;se++)if(fe=Le[se],M.format!==li)if(V!==null)if(ue){if(B)if(M.layerUpdates.size>0){let De=h1(fe.width,fe.height,M.format,M.type);for(let K of M.layerUpdates){let Ce=fe.data.subarray(K*De/fe.data.BYTES_PER_ELEMENT,(K+1)*De/fe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,K,fe.width,fe.height,1,V,Ce)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,J.depth,V,fe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,ae,fe.width,fe.height,J.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?B&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,J.depth,V,$,fe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,ae,fe.width,fe.height,J.depth,0,V,$,fe.data)}else{ue&&_e&&n.texStorage2D(t.TEXTURE_2D,xe,ae,Le[0].width,Le[0].height);for(let se=0,he=Le.length;se<he;se++)fe=Le[se],M.format!==li?V!==null?ue?B&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,fe.width,fe.height,V,fe.data):n.compressedTexImage2D(t.TEXTURE_2D,se,ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?B&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,fe.width,fe.height,V,$,fe.data):n.texImage2D(t.TEXTURE_2D,se,ae,fe.width,fe.height,0,V,$,fe.data)}else if(M.isDataArrayTexture)if(ue){if(_e&&n.texStorage3D(t.TEXTURE_2D_ARRAY,xe,ae,J.width,J.height,J.depth),B)if(M.layerUpdates.size>0){let se=h1(J.width,J.height,M.format,M.type);for(let he of M.layerUpdates){let De=J.data.subarray(he*se/J.data.BYTES_PER_ELEMENT,(he+1)*se/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,he,J.width,J.height,1,V,$,De)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,V,$,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ae,J.width,J.height,J.depth,0,V,$,J.data);else if(M.isData3DTexture)ue?(_e&&n.texStorage3D(t.TEXTURE_3D,xe,ae,J.width,J.height,J.depth),B&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,V,$,J.data)):n.texImage3D(t.TEXTURE_3D,0,ae,J.width,J.height,J.depth,0,V,$,J.data);else if(M.isFramebufferTexture){if(_e)if(ue)n.texStorage2D(t.TEXTURE_2D,xe,ae,J.width,J.height);else{let se=J.width,he=J.height;for(let De=0;De<xe;De++)n.texImage2D(t.TEXTURE_2D,De,ae,se,he,0,V,$,null),se>>=1,he>>=1}}else if(Le.length>0){if(ue&&_e){let se=Te(Le[0]);n.texStorage2D(t.TEXTURE_2D,xe,ae,se.width,se.height)}for(let se=0,he=Le.length;se<he;se++)fe=Le[se],ue?B&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,V,$,fe):n.texImage2D(t.TEXTURE_2D,se,ae,V,$,fe);M.generateMipmaps=!1}else if(ue){if(_e){let se=Te(J);n.texStorage2D(t.TEXTURE_2D,xe,ae,se.width,se.height)}B&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,V,$,J)}else n.texImage2D(t.TEXTURE_2D,0,ae,V,$,J);m(M)&&u(z),Re.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function le(P,M,X){if(M.image.length!==6)return;let z=Me(P,M),W=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+X);let Q=i.get(W);if(W.version!==Q.__version||z===!0){n.activeTexture(t.TEXTURE0+X);let Re=dt.getPrimaries(dt.workingColorSpace),ie=M.colorSpace===zr?null:dt.getPrimaries(M.colorSpace),ce=M.colorSpace===zr||Re===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,J=M.image[0]&&M.image[0].isDataTexture,V=[];for(let he=0;he<6;he++)!Ie&&!J?V[he]=S(M.image[he],!0,r.maxCubemapSize):V[he]=J?M.image[he].image:M.image[he],V[he]=Ne(M,V[he]);let $=V[0],ae=s.convert(M.format,M.colorSpace),fe=s.convert(M.type),Le=y(M.internalFormat,ae,fe,M.colorSpace),ue=M.isVideoTexture!==!0,_e=Q.__version===void 0||z===!0,B=W.dataReady,xe=H(M,$);ge(t.TEXTURE_CUBE_MAP,M);let se;if(Ie){ue&&_e&&n.texStorage2D(t.TEXTURE_CUBE_MAP,xe,Le,$.width,$.height);for(let he=0;he<6;he++){se=V[he].mipmaps;for(let De=0;De<se.length;De++){let K=se[De];M.format!==li?ae!==null?ue?B&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,0,0,K.width,K.height,ae,K.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,Le,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,0,0,K.width,K.height,ae,fe,K.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,Le,K.width,K.height,0,ae,fe,K.data)}}}else{if(se=M.mipmaps,ue&&_e){se.length>0&&xe++;let he=Te(V[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,xe,Le,he.width,he.height)}for(let he=0;he<6;he++)if(J){ue?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,V[he].width,V[he].height,ae,fe,V[he].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Le,V[he].width,V[he].height,0,ae,fe,V[he].data);for(let De=0;De<se.length;De++){let Ce=se[De].image[he].image;ue?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,0,0,Ce.width,Ce.height,ae,fe,Ce.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,Le,Ce.width,Ce.height,0,ae,fe,Ce.data)}}else{ue?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ae,fe,V[he]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Le,ae,fe,V[he]);for(let De=0;De<se.length;De++){let K=se[De];ue?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,0,0,ae,fe,K.image[he]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,Le,ae,fe,K.image[he])}}}m(M)&&u(t.TEXTURE_CUBE_MAP),Q.__version=W.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function be(P,M,X,z,W,Q){let Re=s.convert(X.format,X.colorSpace),ie=s.convert(X.type),ce=y(X.internalFormat,Re,ie,X.colorSpace),Ie=i.get(M),J=i.get(X);if(J.__renderTarget=M,!Ie.__hasExternalTextures){let V=Math.max(1,M.width>>Q),$=Math.max(1,M.height>>Q);W===t.TEXTURE_3D||W===t.TEXTURE_2D_ARRAY?n.texImage3D(W,Q,ce,V,$,M.depth,0,Re,ie,null):n.texImage2D(W,Q,ce,V,$,0,Re,ie,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Be(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,z,W,J.__webglTexture,0,ke(M)):(W===t.TEXTURE_2D||W>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,z,W,J.__webglTexture,Q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function re(P,M,X){if(t.bindRenderbuffer(t.RENDERBUFFER,P),M.depthBuffer){let z=M.depthTexture,W=z&&z.isDepthTexture?z.type:null,Q=w(M.stencilBuffer,W),Re=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=ke(M);Be(M)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ie,Q,M.width,M.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,Q,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,Q,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Re,t.RENDERBUFFER,P)}else{let z=M.textures;for(let W=0;W<z.length;W++){let Q=z[W],Re=s.convert(Q.format,Q.colorSpace),ie=s.convert(Q.type),ce=y(Q.internalFormat,Re,ie,Q.colorSpace),Ie=ke(M);X&&Be(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ie,ce,M.width,M.height):Be(M)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ie,ce,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,ce,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function we(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(M.depthTexture);z.__renderTarget=M,(!z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),D(M.depthTexture,0);let W=z.__webglTexture,Q=ke(M);if(M.depthTexture.format===Mo)Be(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,W,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,W,0);else if(M.depthTexture.format===Co)Be(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,W,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function ne(P){let M=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let z=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),z){let W=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,z.removeEventListener("dispose",W)};z.addEventListener("dispose",W),M.__depthDisposeCallback=W}M.__boundDepthTexture=z}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");we(M.__webglFramebuffer,P)}else if(X){M.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[z]),M.__webglDepthbuffer[z]===void 0)M.__webglDepthbuffer[z]=t.createRenderbuffer(),re(M.__webglDepthbuffer[z],P,!1);else{let W=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[z];t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,W,t.RENDERBUFFER,Q)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),re(M.__webglDepthbuffer,P,!1);else{let z=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,z,t.RENDERBUFFER,W)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Se(P,M,X){let z=i.get(P);M!==void 0&&be(z.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&ne(P)}function ve(P){let M=P.texture,X=i.get(P),z=i.get(M);P.addEventListener("dispose",F);let W=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Re=W.length>1;if(Re||(z.__webglTexture===void 0&&(z.__webglTexture=t.createTexture()),z.__version=M.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let ce=0;ce<M.mipmaps.length;ce++)X.__webglFramebuffer[ie][ce]=t.createFramebuffer()}else X.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<M.mipmaps.length;ie++)X.__webglFramebuffer[ie]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(Re)for(let ie=0,ce=W.length;ie<ce;ie++){let Ie=i.get(W[ie]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=t.createTexture(),o.memory.textures++)}if(P.samples>0&&Be(P)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<W.length;ie++){let ce=W[ie];X.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let Ie=s.convert(ce.format,ce.colorSpace),J=s.convert(ce.type),V=y(ce.internalFormat,Ie,J,ce.colorSpace,P.isXRRenderTarget===!0),$=ke(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,$,V,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),re(X.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Q){n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture),ge(t.TEXTURE_CUBE_MAP,M);for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)be(X.__webglFramebuffer[ie][ce],P,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else be(X.__webglFramebuffer[ie],P,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(M)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Re){for(let ie=0,ce=W.length;ie<ce;ie++){let Ie=W[ie],J=i.get(Ie);n.bindTexture(t.TEXTURE_2D,J.__webglTexture),ge(t.TEXTURE_2D,Ie),be(X.__webglFramebuffer,P,Ie,t.COLOR_ATTACHMENT0+ie,t.TEXTURE_2D,0),m(Ie)&&u(t.TEXTURE_2D)}n.unbindTexture()}else{let ie=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,z.__webglTexture),ge(ie,M),M.mipmaps&&M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)be(X.__webglFramebuffer[ce],P,M,t.COLOR_ATTACHMENT0,ie,ce);else be(X.__webglFramebuffer,P,M,t.COLOR_ATTACHMENT0,ie,0);m(M)&&u(ie),n.unbindTexture()}P.depthBuffer&&ne(P)}function pe(P){let M=P.textures;for(let X=0,z=M.length;X<z;X++){let W=M[X];if(m(W)){let Q=_(P),Re=i.get(W).__webglTexture;n.bindTexture(Q,Re),u(Q),n.unbindTexture()}}}let Fe=[],G=[];function $e(P){if(P.samples>0){if(Be(P)===!1){let M=P.textures,X=P.width,z=P.height,W=t.COLOR_BUFFER_BIT,Q=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Re=i.get(P),ie=M.length>1;if(ie)for(let ce=0;ce<M.length;ce++)n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(W|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(W|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Re.__webglColorRenderbuffer[ce]);let Ie=i.get(M[ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ie,0)}t.blitFramebuffer(0,0,X,z,0,0,X,z,W,t.NEAREST),l===!0&&(Fe.length=0,G.length=0,Fe.push(t.COLOR_ATTACHMENT0+ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Fe.push(Q),G.push(Q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,G)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Fe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let ce=0;ce<M.length;ce++){n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,Re.__webglColorRenderbuffer[ce]);let Ie=i.get(M[ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,Ie,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let M=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function ke(P){return Math.min(r.maxSamples,P.samples)}function Be(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ee(P){let M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Ne(P,M){let X=P.colorSpace,z=P.format,W=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==nr&&X!==zr&&(dt.getTransfer(X)===_t?(z!==li||W!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=g,this.setTexture2D=D,this.setTexture2DArray=oe,this.setTexture3D=me,this.setTextureCube=Z,this.rebindTextures=Se,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Be}function QA(t,e){function n(i,r=zr){let s,o=dt.getTransfer(r);if(i===ui)return t.UNSIGNED_BYTE;if(i===Rm)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Cm)return t.UNSIGNED_SHORT_5_5_5_1;if(i===S1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===_1)return t.BYTE;if(i===M1)return t.SHORT;if(i===Ya)return t.UNSIGNED_SHORT;if(i===Am)return t.INT;if(i===_s)return t.UNSIGNED_INT;if(i===ji)return t.FLOAT;if(i===Ts)return t.HALF_FLOAT;if(i===w1)return t.ALPHA;if(i===b1)return t.RGB;if(i===li)return t.RGBA;if(i===E1)return t.LUMINANCE;if(i===T1)return t.LUMINANCE_ALPHA;if(i===Mo)return t.DEPTH_COMPONENT;if(i===Co)return t.DEPTH_STENCIL;if(i===A1)return t.RED;if(i===Pm)return t.RED_INTEGER;if(i===R1)return t.RG;if(i===Im)return t.RG_INTEGER;if(i===Lm)return t.RGBA_INTEGER;if(i===nu||i===iu||i===ru||i===su)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===su)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vp||i===xp||i===yp||i===_p)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===vp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_p)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mp||i===Sp||i===wp)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mp||i===Sp)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bp||i===Ep||i===Tp||i===Ap||i===Rp||i===Cp||i===Pp||i===Ip||i===Lp||i===Dp||i===Up||i===Fp||i===Np||i===Op)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===bp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ep)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ap)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ip)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Up)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fp)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Np)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Op)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ou||i===kp||i===Bp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ou)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===C1||i===zp||i===Vp||i===Hp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ou)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vp)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var rm=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},_o=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},eR={type:"move"},Wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _o,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _o,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _o,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=n.getJointPose(S,i),u=this._getHandJoint(c,S);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eR)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new _o;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},tR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let r=new Yn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Nn({vertexShader:tR,fragmentShader:nR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new un(new ws(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},om=class extends Wr{constructor(e,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,v=null,S=new sm,m=n.getContextAttributes(),u=null,_=null,y=[],w=[],H=new Je,U=null,F=new vn;F.viewport=new Dt;let k=new vn;k.viewport=new Dt;let A=[F,k],b=new rm,R=null,g=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=y[q];return le===void 0&&(le=new Wa,y[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=y[q];return le===void 0&&(le=new Wa,y[q]=le),le.getGripSpace()},this.getHand=function(q){let le=y[q];return le===void 0&&(le=new Wa,y[q]=le),le.getHandSpace()};function E(q){let le=w.indexOf(q.inputSource);if(le===-1)return;let be=y[le];be!==void 0&&(be.update(q.inputSource,q.frame,c||o),be.dispatchEvent({type:q.type,data:q.inputSource}))}function j(){r.removeEventListener("select",E),r.removeEventListener("selectstart",E),r.removeEventListener("selectend",E),r.removeEventListener("squeeze",E),r.removeEventListener("squeezestart",E),r.removeEventListener("squeezeend",E),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",D);for(let q=0;q<y.length;q++){let le=w[q];le!==null&&(w[q]=null,y[q].disconnect(le))}R=null,g=null,S.reset(),e.setRenderTarget(u),p=null,f=null,d=null,r=null,_=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",E),r.addEventListener("selectstart",E),r.addEventListener("selectend",E),r.addEventListener("squeeze",E),r.addEventListener("squeezestart",E),r.addEventListener("squeezeend",E),r.addEventListener("end",j),r.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await n.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(H),r.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new hi(p.framebufferWidth,p.framebufferHeight,{format:li,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,be=null,re=null;m.depth&&(re=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,le=m.stencil?Co:Mo,be=m.stencil?Ro:_s);let we={colorFormat:n.RGBA8,depthFormat:re,scaleFactor:s};d=new XRWebGLBinding(r,n),f=d.createProjectionLayer(we),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new hi(f.textureWidth,f.textureHeight,{format:li,type:ui,depthTexture:new Su(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Me.setContext(r),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function D(q){for(let le=0;le<q.removed.length;le++){let be=q.removed[le],re=w.indexOf(be);re>=0&&(w[re]=null,y[re].disconnect(be))}for(let le=0;le<q.added.length;le++){let be=q.added[le],re=w.indexOf(be);if(re===-1){for(let ne=0;ne<y.length;ne++)if(ne>=w.length){w.push(be),re=ne;break}else if(w[ne]===null){w[ne]=be,re=ne;break}if(re===-1)break}let we=y[re];we&&we.connect(be)}}let oe=new te,me=new te;function Z(q,le,be){oe.setFromMatrixPosition(le.matrixWorld),me.setFromMatrixPosition(be.matrixWorld);let re=oe.distanceTo(me),we=le.projectionMatrix.elements,ne=be.projectionMatrix.elements,Se=we[14]/(we[10]-1),ve=we[14]/(we[10]+1),pe=(we[9]+1)/we[5],Fe=(we[9]-1)/we[5],G=(we[8]-1)/we[0],$e=(ne[8]+1)/ne[0],ke=Se*G,Be=Se*$e,Ee=re/(-G+$e),Ne=Ee*-G;if(le.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ne),q.translateZ(Ee),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),we[10]===-1)q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Te=Se+Ee,P=ve+Ee,M=ke-Ne,X=Be+(re-Ne),z=pe*ve/P*Te,W=Fe*ve/P*Te;q.projectionMatrix.makePerspective(M,X,z,W,Te,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function O(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let le=q.near,be=q.far;S.texture!==null&&(S.depthNear>0&&(le=S.depthNear),S.depthFar>0&&(be=S.depthFar)),b.near=k.near=F.near=le,b.far=k.far=F.far=be,(R!==b.near||g!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,g=b.far),F.layers.mask=q.layers.mask|2,k.layers.mask=q.layers.mask|4,b.layers.mask=F.layers.mask|k.layers.mask;let re=q.parent,we=b.cameras;O(b,re);for(let ne=0;ne<we.length;ne++)O(we[ne],re);we.length===2?Z(b,F,k):b.projectionMatrix.copy(F.projectionMatrix),L(q,b,re)};function L(q,le,be){be===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(be.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wp*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(b)};let de=null;function ge(q,le){if(h=le.getViewerPose(c||o),v=le,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let re=!1;be.length!==b.cameras.length&&(b.cameras.length=0,re=!0);for(let ne=0;ne<be.length;ne++){let Se=be[ne],ve=null;if(p!==null)ve=p.getViewport(Se);else{let Fe=d.getViewSubImage(f,Se);ve=Fe.viewport,ne===0&&(e.setRenderTargetTextures(_,Fe.colorTexture,f.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(_))}let pe=A[ne];pe===void 0&&(pe=new vn,pe.layers.enable(ne),pe.viewport=new Dt,A[ne]=pe),pe.matrix.fromArray(Se.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Se.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ve.x,ve.y,ve.width,ve.height),ne===0&&(b.matrix.copy(pe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),re===!0&&b.cameras.push(pe)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){let ne=d.getDepthInformation(be[0]);ne&&ne.isValid&&ne.texture&&S.init(e,ne,r.renderState)}}for(let be=0;be<y.length;be++){let re=w[be],we=y[be];re!==null&&we!==void 0&&we.update(re,le,c||o)}de&&de(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),v=null}let Me=new U1;Me.setAnimationLoop(ge),this.setAnimationLoop=function(q){de=q},this.dispose=function(){}}},ds=new tr,iR=new Ot;function rR(t,e){function n(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,D1(t)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,_,y,w){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),d(m,u)):u.isMeshPhongMaterial?(s(m,u),h(m,u)):u.isMeshStandardMaterial?(s(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,w)):u.isMeshMatcapMaterial?(s(m,u),v(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),S(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,_,y):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,n(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===bn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,n(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===bn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,n(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,n(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=e.get(u),y=_.envMap,w=_.envMapRotation;y&&(m.envMap.value=y,ds.copy(w),ds.x*=-1,ds.y*=-1,ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),m.envMapRotation.value.setFromMatrix4(iR.makeRotationFromEuler(ds)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,_,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=y*.5,u.map&&(m.map.value=u.map,n(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===bn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function S(m,u){let _=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sR(t,e,n,i){let r={},s={},o=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let w=y.program;i.uniformBlockBinding(_,w)}function c(_,y){let w=r[_.id];w===void 0&&(v(_),w=h(_),r[_.id]=w,_.addEventListener("dispose",m));let H=y.program;i.updateUBOMapping(_,H);let U=e.render.frame;s[_.id]!==U&&(f(_),s[_.id]=U)}function h(_){let y=d();_.__bindingPointIndex=y;let w=t.createBuffer(),H=_.__size,U=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,H,U),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,w),w}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=r[_.id],w=_.uniforms,H=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let U=0,F=w.length;U<F;U++){let k=Array.isArray(w[U])?w[U]:[w[U]];for(let A=0,b=k.length;A<b;A++){let R=k[A];if(p(R,U,A,H)===!0){let g=R.__offset,E=Array.isArray(R.value)?R.value:[R.value],j=0;for(let D=0;D<E.length;D++){let oe=E[D],me=S(oe);typeof oe=="number"||typeof oe=="boolean"?(R.__data[0]=oe,t.bufferSubData(t.UNIFORM_BUFFER,g+j,R.__data)):oe.isMatrix3?(R.__data[0]=oe.elements[0],R.__data[1]=oe.elements[1],R.__data[2]=oe.elements[2],R.__data[3]=0,R.__data[4]=oe.elements[3],R.__data[5]=oe.elements[4],R.__data[6]=oe.elements[5],R.__data[7]=0,R.__data[8]=oe.elements[6],R.__data[9]=oe.elements[7],R.__data[10]=oe.elements[8],R.__data[11]=0):(oe.toArray(R.__data,j),j+=me.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,g,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(_,y,w,H){let U=_.value,F=y+"_"+w;if(H[F]===void 0)return typeof U=="number"||typeof U=="boolean"?H[F]=U:H[F]=U.clone(),!0;{let k=H[F];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return H[F]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function v(_){let y=_.uniforms,w=0,H=16;for(let F=0,k=y.length;F<k;F++){let A=Array.isArray(y[F])?y[F]:[y[F]];for(let b=0,R=A.length;b<R;b++){let g=A[b],E=Array.isArray(g.value)?g.value:[g.value];for(let j=0,D=E.length;j<D;j++){let oe=E[j],me=S(oe),Z=w%H,O=Z%me.boundary,L=Z+O;w+=O,L!==0&&H-L<me.storage&&(w+=H-L),g.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),g.__offset=w,w+=me.storage}}}let U=w%H;return U>0&&(w+=H-U),_.__size=w,_.__cache={},this}function S(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let w=o.indexOf(y.__bindingPointIndex);o.splice(w,1),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function u(){for(let _ in r)t.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}var wu=class{constructor(e={}){let{canvas:n=cb(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=new Uint32Array(4),S=new Int32Array(4),m=null,u=null,_=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qn,this.toneMapping=Hr,this.toneMappingExposure=1;let w=this,H=!1,U=0,F=0,k=null,A=-1,b=null,R=new Dt,g=new Dt,E=null,j=new pt(0),D=0,oe=n.width,me=n.height,Z=1,O=null,L=null,de=new Dt(0,0,oe,me),ge=new Dt(0,0,oe,me),Me=!1,q=new _u,le=!1,be=!1,re=new Ot,we=new Ot,ne=new te,Se=new Dt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Fe(){return k===null?Z:1}let G=i;function $e(T,N){return n.getContext(T,N)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",he,!1),n.addEventListener("webglcontextrestored",De,!1),n.addEventListener("webglcontextcreationerror",K,!1),G===null){let N="webgl2";if(G=$e(N,T),G===null)throw $e(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ke,Be,Ee,Ne,Te,P,M,X,z,W,Q,Re,ie,ce,Ie,J,V,$,ae,fe,Le,ue,_e,B;function xe(){ke=new MT(G),ke.init(),ue=new QA(G,ke),Be=new mT(G,ke,e,ue),Ee=new KA(G,ke),Be.reverseDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),Ne=new bT(G),Te=new OA,P=new jA(G,ke,Ee,Te,Be,ue,Ne),M=new vT(w),X=new _T(w),z=new Ib(G),_e=new dT(G,z),W=new ST(G,z,Ne,_e),Q=new TT(G,W,z,Ne),ae=new ET(G,Be,P),J=new gT(Te),Re=new NA(w,M,X,ke,Be,_e,J),ie=new rR(w,Te),ce=new BA,Ie=new XA(ke),$=new fT(w,M,X,Ee,Q,p,l),V=new $A(w,Q,Be),B=new sR(G,Ne,Be,Ee),fe=new pT(G,ke,Ne),Le=new wT(G,ke,Ne),Ne.programs=Re.programs,w.capabilities=Be,w.extensions=ke,w.properties=Te,w.renderLists=ce,w.shadowMap=V,w.state=Ee,w.info=Ne}xe();let se=new om(w,G);this.xr=se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=ke.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ke.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(oe,me,!1))},this.getSize=function(T){return T.set(oe,me)},this.setSize=function(T,N,x=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=T,me=N,n.width=Math.floor(T*Z),n.height=Math.floor(N*Z),x===!0&&(n.style.width=T+"px",n.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(oe*Z,me*Z).floor()},this.setDrawingBufferSize=function(T,N,x){oe=T,me=N,Z=x,n.width=Math.floor(T*x),n.height=Math.floor(N*x),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(de)},this.setViewport=function(T,N,x,C){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,N,x,C),Ee.viewport(R.copy(de).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(ge)},this.setScissor=function(T,N,x,C){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,N,x,C),Ee.scissor(g.copy(ge).multiplyScalar(Z).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){Ee.setScissorTest(Me=T)},this.setOpaqueSort=function(T){O=T},this.setTransparentSort=function(T){L=T},this.getClearColor=function(T){return T.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor.apply($,arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha.apply($,arguments)},this.clear=function(T=!0,N=!0,x=!0){let C=0;if(T){let I=!1;if(k!==null){let Y=k.texture.format;I=Y===Lm||Y===Im||Y===Pm}if(I){let Y=k.texture.type,ee=Y===ui||Y===_s||Y===Ya||Y===Ro||Y===Rm||Y===Cm,Pe=$.getClearColor(),Ae=$.getClearAlpha(),He=Pe.r,We=Pe.g,Oe=Pe.b;ee?(v[0]=He,v[1]=We,v[2]=Oe,v[3]=Ae,G.clearBufferuiv(G.COLOR,0,v)):(S[0]=He,S[1]=We,S[2]=Oe,S[3]=Ae,G.clearBufferiv(G.COLOR,0,S))}else C|=G.COLOR_BUFFER_BIT}N&&(C|=G.DEPTH_BUFFER_BIT),x&&(C|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",he,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",K,!1),ce.dispose(),Ie.dispose(),Te.dispose(),M.dispose(),X.dispose(),Q.dispose(),_e.dispose(),B.dispose(),Re.dispose(),se.dispose(),se.removeEventListener("sessionstart",vt),se.removeEventListener("sessionend",xt),it.stop()};function he(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let T=Ne.autoReset,N=V.enabled,x=V.autoUpdate,C=V.needsUpdate,I=V.type;xe(),Ne.autoReset=T,V.enabled=N,V.autoUpdate=x,V.needsUpdate=C,V.type=I}function K(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){let N=T.target;N.removeEventListener("dispose",Ce),ye(N)}function ye(T){ze(T),Te.remove(T)}function ze(T){let N=Te.get(T).programs;N!==void 0&&(N.forEach(function(x){Re.releaseProgram(x)}),T.isShaderMaterial&&Re.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,x,C,I,Y){N===null&&(N=ve);let ee=I.isMesh&&I.matrixWorld.determinant()<0,Pe=Ut(T,N,x,C,I);Ee.setMaterial(C,ee);let Ae=x.index,He=1;if(C.wireframe===!0){if(Ae=W.getWireframeAttribute(x),Ae===void 0)return;He=2}let We=x.drawRange,Oe=x.attributes.position,je=We.start*He,at=(We.start+We.count)*He;Y!==null&&(je=Math.max(je,Y.start*He),at=Math.min(at,(Y.start+Y.count)*He)),Ae!==null?(je=Math.max(je,0),at=Math.min(at,Ae.count)):Oe!=null&&(je=Math.max(je,0),at=Math.min(at,Oe.count));let ht=at-je;if(ht<0||ht===1/0)return;_e.setup(I,C,Pe,x,Ae);let Qe,Ye=fe;if(Ae!==null&&(Qe=z.get(Ae),Ye=Le,Ye.setIndex(Qe)),I.isMesh)C.wireframe===!0?(Ee.setLineWidth(C.wireframeLinewidth*Fe()),Ye.setMode(G.LINES)):Ye.setMode(G.TRIANGLES);else if(I.isLine){let Ke=C.linewidth;Ke===void 0&&(Ke=1),Ee.setLineWidth(Ke*Fe()),I.isLineSegments?Ye.setMode(G.LINES):I.isLineLoop?Ye.setMode(G.LINE_LOOP):Ye.setMode(G.LINE_STRIP)}else I.isPoints?Ye.setMode(G.POINTS):I.isSprite&&Ye.setMode(G.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ye.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))Ye.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let Ke=I._multiDrawStarts,Ii=I._multiDrawCounts,mt=I._multiDrawCount,Kn=Ae?z.get(Ae).bytesPerElement:1,As=Te.get(C).currentProgram.getUniforms();for(let En=0;En<mt;En++)As.setValue(G,"_gl_DrawID",En),Ye.render(Ke[En]/Kn,Ii[En])}else if(I.isInstancedMesh)Ye.renderInstances(je,ht,I.count);else if(x.isInstancedBufferGeometry){let Ke=x._maxInstanceCount!==void 0?x._maxInstanceCount:1/0,Ii=Math.min(x.instanceCount,Ke);Ye.renderInstances(je,ht,Ii)}else Ye.render(je,ht)};function Ge(T,N,x){T.transparent===!0&&T.side===Ji&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,ut(T,N,x),T.side=Gr,T.needsUpdate=!0,ut(T,N,x),T.side=Ji):ut(T,N,x)}this.compile=function(T,N,x=null){x===null&&(x=T),u=Ie.get(x),u.init(N),y.push(u),x.traverseVisible(function(I){I.isLight&&I.layers.test(N.layers)&&(u.pushLight(I),I.castShadow&&u.pushShadow(I))}),T!==x&&T.traverseVisible(function(I){I.isLight&&I.layers.test(N.layers)&&(u.pushLight(I),I.castShadow&&u.pushShadow(I))}),u.setupLights();let C=new Set;return T.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let Y=I.material;if(Y)if(Array.isArray(Y))for(let ee=0;ee<Y.length;ee++){let Pe=Y[ee];Ge(Pe,x,I),C.add(Pe)}else Ge(Y,x,I),C.add(Y)}),y.pop(),u=null,C},this.compileAsync=function(T,N,x=null){let C=this.compile(T,N,x);return new Promise(I=>{function Y(){if(C.forEach(function(ee){Te.get(ee).currentProgram.isReady()&&C.delete(ee)}),C.size===0){I(T);return}setTimeout(Y,10)}ke.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let qe=null;function st(T){qe&&qe(T)}function vt(){it.stop()}function xt(){it.start()}let it=new U1;it.setAnimationLoop(st),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(T){qe=T,se.setAnimationLoop(T),T===null?it.stop():it.start()},se.addEventListener("sessionstart",vt),se.addEventListener("sessionend",xt),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,N,k),u=Ie.get(T,y.length),u.init(N),y.push(u),we.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(we),be=this.localClippingEnabled,le=J.init(this.clippingPlanes,be),m=ce.get(T,_.length),m.init(),_.push(m),se.enabled===!0&&se.isPresenting===!0){let Y=w.xr.getDepthSensingMesh();Y!==null&&ct(Y,N,-1/0,w.sortObjects)}ct(T,N,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(O,L),pe=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,pe&&$.addToRenderList(m,T),this.info.render.frame++,le===!0&&J.beginShadows();let x=u.state.shadowsArray;V.render(x,T,N),le===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let C=m.opaque,I=m.transmissive;if(u.setupLights(),N.isArrayCamera){let Y=N.cameras;if(I.length>0)for(let ee=0,Pe=Y.length;ee<Pe;ee++){let Ae=Y[ee];kt(C,I,T,Ae)}pe&&$.render(T);for(let ee=0,Pe=Y.length;ee<Pe;ee++){let Ae=Y[ee];Ht(m,T,Ae,Ae.viewport)}}else I.length>0&&kt(C,I,T,N),pe&&$.render(T),Ht(m,T,N);k!==null&&(P.updateMultisampleRenderTarget(k),P.updateRenderTargetMipmap(k)),T.isScene===!0&&T.onAfterRender(w,T,N),_e.resetDefaultState(),A=-1,b=null,y.pop(),y.length>0?(u=y[y.length-1],le===!0&&J.setGlobalState(w.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ct(T,N,x,C){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)x=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){C&&Se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(we);let ee=Q.update(T),Pe=T.material;Pe.visible&&m.push(T,ee,Pe,x,Se.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let ee=Q.update(T),Pe=T.material;if(C&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Se.copy(T.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),Se.copy(ee.boundingSphere.center)),Se.applyMatrix4(T.matrixWorld).applyMatrix4(we)),Array.isArray(Pe)){let Ae=ee.groups;for(let He=0,We=Ae.length;He<We;He++){let Oe=Ae[He],je=Pe[Oe.materialIndex];je&&je.visible&&m.push(T,ee,je,x,Se.z,Oe)}}else Pe.visible&&m.push(T,ee,Pe,x,Se.z,null)}}let Y=T.children;for(let ee=0,Pe=Y.length;ee<Pe;ee++)ct(Y[ee],N,x,C)}function Ht(T,N,x,C){let I=T.opaque,Y=T.transmissive,ee=T.transparent;u.setupLightsView(x),le===!0&&J.setGlobalState(w.clippingPlanes,x),C&&Ee.viewport(R.copy(C)),I.length>0&&et(I,N,x),Y.length>0&&et(Y,N,x),ee.length>0&&et(ee,N,x),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function kt(T,N,x,C){if((x.isScene===!0?x.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[C.id]===void 0&&(u.state.transmissionRenderTarget[C.id]=new hi(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Ts:ui,minFilter:ys,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Y=u.state.transmissionRenderTarget[C.id],ee=C.viewport||R;Y.setSize(ee.z,ee.w);let Pe=w.getRenderTarget();w.setRenderTarget(Y),w.getClearColor(j),D=w.getClearAlpha(),D<1&&w.setClearColor(16777215,.5),w.clear(),pe&&$.render(x);let Ae=w.toneMapping;w.toneMapping=Hr;let He=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),u.setupLightsView(C),le===!0&&J.setGlobalState(w.clippingPlanes,C),et(T,x,C),P.updateMultisampleRenderTarget(Y),P.updateRenderTargetMipmap(Y),ke.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Oe=0,je=N.length;Oe<je;Oe++){let at=N[Oe],ht=at.object,Qe=at.geometry,Ye=at.material,Ke=at.group;if(Ye.side===Ji&&ht.layers.test(C.layers)){let Ii=Ye.side;Ye.side=bn,Ye.needsUpdate=!0,tt(ht,x,C,Qe,Ye,Ke),Ye.side=Ii,Ye.needsUpdate=!0,We=!0}}We===!0&&(P.updateMultisampleRenderTarget(Y),P.updateRenderTargetMipmap(Y))}w.setRenderTarget(Pe),w.setClearColor(j,D),He!==void 0&&(C.viewport=He),w.toneMapping=Ae}function et(T,N,x){let C=N.isScene===!0?N.overrideMaterial:null;for(let I=0,Y=T.length;I<Y;I++){let ee=T[I],Pe=ee.object,Ae=ee.geometry,He=C===null?ee.material:C,We=ee.group;Pe.layers.test(x.layers)&&tt(Pe,N,x,Ae,He,We)}}function tt(T,N,x,C,I,Y){T.onBeforeRender(w,N,x,C,I,Y),T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),I.onBeforeRender(w,N,x,C,T,Y),I.transparent===!0&&I.side===Ji&&I.forceSinglePass===!1?(I.side=bn,I.needsUpdate=!0,w.renderBufferDirect(x,N,C,I,T,Y),I.side=Gr,I.needsUpdate=!0,w.renderBufferDirect(x,N,C,I,T,Y),I.side=Ji):w.renderBufferDirect(x,N,C,I,T,Y),T.onAfterRender(w,N,x,C,I,Y)}function ut(T,N,x){N.isScene!==!0&&(N=ve);let C=Te.get(T),I=u.state.lights,Y=u.state.shadowsArray,ee=I.state.version,Pe=Re.getParameters(T,I.state,Y,N,x),Ae=Re.getProgramCacheKey(Pe),He=C.programs;C.environment=T.isMeshStandardMaterial?N.environment:null,C.fog=N.fog,C.envMap=(T.isMeshStandardMaterial?X:M).get(T.envMap||C.environment),C.envMapRotation=C.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",Ce),He=new Map,C.programs=He);let We=He.get(Ae);if(We!==void 0){if(C.currentProgram===We&&C.lightsStateVersion===ee)return yt(T,Pe),We}else Pe.uniforms=Re.getUniforms(T),T.onBeforeCompile(Pe,w),We=Re.acquireProgram(Pe,Ae),He.set(Ae,We),C.uniforms=Pe.uniforms;let Oe=C.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=J.uniform),yt(T,Pe),C.needsLights=Tt(T),C.lightsStateVersion=ee,C.needsLights&&(Oe.ambientLightColor.value=I.state.ambient,Oe.lightProbe.value=I.state.probe,Oe.directionalLights.value=I.state.directional,Oe.directionalLightShadows.value=I.state.directionalShadow,Oe.spotLights.value=I.state.spot,Oe.spotLightShadows.value=I.state.spotShadow,Oe.rectAreaLights.value=I.state.rectArea,Oe.ltc_1.value=I.state.rectAreaLTC1,Oe.ltc_2.value=I.state.rectAreaLTC2,Oe.pointLights.value=I.state.point,Oe.pointLightShadows.value=I.state.pointShadow,Oe.hemisphereLights.value=I.state.hemi,Oe.directionalShadowMap.value=I.state.directionalShadowMap,Oe.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Oe.spotShadowMap.value=I.state.spotShadowMap,Oe.spotLightMatrix.value=I.state.spotLightMatrix,Oe.spotLightMap.value=I.state.spotLightMap,Oe.pointShadowMap.value=I.state.pointShadowMap,Oe.pointShadowMatrix.value=I.state.pointShadowMatrix),C.currentProgram=We,C.uniformsList=null,We}function Ze(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=wo.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function yt(T,N){let x=Te.get(T);x.outputColorSpace=N.outputColorSpace,x.batching=N.batching,x.batchingColor=N.batchingColor,x.instancing=N.instancing,x.instancingColor=N.instancingColor,x.instancingMorph=N.instancingMorph,x.skinning=N.skinning,x.morphTargets=N.morphTargets,x.morphNormals=N.morphNormals,x.morphColors=N.morphColors,x.morphTargetsCount=N.morphTargetsCount,x.numClippingPlanes=N.numClippingPlanes,x.numIntersection=N.numClipIntersection,x.vertexAlphas=N.vertexAlphas,x.vertexTangents=N.vertexTangents,x.toneMapping=N.toneMapping}function Ut(T,N,x,C,I){N.isScene!==!0&&(N=ve),P.resetTextureUnits();let Y=N.fog,ee=C.isMeshStandardMaterial?N.environment:null,Pe=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:nr,Ae=(C.isMeshStandardMaterial?X:M).get(C.envMap||ee),He=C.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,We=!!x.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Oe=!!x.morphAttributes.position,je=!!x.morphAttributes.normal,at=!!x.morphAttributes.color,ht=Hr;C.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ht=w.toneMapping);let Qe=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,Ye=Qe!==void 0?Qe.length:0,Ke=Te.get(C),Ii=u.state.lights;if(le===!0&&(be===!0||T!==b)){let On=T===b&&C.id===A;J.setState(C,T,On)}let mt=!1;C.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Ii.state.version||Ke.outputColorSpace!==Pe||I.isBatchedMesh&&Ke.batching===!1||!I.isBatchedMesh&&Ke.batching===!0||I.isBatchedMesh&&Ke.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Ke.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Ke.instancing===!1||!I.isInstancedMesh&&Ke.instancing===!0||I.isSkinnedMesh&&Ke.skinning===!1||!I.isSkinnedMesh&&Ke.skinning===!0||I.isInstancedMesh&&Ke.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ke.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ke.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ke.instancingMorph===!1&&I.morphTexture!==null||Ke.envMap!==Ae||C.fog===!0&&Ke.fog!==Y||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==J.numPlanes||Ke.numIntersection!==J.numIntersection)||Ke.vertexAlphas!==He||Ke.vertexTangents!==We||Ke.morphTargets!==Oe||Ke.morphNormals!==je||Ke.morphColors!==at||Ke.toneMapping!==ht||Ke.morphTargetsCount!==Ye)&&(mt=!0):(mt=!0,Ke.__version=C.version);let Kn=Ke.currentProgram;mt===!0&&(Kn=ut(C,N,I));let As=!1,En=!1,ko=!1,wt=Kn.getUniforms(),gi=Ke.uniforms;if(Ee.useProgram(Kn.program)&&(As=!0,En=!0,ko=!0),C.id!==A&&(A=C.id,En=!0),As||b!==T){Ee.buffers.depth.getReversed()?(re.copy(T.projectionMatrix),hb(re),fb(re),wt.setValue(G,"projectionMatrix",re)):wt.setValue(G,"projectionMatrix",T.projectionMatrix),wt.setValue(G,"viewMatrix",T.matrixWorldInverse);let rr=wt.map.cameraPosition;rr!==void 0&&rr.setValue(G,ne.setFromMatrixPosition(T.matrixWorld)),Be.logarithmicDepthBuffer&&wt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&wt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,En=!0,ko=!0)}if(I.isSkinnedMesh){wt.setOptional(G,I,"bindMatrix"),wt.setOptional(G,I,"bindMatrixInverse");let On=I.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),wt.setValue(G,"boneTexture",On.boneTexture,P))}I.isBatchedMesh&&(wt.setOptional(G,I,"batchingTexture"),wt.setValue(G,"batchingTexture",I._matricesTexture,P),wt.setOptional(G,I,"batchingIdTexture"),wt.setValue(G,"batchingIdTexture",I._indirectTexture,P),wt.setOptional(G,I,"batchingColorTexture"),I._colorsTexture!==null&&wt.setValue(G,"batchingColorTexture",I._colorsTexture,P));let Bo=x.morphAttributes;if((Bo.position!==void 0||Bo.normal!==void 0||Bo.color!==void 0)&&ae.update(I,x,Kn),(En||Ke.receiveShadow!==I.receiveShadow)&&(Ke.receiveShadow=I.receiveShadow,wt.setValue(G,"receiveShadow",I.receiveShadow)),C.isMeshGouraudMaterial&&C.envMap!==null&&(gi.envMap.value=Ae,gi.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),C.isMeshStandardMaterial&&C.envMap===null&&N.environment!==null&&(gi.envMapIntensity.value=N.environmentIntensity),En&&(wt.setValue(G,"toneMappingExposure",w.toneMappingExposure),Ke.needsLights&&Bt(gi,ko),Y&&C.fog===!0&&ie.refreshFogUniforms(gi,Y),ie.refreshMaterialUniforms(gi,C,Z,me,u.state.transmissionRenderTarget[T.id]),wo.upload(G,Ze(Ke),gi,P)),C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(wo.upload(G,Ze(Ke),gi,P),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&wt.setValue(G,"center",I.center),wt.setValue(G,"modelViewMatrix",I.modelViewMatrix),wt.setValue(G,"normalMatrix",I.normalMatrix),wt.setValue(G,"modelMatrix",I.matrixWorld),C.isShaderMaterial||C.isRawShaderMaterial){let On=C.uniformsGroups;for(let rr=0,sr=On.length;rr<sr;rr++){let Ym=On[rr];B.update(Ym,Kn),B.bind(Ym,Kn)}}return Kn}function Bt(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Tt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,N,x){Te.get(T.texture).__webglTexture=N,Te.get(T.depthTexture).__webglTexture=x;let C=Te.get(T);C.__hasExternalTextures=!0,C.__autoAllocateDepthBuffer=x===void 0,C.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),C.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let x=Te.get(T);x.__webglFramebuffer=N,x.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,x=0){k=T,U=N,F=x;let C=!0,I=null,Y=!1,ee=!1;if(T){let Ae=Te.get(T);if(Ae.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(G.FRAMEBUFFER,null),C=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Ae.__hasExternalTextures)P.rebindTextures(T,Te.get(T.texture).__webglTexture,Te.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Oe=T.depthTexture;if(Ae.__boundDepthTexture!==Oe){if(Oe!==null&&Te.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ee=!0);let We=Te.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[N])?I=We[N][x]:I=We[N],Y=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?I=Te.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?I=We[x]:I=We,R.copy(T.viewport),g.copy(T.scissor),E=T.scissorTest}else R.copy(de).multiplyScalar(Z).floor(),g.copy(ge).multiplyScalar(Z).floor(),E=Me;if(Ee.bindFramebuffer(G.FRAMEBUFFER,I)&&C&&Ee.drawBuffers(T,I),Ee.viewport(R),Ee.scissor(g),Ee.setScissorTest(E),Y){let Ae=Te.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ae.__webglTexture,x)}else if(ee){let Ae=Te.get(T.texture),He=N||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ae.__webglTexture,x||0,He)}A=-1},this.readRenderTargetPixels=function(T,N,x,C,I,Y,ee){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ee!==void 0&&(Pe=Pe[ee]),Pe){Ee.bindFramebuffer(G.FRAMEBUFFER,Pe);try{let Ae=T.texture,He=Ae.format,We=Ae.type;if(!Be.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-C&&x>=0&&x<=T.height-I&&G.readPixels(N,x,C,I,ue.convert(He),ue.convert(We),Y)}finally{let Ae=k!==null?Te.get(k).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,N,x,C,I,Y,ee){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ee!==void 0&&(Pe=Pe[ee]),Pe){let Ae=T.texture,He=Ae.format,We=Ae.type;if(!Be.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-C&&x>=0&&x<=T.height-I){Ee.bindFramebuffer(G.FRAMEBUFFER,Pe);let Oe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.bufferData(G.PIXEL_PACK_BUFFER,Y.byteLength,G.STREAM_READ),G.readPixels(N,x,C,I,ue.convert(He),ue.convert(We),0);let je=k!==null?Te.get(k).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,je);let at=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ub(G,at,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Y),G.deleteBuffer(Oe),G.deleteSync(at),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,x=0){T.isTexture!==!0&&(Ha("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);let C=Math.pow(2,-x),I=Math.floor(T.image.width*C),Y=Math.floor(T.image.height*C),ee=N!==null?N.x:0,Pe=N!==null?N.y:0;P.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,x,0,0,ee,Pe,I,Y),Ee.unbindTexture()},this.copyTextureToTexture=function(T,N,x=null,C=null,I=0){T.isTexture!==!0&&(Ha("WebGLRenderer: copyTextureToTexture function signature has changed."),C=arguments[0]||null,T=arguments[1],N=arguments[2],I=arguments[3]||0,x=null);let Y,ee,Pe,Ae,He,We,Oe,je,at,ht=T.isCompressedTexture?T.mipmaps[I]:T.image;x!==null?(Y=x.max.x-x.min.x,ee=x.max.y-x.min.y,Pe=x.isBox3?x.max.z-x.min.z:1,Ae=x.min.x,He=x.min.y,We=x.isBox3?x.min.z:0):(Y=ht.width,ee=ht.height,Pe=ht.depth||1,Ae=0,He=0,We=0),C!==null?(Oe=C.x,je=C.y,at=C.z):(Oe=0,je=0,at=0);let Qe=ue.convert(N.format),Ye=ue.convert(N.type),Ke;N.isData3DTexture?(P.setTexture3D(N,0),Ke=G.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Ke=G.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Ke=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,N.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,N.unpackAlignment);let Ii=G.getParameter(G.UNPACK_ROW_LENGTH),mt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Kn=G.getParameter(G.UNPACK_SKIP_PIXELS),As=G.getParameter(G.UNPACK_SKIP_ROWS),En=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ht.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ht.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ae),G.pixelStorei(G.UNPACK_SKIP_ROWS,He),G.pixelStorei(G.UNPACK_SKIP_IMAGES,We);let ko=T.isDataArrayTexture||T.isData3DTexture,wt=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let gi=Te.get(T),Bo=Te.get(N),On=Te.get(gi.__renderTarget),rr=Te.get(Bo.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,On.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let sr=0;sr<Pe;sr++)ko&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.get(T).__webglTexture,I,We+sr),T.isDepthTexture?(wt&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,I,at+sr),G.blitFramebuffer(Ae,He,Y,ee,Oe,je,Y,ee,G.DEPTH_BUFFER_BIT,G.NEAREST)):wt?G.copyTexSubImage3D(Ke,I,Oe,je,at+sr,Ae,He,Y,ee):G.copyTexSubImage2D(Ke,I,Oe,je,at+sr,Ae,He,Y,ee);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else wt?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Ke,I,Oe,je,at,Y,ee,Pe,Qe,Ye,ht.data):N.isCompressedArrayTexture?G.compressedTexSubImage3D(Ke,I,Oe,je,at,Y,ee,Pe,Qe,ht.data):G.texSubImage3D(Ke,I,Oe,je,at,Y,ee,Pe,Qe,Ye,ht):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,I,Oe,je,Y,ee,Qe,Ye,ht.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,I,Oe,je,ht.width,ht.height,Qe,ht.data):G.texSubImage2D(G.TEXTURE_2D,I,Oe,je,Y,ee,Qe,Ye,ht);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ii),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,mt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Kn),G.pixelStorei(G.UNPACK_SKIP_ROWS,As),G.pixelStorei(G.UNPACK_SKIP_IMAGES,En),I===0&&N.generateMipmaps&&G.generateMipmap(Ke),Ee.unbindTexture()},this.copyTextureToTexture3D=function(T,N,x=null,C=null,I=0){return T.isTexture!==!0&&(Ha("WebGLRenderer: copyTextureToTexture3D function signature has changed."),x=arguments[0]||null,C=arguments[1]||null,T=arguments[2],N=arguments[3],I=arguments[4]||0),Ha('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,x,C,I)},this.initRenderTarget=function(T){Te.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Ee.unbindTexture()},this.resetState=function(){U=0,F=0,k=null,Ee.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),n.unpackColorSpace=dt._getUnpackColorSpace()}};var Ka=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tr,this.environmentIntensity=1,this.environmentRotation=new tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Ci=class extends Qt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var am=class extends Ss{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bu=new te,Eu=new te,f1=new Ot,Va=new du,jc=new Po,tp=new te,d1=new te,lm=class extends $n{constructor(e=new Fn,n=new am){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)bu.fromBufferAttribute(n,r-1),Eu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=bu.distanceTo(Eu);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jc.copy(i.boundingSphere),jc.applyMatrix4(r),jc.radius+=s,e.ray.intersectsSphere(jc)===!1)return;f1.copy(r).invert(),Va.copy(e.ray).applyMatrix4(f1);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let S=p,m=v-1;S<m;S+=c){let u=h.getX(S),_=h.getX(S+1),y=Qc(this,e,Va,l,u,_);y&&n.push(y)}if(this.isLineLoop){let S=h.getX(v-1),m=h.getX(p),u=Qc(this,e,Va,l,S,m);u&&n.push(u)}}else{let p=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let S=p,m=v-1;S<m;S+=c){let u=Qc(this,e,Va,l,S,S+1);u&&n.push(u)}if(this.isLineLoop){let S=Qc(this,e,Va,l,v-1,p);S&&n.push(S)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Qc(t,e,n,i,r,s){let o=t.geometry.attributes.position;if(bu.fromBufferAttribute(o,r),Eu.fromBufferAttribute(o,s),n.distanceSqToSegment(bu,Eu,tp,d1)>i)return;tp.applyMatrix4(t.matrixWorld);let l=e.ray.origin.distanceTo(tp);if(!(l<e.near||l>e.far))return{distance:l,point:d1.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var p1=new te,m1=new te,Tu=class extends lm{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)p1.fromBufferAttribute(n,r),m1.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+p1.distanceTo(m1);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),r=0,s=i.length,o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,p=(o-h)/f;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new Je:new te);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new te,r=[],s=[],o=[],a=new te,l=new Ot;for(let p=0;p<=e;p++){let v=p/e;r[p]=this.getTangentAt(v,new te)}s[0]=new te,o[0]=new te;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(cn(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(cn(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Au=class extends fi{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new Je){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cm=class extends Au{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Um(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,p*=h,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return t+e*s+n*o+i*a}}}var eu=new te,np=new Um,ip=new Um,rp=new Um,um=class extends fi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new te){let i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(eu.subVectors(r[0],r[1]).add(r[0]),c=eu);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(eu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=eu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);S<1e-4&&(S=1),v<1e-4&&(v=S),m<1e-4&&(m=S),np.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,v,S,m),ip.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,v,S,m),rp.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,v,S,m)}else this.curveType==="catmullrom"&&(np.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ip.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),rp.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(np.calc(l),ip.calc(l),rp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new te().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function g1(t,e,n,i,r){let s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function oR(t,e){let n=1-t;return n*n*e}function aR(t,e){return 2*(1-t)*t*e}function lR(t,e){return t*t*e}function Xa(t,e,n,i){return oR(t,e)+aR(t,n)+lR(t,i)}function cR(t,e){let n=1-t;return n*n*n*e}function uR(t,e){let n=1-t;return 3*n*n*t*e}function hR(t,e){return 3*(1-t)*t*t*e}function fR(t,e){return t*t*t*e}function qa(t,e,n,i,r){return cR(t,e)+uR(t,n)+hR(t,i)+fR(t,r)}var hm=class extends fi{constructor(e=new Je,n=new Je,i=new Je,r=new Je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Je){let i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qa(e,r.x,s.x,o.x,a.x),qa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fm=class extends fi{constructor(e=new te,n=new te,i=new te,r=new te){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new te){let i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qa(e,r.x,s.x,o.x,a.x),qa(e,r.y,s.y,o.y,a.y),qa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dm=class extends fi{constructor(e=new Je,n=new Je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Je){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Je){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends fi{constructor(e=new te,n=new te){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new te){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new te){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pm=class extends fi{constructor(e=new Je,n=new Je,i=new Je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Je){let i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Xa(e,r.x,s.x,o.x),Xa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ru=class extends fi{constructor(e=new te,n=new te,i=new te){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new te){let i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Xa(e,r.x,s.x,o.x),Xa(e,r.y,s.y,o.y),Xa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mm=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Je){let i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(g1(a,l.x,c.x,h.x,d.x),g1(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new Je().fromArray(r))}return this}},dR=Object.freeze({__proto__:null,ArcCurve:cm,CatmullRomCurve3:um,CubicBezierCurve:hm,CubicBezierCurve3:fm,EllipseCurve:Au,LineCurve:dm,LineCurve3:Ja,QuadraticBezierCurve:pm,QuadraticBezierCurve3:Ru,SplineCurve:mm});var Cu=class t extends Fn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],f=[],p=[],v=0,S=[],m=i/2,u=0;_(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new en(d,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(p,2));function _(){let w=new te,H=new te,U=0,F=(n-e)/i;for(let k=0;k<=s;k++){let A=[],b=k/s,R=b*(n-e)+e;for(let g=0;g<=r;g++){let E=g/r,j=E*l+a,D=Math.sin(j),oe=Math.cos(j);H.x=R*D,H.y=-b*i+m,H.z=R*oe,d.push(H.x,H.y,H.z),w.set(D,F,oe).normalize(),f.push(w.x,w.y,w.z),p.push(E,1-b),A.push(v++)}S.push(A)}for(let k=0;k<r;k++)for(let A=0;A<s;A++){let b=S[A][k],R=S[A+1][k],g=S[A+1][k+1],E=S[A][k+1];(e>0||A!==0)&&(h.push(b,R,E),U+=3),(n>0||A!==s-1)&&(h.push(R,g,E),U+=3)}c.addGroup(u,U,0),u+=U}function y(w){let H=v,U=new Je,F=new te,k=0,A=w===!0?e:n,b=w===!0?1:-1;for(let g=1;g<=r;g++)d.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),v++;let R=v;for(let g=0;g<=r;g++){let j=g/r*l+a,D=Math.cos(j),oe=Math.sin(j);F.x=A*oe,F.y=m*b,F.z=A*D,d.push(F.x,F.y,F.z),f.push(0,b,0),U.x=D*.5+.5,U.y=oe*.5*b+.5,p.push(U.x,U.y),v++}for(let g=0;g<r;g++){let E=H+g,j=R+g;w===!0?h.push(j,j+1,E):h.push(j+1,j,E),k+=3}c.addGroup(u,k,w===!0?1:2),u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pu=class t extends Fn{constructor(e=new Ru(new te(-1,-1,0),new te(-1,1,0),new te(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new te,l=new te,c=new Je,h=new te,d=[],f=[],p=[],v=[];S(),this.setIndex(v),this.setAttribute("position",new en(d,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(p,2));function S(){for(let y=0;y<n;y++)m(y);m(s===!1?n:0),_(),u()}function m(y){h=e.getPointAt(y/n,h);let w=o.normals[y],H=o.binormals[y];for(let U=0;U<=r;U++){let F=U/r*Math.PI*2,k=Math.sin(F),A=-Math.cos(F);l.x=A*w.x+k*H.x,l.y=A*w.y+k*H.y,l.z=A*w.z+k*H.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function u(){for(let y=1;y<=n;y++)for(let w=1;w<=r;w++){let H=(r+1)*(y-1)+(w-1),U=(r+1)*y+(w-1),F=(r+1)*y+w,k=(r+1)*(y-1)+w;v.push(H,U,k),v.push(U,F,k)}}function _(){for(let y=0;y<=n;y++)for(let w=0;w<=r;w++)c.x=y/n,c.y=w/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new dR[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function tu(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function pR(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Lo=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],e<r)break t}o=n.length;break n}if(!(e>=s)){let a=n[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gm=class extends Lo{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gy,endingEnd:gy}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case vy:s=e,a=2*n-i;break;case xy:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vy:o=e,l=2*i-n;break;case xy:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(i-n)/(r-n),S=v*v,m=S*v,u=-f*m+2*f*S-f*v,_=(1+f)*m+(-1.5-2*f)*S+(-.5+f)*v+1,y=(-1-p)*m+(1.5+p)*S+.5*v,w=p*m-p*S;for(let H=0;H!==a;++H)s[H]=u*o[h+H]+_*o[c+H]+y*o[l+H]+w*o[d+H];return s}},vm=class extends Lo{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-n)/(r-n),d=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*h;return s}},xm=class extends Lo{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},di=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tu(n,this.TimeBufferType),this.values=tu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:tu(e.times,Array),values:tu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case lu:n=this.InterpolantFactoryMethodDiscrete;break;case Gp:n=this.InterpolantFactoryMethodLinear;break;case Td:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lu;case this.InterpolantFactoryMethodLinear:return Gp;case this.InterpolantFactoryMethodSmooth:return Td}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&pR(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Td,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,p=d+i;for(let v=0;v!==i;++v){let S=n[d+v];if(S!==n[f+v]||S!==n[p+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let p=0;p!==i;++p)n[f+p]=n[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Gp;var bs=class extends di{constructor(e,n,i){super(e,n,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=lu;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ym=class extends di{};ym.prototype.ValueTypeName="color";var _m=class extends di{};_m.prototype.ValueTypeName="number";var Mm=class extends Lo{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=e*a;for(let h=c+a;c!==h;c+=4)Xr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Iu=class extends di{InterpolantFactoryMethodLinear(e){return new Mm(this.times,this.values,this.getValueSize(),e)}};Iu.prototype.ValueTypeName="quaternion";Iu.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends di{constructor(e,n,i){super(e,n,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=lu;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Sm=class extends di{};Sm.prototype.ValueTypeName="vector";var wm=class{constructor(e,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null}}},mR=new wm,bm=class{constructor(e){this.manager=e!==void 0?e:mR,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bm.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lu=class extends Fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fm="\\[\\]\\.:\\/",gR=new RegExp("["+Fm+"]","g"),Nm="[^"+Fm+"]",vR="[^"+Fm.replace("\\.","")+"]",xR=/((?:WC+[\/:])*)/.source.replace("WC",Nm),yR=/(WCOD+)?/.source.replace("WCOD",vR),_R=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nm),MR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nm),SR=new RegExp("^"+xR+yR+_R+MR+"$"),wR=["material","materials","bones","map"],Em=class{constructor(e,n,i){let r=i||Rt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Rt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gR,"")}static parseTrackName(e){let n=SR.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);wR.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Em;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q3=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var G1=lt(Lt(),1),Qa=400,Uo=160,el=80,tl=1500,il=8,B1=["straight","gentle","winding","hills","racing","deep"],z1={dark:{background:"transparent",road:"#08080a",lines:"#25252d",tail:["#d856bf","#6750a2","#c247ac"],head:["#03b3c3","#0e5ea5","#324555"],poles:["#03b3c3"],dust:"#ffffff"},light:{background:"transparent",road:"#efeff2",lines:"#d0d0d7",tail:["#d856bf","#6750a2","#c247ac"],head:["#03b3c3","#0e5ea5","#324555"],poles:["#03b3c3"],dust:"#18181b"}},Vu=`
  uniform float uTime;
  uniform float uCurvature;
  uniform vec4 uCurveA;
  uniform float uCurveB;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uPixel;
  #define PI 3.14159265358979
  float nsin(float v) { return sin(v) * 0.5 + 0.5; }
  vec3 gentle(float p) {
    return vec3(
      cos(p * PI * 5.0 + uTime) * 25.0 - cos(0.02 * PI * 5.0 + uTime) * 25.0,
      sin(p * PI * 2.0 + PI * 0.5 + uTime) * 15.0 - sin(0.02 * PI * 2.0 + PI * 0.5 + uTime) * 15.0,
      0.0
    );
  }
  float windX(float p) { return cos(PI * p * 4.0 + uTime) * 25.0 + pow(cos(PI * p * 8.0 + uTime * 2.0), 2.0) * 5.0; }
  float windY(float p) { return -nsin(PI * p * 8.0 + uTime) * 10.0 - pow(nsin(PI * p + uTime / 8.0), 5.0) * 10.0; }
  vec3 winding(float p) { return vec3(windX(p) - windX(0.0125), windY(p) - windY(0.0125), 0.0); }
  vec3 hills(float p) {
    return vec3(
      cos(p * PI * 3.0 + uTime) * 30.0 - cos(0.02 * PI * 3.0 + uTime) * 30.0,
      nsin(p * PI * 6.0 + uTime) * 30.0 - nsin(0.02 * PI * 6.0 + uTime) * 30.0,
      nsin(p * PI * 10.0 + uTime) * 20.0 - nsin(0.02 * PI * 10.0 + uTime) * 20.0
    );
  }
  vec3 racing(float p) {
    return vec3(
      sin(p * PI * 2.0 + uTime) * 35.0 - sin(0.0125 * PI * 2.0 + uTime) * 35.0,
      sin(p * PI * 3.0 + uTime) * 10.0 - sin(0.0125 * PI * 3.0 + uTime) * 10.0,
      0.0
    );
  }
  float deepX(float p) { return sin(p * PI * 4.0 + uTime) * 10.0; }
  float deepY(float p) { return pow(abs(p * 10.0), 2.0) + sin(p * PI * 8.0 + uTime) * 20.0; }
  vec3 deep(float p) { return vec3(deepX(p) - deepX(0.02), deepY(p) - deepY(0.02), 0.0); }
  vec3 bend(float p) {
    vec3 d = gentle(p) * uCurveA.x + winding(p) * uCurveA.y + hills(p) * uCurveA.z + racing(p) * uCurveA.w + deep(p) * uCurveB;
    return d * uCurvature;
  }
`,ER=`
  ${Vu}
  attribute vec4 aSeedA;
  attribute vec4 aSeedB;
  attribute float aPair;
  attribute float aTone;
  uniform float uTravel;
  uniform float uRoadX;
  uniform float uRoadWidth;
  uniform float uLanes;
  uniform float uDirection;
  uniform vec2 uSpeedRange;
  uniform float uTrail;
  uniform float uStretch;
  uniform float uSize;
  uniform float uRadiusScale;
  uniform float uMirror;
  uniform vec3 uColors[${il}];
  uniform float uColorCount;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vColor;
  varying float vFog;
  varying float vAbove;
  varying float vThin;
  void main() {
    float laneWidth = uRoadWidth / uLanes;
    float lane = min(floor(aSeedA.x * uLanes), uLanes - 1.0);
    float laneX = (lane + 0.5) * laneWidth - uRoadWidth * 0.5 + (aSeedA.y - 0.5) * 0.5 * laneWidth;
    float carWidth = mix(0.3, 0.5, aSeedA.z) * laneWidth;
    float radius = mix(0.05, 0.14, aSeedA.w) * uSize;
    float len = mix(0.03, 0.2, aSeedB.x) * uTravel * uTrail * (1.0 + uStretch);
    float speed = mix(uSpeedRange.x, uSpeedRange.y, aSeedB.y) * uDirection;
    vec3 center = vec3(
      uRoadX + laneX + aPair * carWidth,
      aSeedB.w * 0.8 + radius * 1.3,
      position.z * len + len - mod(uTime * speed + aSeedB.z * uTravel, uTravel)
    );
    vAbove = center.y;
    center.y = mix(center.y, -center.y * 1.8, uMirror);
    center += bend(abs(center.z / uTravel));
    float depth = max(0.1, -(modelViewMatrix * vec4(center, 1.0)).z);
    float wanted = radius * uRadiusScale;
    float shown = max(wanted, depth * uPixel * 0.75);
    vThin = wanted / shown;
    vec3 p = center + vec3(position.x * shown, position.y * shown * mix(1.0, 2.2, uMirror), 0.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vec3 n = normal;
    n.y *= 1.0 - 2.0 * uMirror;
    vNormal = normalize(normalMatrix * n);
    vView = -mv.xyz;
    vUv = uv;
    vColor = uColors[int(min(floor(aTone * uColorCount), uColorCount - 1.0))];
    vFog = smoothstep(uFogNear, uFogFar, -mv.z);
  }
`,TR=`
  uniform vec2 uFade;
  uniform float uIntensity;
  uniform float uSharp;
  uniform float uCore;
  uniform float uMirror;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vColor;
  varying float vFog;
  varying float vAbove;
  varying float vThin;
  void main() {
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float alpha = pow(facing, uSharp) * smoothstep(uFade.x, uFade.y, vUv.x) * uIntensity * vThin * (1.0 - vFog);
    alpha *= mix(1.0, exp(-vAbove * 0.9), uMirror);
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(mix(vColor, vec3(1.0), pow(facing, 12.0) * uCore), min(alpha, 1.0));
  }
`,AR=`
  ${Vu}
  attribute vec4 aSeed;
  attribute float aIndex;
  attribute float aSide;
  uniform float uTravel;
  uniform float uCount;
  uniform float uEdge;
  uniform float uHeight;
  uniform float uRadiusScale;
  uniform float uMirror;
  uniform vec3 uColors[${il}];
  uniform float uColorCount;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vColor;
  varying float vFog;
  varying float vAbove;
  varying float vHeight;
  varying float vThin;
  void main() {
    vHeight = position.y + 0.5;
    float width = mix(0.08, 0.22, aSeed.y);
    float height = mix(1.3, 1.9, aSeed.z) * uHeight;
    float spacing = uTravel / max(uCount, 1.0);
    vec3 center = vec3(
      aSide * uEdge,
      vHeight * height,
      -uTravel + mod(uTime * 120.0 + (aIndex + aSeed.x * 0.6) * spacing, uTravel)
    );
    vAbove = center.y;
    center.y = mix(center.y, -center.y * 1.6, uMirror);
    center += bend(abs(center.z / uTravel));
    float depth = max(0.1, -(modelViewMatrix * vec4(center, 1.0)).z);
    float wanted = width * uRadiusScale;
    float shown = max(wanted, depth * uPixel * 0.75);
    vThin = wanted / shown;
    vec3 p = center + vec3(position.x * shown, 0.0, position.z * shown);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vNormal = normalize(normalMatrix * normal);
    vView = -mv.xyz;
    vColor = uColors[int(min(floor(aSeed.w * uColorCount), uColorCount - 1.0))];
    vFog = smoothstep(uFogNear, uFogFar, -mv.z);
  }
`,RR=`
  uniform float uIntensity;
  uniform float uSharp;
  uniform float uCore;
  uniform float uMirror;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vColor;
  varying float vFog;
  varying float vAbove;
  varying float vHeight;
  varying float vThin;
  void main() {
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float ends = smoothstep(0.0, 0.08, vHeight) * smoothstep(1.0, 0.9, vHeight);
    float alpha = pow(facing, uSharp) * ends * uIntensity * vThin * (1.0 - vFog);
    alpha *= mix(1.0, exp(-vAbove * 0.6), uMirror);
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(mix(vColor, vec3(1.0), pow(facing, 12.0) * uCore), min(alpha, 1.0));
  }
`,CR=`
  ${Vu}
  attribute vec4 aSeed;
  attribute float aEnd;
  uniform float uTravel;
  uniform float uStretch;
  uniform float uSpread;
  varying float vAlpha;
  void main() {
    float x = (aSeed.x - 0.5) * uSpread;
    float y = mix(1.0, 42.0, aSeed.y * aSeed.y);
    float speed = mix(140.0, 260.0, aSeed.w);
    float z = -uTravel + mod(uTime * speed + aSeed.z * uTravel, uTravel);
    float len = (0.6 + uStretch * 7.0) * mix(0.6, 1.4, aSeed.w);
    vec3 p = vec3(x, y, z + aEnd * len);
    p += bend(abs(p.z / uTravel));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vAlpha = aEnd * (1.0 - smoothstep(uFogNear, uFogFar, -mv.z));
  }
`,PR=`
  uniform vec3 uColor;
  uniform float uIntensity;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uIntensity);
  }
`,IR=`
  ${Vu}
  uniform float uTravel;
  uniform float uWidth;
  varying vec2 vRoad;
  varying float vFog;
  void main() {
    vec3 p = position;
    p.x *= uWidth;
    vRoad = vec2(p.x, p.z);
    p += bend(abs(p.z / uTravel));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vFog = smoothstep(uFogNear, uFogFar, -mv.z);
  }
`,LR=`
  uniform float uTime;
  uniform vec3 uRoadColor;
  uniform vec3 uLineColor;
  uniform vec3 uBackground;
  uniform float uRoadWidth;
  uniform float uMedian;
  uniform float uLanes;
  uniform float uTransparent;
  uniform float uOpacity;
  varying vec2 vRoad;
  varying float vFog;
  float stripe(float d, float w) {
    float aa = fwidth(d) * 1.2;
    return 1.0 - smoothstep(w - aa, w + aa, d);
  }
  void main() {
    float rx = abs(vRoad.x) - uMedian * 0.5;
    vec3 color = rx < 0.0 ? mix(uRoadColor, uLineColor, 0.12) : uRoadColor;
    if (rx >= 0.0) {
      float laneWidth = uRoadWidth / uLanes;
      float shoulder = max(stripe(abs(rx - 0.3), 0.07), stripe(abs(rx - (uRoadWidth - 0.3)), 0.07));
      float nearest = floor(rx / laneWidth + 0.5);
      float inner = step(0.5, nearest) * step(nearest, uLanes - 0.5);
      float dash = step(0.5, fract((vRoad.y - uTime * 120.0) / 14.0));
      float marks = max(shoulder, stripe(abs(rx - nearest * laneWidth), 0.06) * inner * dash);
      color = mix(color, uLineColor, marks);
    }
    float alpha = mix(1.0, 1.0 - vFog, uTransparent) * uOpacity;
    gl_FragColor = vec4(mix(color, uBackground, vFog * (1.0 - uTransparent)), alpha);
  }
`,DR=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,UR=`
  uniform sampler2D uTexture;
  uniform vec2 uTexel;
  varying vec2 vUv;
  vec4 tap(vec2 offset) {
    return min(texture2D(uTexture, vUv + uTexel * offset), vec4(1.0));
  }
  void main() {
    vec4 sum = tap(vec2(0.0)) * 4.0 + tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0));
    gl_FragColor = sum * 0.125;
  }
`,H1=`
  uniform sampler2D uTexture;
  uniform vec2 uTexel;
  varying vec2 vUv;
  vec4 tent() {
    vec4 sum = texture2D(uTexture, vUv + uTexel * vec2(-1.0, 0.0));
    sum += texture2D(uTexture, vUv + uTexel * vec2(1.0, 0.0));
    sum += texture2D(uTexture, vUv + uTexel * vec2(0.0, -1.0));
    sum += texture2D(uTexture, vUv + uTexel * vec2(0.0, 1.0));
    sum += texture2D(uTexture, vUv + uTexel * vec2(-0.5, -0.5)) * 2.0;
    sum += texture2D(uTexture, vUv + uTexel * vec2(0.5, -0.5)) * 2.0;
    sum += texture2D(uTexture, vUv + uTexel * vec2(-0.5, 0.5)) * 2.0;
    sum += texture2D(uTexture, vUv + uTexel * vec2(0.5, 0.5)) * 2.0;
    return sum / 12.0;
  }
`,FR=`
  ${H1}
  void main() {
    gl_FragColor = tent();
  }
`,NR=`
  ${H1}
  uniform float uStrength;
  uniform float uCeiling;
  uniform float uLight;
  void main() {
    vec4 color = tent() * uStrength;
    float peak = max(uLight > 0.5 ? color.a : max(color.r, max(color.g, color.b)), 0.0001);
    color *= uCeiling * (1.0 - exp(-peak / uCeiling)) / peak;
    gl_FragColor = uLight > 0.5 ? color : vec4(color.rgb, 0.0);
  }
`,Fo=null,nl=t=>{if(Fo=Fo??document.createElement("canvas").getContext("2d"),!Fo)return[1,1,1];Fo.fillStyle="#000000",Fo.fillStyle=t;let e=String(Fo.fillStyle);if(e.startsWith("#")){let i=parseInt(e.slice(1,7),16);return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}let n=e.match(/[\d.]+/g)?.map(Number)??[0,0,0];return[n[0]/255,n[1]/255,n[2]/255]},Om=(t,e,n)=>{let i=n.length?n:["#ffffff"];for(let r=0;r<il;r++)t.value[r].fromArray(nl(i[r%i.length]));e.value=Math.min(i.length,il)},V1=t=>{let e=new Lu;return e.setIndex(t.index),Object.entries(t.attributes).forEach(([n,i])=>e.setAttribute(n,i)),e},No=t=>Math.sin(t)*.5+.5,Ou=(t,e)=>Math.cos(Math.PI*t*4+e)*25+Math.cos(Math.PI*t*8+e*2)**2*5,ku=(t,e)=>-No(Math.PI*t*8+e)*10-No(Math.PI*t+e/8)**5*10,Bu=(t,e)=>Math.sin(t*Math.PI*4+e)*10,zu=(t,e)=>Math.abs(t*10)**2+Math.sin(t*Math.PI*8+e)*20,OR=(t,e)=>{let{PI:n,cos:i,sin:r}=Math;return[[i(t*n*5+e)*25-i(.02*n*5+e)*25,r(t*n*2+n*.5+e)*15-r(.02*n*2+n*.5+e)*15,0],[Ou(t,e)-Ou(.0125,e),ku(t,e)-ku(.0125,e),0],[i(t*n*3+e)*30-i(.02*n*3+e)*30,No(t*n*6+e)*30-No(.02*n*6+e)*30,No(t*n*10+e)*20-No(.02*n*10+e)*20],[r(t*n*2+e)*35-r(.0125*n*2+e)*35,r(t*n*3+e)*10-r(.0125*n*3+e)*10,0],[Bu(t,e)-Bu(.02,e),zu(t,e)-zu(.02,e),0]]},kR=(t,e)=>{let[i,,r,s]=OR(.025,t);return[[i[0]*e*2,i[1]*e*.4,-3],[(Ou(.025,t)-Ou(.025+.007,t))*e*-2,(ku(.025,t)-ku(.025+.007,t))*e*-5,-10],[r[0]*e*2,r[1]*e*2,r[2]*e*2-5],[s[0]*e,s[1]*e,-5],[(Bu(.025,t)-Bu(.025+.01,t))*e*-2,(zu(.025,t)-zu(.025+.01,t))*e*-4,-10]]},BR=({curve:t="winding",curvature:e=1,speed:n=1,boost:i=3,fov:r=90,boostFov:s=130,lanes:o=3,roadWidth:a=10,medianWidth:l=2,density:c=40,trailLength:h=1,lightSize:d=1,poles:f=20,poleHeight:p=1,dust:v=100,glow:S=.6,reflections:m=.5,steer:u=.35,tailColors:_,headColors:y,poleColors:w,roadColor:H,roadOpacity:U=.1,lineColor:F,background:k,theme:A="dark",interactive:b=!0,boosting:R=!1,onBoostStart:g,onBoostEnd:E,className:j="",style:D})=>{let oe=(0,Oo.useRef)(null),me=z1[A]??z1.dark,Z={light:A==="light",curve:B1.includes(t)?t:"winding",curvature:Math.max(0,e),speed:Math.max(0,n),boost:Math.max(1,i),fov:Math.min(170,Math.max(20,r)),boostFov:Math.min(170,Math.max(20,s)),lanes:Math.max(1,Math.round(o)),roadWidth:Math.max(1,a),medianWidth:Math.max(0,l),density:Math.min(Uo,Math.max(0,Math.round(c))),trailLength:Math.max(.05,h),lightSize:Math.max(.1,d),poles:Math.min(el,Math.max(0,Math.round(f))),poleHeight:Math.max(.1,p),dust:Math.min(tl,Math.max(0,Math.round(v))),glow:Math.max(0,S),reflections:Math.max(0,m),steer:Math.max(0,u),tailColors:_?.length?_:me.tail,headColors:y?.length?y:me.head,poleColors:w?.length?w:me.poles,roadColor:H??me.road,roadOpacity:Math.min(1,Math.max(0,U)),lineColor:F??me.lines,background:k??me.background,dustColor:me.dust,interactive:b,boosting:R},O=(0,Oo.useRef)(Z);O.current=Z;let L=(0,Oo.useRef)({onBoostStart:g,onBoostEnd:E});return L.current={onBoostStart:g,onBoostEnd:E},(0,Oo.useEffect)(()=>{let de=oe.current;if(!de)return;let ge=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,Me=new wu({antialias:!0,alpha:!0,powerPreference:"high-performance"});Me.outputColorSpace=nr,Me.autoClear=!1,Me.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),de.appendChild(Me.domElement);let q=new Ka,le=new vn(O.current.fov,1,.1,1e4);le.position.set(0,8,-5);let be={uTime:{value:0},uCurvature:{value:1},uCurveA:{value:new Dt},uCurveB:{value:0},uFogNear:{value:Qa*.22},uFogFar:{value:Qa*.95},uTravel:{value:Qa},uStretch:{value:0},uPixel:{value:.001}},re=[],we=[],ne=(N,x,C,I={})=>{let Y=new Nn({vertexShader:N,fragmentShader:x,uniforms:{...be,...C},transparent:!0,depthWrite:!1,...I});return re.push(Y),Y},Se=()=>({value:Array.from({length:il},()=>new te(1,1,1))}),ve=new ws(1,Qa,1,220);ve.rotateX(-Math.PI/2),ve.translate(0,0,-Qa/2),re.push(ve);let pe={uWidth:{value:1},uRoadColor:{value:new te},uLineColor:{value:new te},uBackground:{value:new te},uRoadWidth:{value:10},uMedian:{value:2},uLanes:{value:3},uTransparent:{value:0},uOpacity:{value:1}},Fe=ne(IR,LR,pe,{transparent:!0,depthWrite:!0}),G=new un(ve,Fe);G.frustumCulled=!1,G.renderOrder=0,G.layers.enable(1),q.add(G);let $e=new Pu(new Ja(new te(0,0,0),new te(0,0,-1)),24,1,7,!1);re.push($e);let ke=(N,x,C)=>{let I=V1($e),Y=new Float32Array(Uo*2*4),ee=new Float32Array(Uo*2*4),Pe=new Float32Array(Uo*2),Ae=new Float32Array(Uo*2);for(let Oe=0;Oe<Uo;Oe++){let je=[Math.random(),Math.random(),Math.random(),Math.random()],at=[Math.random(),Math.random(),Math.random(),Math.random()*Math.random()],ht=Math.random();for(let Qe=0;Qe<2;Qe++){let Ye=Oe*2+Qe;Y.set(je,Ye*4),ee.set(at,Ye*4),Pe[Ye]=Qe?.5:-.5,Ae[Ye]=ht}}I.setAttribute("aSeedA",new Ci(Y,4)),I.setAttribute("aSeedB",new Ci(ee,4)),I.setAttribute("aPair",new Ci(Pe,1)),I.setAttribute("aTone",new Ci(Ae,1)),I.instanceCount=0,re.push(I);let He={uRoadX:{value:0},uRoadWidth:{value:10},uLanes:{value:3},uDirection:{value:N},uSpeedRange:{value:new Je(...C)},uTrail:{value:1},uSize:{value:1},uColors:Se(),uColorCount:{value:1},uFade:{value:new Je(...x)}},We=(Oe,je,at,ht)=>{let Qe=ne(ER,TR,{...He,uRadiusScale:{value:Oe},uSharp:{value:je},uMirror:{value:at},uIntensity:{value:1},uCore:{value:0}},{depthTest:!at});we.push(Qe);let Ye=new un(I,Qe);return Ye.frustumCulled=!1,Ye.renderOrder=ht,at||Ye.layers.enable(1),q.add(Ye),Qe};return{geometry:I,uniforms:He,reflection:We(2.1,1.2,1,1),core:We(1,.85,0,3)}},Be=ke(1,[0,.6],[60,80]),Ee=ke(-1,[1,.4],[120,160]),Ne=new Cu(1,1,1,8,1,!0);re.push(Ne);let Te=V1(Ne),P=new Float32Array(el*2*4),M=new Float32Array(el*2),X=new Float32Array(el*2);for(let N=0;N<el;N++)for(let x=0;x<2;x++){let C=N*2+x;P.set([Math.random(),Math.random(),Math.random(),Math.random()],C*4),M[C]=N+(x?.5:0),X[C]=x?1:-1}Te.setAttribute("aSeed",new Ci(P,4)),Te.setAttribute("aIndex",new Ci(M,1)),Te.setAttribute("aSide",new Ci(X,1)),Te.instanceCount=0,re.push(Te);let z={uCount:{value:20},uEdge:{value:11},uHeight:{value:1},uColors:Se(),uColorCount:{value:1}},W=(N,x,C,I)=>{let Y=ne(AR,RR,{...z,uRadiusScale:{value:N},uSharp:{value:x},uMirror:{value:C},uIntensity:{value:1},uCore:{value:0}},{depthTest:!C});we.push(Y);let ee=new un(Te,Y);return ee.frustumCulled=!1,ee.renderOrder=I,C||ee.layers.enable(1),q.add(ee),Y},Q={reflection:W(2.4,1.2,1,1),core:W(1,.8,0,3)},Re=new Fn,ie=new Float32Array(tl*2*4),ce=new Float32Array(tl*2);for(let N=0;N<tl;N++){let x=[Math.random(),Math.random(),Math.random(),Math.random()];ie.set(x,N*8),ie.set(x,N*8+4),ce[N*2+1]=1}Re.setAttribute("position",new Qt(new Float32Array(tl*2*3),3)),Re.setAttribute("aSeed",new Qt(ie,4)),Re.setAttribute("aEnd",new Qt(ce,1)),Re.setDrawRange(0,0),re.push(Re);let Ie={uSpread:{value:140},uColor:{value:new te(1,1,1)},uIntensity:{value:.5}},J=ne(CR,PR,Ie);we.push(J);let V=new Tu(Re,J);V.frustumCulled=!1,V.renderOrder=4,q.add(V);let $=Me.extensions.has("EXT_color_buffer_float")||Me.extensions.has("EXT_color_buffer_half_float"),ae=Array.from({length:5},(N,x)=>{let C=new hi(1,1,{type:$?Ts:ui,depthBuffer:x===0});return re.push(C),C}),fe=new Ka,Le=new Za(-1,1,1,-1,0,1),ue=new ws(2,2);re.push(ue);let _e=new un(ue);_e.frustumCulled=!1,fe.add(_e);let B=(N,x)=>{let C=new Nn({vertexShader:DR,fragmentShader:N,uniforms:{uTexture:{value:null},uTexel:{value:new Je},uStrength:{value:1},uCeiling:{value:1},uLight:{value:0}},depthTest:!1,depthWrite:!1,...x});return re.push(C),C},xe=B(UR,{blending:Ri}),se=B(FR,{blending:Du,blendSrc:Pi,blendDst:Pi,blendSrcAlpha:Pi,blendDstAlpha:Pi}),he=B(NR,{blending:Du,blendSrc:Pi}),De=(N,x,C)=>{_e.material=N,N.uniforms.uTexture.value=x.texture,N.uniforms.uTexel.value.set(1/x.width,1/x.height),Me.setRenderTarget(C),Me.render(fe,Le)},K=new pt,Ce=0,ye={boost:0,held:!1,boosted:!1,fov:O.current.fov,fovVelocity:0,steerX:0,steerY:0,pointerX:0,pointerY:0,weights:[0,0,0,0,0],visible:!0},ze={tail:"",head:"",poles:"",surface:"",light:null},Ge=new te,qe=0,st=performance.now(),vt=!0,xt=N=>{let x=N.tailColors.join();x!==ze.tail&&(ze.tail=x,Om(Be.uniforms.uColors,Be.uniforms.uColorCount,N.tailColors));let C=N.headColors.join();C!==ze.head&&(ze.head=C,Om(Ee.uniforms.uColors,Ee.uniforms.uColorCount,N.headColors));let I=N.poleColors.join();I!==ze.poles&&(ze.poles=I,Om(z.uColors,z.uColorCount,N.poleColors));let Y=[N.roadColor,N.lineColor,N.background,N.dustColor].join();if(Y!==ze.surface){ze.surface=Y,pe.uRoadColor.value.fromArray(nl(N.roadColor)),pe.uLineColor.value.fromArray(nl(N.lineColor)),Ie.uColor.value.fromArray(nl(N.dustColor));let ee=N.background==="transparent",Pe=ee?[0,0,0]:nl(N.background);pe.uBackground.value.fromArray(Pe),pe.uTransparent.value=ee?1:0,K.setRGB(...Pe,nr),Ce=ee?0:1}ze.light!==N.light&&(ze.light=N.light,we.forEach(ee=>{ee.blending=N.light?Vr:au,ee.needsUpdate=!0}),he.blendDst=N.light?bo:Pi,he.blendSrcAlpha=N.light?Pi:Tm,he.blendDstAlpha=N.light?bo:Pi,he.uniforms.uLight.value=N.light?1:0)},it=!1,ct=()=>{let N=Math.max(1,de.clientWidth),x=Math.max(1,de.clientHeight);Me.setSize(N,x,!1),ae.forEach((C,I)=>C.setSize(Math.max(1,Math.round(N/2**(I+1))),Math.max(1,Math.round(x/2**(I+1))))),le.aspect=N/x,le.updateProjectionMatrix()},Ht=()=>{it=!0,et()},kt=N=>{if(qe=0,it&&(it=!1,ct()),!vt)return;let x=O.current,C=Math.min(.05,Math.max(.001,(N-st)/1e3));st=N,xt(x);let I=ye.held&&x.interactive||x.boosting?1:0;ye.boost+=(I-ye.boost)*(1-Math.exp(-C/(I>ye.boost?.28:.85)));let Y=x.speed*(ge?.3:1)*(1+(x.boost-1)*ye.boost);be.uTime.value+=C*Y,be.uStretch.value=ye.boost*1.1,be.uCurvature.value=x.curvature;let ee=B1.indexOf(x.curve)-1,Pe=1-Math.exp(-C/.6);ye.weights=ye.weights.map((Qe,Ye)=>Qe+((Ye===ee?1:0)-Qe)*Pe),be.uCurveA.value.set(ye.weights[0],ye.weights[1],ye.weights[2],ye.weights[3]),be.uCurveB.value=ye.weights[4];let Ae=x.roadWidth/2+x.medianWidth/2,He=.45+.55*x.roadOpacity;[Be,Ee].forEach((Qe,Ye)=>{Qe.geometry.instanceCount=x.density*2,Qe.uniforms.uRoadX.value=Ye?Ae:-Ae,Qe.uniforms.uRoadWidth.value=x.roadWidth,Qe.uniforms.uLanes.value=x.lanes,Qe.uniforms.uTrail.value=x.trailLength,Qe.uniforms.uSize.value=x.lightSize,Qe.core.uniforms.uIntensity.value=x.light?.95:1+.35*ye.boost,Qe.core.uniforms.uCore.value=x.light?0:.75,Qe.reflection.uniforms.uIntensity.value=x.reflections*(x.light?.22:.42)*He}),Te.instanceCount=x.poles*2,z.uCount.value=Math.max(1,x.poles),z.uEdge.value=x.roadWidth+x.medianWidth/2+.8,z.uHeight.value=x.poleHeight,Q.core.uniforms.uIntensity.value=x.light?.9:1,Q.core.uniforms.uCore.value=x.light?0:.6,Q.reflection.uniforms.uIntensity.value=x.reflections*(x.light?.2:.38)*He,Re.setDrawRange(0,x.dust*2),Ie.uIntensity.value=(x.light?.35:.45)*(1+ye.boost),Ie.uSpread.value=(x.roadWidth*2+x.medianWidth)*5,pe.uWidth.value=x.roadWidth*2+x.medianWidth+3,pe.uRoadWidth.value=x.roadWidth,pe.uMedian.value=x.medianWidth,pe.uLanes.value=x.lanes,pe.uOpacity.value=x.roadOpacity,Fe.depthWrite=x.roadOpacity>.5;let We=ge?x.fov:x.fov+(x.boostFov-x.fov)*ye.boost;ye.fovVelocity+=((We-ye.fov)*90-ye.fovVelocity*13)*C,ye.fov+=ye.fovVelocity*C,le.fov=ye.fov,be.uPixel.value=2*Math.tan(ye.fov*Math.PI/360)/Math.max(1,Me.domElement.height);let Oe=1-Math.exp(-C/.35),je=x.interactive?x.steer:0;ye.steerX+=(ye.pointerX*je-ye.steerX)*Oe,ye.steerY+=(ye.pointerY*je-ye.steerY)*Oe,le.position.set(ye.steerX*x.roadWidth*.45,8-ye.steerY*2.5,-5);let at=kR(be.uTime.value,x.curvature),ht=1-ye.weights.reduce((Qe,Ye)=>Qe+Ye,0);if(Ge.set(0,0,-10*ht),at.forEach((Qe,Ye)=>{Ge.x+=Qe[0]*ye.weights[Ye],Ge.y+=Qe[1]*ye.weights[Ye],Ge.z+=Qe[2]*ye.weights[Ye]}),Ge.x+=ye.steerX*2.5,Ge.add(le.position),le.lookAt(Ge),le.updateProjectionMatrix(),Me.setRenderTarget(null),Me.setClearColor(K,Ce),Me.clear(),Me.render(q,le),x.glow>0){let Qe=be.uPixel.value;be.uPixel.value=Qe*(Me.domElement.height/ae[0].height),le.layers.set(1),Fe.colorWrite=!1,Me.setRenderTarget(ae[0]),Me.setClearColor(0,0),Me.clear(),Me.render(q,le),Fe.colorWrite=!0,le.layers.set(0),be.uPixel.value=Qe;for(let Ye=1;Ye<ae.length;Ye++)De(xe,ae[Ye-1],ae[Ye]);for(let Ye=ae.length-1;Ye>1;Ye--)De(se,ae[Ye],ae[Ye-1]);he.uniforms.uStrength.value=x.glow*(x.light?.5:1.4),he.uniforms.uCeiling.value=x.glow*(x.light?.3:.5),De(he,ae[1],null)}ye.visible&&(qe=requestAnimationFrame(kt))},et=()=>{qe||!vt||!ye.visible||(st=performance.now(),qe=requestAnimationFrame(kt))},tt=N=>{ye.held!==N&&(ye.held=N,O.current.interactive&&(N?L.current.onBoostStart?.():L.current.onBoostEnd?.()))},ut=N=>{N.button!==0&&N.pointerType==="mouse"||tt(!0)},Ze=()=>tt(!1),yt=N=>{let x=de.getBoundingClientRect();ye.pointerX=(N.clientX-x.left)/x.width*2-1,ye.pointerY=(N.clientY-x.top)/x.height*2-1},Ut=()=>{ye.pointerX=0,ye.pointerY=0},Bt=N=>{O.current.interactive&&N.preventDefault()},Tt=new ResizeObserver(Ht);Tt.observe(de);let T=new IntersectionObserver(N=>{ye.visible=N.some(x=>x.isIntersecting),ye.visible&&et()});return T.observe(de),de.addEventListener("pointerdown",ut),de.addEventListener("pointermove",yt),de.addEventListener("pointerleave",Ut),de.addEventListener("contextmenu",Bt),window.addEventListener("pointerup",Ze),window.addEventListener("pointercancel",Ze),window.addEventListener("blur",Ze),Ht(),()=>{vt=!1,cancelAnimationFrame(qe),Tt.disconnect(),T.disconnect(),de.removeEventListener("pointerdown",ut),de.removeEventListener("pointermove",yt),de.removeEventListener("pointerleave",Ut),de.removeEventListener("contextmenu",Bt),window.removeEventListener("pointerup",Ze),window.removeEventListener("pointercancel",Ze),window.removeEventListener("blur",Ze),re.forEach(N=>N.dispose()),Me.dispose(),Me.domElement.remove()}},[]),(0,G1.jsx)("div",{ref:oe,className:`hyperspeed${j?` ${j}`:""}`,style:D})},km=BR;var ir=lt(fn(),1);var zm=lt(Lt(),1),zR=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,VR=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uResolution;
uniform float uDpr;
uniform float uScale;
uniform float uTime;
uniform float uBeamX;
uniform vec4 uSurface;
uniform float uRadius;
uniform vec3 uIntro;
uniform vec4 uPour;
uniform vec2 uRun;
uniform vec4 uLens;
uniform sampler2D uReveal;
uniform vec4 uRevealMap;
uniform vec2 uRevealInfo;
uniform float uAtmosphere;
uniform vec4 uAmount;
uniform vec4 uShape;
uniform vec4 uExtra;
uniform float uTheme;
uniform vec3 uTint[16];

#define BEAM uTint[0]
#define LEFT uTint[1]
#define RIGHT uTint[2]
#define CYAN uTint[3]
#define PINK uTint[4]
#define LILAC uTint[5]
#define SKY uTint[6]
#define PURPLE uTint[7]
#define DEEP uTint[8]
#define MIST uTint[9]
#define NAVY uTint[10]
#define WARM uTint[11]
#define EMBER uTint[12]
#define WHITE uTint[13]
#define HAZE uTint[14]
#define LAVENDER uTint[15]

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

float sq(float x) {
  return x * x;
}

float roundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec3 spill(float e, float fall, float strength, float front, float t, out vec3 glow) {
  glow = vec3(0.0);
  if (strength < 0.0005) return vec3(0.0);
  float f = max(fall, 0.0);
  float d = max(e, 0.0);
  float u = d / (6.0 + 0.28 * f);
  float start = smoothstep(-6.0, 12.0, fall);
  float fade = exp(-sq(max(f - 125.0, 0.0) / 40.0));
  float streak = 0.88 + 0.24 * noise(vec2(u * 6.0, f / 22.0 - t * 1.7));
  float bright = pow(strength, 1.5);
  float soft = sqrt(strength);
  float warmth = smoothstep(90.0, 130.0, f);
  vec3 coreK = mix(WHITE, WARM, warmth * exp(-d / 9.0));
  float core = mix(9.0, 2.6, warmth) * exp(-sq(d / (3.5 + 0.04 * f))) * exp(-sq(max(f - 130.0, 0.0) / 38.0));
  float wall = 24.0 * exp(-sq(d / 1.1)) * exp(-sq(max(f - 100.0, 0.0) / 30.0));
  float bandCenter = 0.7 - 0.3 * smoothstep(30.0, 110.0, f);
  float offset = u - bandCenter;
  float decay = (1.05 - bandCenter) / 1.31;
  float profile = offset < 0.0 ? exp(-sq(offset / 0.3)) : exp(-offset / decay);
  profile *= 1.0 - smoothstep(1.0, 1.4, u);
  vec3 bandA = mix(CYAN, PINK, smoothstep(50.0, 75.0, f));
  bandA = mix(bandA, LILAC, smoothstep(100.0, 125.0, f));
  vec3 bandB = mix(SKY, PURPLE, smoothstep(50.0, 75.0, f));
  vec3 fanK = mix(bandA, bandB, smoothstep(0.06, 0.18, offset));
  fanK = mix(fanK, DEEP, smoothstep(0.22, 0.42, offset));
  vec3 thread = WHITE * wall * bright + coreK * core * streak * bright;
  glow += fanK * 4.5 * profile * fade * streak * bright;
  glow += MIST * 0.7 * exp(-max(u - 1.0, 0.0) / 0.9) * smoothstep(0.7, 1.2, u) * fade * soft;
  glow += EMBER * 0.35 * exp(-sq((f - 165.0) / 22.0)) * exp(-d / 25.0) * bright;
  float lag = u * (6.0 + 0.28 * f) * 0.35;
  float reveal = 1.0 - smoothstep(front - 70.0, front + 8.0, f + lag);
  glow *= start * reveal;
  return thread * start * reveal;
}

vec3 easeLight(vec3 light, float amount) {
  return -log(max(1.0 - amount * (1.0 - exp(-light)), vec3(0.0001)));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uResolution.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 p = frag / uScale;
  float t = uTime;
  float bx = uBeamX / uScale;
  float sl = uSurface.x / uScale;
  float sy = uSurface.y / uScale;
  float sr = uSurface.z / uScale;
  float sb = uSurface.w / uScale;
  float radius = uRadius / uScale;
  float dx = p.x - bx;
  float adx = abs(dx);
  float h = sy - p.y;
  float hp = max(h, 0.0);
  float above = smoothstep(-0.5, 0.5, h);
  float side = smoothstep(-24.0, 24.0, dx);
  vec3 sideK = mix(mix(LAVENDER, LEFT, smoothstep(40.0, 140.0, adx)), RIGHT, side);
  float beamWidth = uShape.x;
  float flare = uShape.y;
  float spread = 250.0 * uShape.z;
  float reachL = max(bx - sl, 1.0);
  float reachR = max(sr - bx, 1.0);
  float reach = dx < 0.0 ? reachL : reachR;
  float layerLen = clamp(0.29 * reach, 20.0, 100.0) * sqrt(uShape.z);
  float run = uRun.x;
  float runMask = 1.0 - smoothstep(run - 34.0, run + 6.0, adx);
  float bead = exp(-sq((adx - run + 16.0) / (18.0 + 0.04 * run))) * uRun.y;
  float flowMask = (1.0 - smoothstep(0.75 * spread, 1.1 * spread, adx)) * runMask;
  float edgeMask = (1.0 - smoothstep(0.8 * spread, 1.25 * spread, adx)) * runMask;
  float bloom = uIntro.y;
  vec2 center = vec2((sl + sr) * 0.5, (sy + sb) * 0.5);
  vec2 halfSize = vec2((sr - sl) * 0.5, (sb - sy) * 0.5);
  float sd = roundBox(p - center, halfSize, radius);
  float outline = max(sd, 0.0);
  float below = max(p.y - sy - radius, 0.0);
  float hug = smoothstep(-0.5, 0.5, sd) * exp(-sq(below / 14.0));
  float hugWide = smoothstep(-0.5, 0.5, sd) * exp(-sq(below / 40.0));

  vec3 col = vec3(0.0);

  float breathe = 1.0 + uExtra.x * (0.12 * sin(t * 1.5708) + 0.08 * (noise(vec2(t * 0.5, 3.0)) - 0.5));

  float front = uIntro.x / uScale;
  float drop = smoothstep(front + 10.0, front - 110.0, p.y);
  float falling = 1.0 - smoothstep(sy - 24.0, sy, front);
  float top = mix(0.3, 1.0, smoothstep(0.0, 0.3 * sy, p.y));
  float beamCore = 24.0 * exp(-adx / (2.0 * beamWidth));
  float beamHalo = 1.3 * exp(-adx / (6.0 * beamWidth)) + 0.3 * exp(-adx / (22.0 * beamWidth));
  vec3 haloK = mix(BEAM, sideK, exp(-hp / 80.0));
  col += (BEAM * beamCore + haloK * beamHalo) * top * above * drop;
  float head = exp(-sq((p.y - front) / 24.0)) * falling;
  col += mix(WHITE, BEAM, 0.35) * head * (7.0 * exp(-adx / (2.6 * beamWidth)) + 1.0 * exp(-adx / (14.0 * beamWidth)));

  float psi = adx * (outline + 1.0);
  float rise = max(hp - 17.9 * flare, 0.0);
  float skirtAmp = 16.6 * (exp(-sq(rise / (11.8 * flare))) + 0.3 * exp(-rise / (60.0 * flare)));
  float skirtSpread = mix(134.0, 155.0, side) * breathe * flare * flare * mix(0.35, 1.0, min(bloom, 1.0)) * max(bloom, 1.0);
  float skirt = skirtAmp * exp(-psi / skirtSpread) * exp(-sq(adx / (max(layerLen, 60.0 * sqrt(uShape.z)) * 1.48))) * hug;
  col += sideK * skirt * flowMask * min(bloom, 1.0);

  float layer = 12.0 * exp(-adx / layerLen) * exp(-outline / (0.19 * layerLen)) * (1.0 + 0.4 * bead);
  col += sideK * layer * hug * flowMask * min(bloom, 1.0);
  float washMask = smoothstep(sl - 60.0, sl + 6.0, p.x) * (1.0 - smoothstep(sr - 6.0, sr + 45.0, p.x));
  float wash = 1.4 * exp(-adx / 100.0) * exp(-outline / 30.0);
  col += mix(BEAM, sideK, 0.25) * wash * hugWide * washMask * flowMask * min(bloom, 1.0);
  float highWash = 0.7 * exp(-adx / 140.0) * exp(-outline / 60.0);
  col += mix(BEAM, NAVY, 0.5) * highWash * hugWide * washMask * runMask * min(bloom, 1.0);

  float sideSign = dx < 0.0 ? 0.0 : 1.0;
  float along = 0.5 * log((hp + 1.0) / (adx + 1.0));
  float lineScale = 6.0;
  float lp = log(max(psi, 1.0) / (120.0 * flare * flare)) * lineScale;
  float lineIndex = floor(lp) + sideSign * 97.0;
  float wobble = 0.22 * (noise(vec2(lineIndex * 3.7, t * 0.4 + along)) - 0.5);
  float lf = fract(lp + wobble) - 0.5;
  float gradient = lineScale * length(vec2(hp + 1.0, adx)) / max(psi, 1.0) / uScale;
  float halfWidth = max(0.35 * gradient, 0.0001);
  float drawWidth = max(halfWidth, 0.6 * gradient);
  float lineShape = exp(-lf * lf / (drawWidth * drawWidth)) * (halfWidth / drawWidth);
  float lineOn = step(0.3, hash(vec2(lineIndex, 1.3)));
  float lineFlow = smoothstep(0.25, 0.85, noise(vec2(lineIndex * 5.3 + 2.0, along * 3.0 + t * 1.1)));
  float flareArea = 120.0 * flare * flare;
  float lineEnvelope = smoothstep(0.85 * flareArea, 1.4 * flareArea, psi) * (1.0 - smoothstep(3.2 * flareArea, 7.5 * flareArea, psi));
  lineEnvelope *= exp(-adx / (layerLen * 1.5)) * hug * flowMask * (1.0 - smoothstep(35.0 * flare, 80.0 * flare, hp));
  float lineBright = mix(0.35, 1.0, hash(vec2(lineIndex, 4.0)));
  col += mix(sideK, WHITE, 0.6) * lineShape * lineOn * lineFlow * lineEnvelope * lineBright * 2.6 * uAmount.w * min(bloom, 1.0);

  float edgeGlow = 22.8 * exp(-sq(adx / (150.0 * uShape.z))) * edgeMask * (1.0 + 0.9 * bead);
  float onTop = 1.0 - smoothstep(sy + radius, sy + radius + 10.0, p.y);
  float edgeLine = (exp(-sq(max(sd, 0.0) / 0.9)) + 0.12 * exp(-max(sd, 0.0) / 3.0)) * edgeGlow * onTop;
  col += mix(sideK, WHITE, 0.6) * edgeLine * min(bloom, 1.0);

  float pour = uShape.w;
  float baseline = exp(-sq(130.0 / 150.0));
  float strengthR = exp(-sq(reachR / (150.0 * uShape.z))) * (1.0 - smoothstep(0.8 * spread, 1.25 * spread, reachR)) / baseline * pour;
  float strengthL = exp(-sq(reachL / (150.0 * uShape.z))) * (1.0 - smoothstep(0.8 * spread, 1.25 * spread, reachL)) / baseline * pour;
  float fallY = p.y - sy - 0.3 * radius;
  float rightHalf = smoothstep(center.x - 4.0, center.x + 4.0, p.x);
  float haloR = exp(-length(p - vec2(sr - 0.3 * radius, sy + 0.3 * radius)) / 40.0) * sqrt(strengthR);
  float haloL = exp(-length(p - vec2(sl + 0.3 * radius, sy + 0.3 * radius)) / 40.0) * sqrt(strengthL);
  vec3 glowR;
  vec3 glowL;
  col += spill(sd, fallY, strengthR, uPour.y, t, glowR) * rightHalf;
  col += spill(sd, fallY, strengthL, uPour.x, t, glowL) * (1.0 - rightHalf);
  col += easeLight(glowR * rightHalf + NAVY * 0.9 * haloR, uPour.w);
  col += easeLight(glowL * (1.0 - rightHalf) + NAVY * 0.9 * haloL, uPour.z);

  vec2 toLens = frag - uLens.xy;
  float lens = exp(-dot(toLens, toLens) / sq(uLens.z)) * uLens.w;
  col *= 1.0 + 0.35 * lens * hug;
  float fogAmount = uAmount.y * uAtmosphere;
  float near = exp(-adx / 150.0);
  float envelope = near * (0.3 + 0.4 * exp(-hp / 50.0) + 1.2 * exp(-p.y / 120.0));
  if (fogAmount > 0.001 && h > -2.0 && envelope * max(0.25, 6.0 * exp(-adx / 50.0)) > 0.002) {
    vec2 fq = vec2(dx / 1.7, h) / 85.0 + vec2(t * 0.012, -t * 0.03) + uExtra.zw;
    vec2 fw = vec2(fbm(fq * 1.3 + vec2(1.7, 9.2) + t * 0.03), fbm(fq * 1.3 + vec2(8.3, 2.8) - t * 0.025));
    float cloud = fbm(fq + 1.4 * fw);
    float density = smoothstep(0.5, 0.78, cloud);
    float lit = exp(-adx / 50.0);
    float fogMask = smoothstep(-2.0, 20.0, h);
    float reached = smoothstep(front + 80.0, front - 40.0, p.y);
    vec3 fog = (HAZE * 0.45 + BEAM * 6.0 * lit * reached) * density * envelope * fogMask;
    float surfaceLit = exp(-adx / (layerLen * 1.3)) * exp(-outline / 28.0) * hugWide * flowMask * washMask * min(bloom, 1.0);
    fog += sideK * 2.2 * surfaceLit * (smoothstep(0.38, 0.72, cloud) - 0.35) * fogMask;
    float smoke = smoothstep(0.3, 0.75, cloud);
    fog += BEAM * 0.35 * exp(-adx / (22.0 * beamWidth)) * (0.35 + 0.9 * smoke) * fogMask * top * drop;
    col += fog * fogAmount * (1.0 + 1.2 * lens) * mix(1.0, 0.45, uTheme);
  }

  if (uRevealInfo.y > 0.001 && uLens.w > 0.002) {
    vec2 toReveal = frag - uLens.xy;
    float reveal = exp(-dot(toReveal, toReveal) / sq(uRevealInfo.x)) * uLens.w;
    vec2 uv = frag * uRevealMap.xy + uRevealMap.zw;
    float onImage = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    vec4 ui = texture(uReveal, uv);
    float ink = max(ui.r, max(ui.g, ui.b)) * onImage;
    float lit = clamp(col.b * 0.9, 0.0, 1.0) * (1.0 - smoothstep(0.9, 2.2, col.b));
    float clearance = smoothstep(60.0 * sqrt(beamWidth), 150.0 * sqrt(beamWidth), adx);
    col += mix(BEAM, WHITE, 0.4) * ink * reveal * lit * clearance * uRevealInfo.y * 2.2;
  }

  float haze = col.b;
  float dotGrid = 1.0 - smoothstep(0.16, 0.32, length(fract(frag / 3.0) - 0.5));
  col += BEAM * dotGrid * clamp(haze, 0.0, 1.5) * (1.0 - smoothstep(1.5, 4.0, haze)) * (0.18 + 0.3 * lens) * uExtra.y;
  if (lens > 0.002) {
    vec2 drift = frag - vec2(0.0, t * 14.0);
    vec2 sparkCell = floor(drift / 7.0);
    vec2 sparkPos = (sparkCell + 0.2 + 0.6 * vec2(hash(sparkCell + 5.1), hash(sparkCell + 2.3))) * 7.0;
    float sparkDist = length(drift - sparkPos);
    float sparkOn = step(0.8, hash(sparkCell + 8.8));
    float sparkTwinkle = 0.5 + 0.5 * sin(t * 5.0 + hash(sparkCell + 3.7) * 6.283);
    col += WHITE * exp(-sparkDist * sparkDist / 0.35) * sparkOn * sparkTwinkle * lens * clamp(haze * 1.5, 0.0, 1.0) * 1.6 * uAmount.z;
  }

  float dustAmount = uAmount.z;
  if (dustAmount > 0.001) {
    float dustLp = log(max(psi, 1.0) / (120.0 * flare * flare)) * 2.2;
    vec2 flowCell = vec2(dustLp / 1.1, (along + t * 0.22) / 0.06);
    vec2 cellId = floor(flowCell) + vec2(sideSign * 131.0, 0.0);
    vec2 cellJitter = vec2(hash(cellId + 1.7), hash(cellId + 8.3));
    vec2 particleFlow = (floor(flowCell) + 0.1 + cellJitter * 0.8) * vec2(1.1, 0.06);
    float particlePsi = 120.0 * flare * flare * exp(particleFlow.x / 2.2);
    float particleAlong = particleFlow.y - t * 0.22;
    float particleX = sqrt(particlePsi * exp(-2.0 * particleAlong)) - 1.0;
    float particleH = sqrt(particlePsi * exp(2.0 * particleAlong)) - 1.0;
    float particleDist = length(vec2(adx - particleX, hp - particleH)) * uScale;
    float particleOn = step(0.62, hash(cellId + 3.1));
    float particleTwinkle = 0.5 + 0.5 * sin(t * 5.0 + hash(cellId + 9.2) * 6.283);
    float dustZone = exp(-sq(log(max(psi, 1.0) / (200.0 * flare * flare)) / 0.55)) * hug * flowMask * smoothstep(0.0, 6.0, outline);
    col += WHITE * exp(-particleDist * particleDist / 0.3) * particleOn * particleTwinkle * dustZone * 3.0 * dustAmount * min(bloom, 1.0);

    vec2 glitterCell = vec2(dx / 3.0, (p.y - t * 26.0) / 9.0);
    vec2 glitterId = floor(glitterCell);
    vec2 glitterJitter = vec2(hash(glitterId + 4.4), hash(glitterId + 2.9));
    vec2 glitterPos = (glitterId + 0.15 + glitterJitter * 0.7) * vec2(3.0, 9.0);
    float glitterDist = length(vec2(dx, p.y - t * 26.0) - glitterPos) * uScale;
    float glitterOn = step(0.7, hash(glitterId + 6.6));
    float glitterTwinkle = 0.5 + 0.5 * sin(t * 6.0 + hash(glitterId + 1.1) * 6.283);
    float glitterZone = exp(-adx / (5.0 * beamWidth)) * smoothstep(1.5, 4.0, adx / beamWidth) * above * smoothstep(25.0, 70.0, hp) * top * drop;
    col += WHITE * exp(-glitterDist * glitterDist / 0.25) * glitterOn * glitterTwinkle * glitterZone * 2.2 * dustAmount * uAtmosphere;
  }

  col *= uAmount.x * (1.0 + uIntro.z * 0.9 * exp(-length(vec2(dx, h * 1.6)) / 70.0));
  col *= smoothstep(-0.75, 0.25, sd * uScale);

  vec3 emit = 1.0 - exp(-col * mix(1.0, 0.6, uTheme));
  float peak = max(emit.r, max(emit.g, emit.b));
  if (uTheme > 0.5) {
    float low = min(emit.r, min(emit.g, emit.b));
    float chroma = peak - low;
    vec3 hue = (emit - low) / max(chroma, 0.0001);
    float alpha = clamp(pow(chroma, 1.35) * 1.3, 0.0, 1.0) * 0.9;
    outColor = vec4((hue * 0.82 + 0.06) * alpha, alpha);
  } else {
    outColor = vec4(emit, peak);
  }
}`,W1=[[0,1],[-11.5,.77],[9.5,.95],[-53.5,.79],[39.5,.77],[16,.81],[-16.3,.92],[13.3,.96],[3,1.01],[1,.68],[1,1.15],[142.5,.51],[113.6,.28],[-7.5,.13],[-2.7,.32],[7.5,.81]],X1=.78,q1=2048,Bm=1.25,Hu=5,pi=(t,e,n)=>Math.min(n,Math.max(e,t)),HR=t=>1-Math.pow(1-pi(t,0,1),3),GR=t=>{let i=8*Math.sqrt(.6155999999999999);return 1-Math.exp(-.62*8*t)*(Math.cos(i*t)+.62*8/i*Math.sin(i*t))},WR=([t,e,n])=>{let i=Math.max(t,e,n),r=Math.min(t,e,n),s=i-r,o=0;return s>0&&(i===t?o=(e-n)/s%6:i===e?o=(n-t)/s+2:o=(t-e)/s+4),[(o*60+360)%360,i>0?s/i:0]},XR=(t,e)=>{let n=(t%360+360)%360/60,i=e,r=i*(1-Math.abs(n%2-1)),s=1-i,[o,a,l]=n<1?[i,r,0]:n<2?[r,i,0]:n<3?[0,i,r]:n<4?[0,r,i]:n<5?[r,0,i]:[i,0,r];return[o+s,a+s,l+s]},Y1=t=>{let[e,n]=WR(t),i=n/X1,r=new Float32Array(W1.length*3);return W1.forEach(([s,o],a)=>{r.set(XR(e+s,pi(X1*o*i,0,1)),a*3)}),r},$1=(t,e,n)=>{let i=t.createShader(e);return i?(t.shaderSource(i,n),t.compileShader(i),i):null},qR=(t,e,n)=>{let i=$1(t,t.VERTEX_SHADER,e),r=$1(t,t.FRAGMENT_SHADER,n),s=t.createProgram();return!i||!r||!s?null:(t.attachShader(s,i),t.attachShader(s,r),t.linkProgram(s),t.deleteShader(i),t.deleteShader(r),s)},YR=(t,e,n)=>{let i={};for(let r of n)i[r]=t.getUniformLocation(e,r);return i},$R=({surfaceRef:t,beamPosition:e=.6,surfaceLevel:n=1,color:i="#3847ff",intensity:r=1.8,beamWidth:s=1.5,flare:o=1.5,spread:a=1.5,spill:l=1,fog:c=.2,dust:h=1.6,streaks:d=1.5,dots:f=1,pulse:p=1.5,speed:v=1.5,seed:S=3,mouseInteraction:m=!0,revealImage:u,revealRadius:_=220,revealOpacity:y=.6,intro:w=!0,theme:H="dark",paused:U=!1,dpr:F,...k})=>{let A=(0,ir.useRef)(null),b=(0,ir.useRef)(null),R=(0,ir.useRef)(null),g=(0,ir.useRef)(0),E={surfaceRef:t,beamPosition:pi(e,0,1),surfaceLevel:pi(n,0,1),color:String(i),intensity:Math.max(0,r),beamWidth:pi(s,.2,5),flare:pi(o,.2,4),spread:pi(a,.1,4),spill:Math.max(0,l),fog:Math.max(0,c),dust:Math.max(0,h),streaks:Math.max(0,d),dots:Math.max(0,f),pulse:Math.max(0,p),speed:v,seed:S,mouseInteraction:m,revealImage:u,revealRadius:Math.max(1,_),revealOpacity:pi(y,0,1),intro:w,theme:H,paused:U,dpr:F},j=(0,ir.useRef)(E);j.current=E,(0,ir.useEffect)(()=>{let me=A.current,Z=b.current,O=Z?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!me||!Z||!O)return;cancelAnimationFrame(g.current),g.current=0;let L=O.getExtension("KHR_parallel_shader_compile"),de=qR(O,zR,VR);if(!de)return;let ge=O.createVertexArray(),Me=O.createBuffer(),q={},le=!1,be=()=>!L||O.getProgramParameter(de,L.COMPLETION_STATUS_KHR),re=()=>{if(!O.getProgramParameter(de,O.LINK_STATUS))return!1;q=YR(O,de,["uResolution","uDpr","uScale","uTime","uBeamX","uSurface","uRadius","uIntro","uPour","uRun","uLens","uReveal","uRevealMap","uRevealInfo","uAtmosphere","uAmount","uShape","uExtra","uTheme","uTint"]),O.bindVertexArray(ge),O.bindBuffer(O.ARRAY_BUFFER,Me),O.bufferData(O.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),O.STATIC_DRAW);let V=O.getAttribLocation(de,"aPosition");return O.enableVertexAttribArray(V),O.vertexAttribPointer(V,2,O.FLOAT,!1,0,0),O.bindVertexArray(null),le=!0,!0},we=O.createTexture();O.bindTexture(O.TEXTURE_2D,we),O.texImage2D(O.TEXTURE_2D,0,O.RGBA,1,1,0,O.RGBA,O.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_MIN_FILTER,O.LINEAR),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_MAG_FILTER,O.LINEAR),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_WRAP_S,O.CLAMP_TO_EDGE),O.texParameteri(O.TEXTURE_2D,O.TEXTURE_WRAP_T,O.CLAMP_TO_EDGE);let ne=document.createElement("canvas");ne.width=1,ne.height=1;let Se=ne.getContext("2d",{willReadFrequently:!0}),ve=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,pe={time:0,introTime:j.current.intro&&!ve?0:Hu,width:1,height:1,ratio:1,colorKey:"",tints:Y1([.22,.28,1]),observed:null,pointer:{x:0,y:0,inside:!1},lens:{x:0,y:0,vx:0,vy:0,strength:0,placed:!1},reveal:{src:"",ready:!1,width:1,height:1,image:null}},Fe=0,G=0,$e=!0,ke=!0,Be=V=>{if(!Se)return[.22,.28,1];Se.clearRect(0,0,1,1),Se.fillStyle="#3847ff",Se.fillStyle=V,Se.fillRect(0,0,1,1);let[$,ae,fe]=Se.getImageData(0,0,1,1).data;return[$/255,ae/255,fe/255]},Ee=V=>{V.color!==pe.colorKey&&(pe.colorKey=V.color,pe.tints=Y1(Be(V.color)))},Ne=V=>{let $=V.revealImage?String(V.revealImage):"",ae=pe.reveal;if($===ae.src||(ae.src=$,ae.ready=!1,ae.image&&(ae.image.onload=null),!$))return;let fe=new Image;fe.crossOrigin="anonymous",fe.decoding="async",fe.onload=()=>{if(!ke||ae.src!==$)return;let Le=fe.naturalWidth||fe.width||1,ue=fe.naturalHeight||fe.height||1,_e=Math.min(1,2048/Math.max(Le,ue)),B=document.createElement("canvas");B.width=Math.max(1,Math.round(Le*_e)),B.height=Math.max(1,Math.round(ue*_e)),B.getContext("2d")?.drawImage(fe,0,0,B.width,B.height),O.bindTexture(O.TEXTURE_2D,we),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),O.texImage2D(O.TEXTURE_2D,0,O.RGBA,O.RGBA,O.UNSIGNED_BYTE,B),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),ae.width=B.width,ae.height=B.height,ae.ready=!0,R.current?.()},fe.src=$,ae.image=fe},Te=(V,$,ae)=>{let fe=V.surfaceRef?.current??null;if(fe!==pe.observed&&(pe.observed&&ie.unobserve(pe.observed),fe&&ie.observe(fe),pe.observed=fe),fe){let Le=me.getBoundingClientRect(),ue=fe.getBoundingClientRect();if(ue.width>0){let _e=getComputedStyle(fe),B=Math.max(parseFloat(_e.borderTopLeftRadius)||0,parseFloat(_e.borderTopRightRadius)||0);return{left:ue.left-Le.left,top:ue.top-Le.top,right:ue.right-Le.left,bottom:ue.bottom-Le.top,radius:Math.min(B,ue.width/2,ue.height/2),real:!0}}}return{left:-$*2,top:V.surfaceLevel*ae,right:$*3,bottom:ae*3,radius:0,real:!1}},P=()=>{let V=Math.max(1,me.clientWidth),$=Math.max(1,me.clientHeight),ae=j.current,fe=Math.min(ae.dpr||window.devicePixelRatio||1,2),Le=Math.max(V,$)*fe,ue=Le>q1?fe*q1/Le:fe,_e=Math.max(1,Math.round(V*ue)),B=Math.max(1,Math.round($*ue));(Z.width!==_e||Z.height!==B)&&(Z.width=_e,Z.height=B),pe.width=V,pe.height=$,pe.ratio=Z.width/V,M()},M=()=>{if(!le)return;let V=j.current;Ee(V);let{width:$,height:ae}=pe,fe=Math.max(.2,Math.min($/585,ae/507)),Le=Te(V,$,ae),ue=V.beamPosition*$;if(Le.real){let yt=Le.radius+6;ue>=Le.left&&ue<=Le.right?ue=pi(ue,Le.left+yt,Le.right-yt):Le={left:-$*2,top:ae,right:$*3,bottom:ae*3,radius:0,real:!1}}let _e=-.15*ae,B=Le.top-_e+.3*ae,xe=pe.introTime,se=xe>=Hu,he=se?Le.top+.3*ae:_e+B*Math.pow(pi(xe/Bm,0,1),1.3),De=Bm*Math.pow(Math.max(0,Le.top-_e)/B,1/1.3),K=xe-De,Ce=se?1:K<=0?0:GR(K),ye=se||K<=0?0:Math.exp(-K/.35)*(1-Math.exp(-K/.05)),ze=V.spread*250*1.3+80,Ge=se?1e5:K<=0?-40:ze*(1-Math.exp(-1.15*K)),qe=se||K<=0?0:Math.exp(-1.15*K)*(1-Math.exp(-K/.08)),st=yt=>{if(se)return[1e3,1];if(K<=0)return[-yt,0];let Ut=Math.min(yt,ze*.97),Bt=-Math.log(1-Ut/ze)/1.15,Tt=K-Bt,T=pi((Tt+.15)/.8,0,1),N=T*T*T*(T*(T*6-15)+10);return Tt<=0?[Ge-Ut,N]:[1.15*(ze-Ut)*Tt+260*Tt*Tt,N]},[vt,xt]=st((ue-Le.left)/fe),[it,ct]=st((Le.right-ue)/fe),Ht=se?1:K<=0?.3*HR(xe/Bm):.3+.7*(1-Math.exp(-1.3*K)),kt=Number(V.seed)||0;O.viewport(0,0,Z.width,Z.height),O.clearColor(0,0,0,0),O.clear(O.COLOR_BUFFER_BIT),O.useProgram(de),O.uniform2f(q.uResolution,$,ae),O.uniform1f(q.uDpr,pe.ratio),O.uniform1f(q.uScale,fe),O.uniform1f(q.uTime,pe.time),O.uniform1f(q.uBeamX,ue),O.uniform4f(q.uSurface,Le.left,Le.top,Le.right,Le.bottom),O.uniform1f(q.uRadius,Le.radius),O.uniform3f(q.uIntro,he,Ce,ye),O.uniform4f(q.uPour,vt,it,xt,ct),O.uniform2f(q.uRun,Ge,qe),O.uniform4f(q.uLens,pe.lens.x,pe.lens.y,95*fe,pe.lens.strength),Ne(V);let{reveal:et}=pe,tt=Math.max($/et.width,ae/et.height),ut=et.width*tt,Ze=et.height*tt;O.activeTexture(O.TEXTURE0),O.bindTexture(O.TEXTURE_2D,we),O.uniform1i(q.uReveal,0),O.uniform4f(q.uRevealMap,1/ut,1/Ze,(ut-$)/2/ut,(Ze-ae)/2/Ze),O.uniform2f(q.uRevealInfo,V.revealRadius,et.ready?V.revealOpacity:0),O.uniform1f(q.uAtmosphere,Ht),O.uniform4f(q.uAmount,V.intensity,V.fog,V.dust,V.streaks),O.uniform4f(q.uShape,V.beamWidth,V.flare,V.spread,V.spill),O.uniform4f(q.uExtra,V.pulse,V.dots,34.34+kt*7.31,11.58+kt*3.17),O.uniform1f(q.uTheme,V.theme==="light"?1:0),O.uniform3fv(q.uTint,pe.tints),O.bindVertexArray(ge),O.drawArrays(O.TRIANGLES,0,3),O.bindVertexArray(null)},X=V=>{if(Fe=0,!ke||!$e||document.hidden)return;if(!le){if(!O.isContextLost()&&!be()){Fe=requestAnimationFrame(X);return}if(!re()){J();return}}let $=j.current,ae=G?Math.min(.05,(V-G)/1e3):1/60;G=V;let fe=!$.paused&&!ve;fe&&(pe.time+=ae*$.speed);let Le=pe.introTime<Hu;Le&&(pe.introTime=Math.min(Hu,pe.introTime+ae));let{pointer:ue,lens:_e}=pe,B=$.mouseInteraction&&ue.inside&&!ve;B&&!_e.placed&&(_e.x=ue.x,_e.y=ue.y,_e.vx=0,_e.vy=0,_e.placed=!0);let xe=120*(ue.x-_e.x)-19*_e.vx,se=120*(ue.y-_e.y)-19*_e.vy;_e.vx+=xe*ae,_e.vy+=se*ae,_e.x+=_e.vx*ae,_e.y+=_e.vy*ae;let he=B?1:0;_e.strength+=(he-_e.strength)*(1-Math.exp(-ae/(he>_e.strength?.3:.55))),_e.strength<.001&&!B&&(_e.placed=!1),M();let De=Math.abs(pe.lens.strength-($.mouseInteraction&&pe.pointer.inside?1:0))>.002||Math.hypot(pe.lens.vx,pe.lens.vy)>.5;fe||Le||De?Fe=requestAnimationFrame(X):G=0},z=()=>{!Fe&&ke&&$e&&!document.hidden&&(Fe=requestAnimationFrame(X))},W=V=>{let $=me.getBoundingClientRect(),ae=V.clientX-$.left,fe=V.clientY-$.top;pe.pointer.x=ae,pe.pointer.y=fe,pe.pointer.inside=ae>=0&&fe>=0&&ae<=$.width&&fe<=$.height,z()},Q=()=>{pe.pointer.inside=!1,z()},Re=()=>{G=0,z()},ie=new ResizeObserver(P);ie.observe(me);let ce=new IntersectionObserver(V=>{$e=V.some($=>$.isIntersecting),$e&&(G=0,z())});ce.observe(me),window.addEventListener("pointermove",W,{passive:!0}),document.documentElement.addEventListener("pointerleave",Q),document.addEventListener("visibilitychange",Re);let Ie=()=>{if(!O.isContextLost()){if(!le&&!be()){requestAnimationFrame(Ie);return}O.deleteProgram(de)}},J=()=>{ke&&(ke=!1,cancelAnimationFrame(Fe),R.current=null,ie.disconnect(),ce.disconnect(),window.removeEventListener("pointermove",W),document.documentElement.removeEventListener("pointerleave",Q),document.removeEventListener("visibilitychange",Re),O.deleteTexture(we),O.deleteBuffer(Me),O.deleteVertexArray(ge),Ie())};return R.current=()=>{Fe||M(),z()},L||re()?(P(),z()):J(),()=>{J();let V=()=>{g.current=0,!Z.isConnected&&!O.isContextLost()&&O.getExtension("WEBGL_lose_context")?.loseContext()};Z.isConnected?g.current=requestAnimationFrame(V):V()}},[]),(0,ir.useEffect)(()=>{R.current?.()});let{className:D="",...oe}=k;return(0,zm.jsx)("div",{ref:A,className:`laser-flow-container${D?` ${D}`:""}`,...oe,children:(0,zm.jsx)("canvas",{ref:b,className:"laser-flow-canvas","aria-hidden":"true"})})},Vm=$R;var mi=lt(fn(),1);var Xm=lt(Lt(),1),Hm={low:{sim:64,dye:512,iterations:10},medium:{sim:96,dye:1024,iterations:16},high:{sim:128,dye:1440,iterations:20}},Z1=256,ZR=4,Gm=.3,KR=.7,JR="splash-cursor",jR="splash-cursor__canvas",QR=`#version 300 es
precision highp float;
in vec2 aPosition;
uniform vec2 texelSize;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,e3=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
`,t3={copy:`uniform sampler2D uTexture;
void main() {
  outColor = texture(uTexture, vUv);
}`,clear:`uniform sampler2D uTexture;
uniform float value;
void main() {
  outColor = value * texture(uTexture, vUv);
}`,splat:`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 pointA;
uniform vec2 pointB;
uniform float radius;
void main() {
  vec2 scale = vec2(aspectRatio, 1.0);
  vec2 pa = (vUv - pointA) * scale;
  vec2 ba = (pointB - pointA) * scale;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0.0, 1.0);
  vec2 d = pa - ba * h;
  vec3 base = texture(uTarget, vUv).xyz;
  outColor = vec4(base + exp(-dot(d, d) / radius) * color, 1.0);
}`,burst:`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec2 point;
uniform float radius;
uniform float strength;
uniform float seed;
void main() {
  vec2 d = (vUv - point) * vec2(aspectRatio, 1.0);
  float distance = length(d);
  vec2 direction = d / max(distance, 0.00001);
  float angle = atan(d.y, d.x);
  float petals = 0.78 + 0.22 * sin(angle * 5.0 + seed) * sin(angle * 3.0 - seed * 1.7);
  vec2 twist = vec2(-direction.y, direction.x) * 0.3 * sin(angle * 4.0 + seed * 2.3);
  float falloff = exp(-dot(d, d) / radius) * distance / sqrt(radius);
  outColor = vec4(texture(uTarget, vUv).xy + (direction * petals + twist) * falloff * strength, 0.0, 1.0);
}`,crown:`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec2 point;
uniform float radius;
uniform vec3 colorA;
uniform vec3 colorB;
uniform float seed;
void main() {
  vec2 d = (vUv - point) * vec2(aspectRatio, 1.0);
  vec3 ink = exp(-dot(d, d) / (radius * 0.45)) * colorA;
  for (int i = 0; i < 7; i++) {
    float index = float(i);
    float angle = seed + index * 0.8975979 + sin(seed * 3.0 + index * 1.9) * 0.35;
    float reach = sqrt(radius) * (0.75 + 0.45 * fract(sin(seed * 7.1 + index * 3.7) * 43.7));
    float drop = radius * (0.08 + 0.12 * fract(sin(seed * 2.9 + index * 5.3) * 31.9));
    vec2 q = d - vec2(cos(angle), sin(angle)) * reach;
    ink += exp(-dot(q, q) / drop) * mix(colorA, colorB, fract(index * 0.37 + 0.2));
  }
  outColor = vec4(texture(uTarget, vUv).xyz + ink, 1.0);
}`,advection:`uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  outColor = texture(uSource, coord) / (1.0 + dissipation * dt);
}`,divergence:`uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x;
  if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y;
  if (vB.y < 0.0) B = -C.y;
  outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,curl:`uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  outColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,vorticity:`uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main() {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 velocity = texture(uVelocity, vUv).xy + force * dt;
  outColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}`,pressure:`uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  outColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
}`,gradient:`uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  outColor = vec4(velocity, 0.0, 1.0);
}`,prefilter:`uniform sampler2D uTexture;
uniform vec3 curve;
uniform float threshold;
void main() {
  vec3 c = texture(uTexture, vUv).rgb;
  float br = max(c.r, max(c.g, c.b));
  float rq = clamp(br - curve.x, 0.0, curve.y);
  rq = curve.z * rq * rq;
  c *= max(rq, br - threshold) / max(br, 0.0001);
  outColor = vec4(c, 0.0);
}`,blur:`uniform sampler2D uTexture;
uniform float intensity;
void main() {
  vec4 sum = texture(uTexture, vL) + texture(uTexture, vR) + texture(uTexture, vT) + texture(uTexture, vB);
  outColor = sum * 0.25 * intensity;
}`,display:`uniform sampler2D uTexture;
uniform sampler2D uBloom;
uniform vec2 texelSize;
uniform float shading;
uniform float bloom;
uniform float light;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void main() {
  vec3 c = texture(uTexture, vUv).rgb;
  if (shading > 0.0) {
    float dx = length(texture(uTexture, vR).rgb) - length(texture(uTexture, vL).rgb);
    float dy = length(texture(uTexture, vT).rgb) - length(texture(uTexture, vB).rgb);
    vec3 n = normalize(vec3(dx, dy, length(texelSize)));
    c *= mix(1.0, clamp(n.z + 0.7, 0.7, 1.0), shading);
  }
  if (bloom > 0.0) {
    c += max(texture(uBloom, vUv).rgb, 0.0) * bloom;
  }
  c = max(c, 0.0);
  float peak = max(c.r, max(c.g, c.b));
  float grain = (hash(gl_FragCoord.xy) - 0.5) / 255.0 * smoothstep(0.0, 0.03, peak);
  if (light > 0.5) {
    vec3 transmit = exp(-2.4 * c);
    float low = min(transmit.r, min(transmit.g, transmit.b));
    float alpha = clamp(1.0 - low + grain, 0.0, 1.0);
    outColor = vec4(min(transmit - low, vec3(alpha)), alpha);
  } else {
    c = max(c + grain, 0.0);
    float alpha = clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0);
    outColor = vec4(min(c, vec3(alpha)), alpha);
  }
}`},Wm=(t,e,n)=>Math.min(n,Math.max(e,t)),n3=t=>{let e=String(t).replace("#","").trim();e.length===3&&(e=[...e].map(i=>i+i).join(""));let n=parseInt(e.slice(0,6),16);return Number.isNaN(n)?[1,1,1]:[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]},i3=(t,e,n)=>{let i=Math.floor(t*6),r=t*6-i,s=n*(1-e),o=n*(1-r*e),a=n*(1-(1-r)*e),l=(i%6+6)%6;return l===0?[n,a,s]:l===1?[o,n,s]:l===2?[s,n,a]:l===3?[s,o,n]:l===4?[a,s,n]:[n,s,o]};function r3({colors:t=["#4f8cff","#2dd4bf","#ffd166"],rainbow:e=!0,colorSpeed:n=1,intensity:i=1,size:r=1,force:s=1,swirl:o=3,trail:a=1,momentum:l=1,shading:c=1,glow:h=0,quality:d="high",clickSplash:f=!0,intro:p=!0,contained:v=!1,theme:S="dark",zIndex:m=50,className:u="",style:_}){let y=(0,mi.useRef)(null),w=(0,mi.useRef)(null),H=(0,mi.useRef)(0),[U,F]=(0,mi.useState)(0),k={palette:(Array.isArray(t)&&t.length?t:["#ffffff"]).map(n3),rainbow:e,colorSpeed:Math.max(0,n),intensity:Math.max(0,i),size:Math.max(.05,r),force:Math.max(0,s),swirl:Math.max(0,o),trail:Math.max(.05,a),momentum:Math.max(.05,l),shading:Wm(c,0,1),glow:Wm(h,0,1),quality:Hm[d]?d:"high",clickSplash:f,contained:v,light:S==="light"},A=(0,mi.useRef)(k);A.current=k;let b=(0,mi.useRef)(p);return(0,mi.useEffect)(()=>{let R=y.current?.parentElement;if(!v||!R||getComputedStyle(R).position!=="static")return;let g=R.style.position;return R.style.position="relative",()=>{R.style.position=g}},[v]),(0,mi.useEffect)(()=>{window.clearTimeout(H.current);let R=w.current;if(!R)return;let g=R.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!g)return;g.getExtension("EXT_color_buffer_float"),g.getExtension("EXT_color_buffer_half_float");let E=g.getExtension("KHR_parallel_shader_compile"),j=(x,C)=>{let I=g.createTexture();g.bindTexture(g.TEXTURE_2D,I),g.texImage2D(g.TEXTURE_2D,0,x,4,4,0,C,g.HALF_FLOAT,null);let Y=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,Y),g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,I,0);let ee=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;return g.bindFramebuffer(g.FRAMEBUFFER,null),g.deleteFramebuffer(Y),g.deleteTexture(I),ee},D={internal:g.RGBA16F,format:g.RGBA};if(!j(D.internal,D.format))return;let oe=j(g.RG16F,g.RG)?{internal:g.RG16F,format:g.RG}:D,me=j(g.R16F,g.RED)?{internal:g.R16F,format:g.RED}:oe,Z=(x,C)=>{let I=g.createShader(x);return g.shaderSource(I,C),g.compileShader(I),I},O=Z(g.VERTEX_SHADER,QR),L={};Object.entries(t3).forEach(([x,C])=>{let I=Z(g.FRAGMENT_SHADER,e3+C),Y=g.createProgram();g.attachShader(Y,O),g.attachShader(Y,I),g.bindAttribLocation(Y,0,"aPosition"),g.linkProgram(Y),g.deleteShader(I),L[x]={program:Y,uniforms:{}}}),g.deleteShader(O);let de=!1,ge=!1,Me=()=>!E||Object.values(L).every(x=>g.getProgramParameter(x.program,E.COMPLETION_STATUS_KHR)),q=()=>Me()?(Object.values(L).forEach(x=>{g.getProgramParameter(x.program,g.LINK_STATUS)||(ge=!0);let C=g.getProgramParameter(x.program,g.ACTIVE_UNIFORMS);for(let I=0;I<C;I++){let Y=g.getActiveUniform(x.program,I);Y&&(x.uniforms[Y.name]=g.getUniformLocation(x.program,Y.name))}}),de=!0,!0):!1,le=g.createBuffer(),be=g.createVertexArray();g.bindVertexArray(be),g.bindBuffer(g.ARRAY_BUFFER,le),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW),g.enableVertexAttribArray(0),g.vertexAttribPointer(0,2,g.FLOAT,!1,0,0);let re=new Set,we=!1,ne=!1,Se=()=>{if(!g.isContextLost()){if(!de&&!Me()){requestAnimationFrame(Se);return}Object.values(L).forEach(x=>g.deleteProgram(x.program))}},ve=()=>{g.isContextLost()||(re.forEach(x=>{g.deleteFramebuffer(x.fbo),g.deleteTexture(x.texture)}),re.clear(),Se(),g.deleteBuffer(le),g.deleteVertexArray(be))};if(E||q(),ge){ve();return}let pe=x=>{let C=L[x];return g.useProgram(C.program),C.uniforms},Fe=x=>{x?(g.viewport(0,0,x.width,x.height),g.bindFramebuffer(g.FRAMEBUFFER,x.fbo)):(g.viewport(0,0,g.drawingBufferWidth,g.drawingBufferHeight),g.bindFramebuffer(g.FRAMEBUFFER,null)),g.drawArrays(g.TRIANGLE_STRIP,0,4)},G=(x,C,I,Y)=>{g.activeTexture(g.TEXTURE0);let ee=g.createTexture();g.bindTexture(g.TEXTURE_2D,ee),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,Y),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,Y),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texImage2D(g.TEXTURE_2D,0,I.internal,x,C,0,I.format,g.HALF_FLOAT,null);let Pe=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,Pe),g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ee,0),g.viewport(0,0,x,C),g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT);let Ae={texture:ee,fbo:Pe,width:x,height:C,texelX:1/x,texelY:1/C,attach:He=>(g.activeTexture(g.TEXTURE0+He),g.bindTexture(g.TEXTURE_2D,ee),He)};return re.add(Ae),Ae},$e=x=>{x&&(g.deleteFramebuffer(x.fbo),g.deleteTexture(x.texture),re.delete(x))},ke=(x,C,I,Y)=>{g.bindTexture(g.TEXTURE_2D,x.texture),g.texImage2D(g.TEXTURE_2D,0,Y.internal,C,I,0,Y.format,g.HALF_FLOAT,null),x.width=C,x.height=I,x.texelX=1/C,x.texelY=1/I},Be=(x,C,I,Y)=>{let ee={read:G(x,C,I,Y),write:G(x,C,I,Y),width:x,height:C,texelX:1/x,texelY:1/C,swap:()=>{let Pe=ee.read;ee.read=ee.write,ee.write=Pe}};return ee},Ee=(x,C,I,Y,ee,Pe)=>{if(Pe){let Ae=G(C,I,Y,ee),He=pe("copy");g.uniform1i(He.uTexture,x.read.attach(0)),Fe(Ae),$e(x.read),x.read=Ae}else ke(x.read,C,I,Y);ke(x.write,C,I,Y),x.width=C,x.height=I,x.texelX=1/C,x.texelY=1/I},Ne=x=>{let C=g.drawingBufferWidth,I=g.drawingBufferHeight,Y=Math.max(C,I)/Math.max(1,Math.min(C,I)),ee=Math.round(x),Pe=Math.round(x*Y);return C>I?{width:Pe,height:ee}:{width:ee,height:Pe}},Te=()=>{let x=Math.min(window.devicePixelRatio||1,2),C=Math.max(1,Math.floor(R.clientWidth*x)),I=Math.max(1,Math.floor(R.clientHeight*x));R.width===C&&R.height===I||(R.width=C,R.height=I)},P=()=>{let x=Hm[A.current.quality],C=Math.min(g.drawingBufferWidth,g.drawingBufferHeight);return{sim:Ne(x.sim),ink:Ne(Math.max(x.sim,Math.min(x.dye,C)))}};Te();let M=P(),X=Be(M.ink.width,M.ink.height,D,g.LINEAR),z=Be(M.sim.width,M.sim.height,oe,g.LINEAR),W=Be(M.sim.width,M.sim.height,me,g.NEAREST),Q=G(M.sim.width,M.sim.height,me,g.NEAREST),Re=G(M.sim.width,M.sim.height,me,g.NEAREST),ie=null,ce=[],Ie=()=>{$e(ie),ce.forEach($e),ie=null,ce=[]},J=()=>{if(ie)return ie;let x=Ne(Z1),C=G(x.width,x.height,D,g.LINEAR);for(let I=0;I<ZR;I++){let Y=x.width>>I+1,ee=x.height>>I+1;if(Y<2||ee<2)break;ce.push(G(Y,ee,D,g.LINEAR))}return ie=C,C},V=()=>{Te();let x=P();(X.width!==x.ink.width||X.height!==x.ink.height)&&Ee(X,x.ink.width,x.ink.height,D,g.LINEAR,!0),(z.width!==x.sim.width||z.height!==x.sim.height)&&(Ee(z,x.sim.width,x.sim.height,oe,g.LINEAR,!0),Ee(W,x.sim.width,x.sim.height,me,g.NEAREST,!1),ke(Q,x.sim.width,x.sim.height,me),ke(Re,x.sim.width,x.sim.height,me));let C=Ne(Z1);ie&&(ie.width!==C.width||ie.height!==C.height)&&Ie()},$=x=>{let C=R.width/R.height;return .2*A.current.size*x/100*(C>1?C:1)},ae=(x,C,I,Y,ee,Pe,Ae,He)=>{let We=pe("splat");g.uniform1i(We.uTarget,z.read.attach(0)),g.uniform1f(We.aspectRatio,R.width/R.height),g.uniform2f(We.pointA,x,C),g.uniform2f(We.pointB,I,Y),g.uniform3f(We.color,ee,Pe,0),g.uniform1f(We.radius,He),Fe(z.write),z.swap(),g.uniform1i(We.uTarget,X.read.attach(0)),g.uniform3f(We.color,Ae[0],Ae[1],Ae[2]),Fe(X.write),X.swap()},fe=(x,C)=>{let I=A.current,Y=((x+C/1e3*I.colorSpeed*.6)%1+1)%1;if(I.rainbow)return i3(Y,1,1);let ee=I.palette;if(ee.length===1)return ee[0];let Pe=Y*ee.length,Ae=ee[Math.floor(Pe)%ee.length],He=ee[(Math.floor(Pe)+1)%ee.length],We=Pe-Math.floor(Pe),Oe=We*We*(3-2*We);return[Ae[0]+(He[0]-Ae[0])*Oe,Ae[1]+(He[1]-Ae[1])*Oe,Ae[2]+(He[2]-Ae[2])*Oe]},Le=(x,C)=>x.map(I=>(A.current.light?1-I:I)*C),ue=(x,C,I)=>{let Y=A.current,ee=R.width/R.height,Pe=Math.hypot((x.x-x.px)*ee,x.y-x.py);if(Pe>.35){x.px=x.x,x.py=x.y;return}let Ae=x.x-x.px,He=x.y-x.py;ee<1?Ae*=ee:He/=ee;let We=$(1),Oe=1+Pe/(1.77*Math.sqrt(We)),je=6e3*Y.force/Math.sqrt(Oe),at=.15*Y.intensity*Math.min(C*60,1)/Math.sqrt(Oe),ht=Le(fe(x.offset,I),at);ae(x.px,x.py,x.x,x.y,Ae*je,He*je,ht,We),x.px=x.x,x.py=x.y},_e=(x,C,I)=>{let Y=A.current,ee=Math.random()*Math.PI*2,Pe=R.width/R.height,Ae=pe("burst");g.uniform1i(Ae.uTarget,z.read.attach(0)),g.uniform1f(Ae.aspectRatio,Pe),g.uniform2f(Ae.point,x,C),g.uniform1f(Ae.radius,$(3)),g.uniform1f(Ae.strength,1100*Y.force),g.uniform1f(Ae.seed,ee),Fe(z.write),z.swap();let He=Math.random(),We=1.6*Y.intensity,Oe=Le(fe(He,I),We),je=Le(fe(He+.3,I),We);Ae=pe("crown"),g.uniform1i(Ae.uTarget,X.read.attach(0)),g.uniform1f(Ae.aspectRatio,Pe),g.uniform2f(Ae.point,x,C),g.uniform1f(Ae.radius,$(1.6)),g.uniform3f(Ae.colorA,Oe[0],Oe[1],Oe[2]),g.uniform3f(Ae.colorB,je[0],je[1],je[2]),g.uniform1f(Ae.seed,ee),Fe(X.write),X.swap()},B=x=>{let C=A.current,I=Hm[C.quality].iterations;g.disable(g.BLEND);let Y=pe("curl");g.uniform2f(Y.texelSize,z.texelX,z.texelY),g.uniform1i(Y.uVelocity,z.read.attach(0)),Fe(Re),Y=pe("vorticity"),g.uniform2f(Y.texelSize,z.texelX,z.texelY),g.uniform1i(Y.uVelocity,z.read.attach(0)),g.uniform1i(Y.uCurl,Re.attach(1)),g.uniform1f(Y.curl,C.swirl),g.uniform1f(Y.dt,x),Fe(z.write),z.swap(),Y=pe("divergence"),g.uniform2f(Y.texelSize,z.texelX,z.texelY),g.uniform1i(Y.uVelocity,z.read.attach(0)),Fe(Q),Y=pe("clear"),g.uniform1i(Y.uTexture,W.read.attach(0)),g.uniform1f(Y.value,.1),Fe(W.write),W.swap(),Y=pe("pressure"),g.uniform2f(Y.texelSize,z.texelX,z.texelY),g.uniform1i(Y.uDivergence,Q.attach(0));for(let ee=0;ee<I;ee++)g.uniform1i(Y.uPressure,W.read.attach(1)),Fe(W.write),W.swap();Y=pe("gradient"),g.uniform2f(Y.texelSize,z.texelX,z.texelY),g.uniform1i(Y.uPressure,W.read.attach(0)),g.uniform1i(Y.uVelocity,z.read.attach(1)),Fe(z.write),z.swap(),Y=pe("advection"),g.uniform2f(Y.texelSize,z.texelX,z.texelY),g.uniform1i(Y.uVelocity,z.read.attach(0)),g.uniform1i(Y.uSource,z.read.attach(0)),g.uniform1f(Y.dt,x),g.uniform1f(Y.dissipation,2/C.momentum),Fe(z.write),z.swap(),g.uniform1i(Y.uVelocity,z.read.attach(0)),g.uniform1i(Y.uSource,X.read.attach(1)),g.uniform1f(Y.dissipation,3.5/C.trail),Fe(X.write),X.swap()},xe=x=>{let C=J();if(!ce.length)return;g.disable(g.BLEND);let I=pe("prefilter"),Y=Gm*KR+1e-4;g.uniform3f(I.curve,Gm-Y,Y*2,.25/Y),g.uniform1f(I.threshold,Gm),g.uniform1i(I.uTexture,X.read.attach(0)),Fe(C),I=pe("blur"),g.uniform1f(I.intensity,1);let ee=C;ce.forEach(Pe=>{g.uniform2f(I.texelSize,ee.texelX,ee.texelY),g.uniform1i(I.uTexture,ee.attach(0)),Fe(Pe),ee=Pe}),g.blendFunc(g.ONE,g.ONE),g.enable(g.BLEND);for(let Pe=ce.length-2;Pe>=0;Pe--){let Ae=ce[Pe];g.uniform2f(I.texelSize,ee.texelX,ee.texelY),g.uniform1i(I.uTexture,ee.attach(0)),Fe(Ae),ee=Ae}g.disable(g.BLEND),g.uniform1f(I.intensity,x),g.uniform2f(I.texelSize,ee.texelX,ee.texelY),g.uniform1i(I.uTexture,ee.attach(0)),Fe(C)},se=()=>{let x=A.current;x.glow>0&&xe(2*x.glow),g.disable(g.BLEND);let C=pe("display");g.uniform2f(C.texelSize,1/g.drawingBufferWidth,1/g.drawingBufferHeight),g.uniform1i(C.uTexture,X.read.attach(0)),g.uniform1i(C.uBloom,(ie??X.read).attach(1)),g.uniform1f(C.shading,x.shading),g.uniform1f(C.bloom,x.glow>0?1:0),g.uniform1f(C.light,x.light?1:0),Fe(null)},he=()=>{g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,g.drawingBufferWidth,g.drawingBufferHeight),g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT)},De=new Map,K=[],Ce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,ye={x:0,y:0,px:0,py:0,ready:!1,moved:!1,offset:Math.random()},ze=b.current&&!Ce?performance.now()+150:-1,Ge=0,qe=0,st=performance.now(),vt=x=>{if(ze<0)return;let C=(x-ze)/1100;if(C<0)return;let I=Math.min(C,1),Y=I*I*(3-2*I),ee=.2+.6*Y,Pe=.5+.12*Math.sin(Y*Math.PI*2);ye.ready?(ye.x=ee,ye.y=Pe,ye.moved=!0):(ye.x=ye.px=ee,ye.y=ye.py=Pe,ye.ready=!0),I>=1&&(ze=-1),st=x},xt=()=>{let x=performance.now();ze>=0&&(ze=x+150),qe=x,st=x,De.forEach(C=>{C.px=C.x,C.py=C.y,C.moved=!1})},it=x=>{if(Ge=0,we||ne)return;if(!de){if(g.isContextLost())return;if(!q()){xt(),Ge=requestAnimationFrame(it);return}if(ge){N();return}}let C=A.current,I=Wm((x-qe)/1e3,0,1/60);qe=x,V(),vt(x),ye.moved&&(ye.moved=!1,ue(ye,I,x)),De.forEach(ee=>{ee.moved&&(ee.moved=!1,ue(ee,I,x))}),K.splice(0).forEach(ee=>_e(ee.x,ee.y,x)),B(I),se();let Y=(2.2*C.trail+.4)*1e3;ze>=0||x-st<Y?Ge=requestAnimationFrame(it):he()},ct=()=>{st=performance.now(),!(Ge||we||ne)&&(qe=performance.now(),Ge=requestAnimationFrame(it))},Ht=(x,C)=>{let I=R.getBoundingClientRect();if(!I.width||!I.height)return null;let Y=(x-I.left)/I.width,ee=1-(C-I.top)/I.height;return A.current.contained&&(Y<0||Y>1||ee<0||ee>1)?null:{x:Y,y:ee}},kt=(x,C,I)=>{let Y=Ht(C,I),ee=De.get(x);if(!Y){ee&&(ee.ready=!1);return}if(ee||(ee={x:0,y:0,px:0,py:0,ready:!1,moved:!1,offset:Math.random()},De.set(x,ee)),!ee.ready){ee.x=ee.px=Y.x,ee.y=ee.py=Y.y,ee.ready=!0;return}ee.x=Y.x,ee.y=Y.y,ee.moved=!0,ct()},et=(x,C)=>{if(!A.current.clickSplash)return;let I=Ht(x,C);I&&(K.push(I),ct())},tt=x=>{x.pointerType!=="touch"&&kt(`p${x.pointerId}`,x.clientX,x.clientY)},ut=x=>{x.pointerType!=="touch"&&et(x.clientX,x.clientY)},Ze=x=>{Array.from(x.changedTouches).forEach(C=>{De.delete(`t${C.identifier}`),kt(`t${C.identifier}`,C.clientX,C.clientY),et(C.clientX,C.clientY)})},yt=x=>{Array.from(x.changedTouches).forEach(C=>kt(`t${C.identifier}`,C.clientX,C.clientY))},Ut=x=>{Array.from(x.changedTouches).forEach(C=>De.delete(`t${C.identifier}`))},Bt=()=>{De.forEach(x=>{x.ready=!1})},Tt=x=>{x.preventDefault(),ne=!0,cancelAnimationFrame(Ge),Ge=0},T=()=>F(x=>x+1);window.addEventListener("pointermove",tt,{passive:!0}),window.addEventListener("pointerdown",ut,{passive:!0}),window.addEventListener("touchstart",Ze,{passive:!0}),window.addEventListener("touchmove",yt,{passive:!0}),window.addEventListener("touchend",Ut,{passive:!0}),window.addEventListener("touchcancel",Ut,{passive:!0}),document.documentElement.addEventListener("pointerleave",Bt),R.addEventListener("webglcontextlost",Tt),R.addEventListener("webglcontextrestored",T);let N=()=>{we||(we=!0,cancelAnimationFrame(Ge),window.removeEventListener("pointermove",tt),window.removeEventListener("pointerdown",ut),window.removeEventListener("touchstart",Ze),window.removeEventListener("touchmove",yt),window.removeEventListener("touchend",Ut),window.removeEventListener("touchcancel",Ut),document.documentElement.removeEventListener("pointerleave",Bt),R.removeEventListener("webglcontextlost",Tt),R.removeEventListener("webglcontextrestored",T),ve())};return de&&V(),ze>=0&&ct(),()=>{N(),H.current=window.setTimeout(()=>{!R.isConnected&&!g.isContextLost()&&g.getExtension("WEBGL_lose_context")?.loseContext()},0)}},[U]),(0,Xm.jsx)("div",{ref:y,className:[JR,u].filter(Boolean).join(" "),style:{zIndex:m,..._},"data-contained":v?"":void 0,"aria-hidden":"true",children:(0,Xm.jsx)("canvas",{ref:w,className:jR})})}var K1=r3;function s3(t){let e={position:"absolute",inset:0,width:"100%",height:"100%"},[n,i]=(0,Zn.useState)(0),r=t.laserFor||7e3;return(0,Zn.useEffect)(()=>{let s=setTimeout(()=>i(1),2500),o=setTimeout(()=>i(2),r),a=setTimeout(()=>i(3),r+1600);return()=>{clearTimeout(s),clearTimeout(o),clearTimeout(a)}},[]),(0,Zn.createElement)("div",{style:{...e,...t.style||{}}},(0,Zn.createElement)("div",{style:e},(0,Zn.createElement)(km,{...t.hyper||{},boosting:n===0})),n<3?(0,j1.createPortal)((0,Zn.createElement)("div",{className:"kpdh-laser",style:{position:"fixed",inset:0,zIndex:9999,pointerEvents:"none",mixBlendMode:"screen",opacity:n>=2?0:1,transition:"opacity 1.5s ease"}},(0,Zn.createElement)(Vm,{...t.laser||{},style:{width:"100%",height:"100%"}})),document.body):null)}var Q1={GoldRush:s3,Hyperspeed:km,LaserFlow:Vm,LightRays:Dx,Lightning:Ox,DotGrid:Vx,PrismaticBurst:Kx,Threads:ty,DarkVeil:sy,Aurora:ly,GradientBlinds:fy,SplashCursor:K1},J1=new Map;function o3(t,e,n){let i=J1.get(t);i||(i=(0,qm.createRoot)(t),J1.set(t,i)),i.render((0,Zn.createElement)(Q1[e],{key:e,...n,style:{width:"100%",height:"100%"}}))}var rl=null;function a3(t,e,n){rl||(rl=(0,qm.createRoot)(t)),rl.render((0,Zn.createElement)(Q1[e],{key:e,...n,style:{width:"100%",height:"100%"}}))}function l3(){rl&&rl.render(null)}return o_(c3);})();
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

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
