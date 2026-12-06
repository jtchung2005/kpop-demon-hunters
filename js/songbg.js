var SongBG=(()=>{var Bd=Object.create;var ti=Object.defineProperty;var Vd=Object.getOwnPropertyDescriptor;var Xd=Object.getOwnPropertyNames;var Gd=Object.getPrototypeOf,Wd=Object.prototype.hasOwnProperty;var Pn=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Hd=(e,t)=>{for(var n in t)ti(e,n,{get:t[n],enumerable:!0})},ms=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Xd(t))!Wd.call(e,o)&&o!==n&&ti(e,o,{get:()=>t[o],enumerable:!(r=Vd(t,o))||r.enumerable});return e};var We=(e,t,n)=>(n=e!=null?Bd(Gd(e)):{},ms(t||!e||!e.__esModule?ti(n,"default",{value:e,enumerable:!0}):n,e)),jd=e=>ms(ti({},"__esModule",{value:!0}),e);var Ps=Pn(De=>{"use strict";var ro=Symbol.for("react.element"),Yd=Symbol.for("react.portal"),$d=Symbol.for("react.fragment"),qd=Symbol.for("react.strict_mode"),Qd=Symbol.for("react.profiler"),Kd=Symbol.for("react.provider"),Zd=Symbol.for("react.context"),Jd=Symbol.for("react.forward_ref"),em=Symbol.for("react.suspense"),tm=Symbol.for("react.memo"),nm=Symbol.for("react.lazy"),ps=Symbol.iterator;function rm(e){return e===null||typeof e!="object"?null:(e=ps&&e[ps]||e["@@iterator"],typeof e=="function"?e:null)}var gs={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ys=Object.assign,xs={};function br(e,t,n){this.props=e,this.context=t,this.refs=xs,this.updater=n||gs}br.prototype.isReactComponent={};br.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};br.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ws(){}ws.prototype=br.prototype;function kl(e,t,n){this.props=e,this.context=t,this.refs=xs,this.updater=n||gs}var Cl=kl.prototype=new ws;Cl.constructor=kl;ys(Cl,br.prototype);Cl.isPureReactComponent=!0;var hs=Array.isArray,Es=Object.prototype.hasOwnProperty,Ll={current:null},Ss={key:!0,ref:!0,__self:!0,__source:!0};function Rs(e,t,n){var r,o={},i=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(i=""+t.key),t)Es.call(t,r)&&!Ss.hasOwnProperty(r)&&(o[r]=t[r]);var a=arguments.length-2;if(a===1)o.children=n;else if(1<a){for(var s=Array(a),h=0;h<a;h++)s[h]=arguments[h+2];o.children=s}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)o[r]===void 0&&(o[r]=a[r]);return{$$typeof:ro,type:e,key:i,ref:l,props:o,_owner:Ll.current}}function om(e,t){return{$$typeof:ro,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function _l(e){return typeof e=="object"&&e!==null&&e.$$typeof===ro}function im(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var vs=/\/+/g;function bl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?im(""+e.key):t.toString(36)}function ri(e,t,n,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case ro:case Yd:l=!0}}if(l)return l=e,o=o(l),e=r===""?"."+bl(l,0):r,hs(o)?(n="",e!=null&&(n=e.replace(vs,"$&/")+"/"),ri(o,t,n,"",function(h){return h})):o!=null&&(_l(o)&&(o=om(o,n+(!o.key||l&&l.key===o.key?"":(""+o.key).replace(vs,"$&/")+"/")+e)),t.push(o)),1;if(l=0,r=r===""?".":r+":",hs(e))for(var a=0;a<e.length;a++){i=e[a];var s=r+bl(i,a);l+=ri(i,t,n,s,o)}else if(s=rm(e),typeof s=="function")for(e=s.call(e),a=0;!(i=e.next()).done;)i=i.value,s=r+bl(i,a++),l+=ri(i,t,n,s,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function ni(e,t,n){if(e==null)return e;var r=[],o=0;return ri(e,r,"","",function(i){return t.call(n,i,o++)}),r}function lm(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Lt={current:null},oi={transition:null},um={ReactCurrentDispatcher:Lt,ReactCurrentBatchConfig:oi,ReactCurrentOwner:Ll};function Ts(){throw Error("act(...) is not supported in production builds of React.")}De.Children={map:ni,forEach:function(e,t,n){ni(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ni(e,function(){t++}),t},toArray:function(e){return ni(e,function(t){return t})||[]},only:function(e){if(!_l(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};De.Component=br;De.Fragment=$d;De.Profiler=Qd;De.PureComponent=kl;De.StrictMode=qd;De.Suspense=em;De.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=um;De.act=Ts;De.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ys({},e.props),o=e.key,i=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,l=Ll.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(s in t)Es.call(t,s)&&!Ss.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&a!==void 0?a[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){a=Array(s);for(var h=0;h<s;h++)a[h]=arguments[h+2];r.children=a}return{$$typeof:ro,type:e.type,key:o,ref:i,props:r,_owner:l}};De.createContext=function(e){return e={$$typeof:Zd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Kd,_context:e},e.Consumer=e};De.createElement=Rs;De.createFactory=function(e){var t=Rs.bind(null,e);return t.type=e,t};De.createRef=function(){return{current:null}};De.forwardRef=function(e){return{$$typeof:Jd,render:e}};De.isValidElement=_l;De.lazy=function(e){return{$$typeof:nm,_payload:{_status:-1,_result:e},_init:lm}};De.memo=function(e,t){return{$$typeof:tm,type:e,compare:t===void 0?null:t}};De.startTransition=function(e){var t=oi.transition;oi.transition={};try{e()}finally{oi.transition=t}};De.unstable_act=Ts;De.useCallback=function(e,t){return Lt.current.useCallback(e,t)};De.useContext=function(e){return Lt.current.useContext(e)};De.useDebugValue=function(){};De.useDeferredValue=function(e){return Lt.current.useDeferredValue(e)};De.useEffect=function(e,t){return Lt.current.useEffect(e,t)};De.useId=function(){return Lt.current.useId()};De.useImperativeHandle=function(e,t,n){return Lt.current.useImperativeHandle(e,t,n)};De.useInsertionEffect=function(e,t){return Lt.current.useInsertionEffect(e,t)};De.useLayoutEffect=function(e,t){return Lt.current.useLayoutEffect(e,t)};De.useMemo=function(e,t){return Lt.current.useMemo(e,t)};De.useReducer=function(e,t,n){return Lt.current.useReducer(e,t,n)};De.useRef=function(e){return Lt.current.useRef(e)};De.useState=function(e){return Lt.current.useState(e)};De.useSyncExternalStore=function(e,t,n){return Lt.current.useSyncExternalStore(e,t,n)};De.useTransition=function(){return Lt.current.useTransition()};De.version="18.3.1"});var Xt=Pn((P1,Ms)=>{"use strict";Ms.exports=Ps()});var Is=Pn(Qe=>{"use strict";function Nl(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,o=e[r];if(0<ii(o,t))e[r]=t,e[n]=o,n=r;else break e}}function ln(e){return e.length===0?null:e[0]}function ui(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,o=e.length,i=o>>>1;r<i;){var l=2*(r+1)-1,a=e[l],s=l+1,h=e[s];if(0>ii(a,n))s<o&&0>ii(h,a)?(e[r]=h,e[s]=n,r=s):(e[r]=a,e[l]=n,r=l);else if(s<o&&0>ii(h,n))e[r]=h,e[s]=n,r=s;else break e}}return t}function ii(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(bs=performance,Qe.unstable_now=function(){return bs.now()}):(Al=Date,ks=Al.now(),Qe.unstable_now=function(){return Al.now()-ks});var bs,Al,ks,hn=[],zn=[],am=1,Qt=null,Tt=3,ai=!1,fr=!1,io=!1,_s=typeof setTimeout=="function"?setTimeout:null,As=typeof clearTimeout=="function"?clearTimeout:null,Cs=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Il(e){for(var t=ln(zn);t!==null;){if(t.callback===null)ui(zn);else if(t.startTime<=e)ui(zn),t.sortIndex=t.expirationTime,Nl(hn,t);else break;t=ln(zn)}}function zl(e){if(io=!1,Il(e),!fr)if(ln(hn)!==null)fr=!0,Ul(Ol);else{var t=ln(zn);t!==null&&Bl(zl,t.startTime-e)}}function Ol(e,t){fr=!1,io&&(io=!1,As(lo),lo=-1),ai=!0;var n=Tt;try{for(Il(t),Qt=ln(hn);Qt!==null&&(!(Qt.expirationTime>t)||e&&!Ns());){var r=Qt.callback;if(typeof r=="function"){Qt.callback=null,Tt=Qt.priorityLevel;var o=r(Qt.expirationTime<=t);t=Qe.unstable_now(),typeof o=="function"?Qt.callback=o:Qt===ln(hn)&&ui(hn),Il(t)}else ui(hn);Qt=ln(hn)}if(Qt!==null)var i=!0;else{var l=ln(zn);l!==null&&Bl(zl,l.startTime-t),i=!1}return i}finally{Qt=null,Tt=n,ai=!1}}var si=!1,li=null,lo=-1,Fs=5,Ds=-1;function Ns(){return!(Qe.unstable_now()-Ds<Fs)}function Fl(){if(li!==null){var e=Qe.unstable_now();Ds=e;var t=!0;try{t=li(!0,e)}finally{t?oo():(si=!1,li=null)}}else si=!1}var oo;typeof Cs=="function"?oo=function(){Cs(Fl)}:typeof MessageChannel<"u"?(Dl=new MessageChannel,Ls=Dl.port2,Dl.port1.onmessage=Fl,oo=function(){Ls.postMessage(null)}):oo=function(){_s(Fl,0)};var Dl,Ls;function Ul(e){li=e,si||(si=!0,oo())}function Bl(e,t){lo=_s(function(){e(Qe.unstable_now())},t)}Qe.unstable_IdlePriority=5;Qe.unstable_ImmediatePriority=1;Qe.unstable_LowPriority=4;Qe.unstable_NormalPriority=3;Qe.unstable_Profiling=null;Qe.unstable_UserBlockingPriority=2;Qe.unstable_cancelCallback=function(e){e.callback=null};Qe.unstable_continueExecution=function(){fr||ai||(fr=!0,Ul(Ol))};Qe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Fs=0<e?Math.floor(1e3/e):5};Qe.unstable_getCurrentPriorityLevel=function(){return Tt};Qe.unstable_getFirstCallbackNode=function(){return ln(hn)};Qe.unstable_next=function(e){switch(Tt){case 1:case 2:case 3:var t=3;break;default:t=Tt}var n=Tt;Tt=t;try{return e()}finally{Tt=n}};Qe.unstable_pauseExecution=function(){};Qe.unstable_requestPaint=function(){};Qe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Tt;Tt=e;try{return t()}finally{Tt=n}};Qe.unstable_scheduleCallback=function(e,t,n){var r=Qe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:am++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>r?(e.sortIndex=n,Nl(zn,e),ln(hn)===null&&e===ln(zn)&&(io?(As(lo),lo=-1):io=!0,Bl(zl,n-r))):(e.sortIndex=o,Nl(hn,e),fr||ai||(fr=!0,Ul(Ol))),e};Qe.unstable_shouldYield=Ns;Qe.unstable_wrapCallback=function(e){var t=Tt;return function(){var n=Tt;Tt=t;try{return e.apply(this,arguments)}finally{Tt=n}}}});var Os=Pn((b1,zs)=>{"use strict";zs.exports=Is()});var G0=Pn($t=>{"use strict";var sm=Xt(),jt=Os();function z(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Hc=new Set,Co={};function Tr(e,t){$r(e,t),$r(e+"Capture",t)}function $r(e,t){for(Co[e]=t,e=0;e<t.length;e++)Hc.add(t[e])}var _n=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),su=Object.prototype.hasOwnProperty,cm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Us={},Bs={};function fm(e){return su.call(Bs,e)?!0:su.call(Us,e)?!1:cm.test(e)?Bs[e]=!0:(Us[e]=!0,!1)}function dm(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function mm(e,t,n,r){if(t===null||typeof t>"u"||dm(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ft(e,t,n,r,o,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var St={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){St[e]=new Ft(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];St[t]=new Ft(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){St[e]=new Ft(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){St[e]=new Ft(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){St[e]=new Ft(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){St[e]=new Ft(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){St[e]=new Ft(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){St[e]=new Ft(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){St[e]=new Ft(e,5,!1,e.toLowerCase(),null,!1,!1)});var ta=/[\-:]([a-z])/g;function na(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ta,na);St[t]=new Ft(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ta,na);St[t]=new Ft(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ta,na);St[t]=new Ft(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){St[e]=new Ft(e,1,!1,e.toLowerCase(),null,!1,!1)});St.xlinkHref=new Ft("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){St[e]=new Ft(e,1,!1,e.toLowerCase(),null,!0,!0)});function ra(e,t,n,r){var o=St.hasOwnProperty(t)?St[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(mm(t,n,o,r)&&(n=null),r||o===null?fm(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Nn=sm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ci=Symbol.for("react.element"),Lr=Symbol.for("react.portal"),_r=Symbol.for("react.fragment"),oa=Symbol.for("react.strict_mode"),cu=Symbol.for("react.profiler"),jc=Symbol.for("react.provider"),Yc=Symbol.for("react.context"),ia=Symbol.for("react.forward_ref"),fu=Symbol.for("react.suspense"),du=Symbol.for("react.suspense_list"),la=Symbol.for("react.memo"),Un=Symbol.for("react.lazy"),$c=Symbol.for("react.offscreen"),Vs=Symbol.iterator;function uo(e){return e===null||typeof e!="object"?null:(e=Vs&&e[Vs]||e["@@iterator"],typeof e=="function"?e:null)}var ot=Object.assign,Vl;function vo(e){if(Vl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Vl=t&&t[1]||""}return`
`+Vl+e}var Xl=!1;function Gl(e,t){if(!e||Xl)return"";Xl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(h){var r=h}Reflect.construct(e,[],t)}else{try{t.call()}catch(h){r=h}e.call(t.prototype)}else{try{throw Error()}catch(h){r=h}e()}}catch(h){if(h&&r&&typeof h.stack=="string"){for(var o=h.stack.split(`
`),i=r.stack.split(`
`),l=o.length-1,a=i.length-1;1<=l&&0<=a&&o[l]!==i[a];)a--;for(;1<=l&&0<=a;l--,a--)if(o[l]!==i[a]){if(l!==1||a!==1)do if(l--,a--,0>a||o[l]!==i[a]){var s=`
`+o[l].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=l&&0<=a);break}}}finally{Xl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?vo(e):""}function pm(e){switch(e.tag){case 5:return vo(e.type);case 16:return vo("Lazy");case 13:return vo("Suspense");case 19:return vo("SuspenseList");case 0:case 2:case 15:return e=Gl(e.type,!1),e;case 11:return e=Gl(e.type.render,!1),e;case 1:return e=Gl(e.type,!0),e;default:return""}}function mu(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case _r:return"Fragment";case Lr:return"Portal";case cu:return"Profiler";case oa:return"StrictMode";case fu:return"Suspense";case du:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Yc:return(e.displayName||"Context")+".Consumer";case jc:return(e._context.displayName||"Context")+".Provider";case ia:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case la:return t=e.displayName||null,t!==null?t:mu(e.type)||"Memo";case Un:t=e._payload,e=e._init;try{return mu(e(t))}catch{}}return null}function hm(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return mu(t);case 8:return t===oa?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Jn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function qc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function vm(e){var t=qc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(l){r=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fi(e){e._valueTracker||(e._valueTracker=vm(e))}function Qc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=qc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ui(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function pu(e,t){var n=t.checked;return ot({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Xs(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Jn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Kc(e,t){t=t.checked,t!=null&&ra(e,"checked",t,!1)}function hu(e,t){Kc(e,t);var n=Jn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?vu(e,t.type,n):t.hasOwnProperty("defaultValue")&&vu(e,t.type,Jn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Gs(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function vu(e,t,n){(t!=="number"||Ui(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var go=Array.isArray;function Xr(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Jn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function gu(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(z(91));return ot({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ws(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(z(92));if(go(n)){if(1<n.length)throw Error(z(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Jn(n)}}function Zc(e,t){var n=Jn(t.value),r=Jn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Hs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Jc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function yu(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Jc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var di,ef=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(di=di||document.createElement("div"),di.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=di.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Lo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var wo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gm=["Webkit","ms","Moz","O"];Object.keys(wo).forEach(function(e){gm.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),wo[t]=wo[e]})});function tf(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||wo.hasOwnProperty(e)&&wo[e]?(""+t).trim():t+"px"}function nf(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=tf(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var ym=ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xu(e,t){if(t){if(ym[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(z(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(z(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(z(61))}if(t.style!=null&&typeof t.style!="object")throw Error(z(62))}}function wu(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Eu=null;function ua(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Su=null,Gr=null,Wr=null;function js(e){if(e=$o(e)){if(typeof Su!="function")throw Error(z(280));var t=e.stateNode;t&&(t=ml(t),Su(e.stateNode,e.type,t))}}function rf(e){Gr?Wr?Wr.push(e):Wr=[e]:Gr=e}function of(){if(Gr){var e=Gr,t=Wr;if(Wr=Gr=null,js(e),t)for(e=0;e<t.length;e++)js(t[e])}}function lf(e,t){return e(t)}function uf(){}var Wl=!1;function af(e,t,n){if(Wl)return e(t,n);Wl=!0;try{return lf(e,t,n)}finally{Wl=!1,(Gr!==null||Wr!==null)&&(uf(),of())}}function _o(e,t){var n=e.stateNode;if(n===null)return null;var r=ml(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var Ru=!1;if(_n)try{kr={},Object.defineProperty(kr,"passive",{get:function(){Ru=!0}}),window.addEventListener("test",kr,kr),window.removeEventListener("test",kr,kr)}catch{Ru=!1}var kr;function xm(e,t,n,r,o,i,l,a,s){var h=Array.prototype.slice.call(arguments,3);try{t.apply(n,h)}catch(P){this.onError(P)}}var Eo=!1,Bi=null,Vi=!1,Tu=null,wm={onError:function(e){Eo=!0,Bi=e}};function Em(e,t,n,r,o,i,l,a,s){Eo=!1,Bi=null,xm.apply(wm,arguments)}function Sm(e,t,n,r,o,i,l,a,s){if(Em.apply(this,arguments),Eo){if(Eo){var h=Bi;Eo=!1,Bi=null}else throw Error(z(198));Vi||(Vi=!0,Tu=h)}}function Pr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function sf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ys(e){if(Pr(e)!==e)throw Error(z(188))}function Rm(e){var t=e.alternate;if(!t){if(t=Pr(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return Ys(o),e;if(i===r)return Ys(o),t;i=i.sibling}throw Error(z(188))}if(n.return!==r.return)n=o,r=i;else{for(var l=!1,a=o.child;a;){if(a===n){l=!0,n=o,r=i;break}if(a===r){l=!0,r=o,n=i;break}a=a.sibling}if(!l){for(a=i.child;a;){if(a===n){l=!0,n=i,r=o;break}if(a===r){l=!0,r=i,n=o;break}a=a.sibling}if(!l)throw Error(z(189))}}if(n.alternate!==r)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function cf(e){return e=Rm(e),e!==null?ff(e):null}function ff(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ff(e);if(t!==null)return t;e=e.sibling}return null}var df=jt.unstable_scheduleCallback,$s=jt.unstable_cancelCallback,Tm=jt.unstable_shouldYield,Pm=jt.unstable_requestPaint,ct=jt.unstable_now,Mm=jt.unstable_getCurrentPriorityLevel,aa=jt.unstable_ImmediatePriority,mf=jt.unstable_UserBlockingPriority,Xi=jt.unstable_NormalPriority,bm=jt.unstable_LowPriority,pf=jt.unstable_IdlePriority,sl=null,xn=null;function km(e){if(xn&&typeof xn.onCommitFiberRoot=="function")try{xn.onCommitFiberRoot(sl,e,void 0,(e.current.flags&128)===128)}catch{}}var fn=Math.clz32?Math.clz32:_m,Cm=Math.log,Lm=Math.LN2;function _m(e){return e>>>=0,e===0?32:31-(Cm(e)/Lm|0)|0}var mi=64,pi=4194304;function yo(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Gi(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,l=n&268435455;if(l!==0){var a=l&~o;a!==0?r=yo(a):(i&=l,i!==0&&(r=yo(i)))}else l=n&~o,l!==0?r=yo(l):i!==0&&(r=yo(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-fn(t),o=1<<n,r|=e[n],t&=~o;return r}function Am(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fm(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-fn(i),a=1<<l,s=o[l];s===-1?((a&n)===0||(a&r)!==0)&&(o[l]=Am(a,t)):s<=t&&(e.expiredLanes|=a),i&=~a}}function Pu(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function hf(){var e=mi;return mi<<=1,(mi&4194240)===0&&(mi=64),e}function Hl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function jo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-fn(t),e[t]=n}function Dm(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-fn(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function sa(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-fn(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var He=0;function vf(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var gf,ca,yf,xf,wf,Mu=!1,hi=[],Hn=null,jn=null,Yn=null,Ao=new Map,Fo=new Map,Vn=[],Nm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qs(e,t){switch(e){case"focusin":case"focusout":Hn=null;break;case"dragenter":case"dragleave":jn=null;break;case"mouseover":case"mouseout":Yn=null;break;case"pointerover":case"pointerout":Ao.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fo.delete(t.pointerId)}}function ao(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=$o(t),t!==null&&ca(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Im(e,t,n,r,o){switch(t){case"focusin":return Hn=ao(Hn,e,t,n,r,o),!0;case"dragenter":return jn=ao(jn,e,t,n,r,o),!0;case"mouseover":return Yn=ao(Yn,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return Ao.set(i,ao(Ao.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,Fo.set(i,ao(Fo.get(i)||null,e,t,n,r,o)),!0}return!1}function Ef(e){var t=pr(e.target);if(t!==null){var n=Pr(t);if(n!==null){if(t=n.tag,t===13){if(t=sf(n),t!==null){e.blockedOn=t,wf(e.priority,function(){yf(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ci(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bu(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Eu=r,n.target.dispatchEvent(r),Eu=null}else return t=$o(n),t!==null&&ca(t),e.blockedOn=n,!1;t.shift()}return!0}function Qs(e,t,n){Ci(e)&&n.delete(t)}function zm(){Mu=!1,Hn!==null&&Ci(Hn)&&(Hn=null),jn!==null&&Ci(jn)&&(jn=null),Yn!==null&&Ci(Yn)&&(Yn=null),Ao.forEach(Qs),Fo.forEach(Qs)}function so(e,t){e.blockedOn===t&&(e.blockedOn=null,Mu||(Mu=!0,jt.unstable_scheduleCallback(jt.unstable_NormalPriority,zm)))}function Do(e){function t(o){return so(o,e)}if(0<hi.length){so(hi[0],e);for(var n=1;n<hi.length;n++){var r=hi[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Hn!==null&&so(Hn,e),jn!==null&&so(jn,e),Yn!==null&&so(Yn,e),Ao.forEach(t),Fo.forEach(t),n=0;n<Vn.length;n++)r=Vn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Vn.length&&(n=Vn[0],n.blockedOn===null);)Ef(n),n.blockedOn===null&&Vn.shift()}var Hr=Nn.ReactCurrentBatchConfig,Wi=!0;function Om(e,t,n,r){var o=He,i=Hr.transition;Hr.transition=null;try{He=1,fa(e,t,n,r)}finally{He=o,Hr.transition=i}}function Um(e,t,n,r){var o=He,i=Hr.transition;Hr.transition=null;try{He=4,fa(e,t,n,r)}finally{He=o,Hr.transition=i}}function fa(e,t,n,r){if(Wi){var o=bu(e,t,n,r);if(o===null)Zl(e,t,r,Hi,n),qs(e,r);else if(Im(o,e,t,n,r))r.stopPropagation();else if(qs(e,r),t&4&&-1<Nm.indexOf(e)){for(;o!==null;){var i=$o(o);if(i!==null&&gf(i),i=bu(e,t,n,r),i===null&&Zl(e,t,r,Hi,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else Zl(e,t,r,null,n)}}var Hi=null;function bu(e,t,n,r){if(Hi=null,e=ua(r),e=pr(e),e!==null)if(t=Pr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=sf(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hi=e,null}function Sf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Mm()){case aa:return 1;case mf:return 4;case Xi:case bm:return 16;case pf:return 536870912;default:return 16}default:return 16}}var Gn=null,da=null,Li=null;function Rf(){if(Li)return Li;var e,t=da,n=t.length,r,o="value"in Gn?Gn.value:Gn.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===o[i-r];r++);return Li=o.slice(e,1<r?1-r:void 0)}function _i(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vi(){return!0}function Ks(){return!1}function Yt(e){function t(n,r,o,i,l){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?vi:Ks,this.isPropagationStopped=Ks,this}return ot(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=vi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=vi)},persist:function(){},isPersistent:vi}),t}var to={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ma=Yt(to),Yo=ot({},to,{view:0,detail:0}),Bm=Yt(Yo),jl,Yl,co,cl=ot({},Yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==co&&(co&&e.type==="mousemove"?(jl=e.screenX-co.screenX,Yl=e.screenY-co.screenY):Yl=jl=0,co=e),jl)},movementY:function(e){return"movementY"in e?e.movementY:Yl}}),Zs=Yt(cl),Vm=ot({},cl,{dataTransfer:0}),Xm=Yt(Vm),Gm=ot({},Yo,{relatedTarget:0}),$l=Yt(Gm),Wm=ot({},to,{animationName:0,elapsedTime:0,pseudoElement:0}),Hm=Yt(Wm),jm=ot({},to,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ym=Yt(jm),$m=ot({},to,{data:0}),Js=Yt($m),qm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Km={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Km[e])?!!t[e]:!1}function pa(){return Zm}var Jm=ot({},Yo,{key:function(e){if(e.key){var t=qm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_i(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Qm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pa,charCode:function(e){return e.type==="keypress"?_i(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_i(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ep=Yt(Jm),tp=ot({},cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ec=Yt(tp),np=ot({},Yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pa}),rp=Yt(np),op=ot({},to,{propertyName:0,elapsedTime:0,pseudoElement:0}),ip=Yt(op),lp=ot({},cl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),up=Yt(lp),ap=[9,13,27,32],ha=_n&&"CompositionEvent"in window,So=null;_n&&"documentMode"in document&&(So=document.documentMode);var sp=_n&&"TextEvent"in window&&!So,Tf=_n&&(!ha||So&&8<So&&11>=So),tc=" ",nc=!1;function Pf(e,t){switch(e){case"keyup":return ap.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ar=!1;function cp(e,t){switch(e){case"compositionend":return Mf(t);case"keypress":return t.which!==32?null:(nc=!0,tc);case"textInput":return e=t.data,e===tc&&nc?null:e;default:return null}}function fp(e,t){if(Ar)return e==="compositionend"||!ha&&Pf(e,t)?(e=Rf(),Li=da=Gn=null,Ar=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Tf&&t.locale!=="ko"?null:t.data;default:return null}}var dp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!dp[e.type]:t==="textarea"}function bf(e,t,n,r){rf(r),t=ji(t,"onChange"),0<t.length&&(n=new ma("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Ro=null,No=null;function mp(e){Of(e,0)}function fl(e){var t=Nr(e);if(Qc(t))return e}function pp(e,t){if(e==="change")return t}var kf=!1;_n&&(_n?(yi="oninput"in document,yi||(ql=document.createElement("div"),ql.setAttribute("oninput","return;"),yi=typeof ql.oninput=="function"),gi=yi):gi=!1,kf=gi&&(!document.documentMode||9<document.documentMode));var gi,yi,ql;function oc(){Ro&&(Ro.detachEvent("onpropertychange",Cf),No=Ro=null)}function Cf(e){if(e.propertyName==="value"&&fl(No)){var t=[];bf(t,No,e,ua(e)),af(mp,t)}}function hp(e,t,n){e==="focusin"?(oc(),Ro=t,No=n,Ro.attachEvent("onpropertychange",Cf)):e==="focusout"&&oc()}function vp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fl(No)}function gp(e,t){if(e==="click")return fl(t)}function yp(e,t){if(e==="input"||e==="change")return fl(t)}function xp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mn=typeof Object.is=="function"?Object.is:xp;function Io(e,t){if(mn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!su.call(t,o)||!mn(e[o],t[o]))return!1}return!0}function ic(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lc(e,t){var n=ic(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ic(n)}}function Lf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Lf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function _f(){for(var e=window,t=Ui();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ui(e.document)}return t}function va(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function wp(e){var t=_f(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Lf(n.ownerDocument.documentElement,n)){if(r!==null&&va(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=lc(n,i);var l=lc(n,r);o&&l&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ep=_n&&"documentMode"in document&&11>=document.documentMode,Fr=null,ku=null,To=null,Cu=!1;function uc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Cu||Fr==null||Fr!==Ui(r)||(r=Fr,"selectionStart"in r&&va(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),To&&Io(To,r)||(To=r,r=ji(ku,"onSelect"),0<r.length&&(t=new ma("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Fr)))}function xi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Dr={animationend:xi("Animation","AnimationEnd"),animationiteration:xi("Animation","AnimationIteration"),animationstart:xi("Animation","AnimationStart"),transitionend:xi("Transition","TransitionEnd")},Ql={},Af={};_n&&(Af=document.createElement("div").style,"AnimationEvent"in window||(delete Dr.animationend.animation,delete Dr.animationiteration.animation,delete Dr.animationstart.animation),"TransitionEvent"in window||delete Dr.transitionend.transition);function dl(e){if(Ql[e])return Ql[e];if(!Dr[e])return e;var t=Dr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Af)return Ql[e]=t[n];return e}var Ff=dl("animationend"),Df=dl("animationiteration"),Nf=dl("animationstart"),If=dl("transitionend"),zf=new Map,ac="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tr(e,t){zf.set(e,t),Tr(t,[e])}for(wi=0;wi<ac.length;wi++)Ei=ac[wi],sc=Ei.toLowerCase(),cc=Ei[0].toUpperCase()+Ei.slice(1),tr(sc,"on"+cc);var Ei,sc,cc,wi;tr(Ff,"onAnimationEnd");tr(Df,"onAnimationIteration");tr(Nf,"onAnimationStart");tr("dblclick","onDoubleClick");tr("focusin","onFocus");tr("focusout","onBlur");tr(If,"onTransitionEnd");$r("onMouseEnter",["mouseout","mouseover"]);$r("onMouseLeave",["mouseout","mouseover"]);$r("onPointerEnter",["pointerout","pointerover"]);$r("onPointerLeave",["pointerout","pointerover"]);Tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sp=new Set("cancel close invalid load scroll toggle".split(" ").concat(xo));function fc(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Sm(r,t,void 0,e),e.currentTarget=null}function Of(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var l=r.length-1;0<=l;l--){var a=r[l],s=a.instance,h=a.currentTarget;if(a=a.listener,s!==i&&o.isPropagationStopped())break e;fc(o,a,h),i=s}else for(l=0;l<r.length;l++){if(a=r[l],s=a.instance,h=a.currentTarget,a=a.listener,s!==i&&o.isPropagationStopped())break e;fc(o,a,h),i=s}}}if(Vi)throw e=Tu,Vi=!1,Tu=null,e}function Ze(e,t){var n=t[Du];n===void 0&&(n=t[Du]=new Set);var r=e+"__bubble";n.has(r)||(Uf(t,e,2,!1),n.add(r))}function Kl(e,t,n){var r=0;t&&(r|=4),Uf(n,e,r,t)}var Si="_reactListening"+Math.random().toString(36).slice(2);function zo(e){if(!e[Si]){e[Si]=!0,Hc.forEach(function(n){n!=="selectionchange"&&(Sp.has(n)||Kl(n,!1,e),Kl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Si]||(t[Si]=!0,Kl("selectionchange",!1,t))}}function Uf(e,t,n,r){switch(Sf(t)){case 1:var o=Om;break;case 4:o=Um;break;default:o=fa}n=o.bind(null,t,n,e),o=void 0,!Ru||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Zl(e,t,n,r,o){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var a=r.stateNode.containerInfo;if(a===o||a.nodeType===8&&a.parentNode===o)break;if(l===4)for(l=r.return;l!==null;){var s=l.tag;if((s===3||s===4)&&(s=l.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;l=l.return}for(;a!==null;){if(l=pr(a),l===null)return;if(s=l.tag,s===5||s===6){r=i=l;continue e}a=a.parentNode}}r=r.return}af(function(){var h=i,P=ua(n),b=[];e:{var T=zf.get(e);if(T!==void 0){var U=ma,V=e;switch(e){case"keypress":if(_i(n)===0)break e;case"keydown":case"keyup":U=ep;break;case"focusin":V="focus",U=$l;break;case"focusout":V="blur",U=$l;break;case"beforeblur":case"afterblur":U=$l;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":U=Zs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":U=Xm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":U=rp;break;case Ff:case Df:case Nf:U=Hm;break;case If:U=ip;break;case"scroll":U=Bm;break;case"wheel":U=up;break;case"copy":case"cut":case"paste":U=Ym;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":U=ec}var W=(t&4)!==0,Ce=!W&&e==="scroll",p=W?T!==null?T+"Capture":null:T;W=[];for(var d=h,v;d!==null;){v=d;var k=v.stateNode;if(v.tag===5&&k!==null&&(v=k,p!==null&&(k=_o(d,p),k!=null&&W.push(Oo(d,k,v)))),Ce)break;d=d.return}0<W.length&&(T=new U(T,V,null,n,P),b.push({event:T,listeners:W}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",U=e==="mouseout"||e==="pointerout",T&&n!==Eu&&(V=n.relatedTarget||n.fromElement)&&(pr(V)||V[An]))break e;if((U||T)&&(T=P.window===P?P:(T=P.ownerDocument)?T.defaultView||T.parentWindow:window,U?(V=n.relatedTarget||n.toElement,U=h,V=V?pr(V):null,V!==null&&(Ce=Pr(V),V!==Ce||V.tag!==5&&V.tag!==6)&&(V=null)):(U=null,V=h),U!==V)){if(W=Zs,k="onMouseLeave",p="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(W=ec,k="onPointerLeave",p="onPointerEnter",d="pointer"),Ce=U==null?T:Nr(U),v=V==null?T:Nr(V),T=new W(k,d+"leave",U,n,P),T.target=Ce,T.relatedTarget=v,k=null,pr(P)===h&&(W=new W(p,d+"enter",V,n,P),W.target=v,W.relatedTarget=Ce,k=W),Ce=k,U&&V)t:{for(W=U,p=V,d=0,v=W;v;v=Cr(v))d++;for(v=0,k=p;k;k=Cr(k))v++;for(;0<d-v;)W=Cr(W),d--;for(;0<v-d;)p=Cr(p),v--;for(;d--;){if(W===p||p!==null&&W===p.alternate)break t;W=Cr(W),p=Cr(p)}W=null}else W=null;U!==null&&dc(b,T,U,W,!1),V!==null&&Ce!==null&&dc(b,Ce,V,W,!0)}}e:{if(T=h?Nr(h):window,U=T.nodeName&&T.nodeName.toLowerCase(),U==="select"||U==="input"&&T.type==="file")var G=pp;else if(rc(T))if(kf)G=yp;else{G=vp;var Q=hp}else(U=T.nodeName)&&U.toLowerCase()==="input"&&(T.type==="checkbox"||T.type==="radio")&&(G=gp);if(G&&(G=G(e,h))){bf(b,G,n,P);break e}Q&&Q(e,T,h),e==="focusout"&&(Q=T._wrapperState)&&Q.controlled&&T.type==="number"&&vu(T,"number",T.value)}switch(Q=h?Nr(h):window,e){case"focusin":(rc(Q)||Q.contentEditable==="true")&&(Fr=Q,ku=h,To=null);break;case"focusout":To=ku=Fr=null;break;case"mousedown":Cu=!0;break;case"contextmenu":case"mouseup":case"dragend":Cu=!1,uc(b,n,P);break;case"selectionchange":if(Ep)break;case"keydown":case"keyup":uc(b,n,P)}var Y;if(ha)e:{switch(e){case"compositionstart":var j="onCompositionStart";break e;case"compositionend":j="onCompositionEnd";break e;case"compositionupdate":j="onCompositionUpdate";break e}j=void 0}else Ar?Pf(e,n)&&(j="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(j="onCompositionStart");j&&(Tf&&n.locale!=="ko"&&(Ar||j!=="onCompositionStart"?j==="onCompositionEnd"&&Ar&&(Y=Rf()):(Gn=P,da="value"in Gn?Gn.value:Gn.textContent,Ar=!0)),Q=ji(h,j),0<Q.length&&(j=new Js(j,e,null,n,P),b.push({event:j,listeners:Q}),Y?j.data=Y:(Y=Mf(n),Y!==null&&(j.data=Y)))),(Y=sp?cp(e,n):fp(e,n))&&(h=ji(h,"onBeforeInput"),0<h.length&&(P=new Js("onBeforeInput","beforeinput",null,n,P),b.push({event:P,listeners:h}),P.data=Y))}Of(b,t)})}function Oo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ji(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=_o(e,n),i!=null&&r.unshift(Oo(e,i,o)),i=_o(e,t),i!=null&&r.push(Oo(e,i,o))),e=e.return}return r}function Cr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function dc(e,t,n,r,o){for(var i=t._reactName,l=[];n!==null&&n!==r;){var a=n,s=a.alternate,h=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&h!==null&&(a=h,o?(s=_o(n,i),s!=null&&l.unshift(Oo(n,s,a))):o||(s=_o(n,i),s!=null&&l.push(Oo(n,s,a)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var Rp=/\r\n?/g,Tp=/\u0000|\uFFFD/g;function mc(e){return(typeof e=="string"?e:""+e).replace(Rp,`
`).replace(Tp,"")}function Ri(e,t,n){if(t=mc(t),mc(e)!==t&&n)throw Error(z(425))}function Yi(){}var Lu=null,_u=null;function Au(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Fu=typeof setTimeout=="function"?setTimeout:void 0,Pp=typeof clearTimeout=="function"?clearTimeout:void 0,pc=typeof Promise=="function"?Promise:void 0,Mp=typeof queueMicrotask=="function"?queueMicrotask:typeof pc<"u"?function(e){return pc.resolve(null).then(e).catch(bp)}:Fu;function bp(e){setTimeout(function(){throw e})}function Jl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Do(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Do(t)}function $n(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function hc(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var no=Math.random().toString(36).slice(2),yn="__reactFiber$"+no,Uo="__reactProps$"+no,An="__reactContainer$"+no,Du="__reactEvents$"+no,kp="__reactListeners$"+no,Cp="__reactHandles$"+no;function pr(e){var t=e[yn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[An]||n[yn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=hc(e);e!==null;){if(n=e[yn])return n;e=hc(e)}return t}e=n,n=e.parentNode}return null}function $o(e){return e=e[yn]||e[An],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Nr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(z(33))}function ml(e){return e[Uo]||null}var Nu=[],Ir=-1;function nr(e){return{current:e}}function Je(e){0>Ir||(e.current=Nu[Ir],Nu[Ir]=null,Ir--)}function Ke(e,t){Ir++,Nu[Ir]=e.current,e.current=t}var er={},kt=nr(er),It=nr(!1),xr=er;function qr(e,t){var n=e.type.contextTypes;if(!n)return er;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function zt(e){return e=e.childContextTypes,e!=null}function $i(){Je(It),Je(kt)}function vc(e,t,n){if(kt.current!==er)throw Error(z(168));Ke(kt,t),Ke(It,n)}function Bf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(z(108,hm(e)||"Unknown",o));return ot({},n,r)}function qi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||er,xr=kt.current,Ke(kt,e),Ke(It,It.current),!0}function gc(e,t,n){var r=e.stateNode;if(!r)throw Error(z(169));n?(e=Bf(e,t,xr),r.__reactInternalMemoizedMergedChildContext=e,Je(It),Je(kt),Ke(kt,e)):Je(It),Ke(It,n)}var bn=null,pl=!1,eu=!1;function Vf(e){bn===null?bn=[e]:bn.push(e)}function Lp(e){pl=!0,Vf(e)}function rr(){if(!eu&&bn!==null){eu=!0;var e=0,t=He;try{var n=bn;for(He=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}bn=null,pl=!1}catch(o){throw bn!==null&&(bn=bn.slice(e+1)),df(aa,rr),o}finally{He=t,eu=!1}}return null}var zr=[],Or=0,Qi=null,Ki=0,Kt=[],Zt=0,wr=null,kn=1,Cn="";function dr(e,t){zr[Or++]=Ki,zr[Or++]=Qi,Qi=e,Ki=t}function Xf(e,t,n){Kt[Zt++]=kn,Kt[Zt++]=Cn,Kt[Zt++]=wr,wr=e;var r=kn;e=Cn;var o=32-fn(r)-1;r&=~(1<<o),n+=1;var i=32-fn(t)+o;if(30<i){var l=o-o%5;i=(r&(1<<l)-1).toString(32),r>>=l,o-=l,kn=1<<32-fn(t)+o|n<<o|r,Cn=i+e}else kn=1<<i|n<<o|r,Cn=e}function ga(e){e.return!==null&&(dr(e,1),Xf(e,1,0))}function ya(e){for(;e===Qi;)Qi=zr[--Or],zr[Or]=null,Ki=zr[--Or],zr[Or]=null;for(;e===wr;)wr=Kt[--Zt],Kt[Zt]=null,Cn=Kt[--Zt],Kt[Zt]=null,kn=Kt[--Zt],Kt[Zt]=null}var Ht=null,Wt=null,et=!1,cn=null;function Gf(e,t){var n=Jt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function yc(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ht=e,Wt=$n(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ht=e,Wt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=wr!==null?{id:kn,overflow:Cn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Jt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ht=e,Wt=null,!0):!1;default:return!1}}function Iu(e){return(e.mode&1)!==0&&(e.flags&128)===0}function zu(e){if(et){var t=Wt;if(t){var n=t;if(!yc(e,t)){if(Iu(e))throw Error(z(418));t=$n(n.nextSibling);var r=Ht;t&&yc(e,t)?Gf(r,n):(e.flags=e.flags&-4097|2,et=!1,Ht=e)}}else{if(Iu(e))throw Error(z(418));e.flags=e.flags&-4097|2,et=!1,Ht=e}}}function xc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ht=e}function Ti(e){if(e!==Ht)return!1;if(!et)return xc(e),et=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Au(e.type,e.memoizedProps)),t&&(t=Wt)){if(Iu(e))throw Wf(),Error(z(418));for(;t;)Gf(e,t),t=$n(t.nextSibling)}if(xc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Wt=$n(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Wt=null}}else Wt=Ht?$n(e.stateNode.nextSibling):null;return!0}function Wf(){for(var e=Wt;e;)e=$n(e.nextSibling)}function Qr(){Wt=Ht=null,et=!1}function xa(e){cn===null?cn=[e]:cn.push(e)}var _p=Nn.ReactCurrentBatchConfig;function fo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(z(309));var r=n.stateNode}if(!r)throw Error(z(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var a=o.refs;l===null?delete a[i]:a[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(z(284));if(!n._owner)throw Error(z(290,e))}return e}function Pi(e,t){throw e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function wc(e){var t=e._init;return t(e._payload)}function Hf(e){function t(p,d){if(e){var v=p.deletions;v===null?(p.deletions=[d],p.flags|=16):v.push(d)}}function n(p,d){if(!e)return null;for(;d!==null;)t(p,d),d=d.sibling;return null}function r(p,d){for(p=new Map;d!==null;)d.key!==null?p.set(d.key,d):p.set(d.index,d),d=d.sibling;return p}function o(p,d){return p=Zn(p,d),p.index=0,p.sibling=null,p}function i(p,d,v){return p.index=v,e?(v=p.alternate,v!==null?(v=v.index,v<d?(p.flags|=2,d):v):(p.flags|=2,d)):(p.flags|=1048576,d)}function l(p){return e&&p.alternate===null&&(p.flags|=2),p}function a(p,d,v,k){return d===null||d.tag!==6?(d=uu(v,p.mode,k),d.return=p,d):(d=o(d,v),d.return=p,d)}function s(p,d,v,k){var G=v.type;return G===_r?P(p,d,v.props.children,k,v.key):d!==null&&(d.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===Un&&wc(G)===d.type)?(k=o(d,v.props),k.ref=fo(p,d,v),k.return=p,k):(k=Oi(v.type,v.key,v.props,null,p.mode,k),k.ref=fo(p,d,v),k.return=p,k)}function h(p,d,v,k){return d===null||d.tag!==4||d.stateNode.containerInfo!==v.containerInfo||d.stateNode.implementation!==v.implementation?(d=au(v,p.mode,k),d.return=p,d):(d=o(d,v.children||[]),d.return=p,d)}function P(p,d,v,k,G){return d===null||d.tag!==7?(d=yr(v,p.mode,k,G),d.return=p,d):(d=o(d,v),d.return=p,d)}function b(p,d,v){if(typeof d=="string"&&d!==""||typeof d=="number")return d=uu(""+d,p.mode,v),d.return=p,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ci:return v=Oi(d.type,d.key,d.props,null,p.mode,v),v.ref=fo(p,null,d),v.return=p,v;case Lr:return d=au(d,p.mode,v),d.return=p,d;case Un:var k=d._init;return b(p,k(d._payload),v)}if(go(d)||uo(d))return d=yr(d,p.mode,v,null),d.return=p,d;Pi(p,d)}return null}function T(p,d,v,k){var G=d!==null?d.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return G!==null?null:a(p,d,""+v,k);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ci:return v.key===G?s(p,d,v,k):null;case Lr:return v.key===G?h(p,d,v,k):null;case Un:return G=v._init,T(p,d,G(v._payload),k)}if(go(v)||uo(v))return G!==null?null:P(p,d,v,k,null);Pi(p,v)}return null}function U(p,d,v,k,G){if(typeof k=="string"&&k!==""||typeof k=="number")return p=p.get(v)||null,a(d,p,""+k,G);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case ci:return p=p.get(k.key===null?v:k.key)||null,s(d,p,k,G);case Lr:return p=p.get(k.key===null?v:k.key)||null,h(d,p,k,G);case Un:var Q=k._init;return U(p,d,v,Q(k._payload),G)}if(go(k)||uo(k))return p=p.get(v)||null,P(d,p,k,G,null);Pi(d,k)}return null}function V(p,d,v,k){for(var G=null,Q=null,Y=d,j=d=0,ce=null;Y!==null&&j<v.length;j++){Y.index>j?(ce=Y,Y=null):ce=Y.sibling;var K=T(p,Y,v[j],k);if(K===null){Y===null&&(Y=ce);break}e&&Y&&K.alternate===null&&t(p,Y),d=i(K,d,j),Q===null?G=K:Q.sibling=K,Q=K,Y=ce}if(j===v.length)return n(p,Y),et&&dr(p,j),G;if(Y===null){for(;j<v.length;j++)Y=b(p,v[j],k),Y!==null&&(d=i(Y,d,j),Q===null?G=Y:Q.sibling=Y,Q=Y);return et&&dr(p,j),G}for(Y=r(p,Y);j<v.length;j++)ce=U(Y,p,j,v[j],k),ce!==null&&(e&&ce.alternate!==null&&Y.delete(ce.key===null?j:ce.key),d=i(ce,d,j),Q===null?G=ce:Q.sibling=ce,Q=ce);return e&&Y.forEach(function(M){return t(p,M)}),et&&dr(p,j),G}function W(p,d,v,k){var G=uo(v);if(typeof G!="function")throw Error(z(150));if(v=G.call(v),v==null)throw Error(z(151));for(var Q=G=null,Y=d,j=d=0,ce=null,K=v.next();Y!==null&&!K.done;j++,K=v.next()){Y.index>j?(ce=Y,Y=null):ce=Y.sibling;var M=T(p,Y,K.value,k);if(M===null){Y===null&&(Y=ce);break}e&&Y&&M.alternate===null&&t(p,Y),d=i(M,d,j),Q===null?G=M:Q.sibling=M,Q=M,Y=ce}if(K.done)return n(p,Y),et&&dr(p,j),G;if(Y===null){for(;!K.done;j++,K=v.next())K=b(p,K.value,k),K!==null&&(d=i(K,d,j),Q===null?G=K:Q.sibling=K,Q=K);return et&&dr(p,j),G}for(Y=r(p,Y);!K.done;j++,K=v.next())K=U(Y,p,j,K.value,k),K!==null&&(e&&K.alternate!==null&&Y.delete(K.key===null?j:K.key),d=i(K,d,j),Q===null?G=K:Q.sibling=K,Q=K);return e&&Y.forEach(function(u){return t(p,u)}),et&&dr(p,j),G}function Ce(p,d,v,k){if(typeof v=="object"&&v!==null&&v.type===_r&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ci:e:{for(var G=v.key,Q=d;Q!==null;){if(Q.key===G){if(G=v.type,G===_r){if(Q.tag===7){n(p,Q.sibling),d=o(Q,v.props.children),d.return=p,p=d;break e}}else if(Q.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===Un&&wc(G)===Q.type){n(p,Q.sibling),d=o(Q,v.props),d.ref=fo(p,Q,v),d.return=p,p=d;break e}n(p,Q);break}else t(p,Q);Q=Q.sibling}v.type===_r?(d=yr(v.props.children,p.mode,k,v.key),d.return=p,p=d):(k=Oi(v.type,v.key,v.props,null,p.mode,k),k.ref=fo(p,d,v),k.return=p,p=k)}return l(p);case Lr:e:{for(Q=v.key;d!==null;){if(d.key===Q)if(d.tag===4&&d.stateNode.containerInfo===v.containerInfo&&d.stateNode.implementation===v.implementation){n(p,d.sibling),d=o(d,v.children||[]),d.return=p,p=d;break e}else{n(p,d);break}else t(p,d);d=d.sibling}d=au(v,p.mode,k),d.return=p,p=d}return l(p);case Un:return Q=v._init,Ce(p,d,Q(v._payload),k)}if(go(v))return V(p,d,v,k);if(uo(v))return W(p,d,v,k);Pi(p,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,d!==null&&d.tag===6?(n(p,d.sibling),d=o(d,v),d.return=p,p=d):(n(p,d),d=uu(v,p.mode,k),d.return=p,p=d),l(p)):n(p,d)}return Ce}var Kr=Hf(!0),jf=Hf(!1),Zi=nr(null),Ji=null,Ur=null,wa=null;function Ea(){wa=Ur=Ji=null}function Sa(e){var t=Zi.current;Je(Zi),e._currentValue=t}function Ou(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function jr(e,t){Ji=e,wa=Ur=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Nt=!0),e.firstContext=null)}function tn(e){var t=e._currentValue;if(wa!==e)if(e={context:e,memoizedValue:t,next:null},Ur===null){if(Ji===null)throw Error(z(308));Ur=e,Ji.dependencies={lanes:0,firstContext:e}}else Ur=Ur.next=e;return t}var hr=null;function Ra(e){hr===null?hr=[e]:hr.push(e)}function Yf(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Ra(t)):(n.next=o.next,o.next=n),t.interleaved=n,Fn(e,r)}function Fn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Bn=!1;function Ta(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function $f(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ln(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function qn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Be&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Fn(e,n)}return o=r.interleaved,o===null?(t.next=t,Ra(r)):(t.next=o.next,o.next=t),r.interleaved=t,Fn(e,n)}function Ai(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,sa(e,n)}}function Ec(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=l:i=i.next=l,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function el(e,t,n,r){var o=e.updateQueue;Bn=!1;var i=o.firstBaseUpdate,l=o.lastBaseUpdate,a=o.shared.pending;if(a!==null){o.shared.pending=null;var s=a,h=s.next;s.next=null,l===null?i=h:l.next=h,l=s;var P=e.alternate;P!==null&&(P=P.updateQueue,a=P.lastBaseUpdate,a!==l&&(a===null?P.firstBaseUpdate=h:a.next=h,P.lastBaseUpdate=s))}if(i!==null){var b=o.baseState;l=0,P=h=s=null,a=i;do{var T=a.lane,U=a.eventTime;if((r&T)===T){P!==null&&(P=P.next={eventTime:U,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var V=e,W=a;switch(T=t,U=n,W.tag){case 1:if(V=W.payload,typeof V=="function"){b=V.call(U,b,T);break e}b=V;break e;case 3:V.flags=V.flags&-65537|128;case 0:if(V=W.payload,T=typeof V=="function"?V.call(U,b,T):V,T==null)break e;b=ot({},b,T);break e;case 2:Bn=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,T=o.effects,T===null?o.effects=[a]:T.push(a))}else U={eventTime:U,lane:T,tag:a.tag,payload:a.payload,callback:a.callback,next:null},P===null?(h=P=U,s=b):P=P.next=U,l|=T;if(a=a.next,a===null){if(a=o.shared.pending,a===null)break;T=a,a=T.next,T.next=null,o.lastBaseUpdate=T,o.shared.pending=null}}while(!0);if(P===null&&(s=b),o.baseState=s,o.firstBaseUpdate=h,o.lastBaseUpdate=P,t=o.shared.interleaved,t!==null){o=t;do l|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);Sr|=l,e.lanes=l,e.memoizedState=b}}function Sc(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(z(191,o));o.call(r)}}}var qo={},wn=nr(qo),Bo=nr(qo),Vo=nr(qo);function vr(e){if(e===qo)throw Error(z(174));return e}function Pa(e,t){switch(Ke(Vo,t),Ke(Bo,e),Ke(wn,qo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:yu(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=yu(t,e)}Je(wn),Ke(wn,t)}function Zr(){Je(wn),Je(Bo),Je(Vo)}function qf(e){vr(Vo.current);var t=vr(wn.current),n=yu(t,e.type);t!==n&&(Ke(Bo,e),Ke(wn,n))}function Ma(e){Bo.current===e&&(Je(wn),Je(Bo))}var nt=nr(0);function tl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var tu=[];function ba(){for(var e=0;e<tu.length;e++)tu[e]._workInProgressVersionPrimary=null;tu.length=0}var Fi=Nn.ReactCurrentDispatcher,nu=Nn.ReactCurrentBatchConfig,Er=0,rt=null,ht=null,yt=null,nl=!1,Po=!1,Xo=0,Ap=0;function Pt(){throw Error(z(321))}function ka(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!mn(e[n],t[n]))return!1;return!0}function Ca(e,t,n,r,o,i){if(Er=i,rt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Fi.current=e===null||e.memoizedState===null?Ip:zp,e=n(r,o),Po){i=0;do{if(Po=!1,Xo=0,25<=i)throw Error(z(301));i+=1,yt=ht=null,t.updateQueue=null,Fi.current=Op,e=n(r,o)}while(Po)}if(Fi.current=rl,t=ht!==null&&ht.next!==null,Er=0,yt=ht=rt=null,nl=!1,t)throw Error(z(300));return e}function La(){var e=Xo!==0;return Xo=0,e}function gn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yt===null?rt.memoizedState=yt=e:yt=yt.next=e,yt}function nn(){if(ht===null){var e=rt.alternate;e=e!==null?e.memoizedState:null}else e=ht.next;var t=yt===null?rt.memoizedState:yt.next;if(t!==null)yt=t,ht=e;else{if(e===null)throw Error(z(310));ht=e,e={memoizedState:ht.memoizedState,baseState:ht.baseState,baseQueue:ht.baseQueue,queue:ht.queue,next:null},yt===null?rt.memoizedState=yt=e:yt=yt.next=e}return yt}function Go(e,t){return typeof t=="function"?t(e):t}function ru(e){var t=nn(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var r=ht,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var l=o.next;o.next=i.next,i.next=l}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var a=l=null,s=null,h=i;do{var P=h.lane;if((Er&P)===P)s!==null&&(s=s.next={lane:0,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),r=h.hasEagerState?h.eagerState:e(r,h.action);else{var b={lane:P,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null};s===null?(a=s=b,l=r):s=s.next=b,rt.lanes|=P,Sr|=P}h=h.next}while(h!==null&&h!==i);s===null?l=r:s.next=a,mn(r,t.memoizedState)||(Nt=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,rt.lanes|=i,Sr|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ou(e){var t=nn(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var l=o=o.next;do i=e(i,l.action),l=l.next;while(l!==o);mn(i,t.memoizedState)||(Nt=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Qf(){}function Kf(e,t){var n=rt,r=nn(),o=t(),i=!mn(r.memoizedState,o);if(i&&(r.memoizedState=o,Nt=!0),r=r.queue,_a(e0.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||yt!==null&&yt.memoizedState.tag&1){if(n.flags|=2048,Wo(9,Jf.bind(null,n,r,o,t),void 0,null),xt===null)throw Error(z(349));(Er&30)!==0||Zf(n,t,o)}return o}function Zf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=rt.updateQueue,t===null?(t={lastEffect:null,stores:null},rt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Jf(e,t,n,r){t.value=n,t.getSnapshot=r,t0(t)&&n0(e)}function e0(e,t,n){return n(function(){t0(t)&&n0(e)})}function t0(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!mn(e,n)}catch{return!0}}function n0(e){var t=Fn(e,1);t!==null&&dn(t,e,1,-1)}function Rc(e){var t=gn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Go,lastRenderedState:e},t.queue=e,e=e.dispatch=Np.bind(null,rt,e),[t.memoizedState,e]}function Wo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=rt.updateQueue,t===null?(t={lastEffect:null,stores:null},rt.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function r0(){return nn().memoizedState}function Di(e,t,n,r){var o=gn();rt.flags|=e,o.memoizedState=Wo(1|t,n,void 0,r===void 0?null:r)}function hl(e,t,n,r){var o=nn();r=r===void 0?null:r;var i=void 0;if(ht!==null){var l=ht.memoizedState;if(i=l.destroy,r!==null&&ka(r,l.deps)){o.memoizedState=Wo(t,n,i,r);return}}rt.flags|=e,o.memoizedState=Wo(1|t,n,i,r)}function Tc(e,t){return Di(8390656,8,e,t)}function _a(e,t){return hl(2048,8,e,t)}function o0(e,t){return hl(4,2,e,t)}function i0(e,t){return hl(4,4,e,t)}function l0(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function u0(e,t,n){return n=n!=null?n.concat([e]):null,hl(4,4,l0.bind(null,t,e),n)}function Aa(){}function a0(e,t){var n=nn();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ka(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function s0(e,t){var n=nn();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ka(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function c0(e,t,n){return(Er&21)===0?(e.baseState&&(e.baseState=!1,Nt=!0),e.memoizedState=n):(mn(n,t)||(n=hf(),rt.lanes|=n,Sr|=n,e.baseState=!0),t)}function Fp(e,t){var n=He;He=n!==0&&4>n?n:4,e(!0);var r=nu.transition;nu.transition={};try{e(!1),t()}finally{He=n,nu.transition=r}}function f0(){return nn().memoizedState}function Dp(e,t,n){var r=Kn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},d0(e))m0(t,n);else if(n=Yf(e,t,n,r),n!==null){var o=At();dn(n,e,r,o),p0(n,t,r)}}function Np(e,t,n){var r=Kn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(d0(e))m0(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,a=i(l,n);if(o.hasEagerState=!0,o.eagerState=a,mn(a,l)){var s=t.interleaved;s===null?(o.next=o,Ra(t)):(o.next=s.next,s.next=o),t.interleaved=o;return}}catch{}n=Yf(e,t,o,r),n!==null&&(o=At(),dn(n,e,r,o),p0(n,t,r))}}function d0(e){var t=e.alternate;return e===rt||t!==null&&t===rt}function m0(e,t){Po=nl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function p0(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,sa(e,n)}}var rl={readContext:tn,useCallback:Pt,useContext:Pt,useEffect:Pt,useImperativeHandle:Pt,useInsertionEffect:Pt,useLayoutEffect:Pt,useMemo:Pt,useReducer:Pt,useRef:Pt,useState:Pt,useDebugValue:Pt,useDeferredValue:Pt,useTransition:Pt,useMutableSource:Pt,useSyncExternalStore:Pt,useId:Pt,unstable_isNewReconciler:!1},Ip={readContext:tn,useCallback:function(e,t){return gn().memoizedState=[e,t===void 0?null:t],e},useContext:tn,useEffect:Tc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Di(4194308,4,l0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Di(4194308,4,e,t)},useInsertionEffect:function(e,t){return Di(4,2,e,t)},useMemo:function(e,t){var n=gn();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=gn();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Dp.bind(null,rt,e),[r.memoizedState,e]},useRef:function(e){var t=gn();return e={current:e},t.memoizedState=e},useState:Rc,useDebugValue:Aa,useDeferredValue:function(e){return gn().memoizedState=e},useTransition:function(){var e=Rc(!1),t=e[0];return e=Fp.bind(null,e[1]),gn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=rt,o=gn();if(et){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),xt===null)throw Error(z(349));(Er&30)!==0||Zf(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,Tc(e0.bind(null,r,i,e),[e]),r.flags|=2048,Wo(9,Jf.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=gn(),t=xt.identifierPrefix;if(et){var n=Cn,r=kn;n=(r&~(1<<32-fn(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Xo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Ap++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},zp={readContext:tn,useCallback:a0,useContext:tn,useEffect:_a,useImperativeHandle:u0,useInsertionEffect:o0,useLayoutEffect:i0,useMemo:s0,useReducer:ru,useRef:r0,useState:function(){return ru(Go)},useDebugValue:Aa,useDeferredValue:function(e){var t=nn();return c0(t,ht.memoizedState,e)},useTransition:function(){var e=ru(Go)[0],t=nn().memoizedState;return[e,t]},useMutableSource:Qf,useSyncExternalStore:Kf,useId:f0,unstable_isNewReconciler:!1},Op={readContext:tn,useCallback:a0,useContext:tn,useEffect:_a,useImperativeHandle:u0,useInsertionEffect:o0,useLayoutEffect:i0,useMemo:s0,useReducer:ou,useRef:r0,useState:function(){return ou(Go)},useDebugValue:Aa,useDeferredValue:function(e){var t=nn();return ht===null?t.memoizedState=e:c0(t,ht.memoizedState,e)},useTransition:function(){var e=ou(Go)[0],t=nn().memoizedState;return[e,t]},useMutableSource:Qf,useSyncExternalStore:Kf,useId:f0,unstable_isNewReconciler:!1};function an(e,t){if(e&&e.defaultProps){t=ot({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Uu(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ot({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vl={isMounted:function(e){return(e=e._reactInternals)?Pr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=At(),o=Kn(e),i=Ln(r,o);i.payload=t,n!=null&&(i.callback=n),t=qn(e,i,o),t!==null&&(dn(t,e,o,r),Ai(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=At(),o=Kn(e),i=Ln(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=qn(e,i,o),t!==null&&(dn(t,e,o,r),Ai(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=At(),r=Kn(e),o=Ln(n,r);o.tag=2,t!=null&&(o.callback=t),t=qn(e,o,r),t!==null&&(dn(t,e,r,n),Ai(t,e,r))}};function Pc(e,t,n,r,o,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,l):t.prototype&&t.prototype.isPureReactComponent?!Io(n,r)||!Io(o,i):!0}function h0(e,t,n){var r=!1,o=er,i=t.contextType;return typeof i=="object"&&i!==null?i=tn(i):(o=zt(t)?xr:kt.current,r=t.contextTypes,i=(r=r!=null)?qr(e,o):er),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=vl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function Mc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&vl.enqueueReplaceState(t,t.state,null)}function Bu(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Ta(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=tn(i):(i=zt(t)?xr:kt.current,o.context=qr(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Uu(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&vl.enqueueReplaceState(o,o.state,null),el(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Jr(e,t){try{var n="",r=t;do n+=pm(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function iu(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Vu(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Up=typeof WeakMap=="function"?WeakMap:Map;function v0(e,t,n){n=Ln(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){il||(il=!0,Ku=r),Vu(e,t)},n}function g0(e,t,n){n=Ln(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Vu(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Vu(e,t),typeof r!="function"&&(Qn===null?Qn=new Set([this]):Qn.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function bc(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Up;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Jp.bind(null,e,t,n),t.then(e,e))}function kc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Cc(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ln(-1,1),t.tag=2,qn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Bp=Nn.ReactCurrentOwner,Nt=!1;function _t(e,t,n,r){t.child=e===null?jf(t,null,n,r):Kr(t,e.child,n,r)}function Lc(e,t,n,r,o){n=n.render;var i=t.ref;return jr(t,o),r=Ca(e,t,n,r,i,o),n=La(),e!==null&&!Nt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Dn(e,t,o)):(et&&n&&ga(t),t.flags|=1,_t(e,t,r,o),t.child)}function _c(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!Ba(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,y0(e,t,i,r,o)):(e=Oi(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&o)===0){var l=i.memoizedProps;if(n=n.compare,n=n!==null?n:Io,n(l,r)&&e.ref===t.ref)return Dn(e,t,o)}return t.flags|=1,e=Zn(i,r),e.ref=t.ref,e.return=t,t.child=e}function y0(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(Io(i,r)&&e.ref===t.ref)if(Nt=!1,t.pendingProps=r=i,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Nt=!0);else return t.lanes=e.lanes,Dn(e,t,o)}return Xu(e,t,n,r,o)}function x0(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ke(Vr,Gt),Gt|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ke(Vr,Gt),Gt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Ke(Vr,Gt),Gt|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,Ke(Vr,Gt),Gt|=r;return _t(e,t,o,n),t.child}function w0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Xu(e,t,n,r,o){var i=zt(n)?xr:kt.current;return i=qr(t,i),jr(t,o),n=Ca(e,t,n,r,i,o),r=La(),e!==null&&!Nt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Dn(e,t,o)):(et&&r&&ga(t),t.flags|=1,_t(e,t,n,o),t.child)}function Ac(e,t,n,r,o){if(zt(n)){var i=!0;qi(t)}else i=!1;if(jr(t,o),t.stateNode===null)Ni(e,t),h0(t,n,r),Bu(t,n,r,o),r=!0;else if(e===null){var l=t.stateNode,a=t.memoizedProps;l.props=a;var s=l.context,h=n.contextType;typeof h=="object"&&h!==null?h=tn(h):(h=zt(n)?xr:kt.current,h=qr(t,h));var P=n.getDerivedStateFromProps,b=typeof P=="function"||typeof l.getSnapshotBeforeUpdate=="function";b||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==r||s!==h)&&Mc(t,l,r,h),Bn=!1;var T=t.memoizedState;l.state=T,el(t,r,l,o),s=t.memoizedState,a!==r||T!==s||It.current||Bn?(typeof P=="function"&&(Uu(t,n,P,r),s=t.memoizedState),(a=Bn||Pc(t,n,a,r,T,s,h))?(b||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),l.props=r,l.state=s,l.context=h,r=a):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,$f(e,t),a=t.memoizedProps,h=t.type===t.elementType?a:an(t.type,a),l.props=h,b=t.pendingProps,T=l.context,s=n.contextType,typeof s=="object"&&s!==null?s=tn(s):(s=zt(n)?xr:kt.current,s=qr(t,s));var U=n.getDerivedStateFromProps;(P=typeof U=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==b||T!==s)&&Mc(t,l,r,s),Bn=!1,T=t.memoizedState,l.state=T,el(t,r,l,o);var V=t.memoizedState;a!==b||T!==V||It.current||Bn?(typeof U=="function"&&(Uu(t,n,U,r),V=t.memoizedState),(h=Bn||Pc(t,n,h,r,T,V,s)||!1)?(P||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,V,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,V,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=V),l.props=r,l.state=V,l.context=s,r=h):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),r=!1)}return Gu(e,t,n,r,i,o)}function Gu(e,t,n,r,o,i){w0(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return o&&gc(t,n,!1),Dn(e,t,i);r=t.stateNode,Bp.current=t;var a=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=Kr(t,e.child,null,i),t.child=Kr(t,null,a,i)):_t(e,t,a,i),t.memoizedState=r.state,o&&gc(t,n,!0),t.child}function E0(e){var t=e.stateNode;t.pendingContext?vc(e,t.pendingContext,t.pendingContext!==t.context):t.context&&vc(e,t.context,!1),Pa(e,t.containerInfo)}function Fc(e,t,n,r,o){return Qr(),xa(o),t.flags|=256,_t(e,t,n,r),t.child}var Wu={dehydrated:null,treeContext:null,retryLane:0};function Hu(e){return{baseLanes:e,cachePool:null,transitions:null}}function S0(e,t,n){var r=t.pendingProps,o=nt.current,i=!1,l=(t.flags&128)!==0,a;if((a=l)||(a=e!==null&&e.memoizedState===null?!1:(o&2)!==0),a?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Ke(nt,o&1),e===null)return zu(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(l=r.children,e=r.fallback,i?(r=t.mode,i=t.child,l={mode:"hidden",children:l},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=l):i=xl(l,r,0,null),e=yr(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Hu(n),t.memoizedState=Wu,e):Fa(t,l));if(o=e.memoizedState,o!==null&&(a=o.dehydrated,a!==null))return Vp(e,t,l,r,a,o,n);if(i){i=r.fallback,l=t.mode,o=e.child,a=o.sibling;var s={mode:"hidden",children:r.children};return(l&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=Zn(o,s),r.subtreeFlags=o.subtreeFlags&14680064),a!==null?i=Zn(a,i):(i=yr(i,l,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,l=e.child.memoizedState,l=l===null?Hu(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~n,t.memoizedState=Wu,r}return i=e.child,e=i.sibling,r=Zn(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Fa(e,t){return t=xl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Mi(e,t,n,r){return r!==null&&xa(r),Kr(t,e.child,null,n),e=Fa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Vp(e,t,n,r,o,i,l){if(n)return t.flags&256?(t.flags&=-257,r=iu(Error(z(422))),Mi(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=xl({mode:"visible",children:r.children},o,0,null),i=yr(i,o,l,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&Kr(t,e.child,null,l),t.child.memoizedState=Hu(l),t.memoizedState=Wu,i);if((t.mode&1)===0)return Mi(e,t,l,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(z(419)),r=iu(i,r,void 0),Mi(e,t,l,r)}if(a=(l&e.childLanes)!==0,Nt||a){if(r=xt,r!==null){switch(l&-l){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|l))!==0?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,Fn(e,o),dn(r,e,o,-1))}return Ua(),r=iu(Error(z(421))),Mi(e,t,l,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=eh.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,Wt=$n(o.nextSibling),Ht=t,et=!0,cn=null,e!==null&&(Kt[Zt++]=kn,Kt[Zt++]=Cn,Kt[Zt++]=wr,kn=e.id,Cn=e.overflow,wr=t),t=Fa(t,r.children),t.flags|=4096,t)}function Dc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ou(e.return,t,n)}function lu(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function R0(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(_t(e,t,r.children,n),r=nt.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dc(e,n,t);else if(e.tag===19)Dc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Ke(nt,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&tl(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),lu(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&tl(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}lu(t,!0,n,null,i);break;case"together":lu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ni(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Dn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Sr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=Zn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Zn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Xp(e,t,n){switch(t.tag){case 3:E0(t),Qr();break;case 5:qf(t);break;case 1:zt(t.type)&&qi(t);break;case 4:Pa(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Ke(Zi,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Ke(nt,nt.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?S0(e,t,n):(Ke(nt,nt.current&1),e=Dn(e,t,n),e!==null?e.sibling:null);Ke(nt,nt.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return R0(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Ke(nt,nt.current),r)break;return null;case 22:case 23:return t.lanes=0,x0(e,t,n)}return Dn(e,t,n)}var T0,ju,P0,M0;T0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ju=function(){};P0=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,vr(wn.current);var i=null;switch(n){case"input":o=pu(e,o),r=pu(e,r),i=[];break;case"select":o=ot({},o,{value:void 0}),r=ot({},r,{value:void 0}),i=[];break;case"textarea":o=gu(e,o),r=gu(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Yi)}xu(n,r);var l;n=null;for(h in o)if(!r.hasOwnProperty(h)&&o.hasOwnProperty(h)&&o[h]!=null)if(h==="style"){var a=o[h];for(l in a)a.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else h!=="dangerouslySetInnerHTML"&&h!=="children"&&h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(Co.hasOwnProperty(h)?i||(i=[]):(i=i||[]).push(h,null));for(h in r){var s=r[h];if(a=o?.[h],r.hasOwnProperty(h)&&s!==a&&(s!=null||a!=null))if(h==="style")if(a){for(l in a)!a.hasOwnProperty(l)||s&&s.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in s)s.hasOwnProperty(l)&&a[l]!==s[l]&&(n||(n={}),n[l]=s[l])}else n||(i||(i=[]),i.push(h,n)),n=s;else h==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(i=i||[]).push(h,s)):h==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(h,""+s):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&(Co.hasOwnProperty(h)?(s!=null&&h==="onScroll"&&Ze("scroll",e),i||a===s||(i=[])):(i=i||[]).push(h,s))}n&&(i=i||[]).push("style",n);var h=i;(t.updateQueue=h)&&(t.flags|=4)}};M0=function(e,t,n,r){n!==r&&(t.flags|=4)};function mo(e,t){if(!et)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Mt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Gp(e,t,n){var r=t.pendingProps;switch(ya(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mt(t),null;case 1:return zt(t.type)&&$i(),Mt(t),null;case 3:return r=t.stateNode,Zr(),Je(It),Je(kt),ba(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Ti(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,cn!==null&&(ea(cn),cn=null))),ju(e,t),Mt(t),null;case 5:Ma(t);var o=vr(Vo.current);if(n=t.type,e!==null&&t.stateNode!=null)P0(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(z(166));return Mt(t),null}if(e=vr(wn.current),Ti(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[yn]=t,r[Uo]=i,e=(t.mode&1)!==0,n){case"dialog":Ze("cancel",r),Ze("close",r);break;case"iframe":case"object":case"embed":Ze("load",r);break;case"video":case"audio":for(o=0;o<xo.length;o++)Ze(xo[o],r);break;case"source":Ze("error",r);break;case"img":case"image":case"link":Ze("error",r),Ze("load",r);break;case"details":Ze("toggle",r);break;case"input":Xs(r,i),Ze("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Ze("invalid",r);break;case"textarea":Ws(r,i),Ze("invalid",r)}xu(n,i),o=null;for(var l in i)if(i.hasOwnProperty(l)){var a=i[l];l==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&Ri(r.textContent,a,e),o=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Ri(r.textContent,a,e),o=["children",""+a]):Co.hasOwnProperty(l)&&a!=null&&l==="onScroll"&&Ze("scroll",r)}switch(n){case"input":fi(r),Gs(r,i,!0);break;case"textarea":fi(r),Hs(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Yi)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Jc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[yn]=t,e[Uo]=r,T0(e,t,!1,!1),t.stateNode=e;e:{switch(l=wu(n,r),n){case"dialog":Ze("cancel",e),Ze("close",e),o=r;break;case"iframe":case"object":case"embed":Ze("load",e),o=r;break;case"video":case"audio":for(o=0;o<xo.length;o++)Ze(xo[o],e);o=r;break;case"source":Ze("error",e),o=r;break;case"img":case"image":case"link":Ze("error",e),Ze("load",e),o=r;break;case"details":Ze("toggle",e),o=r;break;case"input":Xs(e,r),o=pu(e,r),Ze("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=ot({},r,{value:void 0}),Ze("invalid",e);break;case"textarea":Ws(e,r),o=gu(e,r),Ze("invalid",e);break;default:o=r}xu(n,o),a=o;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];i==="style"?nf(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&ef(e,s)):i==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Lo(e,s):typeof s=="number"&&Lo(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Co.hasOwnProperty(i)?s!=null&&i==="onScroll"&&Ze("scroll",e):s!=null&&ra(e,i,s,l))}switch(n){case"input":fi(e),Gs(e,r,!1);break;case"textarea":fi(e),Hs(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Jn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Xr(e,!!r.multiple,i,!1):r.defaultValue!=null&&Xr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Yi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Mt(t),null;case 6:if(e&&t.stateNode!=null)M0(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(z(166));if(n=vr(Vo.current),vr(wn.current),Ti(t)){if(r=t.stateNode,n=t.memoizedProps,r[yn]=t,(i=r.nodeValue!==n)&&(e=Ht,e!==null))switch(e.tag){case 3:Ri(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ri(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[yn]=t,t.stateNode=r}return Mt(t),null;case 13:if(Je(nt),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(et&&Wt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Wf(),Qr(),t.flags|=98560,i=!1;else if(i=Ti(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(z(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(z(317));i[yn]=t}else Qr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Mt(t),i=!1}else cn!==null&&(ea(cn),cn=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(nt.current&1)!==0?vt===0&&(vt=3):Ua())),t.updateQueue!==null&&(t.flags|=4),Mt(t),null);case 4:return Zr(),ju(e,t),e===null&&zo(t.stateNode.containerInfo),Mt(t),null;case 10:return Sa(t.type._context),Mt(t),null;case 17:return zt(t.type)&&$i(),Mt(t),null;case 19:if(Je(nt),i=t.memoizedState,i===null)return Mt(t),null;if(r=(t.flags&128)!==0,l=i.rendering,l===null)if(r)mo(i,!1);else{if(vt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=tl(e),l!==null){for(t.flags|=128,mo(i,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Ke(nt,nt.current&1|2),t.child}e=e.sibling}i.tail!==null&&ct()>eo&&(t.flags|=128,r=!0,mo(i,!1),t.lanes=4194304)}else{if(!r)if(e=tl(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),mo(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!et)return Mt(t),null}else 2*ct()-i.renderingStartTime>eo&&n!==1073741824&&(t.flags|=128,r=!0,mo(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(n=i.last,n!==null?n.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=ct(),t.sibling=null,n=nt.current,Ke(nt,r?n&1|2:n&1),t):(Mt(t),null);case 22:case 23:return Oa(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Gt&1073741824)!==0&&(Mt(t),t.subtreeFlags&6&&(t.flags|=8192)):Mt(t),null;case 24:return null;case 25:return null}throw Error(z(156,t.tag))}function Wp(e,t){switch(ya(t),t.tag){case 1:return zt(t.type)&&$i(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Zr(),Je(It),Je(kt),ba(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ma(t),null;case 13:if(Je(nt),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));Qr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Je(nt),null;case 4:return Zr(),null;case 10:return Sa(t.type._context),null;case 22:case 23:return Oa(),null;case 24:return null;default:return null}}var bi=!1,bt=!1,Hp=typeof WeakSet=="function"?WeakSet:Set,oe=null;function Br(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){it(e,t,r)}else n.current=null}function Yu(e,t,n){try{n()}catch(r){it(e,t,r)}}var Nc=!1;function jp(e,t){if(Lu=Wi,e=_f(),va(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var l=0,a=-1,s=-1,h=0,P=0,b=e,T=null;t:for(;;){for(var U;b!==n||o!==0&&b.nodeType!==3||(a=l+o),b!==i||r!==0&&b.nodeType!==3||(s=l+r),b.nodeType===3&&(l+=b.nodeValue.length),(U=b.firstChild)!==null;)T=b,b=U;for(;;){if(b===e)break t;if(T===n&&++h===o&&(a=l),T===i&&++P===r&&(s=l),(U=b.nextSibling)!==null)break;b=T,T=b.parentNode}b=U}n=a===-1||s===-1?null:{start:a,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(_u={focusedElem:e,selectionRange:n},Wi=!1,oe=t;oe!==null;)if(t=oe,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,oe=e;else for(;oe!==null;){t=oe;try{var V=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(V!==null){var W=V.memoizedProps,Ce=V.memoizedState,p=t.stateNode,d=p.getSnapshotBeforeUpdate(t.elementType===t.type?W:an(t.type,W),Ce);p.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(z(163))}}catch(k){it(t,t.return,k)}if(e=t.sibling,e!==null){e.return=t.return,oe=e;break}oe=t.return}return V=Nc,Nc=!1,V}function Mo(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&Yu(t,n,i)}o=o.next}while(o!==r)}}function gl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function $u(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function b0(e){var t=e.alternate;t!==null&&(e.alternate=null,b0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[yn],delete t[Uo],delete t[Du],delete t[kp],delete t[Cp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function k0(e){return e.tag===5||e.tag===3||e.tag===4}function Ic(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||k0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qu(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Yi));else if(r!==4&&(e=e.child,e!==null))for(qu(e,t,n),e=e.sibling;e!==null;)qu(e,t,n),e=e.sibling}function Qu(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Qu(e,t,n),e=e.sibling;e!==null;)Qu(e,t,n),e=e.sibling}var wt=null,sn=!1;function On(e,t,n){for(n=n.child;n!==null;)C0(e,t,n),n=n.sibling}function C0(e,t,n){if(xn&&typeof xn.onCommitFiberUnmount=="function")try{xn.onCommitFiberUnmount(sl,n)}catch{}switch(n.tag){case 5:bt||Br(n,t);case 6:var r=wt,o=sn;wt=null,On(e,t,n),wt=r,sn=o,wt!==null&&(sn?(e=wt,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):wt.removeChild(n.stateNode));break;case 18:wt!==null&&(sn?(e=wt,n=n.stateNode,e.nodeType===8?Jl(e.parentNode,n):e.nodeType===1&&Jl(e,n),Do(e)):Jl(wt,n.stateNode));break;case 4:r=wt,o=sn,wt=n.stateNode.containerInfo,sn=!0,On(e,t,n),wt=r,sn=o;break;case 0:case 11:case 14:case 15:if(!bt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,l=i.destroy;i=i.tag,l!==void 0&&((i&2)!==0||(i&4)!==0)&&Yu(n,t,l),o=o.next}while(o!==r)}On(e,t,n);break;case 1:if(!bt&&(Br(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){it(n,t,a)}On(e,t,n);break;case 21:On(e,t,n);break;case 22:n.mode&1?(bt=(r=bt)||n.memoizedState!==null,On(e,t,n),bt=r):On(e,t,n);break;default:On(e,t,n)}}function zc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Hp),t.forEach(function(r){var o=th.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function un(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,l=t,a=l;e:for(;a!==null;){switch(a.tag){case 5:wt=a.stateNode,sn=!1;break e;case 3:wt=a.stateNode.containerInfo,sn=!0;break e;case 4:wt=a.stateNode.containerInfo,sn=!0;break e}a=a.return}if(wt===null)throw Error(z(160));C0(i,l,o),wt=null,sn=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(h){it(o,t,h)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)L0(t,e),t=t.sibling}function L0(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(un(t,e),vn(e),r&4){try{Mo(3,e,e.return),gl(3,e)}catch(W){it(e,e.return,W)}try{Mo(5,e,e.return)}catch(W){it(e,e.return,W)}}break;case 1:un(t,e),vn(e),r&512&&n!==null&&Br(n,n.return);break;case 5:if(un(t,e),vn(e),r&512&&n!==null&&Br(n,n.return),e.flags&32){var o=e.stateNode;try{Lo(o,"")}catch(W){it(e,e.return,W)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,l=n!==null?n.memoizedProps:i,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&Kc(o,i),wu(a,l);var h=wu(a,i);for(l=0;l<s.length;l+=2){var P=s[l],b=s[l+1];P==="style"?nf(o,b):P==="dangerouslySetInnerHTML"?ef(o,b):P==="children"?Lo(o,b):ra(o,P,b,h)}switch(a){case"input":hu(o,i);break;case"textarea":Zc(o,i);break;case"select":var T=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var U=i.value;U!=null?Xr(o,!!i.multiple,U,!1):T!==!!i.multiple&&(i.defaultValue!=null?Xr(o,!!i.multiple,i.defaultValue,!0):Xr(o,!!i.multiple,i.multiple?[]:"",!1))}o[Uo]=i}catch(W){it(e,e.return,W)}}break;case 6:if(un(t,e),vn(e),r&4){if(e.stateNode===null)throw Error(z(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(W){it(e,e.return,W)}}break;case 3:if(un(t,e),vn(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Do(t.containerInfo)}catch(W){it(e,e.return,W)}break;case 4:un(t,e),vn(e);break;case 13:un(t,e),vn(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(Ia=ct())),r&4&&zc(e);break;case 22:if(P=n!==null&&n.memoizedState!==null,e.mode&1?(bt=(h=bt)||P,un(t,e),bt=h):un(t,e),vn(e),r&8192){if(h=e.memoizedState!==null,(e.stateNode.isHidden=h)&&!P&&(e.mode&1)!==0)for(oe=e,P=e.child;P!==null;){for(b=oe=P;oe!==null;){switch(T=oe,U=T.child,T.tag){case 0:case 11:case 14:case 15:Mo(4,T,T.return);break;case 1:Br(T,T.return);var V=T.stateNode;if(typeof V.componentWillUnmount=="function"){r=T,n=T.return;try{t=r,V.props=t.memoizedProps,V.state=t.memoizedState,V.componentWillUnmount()}catch(W){it(r,n,W)}}break;case 5:Br(T,T.return);break;case 22:if(T.memoizedState!==null){Uc(b);continue}}U!==null?(U.return=T,oe=U):Uc(b)}P=P.sibling}e:for(P=null,b=e;;){if(b.tag===5){if(P===null){P=b;try{o=b.stateNode,h?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=b.stateNode,s=b.memoizedProps.style,l=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=tf("display",l))}catch(W){it(e,e.return,W)}}}else if(b.tag===6){if(P===null)try{b.stateNode.nodeValue=h?"":b.memoizedProps}catch(W){it(e,e.return,W)}}else if((b.tag!==22&&b.tag!==23||b.memoizedState===null||b===e)&&b.child!==null){b.child.return=b,b=b.child;continue}if(b===e)break e;for(;b.sibling===null;){if(b.return===null||b.return===e)break e;P===b&&(P=null),b=b.return}P===b&&(P=null),b.sibling.return=b.return,b=b.sibling}}break;case 19:un(t,e),vn(e),r&4&&zc(e);break;case 21:break;default:un(t,e),vn(e)}}function vn(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(k0(n)){var r=n;break e}n=n.return}throw Error(z(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Lo(o,""),r.flags&=-33);var i=Ic(e);Qu(e,i,o);break;case 3:case 4:var l=r.stateNode.containerInfo,a=Ic(e);qu(e,a,l);break;default:throw Error(z(161))}}catch(s){it(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Yp(e,t,n){oe=e,_0(e,t,n)}function _0(e,t,n){for(var r=(e.mode&1)!==0;oe!==null;){var o=oe,i=o.child;if(o.tag===22&&r){var l=o.memoizedState!==null||bi;if(!l){var a=o.alternate,s=a!==null&&a.memoizedState!==null||bt;a=bi;var h=bt;if(bi=l,(bt=s)&&!h)for(oe=o;oe!==null;)l=oe,s=l.child,l.tag===22&&l.memoizedState!==null?Bc(o):s!==null?(s.return=l,oe=s):Bc(o);for(;i!==null;)oe=i,_0(i,t,n),i=i.sibling;oe=o,bi=a,bt=h}Oc(e,t,n)}else(o.subtreeFlags&8772)!==0&&i!==null?(i.return=o,oe=i):Oc(e,t,n)}}function Oc(e){for(;oe!==null;){var t=oe;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:bt||gl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!bt)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:an(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Sc(t,i,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Sc(t,l,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var h=t.alternate;if(h!==null){var P=h.memoizedState;if(P!==null){var b=P.dehydrated;b!==null&&Do(b)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(z(163))}bt||t.flags&512&&$u(t)}catch(T){it(t,t.return,T)}}if(t===e){oe=null;break}if(n=t.sibling,n!==null){n.return=t.return,oe=n;break}oe=t.return}}function Uc(e){for(;oe!==null;){var t=oe;if(t===e){oe=null;break}var n=t.sibling;if(n!==null){n.return=t.return,oe=n;break}oe=t.return}}function Bc(e){for(;oe!==null;){var t=oe;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{gl(4,t)}catch(s){it(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(s){it(t,o,s)}}var i=t.return;try{$u(t)}catch(s){it(t,i,s)}break;case 5:var l=t.return;try{$u(t)}catch(s){it(t,l,s)}}}catch(s){it(t,t.return,s)}if(t===e){oe=null;break}var a=t.sibling;if(a!==null){a.return=t.return,oe=a;break}oe=t.return}}var $p=Math.ceil,ol=Nn.ReactCurrentDispatcher,Da=Nn.ReactCurrentOwner,en=Nn.ReactCurrentBatchConfig,Be=0,xt=null,mt=null,Et=0,Gt=0,Vr=nr(0),vt=0,Ho=null,Sr=0,yl=0,Na=0,bo=null,Dt=null,Ia=0,eo=1/0,Mn=null,il=!1,Ku=null,Qn=null,ki=!1,Wn=null,ll=0,ko=0,Zu=null,Ii=-1,zi=0;function At(){return(Be&6)!==0?ct():Ii!==-1?Ii:Ii=ct()}function Kn(e){return(e.mode&1)===0?1:(Be&2)!==0&&Et!==0?Et&-Et:_p.transition!==null?(zi===0&&(zi=hf()),zi):(e=He,e!==0||(e=window.event,e=e===void 0?16:Sf(e.type)),e)}function dn(e,t,n,r){if(50<ko)throw ko=0,Zu=null,Error(z(185));jo(e,n,r),((Be&2)===0||e!==xt)&&(e===xt&&((Be&2)===0&&(yl|=n),vt===4&&Xn(e,Et)),Ot(e,r),n===1&&Be===0&&(t.mode&1)===0&&(eo=ct()+500,pl&&rr()))}function Ot(e,t){var n=e.callbackNode;Fm(e,t);var r=Gi(e,e===xt?Et:0);if(r===0)n!==null&&$s(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&$s(n),t===1)e.tag===0?Lp(Vc.bind(null,e)):Vf(Vc.bind(null,e)),Mp(function(){(Be&6)===0&&rr()}),n=null;else{switch(vf(r)){case 1:n=aa;break;case 4:n=mf;break;case 16:n=Xi;break;case 536870912:n=pf;break;default:n=Xi}n=U0(n,A0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function A0(e,t){if(Ii=-1,zi=0,(Be&6)!==0)throw Error(z(327));var n=e.callbackNode;if(Yr()&&e.callbackNode!==n)return null;var r=Gi(e,e===xt?Et:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=ul(e,r);else{t=r;var o=Be;Be|=2;var i=D0();(xt!==e||Et!==t)&&(Mn=null,eo=ct()+500,gr(e,t));do try{Kp();break}catch(a){F0(e,a)}while(!0);Ea(),ol.current=i,Be=o,mt!==null?t=0:(xt=null,Et=0,t=vt)}if(t!==0){if(t===2&&(o=Pu(e),o!==0&&(r=o,t=Ju(e,o))),t===1)throw n=Ho,gr(e,0),Xn(e,r),Ot(e,ct()),n;if(t===6)Xn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!qp(o)&&(t=ul(e,r),t===2&&(i=Pu(e),i!==0&&(r=i,t=Ju(e,i))),t===1))throw n=Ho,gr(e,0),Xn(e,r),Ot(e,ct()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(z(345));case 2:mr(e,Dt,Mn);break;case 3:if(Xn(e,r),(r&130023424)===r&&(t=Ia+500-ct(),10<t)){if(Gi(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){At(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Fu(mr.bind(null,e,Dt,Mn),t);break}mr(e,Dt,Mn);break;case 4:if(Xn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var l=31-fn(r);i=1<<l,l=t[l],l>o&&(o=l),r&=~i}if(r=o,r=ct()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*$p(r/1960))-r,10<r){e.timeoutHandle=Fu(mr.bind(null,e,Dt,Mn),r);break}mr(e,Dt,Mn);break;case 5:mr(e,Dt,Mn);break;default:throw Error(z(329))}}}return Ot(e,ct()),e.callbackNode===n?A0.bind(null,e):null}function Ju(e,t){var n=bo;return e.current.memoizedState.isDehydrated&&(gr(e,t).flags|=256),e=ul(e,t),e!==2&&(t=Dt,Dt=n,t!==null&&ea(t)),e}function ea(e){Dt===null?Dt=e:Dt.push.apply(Dt,e)}function qp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!mn(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Xn(e,t){for(t&=~Na,t&=~yl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-fn(t),r=1<<n;e[n]=-1,t&=~r}}function Vc(e){if((Be&6)!==0)throw Error(z(327));Yr();var t=Gi(e,0);if((t&1)===0)return Ot(e,ct()),null;var n=ul(e,t);if(e.tag!==0&&n===2){var r=Pu(e);r!==0&&(t=r,n=Ju(e,r))}if(n===1)throw n=Ho,gr(e,0),Xn(e,t),Ot(e,ct()),n;if(n===6)throw Error(z(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,mr(e,Dt,Mn),Ot(e,ct()),null}function za(e,t){var n=Be;Be|=1;try{return e(t)}finally{Be=n,Be===0&&(eo=ct()+500,pl&&rr())}}function Rr(e){Wn!==null&&Wn.tag===0&&(Be&6)===0&&Yr();var t=Be;Be|=1;var n=en.transition,r=He;try{if(en.transition=null,He=1,e)return e()}finally{He=r,en.transition=n,Be=t,(Be&6)===0&&rr()}}function Oa(){Gt=Vr.current,Je(Vr)}function gr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Pp(n)),mt!==null)for(n=mt.return;n!==null;){var r=n;switch(ya(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&$i();break;case 3:Zr(),Je(It),Je(kt),ba();break;case 5:Ma(r);break;case 4:Zr();break;case 13:Je(nt);break;case 19:Je(nt);break;case 10:Sa(r.type._context);break;case 22:case 23:Oa()}n=n.return}if(xt=e,mt=e=Zn(e.current,null),Et=Gt=t,vt=0,Ho=null,Na=yl=Sr=0,Dt=bo=null,hr!==null){for(t=0;t<hr.length;t++)if(n=hr[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var l=i.next;i.next=o,r.next=l}n.pending=r}hr=null}return e}function F0(e,t){do{var n=mt;try{if(Ea(),Fi.current=rl,nl){for(var r=rt.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}nl=!1}if(Er=0,yt=ht=rt=null,Po=!1,Xo=0,Da.current=null,n===null||n.return===null){vt=1,Ho=t,mt=null;break}e:{var i=e,l=n.return,a=n,s=t;if(t=Et,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var h=s,P=a,b=P.tag;if((P.mode&1)===0&&(b===0||b===11||b===15)){var T=P.alternate;T?(P.updateQueue=T.updateQueue,P.memoizedState=T.memoizedState,P.lanes=T.lanes):(P.updateQueue=null,P.memoizedState=null)}var U=kc(l);if(U!==null){U.flags&=-257,Cc(U,l,a,i,t),U.mode&1&&bc(i,h,t),t=U,s=h;var V=t.updateQueue;if(V===null){var W=new Set;W.add(s),t.updateQueue=W}else V.add(s);break e}else{if((t&1)===0){bc(i,h,t),Ua();break e}s=Error(z(426))}}else if(et&&a.mode&1){var Ce=kc(l);if(Ce!==null){(Ce.flags&65536)===0&&(Ce.flags|=256),Cc(Ce,l,a,i,t),xa(Jr(s,a));break e}}i=s=Jr(s,a),vt!==4&&(vt=2),bo===null?bo=[i]:bo.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var p=v0(i,s,t);Ec(i,p);break e;case 1:a=s;var d=i.type,v=i.stateNode;if((i.flags&128)===0&&(typeof d.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Qn===null||!Qn.has(v)))){i.flags|=65536,t&=-t,i.lanes|=t;var k=g0(i,a,t);Ec(i,k);break e}}i=i.return}while(i!==null)}I0(n)}catch(G){t=G,mt===n&&n!==null&&(mt=n=n.return);continue}break}while(!0)}function D0(){var e=ol.current;return ol.current=rl,e===null?rl:e}function Ua(){(vt===0||vt===3||vt===2)&&(vt=4),xt===null||(Sr&268435455)===0&&(yl&268435455)===0||Xn(xt,Et)}function ul(e,t){var n=Be;Be|=2;var r=D0();(xt!==e||Et!==t)&&(Mn=null,gr(e,t));do try{Qp();break}catch(o){F0(e,o)}while(!0);if(Ea(),Be=n,ol.current=r,mt!==null)throw Error(z(261));return xt=null,Et=0,vt}function Qp(){for(;mt!==null;)N0(mt)}function Kp(){for(;mt!==null&&!Tm();)N0(mt)}function N0(e){var t=O0(e.alternate,e,Gt);e.memoizedProps=e.pendingProps,t===null?I0(e):mt=t,Da.current=null}function I0(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Gp(n,t,Gt),n!==null){mt=n;return}}else{if(n=Wp(n,t),n!==null){n.flags&=32767,mt=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{vt=6,mt=null;return}}if(t=t.sibling,t!==null){mt=t;return}mt=t=e}while(t!==null);vt===0&&(vt=5)}function mr(e,t,n){var r=He,o=en.transition;try{en.transition=null,He=1,Zp(e,t,n,r)}finally{en.transition=o,He=r}return null}function Zp(e,t,n,r){do Yr();while(Wn!==null);if((Be&6)!==0)throw Error(z(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(z(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Dm(e,i),e===xt&&(mt=xt=null,Et=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||ki||(ki=!0,U0(Xi,function(){return Yr(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=en.transition,en.transition=null;var l=He;He=1;var a=Be;Be|=4,Da.current=null,jp(e,n),L0(n,e),wp(_u),Wi=!!Lu,_u=Lu=null,e.current=n,Yp(n,e,o),Pm(),Be=a,He=l,en.transition=i}else e.current=n;if(ki&&(ki=!1,Wn=e,ll=o),i=e.pendingLanes,i===0&&(Qn=null),km(n.stateNode,r),Ot(e,ct()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(il)throw il=!1,e=Ku,Ku=null,e;return(ll&1)!==0&&e.tag!==0&&Yr(),i=e.pendingLanes,(i&1)!==0?e===Zu?ko++:(ko=0,Zu=e):ko=0,rr(),null}function Yr(){if(Wn!==null){var e=vf(ll),t=en.transition,n=He;try{if(en.transition=null,He=16>e?16:e,Wn===null)var r=!1;else{if(e=Wn,Wn=null,ll=0,(Be&6)!==0)throw Error(z(331));var o=Be;for(Be|=4,oe=e.current;oe!==null;){var i=oe,l=i.child;if((oe.flags&16)!==0){var a=i.deletions;if(a!==null){for(var s=0;s<a.length;s++){var h=a[s];for(oe=h;oe!==null;){var P=oe;switch(P.tag){case 0:case 11:case 15:Mo(8,P,i)}var b=P.child;if(b!==null)b.return=P,oe=b;else for(;oe!==null;){P=oe;var T=P.sibling,U=P.return;if(b0(P),P===h){oe=null;break}if(T!==null){T.return=U,oe=T;break}oe=U}}}var V=i.alternate;if(V!==null){var W=V.child;if(W!==null){V.child=null;do{var Ce=W.sibling;W.sibling=null,W=Ce}while(W!==null)}}oe=i}}if((i.subtreeFlags&2064)!==0&&l!==null)l.return=i,oe=l;else e:for(;oe!==null;){if(i=oe,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Mo(9,i,i.return)}var p=i.sibling;if(p!==null){p.return=i.return,oe=p;break e}oe=i.return}}var d=e.current;for(oe=d;oe!==null;){l=oe;var v=l.child;if((l.subtreeFlags&2064)!==0&&v!==null)v.return=l,oe=v;else e:for(l=d;oe!==null;){if(a=oe,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:gl(9,a)}}catch(G){it(a,a.return,G)}if(a===l){oe=null;break e}var k=a.sibling;if(k!==null){k.return=a.return,oe=k;break e}oe=a.return}}if(Be=o,rr(),xn&&typeof xn.onPostCommitFiberRoot=="function")try{xn.onPostCommitFiberRoot(sl,e)}catch{}r=!0}return r}finally{He=n,en.transition=t}}return!1}function Xc(e,t,n){t=Jr(n,t),t=v0(e,t,1),e=qn(e,t,1),t=At(),e!==null&&(jo(e,1,t),Ot(e,t))}function it(e,t,n){if(e.tag===3)Xc(e,e,n);else for(;t!==null;){if(t.tag===3){Xc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Qn===null||!Qn.has(r))){e=Jr(n,e),e=g0(t,e,1),t=qn(t,e,1),e=At(),t!==null&&(jo(t,1,e),Ot(t,e));break}}t=t.return}}function Jp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=At(),e.pingedLanes|=e.suspendedLanes&n,xt===e&&(Et&n)===n&&(vt===4||vt===3&&(Et&130023424)===Et&&500>ct()-Ia?gr(e,0):Na|=n),Ot(e,t)}function z0(e,t){t===0&&((e.mode&1)===0?t=1:(t=pi,pi<<=1,(pi&130023424)===0&&(pi=4194304)));var n=At();e=Fn(e,t),e!==null&&(jo(e,t,n),Ot(e,n))}function eh(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),z0(e,n)}function th(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(z(314))}r!==null&&r.delete(t),z0(e,n)}var O0;O0=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||It.current)Nt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Nt=!1,Xp(e,t,n);Nt=(e.flags&131072)!==0}else Nt=!1,et&&(t.flags&1048576)!==0&&Xf(t,Ki,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ni(e,t),e=t.pendingProps;var o=qr(t,kt.current);jr(t,n),o=Ca(null,t,r,e,o,n);var i=La();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,zt(r)?(i=!0,qi(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ta(t),o.updater=vl,t.stateNode=o,o._reactInternals=t,Bu(t,r,e,n),t=Gu(null,t,r,!0,i,n)):(t.tag=0,et&&i&&ga(t),_t(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ni(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=rh(r),e=an(r,e),o){case 0:t=Xu(null,t,r,e,n);break e;case 1:t=Ac(null,t,r,e,n);break e;case 11:t=Lc(null,t,r,e,n);break e;case 14:t=_c(null,t,r,an(r.type,e),n);break e}throw Error(z(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:an(r,o),Xu(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:an(r,o),Ac(e,t,r,o,n);case 3:e:{if(E0(t),e===null)throw Error(z(387));r=t.pendingProps,i=t.memoizedState,o=i.element,$f(e,t),el(t,r,null,n);var l=t.memoizedState;if(r=l.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=Jr(Error(z(423)),t),t=Fc(e,t,r,n,o);break e}else if(r!==o){o=Jr(Error(z(424)),t),t=Fc(e,t,r,n,o);break e}else for(Wt=$n(t.stateNode.containerInfo.firstChild),Ht=t,et=!0,cn=null,n=jf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Qr(),r===o){t=Dn(e,t,n);break e}_t(e,t,r,n)}t=t.child}return t;case 5:return qf(t),e===null&&zu(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,l=o.children,Au(r,o)?l=null:i!==null&&Au(r,i)&&(t.flags|=32),w0(e,t),_t(e,t,l,n),t.child;case 6:return e===null&&zu(t),null;case 13:return S0(e,t,n);case 4:return Pa(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Kr(t,null,r,n):_t(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:an(r,o),Lc(e,t,r,o,n);case 7:return _t(e,t,t.pendingProps,n),t.child;case 8:return _t(e,t,t.pendingProps.children,n),t.child;case 12:return _t(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,l=o.value,Ke(Zi,r._currentValue),r._currentValue=l,i!==null)if(mn(i.value,l)){if(i.children===o.children&&!It.current){t=Dn(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var a=i.dependencies;if(a!==null){l=i.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=Ln(-1,n&-n),s.tag=2;var h=i.updateQueue;if(h!==null){h=h.shared;var P=h.pending;P===null?s.next=s:(s.next=P.next,P.next=s),h.pending=s}}i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Ou(i.return,n,t),a.lanes|=n;break}s=s.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(z(341));l.lanes|=n,a=l.alternate,a!==null&&(a.lanes|=n),Ou(l,n,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}_t(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,jr(t,n),o=tn(o),r=r(o),t.flags|=1,_t(e,t,r,n),t.child;case 14:return r=t.type,o=an(r,t.pendingProps),o=an(r.type,o),_c(e,t,r,o,n);case 15:return y0(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:an(r,o),Ni(e,t),t.tag=1,zt(r)?(e=!0,qi(t)):e=!1,jr(t,n),h0(t,r,o),Bu(t,r,o,n),Gu(null,t,r,!0,e,n);case 19:return R0(e,t,n);case 22:return x0(e,t,n)}throw Error(z(156,t.tag))};function U0(e,t){return df(e,t)}function nh(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jt(e,t,n,r){return new nh(e,t,n,r)}function Ba(e){return e=e.prototype,!(!e||!e.isReactComponent)}function rh(e){if(typeof e=="function")return Ba(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ia)return 11;if(e===la)return 14}return 2}function Zn(e,t){var n=e.alternate;return n===null?(n=Jt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Oi(e,t,n,r,o,i){var l=2;if(r=e,typeof e=="function")Ba(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case _r:return yr(n.children,o,i,t);case oa:l=8,o|=8;break;case cu:return e=Jt(12,n,t,o|2),e.elementType=cu,e.lanes=i,e;case fu:return e=Jt(13,n,t,o),e.elementType=fu,e.lanes=i,e;case du:return e=Jt(19,n,t,o),e.elementType=du,e.lanes=i,e;case $c:return xl(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case jc:l=10;break e;case Yc:l=9;break e;case ia:l=11;break e;case la:l=14;break e;case Un:l=16,r=null;break e}throw Error(z(130,e==null?e:typeof e,""))}return t=Jt(l,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function yr(e,t,n,r){return e=Jt(7,e,r,t),e.lanes=n,e}function xl(e,t,n,r){return e=Jt(22,e,r,t),e.elementType=$c,e.lanes=n,e.stateNode={isHidden:!1},e}function uu(e,t,n){return e=Jt(6,e,null,t),e.lanes=n,e}function au(e,t,n){return t=Jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function oh(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hl(0),this.expirationTimes=Hl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Va(e,t,n,r,o,i,l,a,s){return e=new oh(e,t,n,a,s),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Jt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ta(i),e}function ih(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Lr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function B0(e){if(!e)return er;e=e._reactInternals;e:{if(Pr(e)!==e||e.tag!==1)throw Error(z(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(zt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(z(171))}if(e.tag===1){var n=e.type;if(zt(n))return Bf(e,n,t)}return t}function V0(e,t,n,r,o,i,l,a,s){return e=Va(n,r,!0,e,o,i,l,a,s),e.context=B0(null),n=e.current,r=At(),o=Kn(n),i=Ln(r,o),i.callback=t??null,qn(n,i,o),e.current.lanes=o,jo(e,o,r),Ot(e,r),e}function wl(e,t,n,r){var o=t.current,i=At(),l=Kn(o);return n=B0(n),t.context===null?t.context=n:t.pendingContext=n,t=Ln(i,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=qn(o,t,l),e!==null&&(dn(e,o,l,i),Ai(e,o,l)),l}function al(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Gc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Xa(e,t){Gc(e,t),(e=e.alternate)&&Gc(e,t)}function lh(){return null}var X0=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ga(e){this._internalRoot=e}El.prototype.render=Ga.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));wl(e,t,null,null)};El.prototype.unmount=Ga.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rr(function(){wl(null,e,null,null)}),t[An]=null}};function El(e){this._internalRoot=e}El.prototype.unstable_scheduleHydration=function(e){if(e){var t=xf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Vn.length&&t!==0&&t<Vn[n].priority;n++);Vn.splice(n,0,e),n===0&&Ef(e)}};function Wa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Sl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Wc(){}function uh(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var h=al(l);i.call(h)}}var l=V0(t,r,e,0,null,!1,!1,"",Wc);return e._reactRootContainer=l,e[An]=l.current,zo(e.nodeType===8?e.parentNode:e),Rr(),l}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var a=r;r=function(){var h=al(s);a.call(h)}}var s=Va(e,0,!1,null,null,!1,!1,"",Wc);return e._reactRootContainer=s,e[An]=s.current,zo(e.nodeType===8?e.parentNode:e),Rr(function(){wl(t,s,n,r)}),s}function Rl(e,t,n,r,o){var i=n._reactRootContainer;if(i){var l=i;if(typeof o=="function"){var a=o;o=function(){var s=al(l);a.call(s)}}wl(t,l,e,o)}else l=uh(n,t,e,o,r);return al(l)}gf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=yo(t.pendingLanes);n!==0&&(sa(t,n|1),Ot(t,ct()),(Be&6)===0&&(eo=ct()+500,rr()))}break;case 13:Rr(function(){var r=Fn(e,1);if(r!==null){var o=At();dn(r,e,1,o)}}),Xa(e,1)}};ca=function(e){if(e.tag===13){var t=Fn(e,134217728);if(t!==null){var n=At();dn(t,e,134217728,n)}Xa(e,134217728)}};yf=function(e){if(e.tag===13){var t=Kn(e),n=Fn(e,t);if(n!==null){var r=At();dn(n,e,t,r)}Xa(e,t)}};xf=function(){return He};wf=function(e,t){var n=He;try{return He=e,t()}finally{He=n}};Su=function(e,t,n){switch(t){case"input":if(hu(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=ml(r);if(!o)throw Error(z(90));Qc(r),hu(r,o)}}}break;case"textarea":Zc(e,n);break;case"select":t=n.value,t!=null&&Xr(e,!!n.multiple,t,!1)}};lf=za;uf=Rr;var ah={usingClientEntryPoint:!1,Events:[$o,Nr,ml,rf,of,za]},po={findFiberByHostInstance:pr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},sh={bundleType:po.bundleType,version:po.version,rendererPackageName:po.rendererPackageName,rendererConfig:po.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Nn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=cf(e),e===null?null:e.stateNode},findFiberByHostInstance:po.findFiberByHostInstance||lh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ho=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ho.isDisabled&&ho.supportsFiber))try{sl=ho.inject(sh),xn=ho}catch{}var ho;$t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ah;$t.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wa(t))throw Error(z(200));return ih(e,t,null,n)};$t.createRoot=function(e,t){if(!Wa(e))throw Error(z(299));var n=!1,r="",o=X0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Va(e,1,!1,null,null,n,!1,r,o),e[An]=t.current,zo(e.nodeType===8?e.parentNode:e),new Ga(t)};$t.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=cf(t),e=e===null?null:e.stateNode,e};$t.flushSync=function(e){return Rr(e)};$t.hydrate=function(e,t,n){if(!Sl(t))throw Error(z(200));return Rl(null,e,t,!0,n)};$t.hydrateRoot=function(e,t,n){if(!Wa(e))throw Error(z(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",l=X0;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=V0(t,null,e,1,n??null,o,!1,i,l),e[An]=t.current,zo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new El(t)};$t.render=function(e,t,n){if(!Sl(t))throw Error(z(200));return Rl(null,e,t,!1,n)};$t.unmountComponentAtNode=function(e){if(!Sl(e))throw Error(z(40));return e._reactRootContainer?(Rr(function(){Rl(null,null,e,!1,function(){e._reactRootContainer=null,e[An]=null})}),!0):!1};$t.unstable_batchedUpdates=za;$t.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Sl(n))throw Error(z(200));if(e==null||e._reactInternals===void 0)throw Error(z(38));return Rl(e,t,n,!1,r)};$t.version="18.3.1-next-f1338f8080-20240426"});var j0=Pn((C1,H0)=>{"use strict";function W0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(W0)}catch(e){console.error(e)}}W0(),H0.exports=G0()});var $0=Pn(Ha=>{"use strict";var Y0=j0();Ha.createRoot=Y0.createRoot,Ha.hydrateRoot=Y0.hydrateRoot;var L1});var Q0=Pn(Tl=>{"use strict";var ch=Xt(),fh=Symbol.for("react.element"),dh=Symbol.for("react.fragment"),mh=Object.prototype.hasOwnProperty,ph=ch.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,hh={key:!0,ref:!0,__self:!0,__source:!0};function q0(e,t,n){var r,o={},i=null,l=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)mh.call(t,r)&&!hh.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:fh,type:e,key:i,ref:l,props:o,_owner:ph.current}}Tl.Fragment=dh;Tl.jsx=q0;Tl.jsxs=q0});var gt=Pn((N1,K0)=>{"use strict";K0.exports=Q0()});var S1={};Hd(S1,{clear:()=>E1,show:()=>w1,showIn:()=>x1});var fs=We(Xt()),ds=We($0());var En=We(Xt(),1);var Ya=We(gt(),1),vh=24e5,Pl=4,Z0={"top-left":{anchor:[0,-.2],dir:[0,1]},"top-center":{anchor:[.5,-.2],dir:[0,1]},"top-right":{anchor:[1,-.2],dir:[0,1]},left:{anchor:[-.2,.5],dir:[1,0]},right:{anchor:[1.2,.5],dir:[-1,0]},"bottom-left":{anchor:[0,1.2],dir:[0,-1]},"bottom-center":{anchor:[.5,1.2],dir:[0,-1]},"bottom-right":{anchor:[1,1.2],dir:[0,-1]}},gh=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,yh=`#version 300 es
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
uniform vec4 uPulses[${Pl}];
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
  for (int i = 0; i < ${Pl}; i++) {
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
}`,qt=(e,t,n)=>Math.min(n,Math.max(t,e)),xh=e=>{let t=String(e||"").trim(),n=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);if(n){let o=n[1].length===3?n[1].replace(/./g,i=>i+i):n[1];return[0,2,4].map(i=>parseInt(o.slice(i,i+2),16)/255)}let r=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(t);return r?[r[1],r[2],r[3]].map(o=>qt(parseFloat(o)/255,0,1)):null},J0=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(e.getShaderInfoLog(r)),e.deleteShader(r),null)):null},wh=e=>{let t=J0(e,e.VERTEX_SHADER,gh),n=J0(e,e.FRAGMENT_SHADER,yh),r=t&&n?e.createProgram():null;if(!t||!n||!r)return t&&e.deleteShader(t),n&&e.deleteShader(n),null;if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS))return console.error(e.getProgramInfoLog(r)),e.deleteProgram(r),null;let o={},i=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let l=0;l<i;l++){let a=e.getActiveUniform(r,l);a&&(o[a.name.replace(/\[0\]$/,"")]=e.getUniformLocation(r,a.name))}return{program:r,uniforms:o}},ja=e=>{let t=qt(e,0,1);return t*t*t*(t*(t*6-15)+10)},Eh=({raysOrigin:e="top-center",raysColor:t="#ffffff",raysSpeed:n=1,lightSpread:r=.5,rayLength:o=3,rayDensity:i=1,tilt:l=0,raySharpness:a=.35,glow:s=.6,haze:h=.25,atmosphere:P=1,intensity:b=1,pulsating:T=!1,fadeDistance:U=1,saturation:V=1,followMouse:W=!0,mouseInfluence:Ce=.1,cursorShadow:p=!0,clickPulse:d=!0,noiseAmount:v=0,distortion:k=0,intro:G=!0,lightMode:Q=!1,opacity:Y=1,maxDevicePixelRatio:j=2,className:ce="",style:K})=>{let M=(0,En.useRef)(null),u=(0,En.useRef)(null),f=(0,En.useRef)(null),[me,g]=(0,En.useState)(0),Fe={origin:Z0[e]||Z0["top-center"],color:xh(t)||[1,1,1],speed:Math.max(0,n),spread:Math.max(.001,r),length:Math.max(.01,o),density:qt(i,.1,6),tilt:qt(l,-90,90)*Math.PI/180,sharpness:qt(a,0,1),glow:Math.max(0,s),haze:qt(h,0,1),atmosphere:qt(P,0,1),intensity:Math.max(0,b),pulsating:T,fade:Math.max(.01,U),saturation:Math.max(0,V),follow:W,influence:qt(Ce,0,1),cursorShadow:p,clickPulse:d,noise:qt(v,0,1),distortion:k,intro:G,light:Q,opacity:qt(Y,0,1),maxRatio:qt(j,.5,3)},Le=(0,En.useRef)(Fe);return Le.current=Fe,(0,En.useEffect)(()=>{f.current?.()}),(0,En.useEffect)(()=>{let re=M.current,O=u.current;if(!re||!O)return;let c=O.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),ne=c?wh(c):null;if(!c||!ne)return;let I=window.matchMedia("(prefers-reduced-motion: reduce)").matches,ee=c.createVertexArray(),X={width:1,height:1,ratio:1},ge={x:.5,y:.5,inside:!1,seen:!1},Se={x:.5,y:.5},B={x:.5,y:.5,presence:0},se=[],w=new Float32Array(Pl*4),J=0,A=Le.current.intro&&!I&&me===0?0:1,ie=0,pe=0,ye=!0,Ne=document.visibilityState!=="hidden",ze=!1,Ie=!1,he=()=>{let S=Le.current,R=re.getBoundingClientRect(),le=Math.max(1,R.width),Te=Math.max(1,R.height),Oe=S.density*(.35+.65*S.sharpness),q=Math.max(qt(.35+.3*Oe,.5,2),S.noise>0?1:0),ae=Math.min(window.devicePixelRatio||1,S.maxRatio,q,Math.sqrt(vh/(le*Te))),Ee=Math.max(1,Math.round(le*ae)),xe=Math.max(1,Math.round(Te*ae));(O.width!==Ee||O.height!==xe)&&(O.width=Ee,O.height=xe),X.width=le,X.height=Te,X.ratio=Ee/le},ve=()=>{Ie=!0,Re()},we=S=>{if(ie=0,Ie&&(Ie=!1,he()),ze)return;let R=Le.current,le=qt((S-pe)/1e3||0,0,.05);pe=Math.max(pe,S),J+=le*R.speed*(I?.35:1),A<1&&(A=Math.min(1,A+le/1.8));let Te=1-Math.exp(-le/.2),Oe=R.follow&&ge.seen?ge.x:.5,q=R.follow&&ge.seen?ge.y:.5;Se.x+=(Oe-Se.x)*Te,Se.y+=(q-Se.y)*Te;let ae=1-Math.exp(-le/.08);B.x+=(ge.x-B.x)*ae,B.y+=(ge.y-B.y)*ae;let Ee=ge.inside&&R.cursorShadow&&!I;B.presence+=((Ee?1:0)-B.presence)*(1-Math.exp(-le/(Ee?.25:.5)));for(let lt=se.length-1;lt>=0;lt--)se[lt].age+=le,se[lt].age>=2&&se.splice(lt,1);w.fill(0),se.forEach((lt,qe)=>{let $e=lt.age;w[qe*4]=.05+$e*1.05,w[qe*4+1]=.14+$e*.14,w[qe*4+2]=.9*ja($e/.15)*(1-ja($e/2))});let xe=X.width,Ge=X.height,je=R.origin.anchor[0]*xe,tt=R.origin.anchor[1]*Ge,_=Math.cos(R.tilt),fe=Math.sin(R.tilt),de=R.origin.dir[0]*_-R.origin.dir[1]*fe,Me=R.origin.dir[0]*fe+R.origin.dir[1]*_;if(R.follow&&R.influence>0){let lt=Se.x*xe-je,qe=Se.y*Ge-tt,$e=Math.hypot(lt,qe)||1,rn=de+(lt/$e-de)*R.influence,on=Me+(qe/$e-Me)*R.influence,Xe=Math.hypot(rn,on)||1;de=rn/Xe,Me=on/Xe}let Ye=1-Math.pow(1-A,3);c.viewport(0,0,O.width,O.height),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.useProgram(ne.program),c.bindVertexArray(ee);let be=ne.uniforms;c.uniform2f(be.uResolution,O.width,O.height),c.uniform1f(be.uScale,X.ratio),c.uniform1f(be.uTime,J),c.uniform2f(be.uSource,je,tt),c.uniform2f(be.uAim,de,Me),c.uniform1f(be.uReach,Math.max(xe,Ge)),c.uniform3f(be.uColor,R.color[0],R.color[1],R.color[2]),c.uniform1f(be.uSpread,R.spread),c.uniform1f(be.uLength,R.length),c.uniform1f(be.uFade,R.fade),c.uniform1f(be.uSaturation,R.saturation),c.uniform1f(be.uPulsating,R.pulsating?1:0),c.uniform1f(be.uNoise,R.noise),c.uniform1f(be.uDistortion,R.distortion),c.uniform1f(be.uDensity,R.density),c.uniform1f(be.uSharpness,R.sharpness),c.uniform1f(be.uGlow,R.glow),c.uniform1f(be.uHaze,R.haze),c.uniform1f(be.uAtmosphere,R.atmosphere),c.uniform1f(be.uIntensity,R.intensity),c.uniform4f(be.uShadow,B.x*xe,B.y*Ge,B.presence,16),c.uniform4fv(be.uPulses,w),c.uniform2f(be.uIntro,Ye*2.6,ja(A/.5)),c.uniform1f(be.uLight,R.light?1:0),c.uniform1f(be.uOpacity,R.opacity),c.drawArrays(c.TRIANGLES,0,3);let ft=Math.abs(Se.x-Oe)>1e-4||Math.abs(Se.y-q)>1e-4||B.presence>.001&&Math.abs(B.x-ge.x)+Math.abs(B.y-ge.y)>1e-4||Math.abs((Ee?1:0)-B.presence)>.001||se.length>0;(R.speed>0||A<1||ft)&&ye&&Ne&&(ie=requestAnimationFrame(we))},Re=()=>{ie||ze||!ye||!Ne||(pe=performance.now(),ie=requestAnimationFrame(we))};f.current=()=>{ve(),Re()};let Z=S=>{let R=re.getBoundingClientRect();return{x:(S.clientX-R.left)/Math.max(1,R.width),y:(S.clientY-R.top)/Math.max(1,R.height),inside:S.clientX>=R.left&&S.clientX<=R.right&&S.clientY>=R.top&&S.clientY<=R.bottom}},$=S=>{let R=Z(S);!ge.inside&&R.inside&&(B.x=R.x,B.y=R.y),ge.x=R.x,ge.y=R.y,ge.inside=R.inside,ge.seen=!0,Re()},E=S=>{let R=Le.current;!Z(S).inside||!R.clickPulse||I||(se.push({age:0}),se.length>Pl&&se.shift(),Re())},x=()=>{ge.inside=!1,Re()},te=S=>{S.pointerType!=="mouse"&&x()};window.addEventListener("pointermove",$,{passive:!0}),window.addEventListener("pointerdown",E,{passive:!0}),window.addEventListener("pointerup",te,{passive:!0}),window.addEventListener("pointercancel",te,{passive:!0}),document.documentElement.addEventListener("pointerleave",x);let _e=S=>{S.preventDefault(),ze=!0,cancelAnimationFrame(ie),ie=0},F=()=>g(S=>S+1);O.addEventListener("webglcontextlost",_e),O.addEventListener("webglcontextrestored",F);let H=new ResizeObserver(()=>{ve(),Re()});H.observe(re);let ue=new IntersectionObserver(S=>{ye=S.some(R=>R.isIntersecting),Re()});ue.observe(re);let N=()=>{Ne=document.visibilityState!=="hidden",Re()};return document.addEventListener("visibilitychange",N),ve(),Re(),()=>{cancelAnimationFrame(ie),f.current=null,H.disconnect(),ue.disconnect(),window.removeEventListener("pointermove",$),window.removeEventListener("pointerdown",E),window.removeEventListener("pointerup",te),window.removeEventListener("pointercancel",te),document.documentElement.removeEventListener("pointerleave",x),document.removeEventListener("visibilitychange",N),O.removeEventListener("webglcontextlost",_e),O.removeEventListener("webglcontextrestored",F),c.isContextLost()||(c.deleteVertexArray(ee),c.deleteProgram(ne.program))}},[me]),(0,Ya.jsx)("div",{ref:M,className:`light-rays${ce?` ${ce}`:""}`,style:K,children:(0,Ya.jsx)("canvas",{ref:u,className:"light-rays__canvas","aria-hidden":"true"})})},ed=Eh;var Mr=We(Xt(),1);var id=We(gt(),1),rd=4,or=4,td=.11,$a=1.3,Sh=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,Rh=`#version 300 es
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
uniform vec4 uStrikes[${or}];
uniform vec4 uStrikeInfo[${or}];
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

  for (int b = 0; b < ${rd}; b++) {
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

  for (int j = 0; j < ${or}; j++) {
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
`,Th=e=>{let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e).trim());if(!t)return[.5,.6,1];let n=t[1].length===3?t[1].replace(/./g,r=>r+r):t[1];return[0,2,4].map(r=>parseInt(n.slice(r,r+2),16)/255)},Ph=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)},nd=(e,t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},Mh=["uResolution","uPhase","uColor","uIntensity","uSize","uThickness","uGlow","uFlicker","uBranches","uXOffset","uAngle","uSpread","uBolts","uPointer","uStrikes","uStrikeInfo","uFlash","uIntro","uLight","uFade","uOpacity"],bh=({color:e="#4d6bff",bolts:t=1,spread:n=.6,branches:r=.5,xOffset:o=0,angle:i=0,size:l=1,thickness:a=1,glow:s=1,intensity:h=1,speed:P=1,flicker:b=.6,mouseInteraction:T=!0,mouseStrength:U=1,clickStrike:V=!0,intro:W=!0,fade:Ce=0,opacity:p=1,lightMode:d=!1,paused:v=!1,dpr:k,className:G="",style:Q})=>{let Y=(0,Mr.useRef)(null),j=(0,Mr.useRef)(null),ce={color:e,bolts:t,spread:n,branches:r,xOffset:o,angle:i,size:l,thickness:a,glow:s,intensity:h,speed:P,flicker:b,mouseInteraction:T,mouseStrength:U,clickStrike:V,intro:W,fade:Ce,opacity:p,lightMode:d,paused:v,dpr:k},K=(0,Mr.useRef)(ce);return K.current=ce,(0,Mr.useEffect)(()=>{let M=Y.current;if(!M)return;let u=M.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!u)return;let f=u.createProgram();if(u.attachShader(f,nd(u,u.VERTEX_SHADER,Sh)),u.attachShader(f,nd(u,u.FRAGMENT_SHADER,Rh)),u.linkProgram(f),!u.getProgramParameter(f,u.LINK_STATUS))return;let me=Object.fromEntries(Mh.map(Z=>[Z,u.getUniformLocation(f,Z)])),g=u.createBuffer();u.bindBuffer(u.ARRAY_BUFFER,g),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),u.STATIC_DRAW);let Fe=u.getAttribLocation(f,"aPosition"),Le=window.matchMedia("(prefers-reduced-motion: reduce)").matches,re={width:1,height:1,left:0,top:0},O={x:0,y:0,vx:0,vy:0,tx:0,ty:0,presence:0,inside:!1},c=Array.from({length:or},()=>({x:0,y:0,born:-1,seed:0,reach:2})),ne=new Float32Array(or*4),I=new Float32Array(or*4),ee=0,X=.21,ge=K.current.intro&&!Le?-1:null,Se=!0,B=0,se=0,w=!1,J=()=>{let Z=M.getBoundingClientRect(),$=Math.min(K.current.dpr??window.devicePixelRatio??1,2);re.width=Math.max(1,Z.width),re.height=Math.max(1,Z.height),re.left=Z.left,re.top=Z.top;let E=Math.max(1,Math.round(re.width*$)),x=Math.max(1,Math.round(re.height*$));(M.width!==E||M.height!==x)&&(M.width=E,M.height=x)},A=(Z,$)=>[(2*Z-re.width)/re.height,(re.height-2*$)/re.height],ie=Z=>{let $=K.current,E=Th($.color),x=0;for(let H=0;H<or;H++){let ue=c[H],N=ue.born<0?-1:(Z-ue.born)/1e3,S=H*4;if(N<0||N>$a){ne.fill(0,S,S+4),I.fill(0,S,S+4);continue}let R=Math.min(1,N/td),le=N-td,Te=.45+.35*R;le>=0&&(Te=1.8*Math.exp(-le*5.5)*(.85+.2*Math.sin(le*70)),le>.17&&(Te+=Math.exp(-(le-.17)*9)),le>.33&&(Te+=.7*Math.exp(-(le-.33)*10)),x+=.5*Math.exp(-le*9),le>.17&&(x+=.25*Math.exp(-(le-.17)*12))),Te*=1-Ph((N-($a-.4))/.4),ne[S]=ue.x,ne[S+1]=ue.y,ne[S+2]=ue.reach*(1-R**1.6),ne[S+3]=Te,I[S]=ue.seed,I[S+1]=ue.reach,I[S+2]=le>=0?1:0,I[S+3]=0}let te=ge===null?1:ge<0?0:Math.min(1,(Z-ge)/420),[_e,F]=A(O.x,O.y);u.viewport(0,0,M.width,M.height),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.useProgram(f),u.bindBuffer(u.ARRAY_BUFFER,g),u.enableVertexAttribArray(Fe),u.vertexAttribPointer(Fe,2,u.FLOAT,!1,0,0),u.uniform2f(me.uResolution,M.width,M.height),u.uniform1f(me.uPhase,X),u.uniform3f(me.uColor,E[0],E[1],E[2]),u.uniform1f(me.uIntensity,Math.max(0,$.intensity)),u.uniform1f(me.uSize,Math.max(.05,$.size)),u.uniform1f(me.uThickness,Math.max(0,$.thickness)),u.uniform1f(me.uGlow,Math.max(.01,$.glow)),u.uniform1f(me.uFlicker,Le?0:Math.min(1,Math.max(0,$.flicker))),u.uniform1f(me.uBranches,Math.min(1,Math.max(0,$.branches))),u.uniform1f(me.uXOffset,$.xOffset),u.uniform1f(me.uAngle,$.angle*Math.PI/180),u.uniform1f(me.uSpread,$.spread),u.uniform1i(me.uBolts,Math.min(rd,Math.max(1,Math.round($.bolts)))),u.uniform4f(me.uPointer,_e,F,O.presence,Math.max(0,$.mouseStrength)),u.uniform4fv(me.uStrikes,ne),u.uniform4fv(me.uStrikeInfo,I),u.uniform1f(me.uFlash,Math.min(1,x)),u.uniform1f(me.uIntro,te),u.uniform1f(me.uLight,$.lightMode?1:0),u.uniform1f(me.uFade,Math.min(1,Math.max(0,$.fade))),u.uniform1f(me.uOpacity,Math.min(1,Math.max(0,$.opacity))),u.drawArrays(u.TRIANGLE_STRIP,0,4)},pe=Z=>{if(B=0,w||!Se||document.hidden)return;let $=K.current,E=Math.min(.05,(Z-se)/1e3||0);se=Z,ge!==null&&ge<0&&(ge=Z),!$.paused&&!Le&&(X=(X+E*Math.max(0,$.speed)/10)%1);let x=Math.max(1,Math.ceil(E/(1/120))),te=E/x;for(let S=0;S<x;S++)O.vx+=(120*(O.tx-O.x)-19*O.vx)*te,O.vy+=(120*(O.ty-O.y)-19*O.vy)*te,O.x+=O.vx*te,O.y+=O.vy*te;let _e=$.mouseInteraction&&O.inside&&!Le?1:0;O.presence+=(_e-O.presence)*(1-Math.exp(-E/(_e>O.presence?.3:.55))),ie(Z);let F=c.some(S=>S.born>=0&&Z-S.born<$a*1e3+50),H=ge!==null&&Z-ge<450,ue=!$.paused&&!Le&&$.speed>0,N=Math.abs(_e-O.presence)>.002||Math.abs(O.vx)+Math.abs(O.vy)>.5;(ue||F||H||N)&&(B=requestAnimationFrame(pe))},ye=()=>{B||w||!Se||document.hidden||(se=performance.now(),B=requestAnimationFrame(pe))},Ne=Z=>{let $=M.getBoundingClientRect(),E=Z.clientX-$.left,x=Z.clientY-$.top;return[E,x,E>=0&&x>=0&&E<=$.width&&x<=$.height]},ze=Z=>{let[$,E,x]=Ne(Z);x&&!O.inside&&O.presence<.02&&(O.x=$,O.y=E,O.vx=O.vy=0),O.tx=$,O.ty=E,O.inside=x,K.current.mouseInteraction&&ye()},Ie=Z=>{Z.relatedTarget||(O.inside=!1,ye())},he=Z=>{if(!K.current.clickStrike||Le)return;let[$,E,x]=Ne(Z);if(!x)return;let[te,_e]=A($,E),F=K.current.angle*Math.PI/180,H=Math.sin(F),ue=Math.cos(F),N=re.width/re.height*Math.abs(H)+Math.abs(ue),S=c[ee];ee=(ee+1)%or,S.x=te,S.y=_e,S.reach=N-(-H*te+ue*_e)+.2,S.born=performance.now(),S.seed=Math.random()*100,ye()};window.addEventListener("pointermove",ze,{passive:!0}),window.addEventListener("pointerdown",he,{passive:!0}),window.addEventListener("pointerout",Ie);let ve=new ResizeObserver(()=>{J(),ie(performance.now()),ye()});ve.observe(M);let we=new IntersectionObserver(([Z])=>{Se=Z.isIntersecting,Se&&ye()});we.observe(M);let Re=()=>{document.hidden||ye()};return document.addEventListener("visibilitychange",Re),J(),ie(performance.now()),ye(),j.current={refresh:()=>{J(),ie(performance.now()),ye()}},()=>{w=!0,cancelAnimationFrame(B),ve.disconnect(),we.disconnect(),window.removeEventListener("pointermove",ze),window.removeEventListener("pointerdown",he),window.removeEventListener("pointerout",Ie),document.removeEventListener("visibilitychange",Re),u.deleteBuffer(g),u.deleteProgram(f),j.current=null}},[]),(0,Mr.useEffect)(()=>{j.current?.refresh()},[e,t,n,r,o,i,l,a,s,h,P,b,Ce,p,d,v,k]),(0,id.jsx)("canvas",{ref:Y,className:`lightning-container ${G}`.trim(),style:Q})},od=bh;var ir=We(Xt(),1);var Qa=We(gt(),1),kh=`#version 300 es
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
`,Ch=`#version 300 es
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
`,ld=e=>{let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e).trim());if(!t)return[1,1,1];let n=t[1].length===3?t[1].replace(/./g,r=>r+r):t[1];return[0,2,4].map(r=>parseInt(n.slice(r,r+2),16)/255)},qa=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)},Lh=e=>{let n=e-1;return 1+n*n*((1.9+1)*n+1.9)},ud=(e,t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},_h=({dotSize:e=5,gap:t=18,baseColor:n="#3a3446",activeColor:r="#ffffff",proximity:o=140,strength:i=1,bounce:l=.6,tension:a=.4,returnDuration:s=.8,shockRadius:h=320,shockStrength:P=5,swell:b=.8,stretch:T=.5,glow:U=.5,shape:V="circle",fade:W=0,opacity:Ce=1,intro:p=!0,mouseInteraction:d=!0,clickShock:v=!0,paused:k=!1,dpr:G,className:Q="",style:Y})=>{let j=(0,ir.useRef)(null),ce=(0,ir.useRef)(null),K={dotSize:e,gap:t,baseColor:n,activeColor:r,proximity:o,strength:i,bounce:l,tension:a,returnDuration:s,shockRadius:h,shockStrength:P,swell:b,stretch:T,glow:U,shape:V,fade:W,opacity:Ce,intro:p,mouseInteraction:d,clickShock:v,paused:k,dpr:G},M=(0,ir.useRef)(K);return M.current=K,(0,ir.useEffect)(()=>{let u=j.current;if(!u)return;let f=u.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!f)return;let me=f.createProgram();if(f.attachShader(me,ud(f,f.VERTEX_SHADER,kh)),f.attachShader(me,ud(f,f.FRAGMENT_SHADER,Ch)),f.linkProgram(me),!f.getProgramParameter(me,f.LINK_STATUS))return;let g={};for(let N of["uResolution","uSize","uSwell","uStretch","uGlow","uBase","uActive","uOpacity","uFade","uShape"])g[N]=f.getUniformLocation(me,N);let Fe=f.createVertexArray();f.bindVertexArray(Fe);let Le=f.createBuffer();f.bindBuffer(f.ARRAY_BUFFER,Le),f.bufferData(f.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),f.STATIC_DRAW),f.enableVertexAttribArray(0),f.vertexAttribPointer(0,2,f.FLOAT,!1,0,0);let re=f.createBuffer();f.bindBuffer(f.ARRAY_BUFFER,re),f.enableVertexAttribArray(1),f.vertexAttribPointer(1,4,f.FLOAT,!1,24,0),f.vertexAttribDivisor(1,1),f.enableVertexAttribArray(2),f.vertexAttribPointer(2,2,f.FLOAT,!1,24,16),f.vertexAttribDivisor(2,1),f.bindVertexArray(null);let O=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c={width:0,height:0,left:0,top:0,ratio:1},ne={count:0,cols:1,rows:1,cell:1,centerX:0,centerY:0,reach:1},I=new Float32Array(0),ee=new Float32Array(0),X=new Float32Array(0),ge=new Float32Array(0),Se=new Float32Array(0),B=new Float32Array(0),se=new Float32Array(0),w=new Float32Array(0),J={x:0,y:0,vx:0,vy:0,time:0,inside:!1,presence:0},A=[],ie=M.current.intro&&!O?-1:null,pe=!0,ye=0,Ne=0,ze=()=>{let{dotSize:N,gap:S}=M.current,R=Math.max(2,N+S),le=Math.max(1,Math.floor((c.width+S)/R)),Te=Math.max(1,Math.floor((c.height+S)/R)),Oe=(c.width-(le*R-S))/2+N/2,q=(c.height-(Te*R-S))/2+N/2,ae=le*Te;I=new Float32Array(ae*2),ee=new Float32Array(ae*2),X=new Float32Array(ae*2),ge=new Float32Array(ae*2),Se=new Float32Array(ae*2),B=new Float32Array(ae*4),se=new Float32Array(ae),w=new Float32Array(ae*6);for(let Ee=0;Ee<Te;Ee++)for(let xe=0;xe<le;xe++){let Ge=(Ee*le+xe)*2;I[Ge]=Oe+xe*R,I[Ge+1]=q+Ee*R}Object.assign(ne,{count:ae,cols:le,rows:Te,cell:R,centerX:c.width/2,centerY:c.height/2,reach:Math.hypot(c.width,c.height)/2}),f.bindBuffer(f.ARRAY_BUFFER,re),f.bufferData(f.ARRAY_BUFFER,w.byteLength,f.DYNAMIC_DRAW)},Ie=()=>{let N=u.getBoundingClientRect(),S=Math.min(M.current.dpr??window.devicePixelRatio??1,2),R=Math.max(1,Math.round(N.width)),le=Math.max(1,Math.round(N.height));Object.assign(c,{width:R,height:le,left:N.left,top:N.top,ratio:S}),u.width=Math.round(R*S),u.height=Math.round(le*S),ze(),ve(performance.now())},he=(N,S)=>{let R=M.current,le=O?0:1,Te=1-.85*Math.min(1,Math.max(0,R.bounce)),Oe=4/(Te*Math.max(.2,R.returnDuration)),q=Oe*Oe,ae=2*Te*Oe,Ee=Math.max(1,R.proximity),xe=Math.hypot(J.vx,J.vy),Ge=R.mouseInteraction&&J.inside?6500*Math.tanh(xe/900)*R.strength*le:0,je=xe>.001?J.vx/xe:0,tt=xe>.001?J.vy/xe:0,_=ne.cell*1.4,fe=650,de=A.map(Xe=>{let Ue=(S-Xe.start)/1e3*fe,ut=qa(1-Ue/Math.max(1,R.shockRadius));return{...Xe,front:Ue,amplitude:ut*R.shockStrength*ne.cell*.24*le}}),Me=(Math.max(0,R.tension)*900)**2/(ne.cell*ne.cell),Ye=Math.sqrt(Me)*.06,be=Math.sqrt(q+8*Me)+ae+8*Ye,ft=Math.min(24,Math.max(1,Math.ceil(N/Math.min(1/120,1.2/be)))),pt=N/ft;for(let Xe=0;Xe<ne.count;Xe++){let Ue=Xe*2,ut=I[Ue],ke=I[Ue+1],Rt=0,Ut=0;if(Ge>0){let y=ut+ee[Ue]-J.x,L=ke+ee[Ue+1]-J.y,C=Math.hypot(y,L);if(C<Ee){let D=qa(1-C/Ee)*Ge,Ae=C>.001?y/C:0,Pe=C>.001?L/C:0;Rt+=D*(je+Ae*.6),Ut+=D*(tt+Pe*.6)}}let Bt=0,Vt=0,Ve=0,at=0;for(let y of de){if(y.amplitude<=0)continue;let L=ut-y.x,C=ke-y.y,D=Math.hypot(L,C),Ae=(D-y.front)/_;if(Math.abs(Ae)<3&&D>.001){let Pe=L/D,dt=C/D,st=Math.exp(-Ae*Ae),Ct=y.amplitude*st,Tn=y.amplitude*2*Ae*st/_*fe;Bt+=Pe*Ct,Vt+=dt*Ct,Ve+=Pe*Tn,at+=dt*Tn,Rt+=Pe*Ct*q*.35,Ut+=dt*Ct*q*.35}}ge[Ue]=Rt,ge[Ue+1]=Ut;let m=Xe*4;B[m]=Bt,B[m+1]=Vt,B[m+2]=Ve,B[m+3]=at}let{cols:lt,rows:qe}=ne,$e=lt*2;for(let Xe=0;Xe<ft;Xe++){for(let Ue=0;Ue<qe;Ue++)for(let ut=0;ut<lt;ut++){let ke=(Ue*lt+ut)*2,Rt=ge[ke]-q*ee[ke]-ae*X[ke],Ut=ge[ke+1]-q*ee[ke+1]-ae*X[ke+1];if(Me>0){let Bt=-4*ee[ke],Vt=-4*ee[ke+1],Ve=-4*X[ke],at=-4*X[ke+1];ut>0&&(Bt+=ee[ke-2],Vt+=ee[ke-1],Ve+=X[ke-2],at+=X[ke-1]),ut<lt-1&&(Bt+=ee[ke+2],Vt+=ee[ke+3],Ve+=X[ke+2],at+=X[ke+3]),Ue>0&&(Bt+=ee[ke-$e],Vt+=ee[ke-$e+1],Ve+=X[ke-$e],at+=X[ke-$e+1]),Ue<qe-1&&(Bt+=ee[ke+$e],Vt+=ee[ke+$e+1],Ve+=X[ke+$e],at+=X[ke+$e+1]),Rt+=Me*Bt+Ye*Ve,Ut+=Me*Vt+Ye*at}Se[ke]=X[ke]+Rt*pt,Se[ke+1]=X[ke+1]+Ut*pt}for(let Ue=0;Ue<ee.length;Ue++)X[Ue]=Se[Ue],ee[Ue]+=X[Ue]*pt}for(let Xe=0;Xe<ne.count;Xe++){let Ue=Xe*2,ut=Xe*4;se[Xe]=Math.min(1,Math.hypot(X[Ue]+B[ut+2],X[Ue+1]+B[ut+3])/380*.85+Math.hypot(ee[Ue]+B[ut],ee[Ue+1]+B[ut+1])/(ne.cell*2.2)*.35)}for(let Xe=A.length-1;Xe>=0;Xe--)de[Xe].front>R.shockRadius+_*3&&A.splice(Xe,1);let rn=1-Math.exp(-N/.08);J.vx-=J.vx*rn,J.vy-=J.vy*rn;let on=R.mouseInteraction&&J.inside?1:0;J.presence+=(on-J.presence)*(1-Math.exp(-N/.2))},ve=N=>{let S=M.current,R=Math.max(1,S.proximity),Te=(ie===null?1/0:ie<0?0:(N-ie)/1e3)*ne.reach*1.25,Oe=ne.cell*4;for(let Ee=0;Ee<ne.count;Ee++){let xe=Ee*2,Ge=Ee*4,je=I[xe]+ee[xe]+B[Ge],tt=I[xe+1]+ee[xe+1]+B[Ge+1],_=se[Ee];if(J.presence>.001){let Me=Math.hypot(je-J.x,tt-J.y);Me<R&&(_=Math.max(_,qa(1-Me/R)*.4*J.presence))}let fe=1;if(ie!==null){let Me=Math.hypot(I[xe]-ne.centerX,I[xe+1]-ne.centerY),Ye=Math.min(1,Math.max(0,(Te-Me)/Oe));fe=Ye>=1?1:Math.max(0,Lh(Ye)),_=Math.max(_,Math.sin(Ye*Math.PI)*.6)}let de=Ee*6;w[de]=je,w[de+1]=tt,w[de+2]=X[xe]+B[Ge+2],w[de+3]=X[xe+1]+B[Ge+3],w[de+4]=_,w[de+5]=fe}let q=ld(S.baseColor),ae=ld(S.activeColor);f.viewport(0,0,u.width,u.height),f.clearColor(0,0,0,0),f.clear(f.COLOR_BUFFER_BIT),f.enable(f.BLEND),f.blendFunc(f.ONE,f.ONE_MINUS_SRC_ALPHA),f.useProgram(me),f.uniform2f(g.uResolution,c.width,c.height),f.uniform1f(g.uSize,Math.max(.5,S.dotSize)),f.uniform1f(g.uSwell,O?0:Math.max(0,S.swell)),f.uniform1f(g.uStretch,O?0:Math.max(0,S.stretch)),f.uniform1f(g.uGlow,Math.max(0,S.glow)),f.uniform3f(g.uBase,q[0],q[1],q[2]),f.uniform3f(g.uActive,ae[0],ae[1],ae[2]),f.uniform1f(g.uOpacity,Math.min(1,Math.max(0,S.opacity))),f.uniform1f(g.uFade,Math.min(1,Math.max(0,S.fade))),f.uniform1i(g.uShape,S.shape==="square"?1:0),f.bindVertexArray(Fe),f.bindBuffer(f.ARRAY_BUFFER,re),f.bufferSubData(f.ARRAY_BUFFER,0,w),f.drawArraysInstanced(f.TRIANGLE_STRIP,0,4,ne.count),f.bindVertexArray(null)},we=N=>{if(A.length)return!1;if(ie!==null){if(ie<0||(N-ie)/1e3<1.6)return!1;ie=null}if(Math.abs(J.vx)+Math.abs(J.vy)>1)return!1;let S=M.current.mouseInteraction&&J.inside?1:0;if(Math.abs(S-J.presence)>.002)return!1;for(let R=0;R<ee.length;R++)if(Math.abs(ee[R])>.02||Math.abs(X[R])>.5)return!1;return!0},Re=N=>{if(ye=0,M.current.paused||!pe)return;ie!==null&&ie<0&&(ie=N);let S=Math.min(.05,(N-Ne)/1e3||0);Ne=N,he(S,N),ve(N),we(N)||(ye=requestAnimationFrame(Re))},Z=()=>{ye||M.current.paused||!pe||(Ne=performance.now(),ye=requestAnimationFrame(Re))},$=N=>{let S=u.getBoundingClientRect();return c.left=S.left,c.top=S.top,[N.clientX-S.left,N.clientY-S.top]},E=N=>{if(!M.current.mouseInteraction)return;let[S,R]=$(N),le=S>=0&&R>=0&&S<=c.width&&R<=c.height,Te=N.timeStamp||performance.now();if(le&&J.inside&&J.time){let Oe=Math.max(4,Te-J.time)/1e3,q=(S-J.x)/Oe,ae=(R-J.y)/Oe;J.vx+=(q-J.vx)*.6,J.vy+=(ae-J.vy)*.6}else J.vx=0,J.vy=0;J.x=S,J.y=R,J.time=Te,(le!==J.inside||le)&&(J.inside=le,Z())},x=()=>{J.inside=!1,J.time=0,Z()},te=N=>{N.relatedTarget||x()},_e=N=>{if(!M.current.clickShock||O)return;let[S,R]=$(N);S<0||R<0||S>c.width||R>c.height||(A.push({x:S,y:R,start:performance.now()}),A.length>6&&A.shift(),Z())};window.addEventListener("pointermove",E,{passive:!0}),window.addEventListener("pointerdown",_e,{passive:!0}),window.addEventListener("pointerout",te),window.addEventListener("blur",x);let F=new ResizeObserver(()=>{Ie(),Z()});F.observe(u);let H=new IntersectionObserver(([N])=>{pe=N.isIntersecting,pe&&Z()});H.observe(u);let ue=()=>{document.hidden?(cancelAnimationFrame(ye),ye=0):Z()};return document.addEventListener("visibilitychange",ue),Ie(),Z(),ce.current={rebuild:()=>{ze(),ve(performance.now()),Z()},refresh:()=>{ve(performance.now()),Z()}},()=>{cancelAnimationFrame(ye),F.disconnect(),H.disconnect(),window.removeEventListener("pointermove",E),window.removeEventListener("pointerdown",_e),window.removeEventListener("pointerout",te),window.removeEventListener("blur",x),document.removeEventListener("visibilitychange",ue),f.deleteBuffer(Le),f.deleteBuffer(re),f.deleteVertexArray(Fe),f.deleteProgram(me),ce.current=null}},[]),(0,ir.useEffect)(()=>{ce.current?.rebuild()},[e,t]),(0,ir.useEffect)(()=>{ce.current?.refresh()},[n,r,b,T,U,V,W,Ce,k,o,d]),(0,Qa.jsx)("div",{className:`dot-grid ${Q}`.trim(),style:Y,children:(0,Qa.jsx)("canvas",{ref:j,className:"dot-grid__canvas"})})},ad=_h;var Sn=We(Xt(),1);var Ja=We(gt(),1),sd=4,cd=4,Ah=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,Fh=`#version 300 es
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
}`,Dh=`#version 300 es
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
}`,Nh=`#version 300 es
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
}`,Ih=`#version 300 es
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
}`,fd={low:.35,medium:.5,high:.7},dd=.2,zh=2.4,md=1.5,pd={rotate:0,rotate3d:1,hover:2},lr=(e,t,n)=>Math.min(n,Math.max(t,e)),hd=e=>{if(e==null)return 0;if(typeof e=="number")return e;let t=parseFloat(String(e).trim().replace("px",""));return Number.isNaN(t)?0:t},Ka=e=>{let t=Math.cos(e),n=Math.sin(e);return[1,0,0,0,t,-n,0,n,t]},Za=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,0,n,0,1,0,-n,0,t]},Oh=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,-n,0,n,t,0,0,0,1]},Qo=(e,t)=>{let n=new Float32Array(9);for(let r=0;r<3;r++)for(let o=0;o<3;o++)n[r*3+o]=e[o]*t[r*3]+e[3+o]*t[r*3+1]+e[6+o]*t[r*3+2];return n},vd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},Ml=(e,t)=>{let n=vd(e,e.VERTEX_SHADER,Ah),r=vd(e,e.FRAGMENT_SHADER,t),o=e.createProgram();if(!n||!r||!o)return null;if(e.attachShader(o,n),e.attachShader(o,r),e.bindAttribLocation(o,0,"aPosition"),e.linkProgram(o),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(o,e.LINK_STATUS))return e.deleteProgram(o),null;let i={},l=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let a=0;a<l;a++){let s=e.getActiveUniform(o,a);s&&(i[s.name.replace(/\[0\]$/,"")]=e.getUniformLocation(o,s.name))}return{program:o,uniforms:i}},Uh=({colors:e,intensity:t=2,speed:n=.5,animationType:r="rotate3d",distort:o=0,rayCount:i=0,rayWidth:l=1,zoom:a=1,twist:s=0,flow:h=0,centerFade:P=1,grain:b=.8,glow:T=0,offset:U,mouseInteraction:V=!0,mouseStrength:W=.5,hoverDampness:Ce=.25,clickBurst:p=!0,intro:d=!0,fade:v=0,quality:k="high",resolution:G,lightMode:Q=!1,mixBlendMode:Y,paused:j=!1,dpr:ce,className:K="",style:M})=>{let u=(0,Sn.useRef)(null),f=(0,Sn.useRef)(null),me=(0,Sn.useRef)(null),g=(0,Sn.useRef)(null),[Fe,Le]=(0,Sn.useState)(0);return g.current={colors:Array.isArray(e)?e.slice(0,64).map(String):[],intensity:Math.max(0,t),speed:n,animation:pd[r]??pd.rotate3d,distort:Math.max(0,o),rayCount:Math.max(0,Math.floor(i??0)),rayWidth:lr(l,.2,2.5),zoom:Math.max(.05,a),twist:s,flow:h,centerFade:lr(P,.5,3),grain:lr(b,.3,1),glow:Math.max(0,T),offsetX:hd(U?.x),offsetY:hd(U?.y),mouseInteraction:V,mouseStrength:Math.max(0,W),hoverDampness:lr(Ce,0,1),clickBurst:p,intro:d,fade:lr(v,0,1),scale:lr(G??fd[k]??fd.high,dd,1),lightMode:Q,paused:j,dpr:ce},(0,Sn.useEffect)(()=>{let re=u.current,O=f.current,c=O?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!re||!O||!c)return;let ne=!!c.getExtension("EXT_color_buffer_float"),I=Ml(c,Fh),ee=Ml(c,Dh),X=Ml(c,Nh),ge=Ml(c,Ih);if(!I||!ee||!X||!ge)return;let Se=_=>{_.preventDefault()},B=()=>Le(_=>_+1);O.addEventListener("webglcontextlost",Se),O.addEventListener("webglcontextrestored",B);let se=c.createBuffer(),w=c.createVertexArray();c.bindVertexArray(w),c.bindBuffer(c.ARRAY_BUFFER,se),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0);let J=ne?c.RGBA16F:c.RGBA8,A=ne?1:.25,ie=()=>({texture:null,framebuffer:c.createFramebuffer(),width:0,height:0}),pe=ie(),ye=Array.from({length:sd},()=>[ie(),ie()]),Ne=(_,fe,de)=>{_.texture&&_.width===fe&&_.height===de||(_.texture&&c.deleteTexture(_.texture),_.texture=c.createTexture(),_.width=fe,_.height=de,c.bindTexture(c.TEXTURE_2D,_.texture),c.texStorage2D(c.TEXTURE_2D,1,J,fe,de),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.bindFramebuffer(c.FRAMEBUFFER,_.framebuffer),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,_.texture,0))},ze=(_,fe)=>(c.bindFramebuffer(c.FRAMEBUFFER,_?_.framebuffer:null),c.viewport(0,0,_?_.width:O.width,_?_.height:O.height),c.useProgram(fe.program),fe.uniforms),Ie=(_,fe)=>{c.activeTexture(c.TEXTURE0+_),c.bindTexture(c.TEXTURE_2D,fe)},he=c.createTexture(),ve=null,we=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),Re=_=>{if(!we)return[255,255,255];we.clearRect(0,0,1,1),we.fillStyle="#ffffff",we.fillStyle=_,we.fillRect(0,0,1,1);let[fe,de,Me]=we.getImageData(0,0,1,1).data;return[fe,de,Me]},Z=_=>{let fe=_.join("|");if(fe===ve)return;ve=fe;let de=Math.max(1,_.length),Me=new Uint8Array(de*4).fill(255);_.forEach((Ye,be)=>Me.set(Re(Ye),be*4)),c.bindTexture(c.TEXTURE_2D,he),c.pixelStorei(c.UNPACK_ALIGNMENT,1),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,de,1,0,c.RGBA,c.UNSIGNED_BYTE,Me),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)},$=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,E={x:0,y:0,inside:!1},x={time:0,phase:0,flow:0,kick:0,intro:g.current.intro&&!$?0:1,hoverX:.5,hoverY:.5,smoothX:0,smoothY:0,touch:0,governor:1,slow:0,quick:0},te=[],_e=new Float32Array(cd*4),F=0,H=0,ue=!0,N=()=>{let _=g.current,fe=O.width,de=O.height,Me=Math.max(1,re.clientWidth),Ye=Math.max(1,re.clientHeight),be=Math.max(dd,_.scale*x.governor),ft=Math.max(1,Math.round(fe*be)),pt=Math.max(1,Math.round(de*be)),lt=ft===fe&&pt===de;c.bindVertexArray(w),Ne(pe,ft,pt),ye.forEach((m,y)=>{let L=Math.max(1,Math.round(Me/2**(y+1))),C=Math.max(1,Math.round(Ye/2**(y+1)));Ne(m[0],L,C),Ne(m[1],L,C)}),Z(_.colors);let qe=ft/Me,$e=_.mouseInteraction?x.touch:0,rn=Me>0?x.smoothX/Me*2-1:0,on=Ye>0?x.smoothY/Ye*2-1:0,Xe=.06*_.mouseStrength*$e*Math.min(ft,pt)*.5,Ue=_.offsetX*qe+rn*Xe,ut=_.offsetY*qe-on*Xe,ke=x.phase,Rt;if(_.animation===0){let m=ke*.2,y=Math.cos(m);Rt=[y,0,Math.cos(m+11),0,1,0,Math.cos(m+33),0,y]}else if(_.animation===1)Rt=Qo(Qo(Oh(ke*.17),Za(ke*.21)),Ka(ke*.31));else{let m=x.hoverX*2-1,y=x.hoverY*2-1;Rt=Qo(Za(m*.6),Ka(y*.6))}if(_.animation!==2&&$e>0){let m=.3*_.mouseStrength*$e;Rt=Qo(Rt,Qo(Za(rn*m),Ka(on*m)))}_e.fill(0),te.forEach((m,y)=>{let L=m.age/md;_e.set([m.age*1.7,1.6*Math.pow(1-L,1.6),.2+m.age*.16,.35*Math.exp(-m.age*7)],y*4)});let Ut=.5*Math.min(ft,pt),Bt=Math.hypot(ft*.5+Math.abs(Ue),pt*.5+Math.abs(ut))/Math.max(Ut,1),Vt=1-Math.pow(1-x.intro,3),Ve=ze(pe,I);if(Ie(0,he),c.uniform1i(Ve.uGradient,0),c.uniform2f(Ve.uResolution,ft,pt),c.uniform1f(Ve.uTime,x.time),c.uniform1f(Ve.uPhase,ke),c.uniform1f(Ve.uIntensity,_.intensity),c.uniformMatrix3fv(Ve.uOrient,!1,Rt),c.uniform1i(Ve.uColorCount,_.colors.length),c.uniform1f(Ve.uDistort,_.distort),c.uniform2f(Ve.uOffset,Ue,ut),c.uniform1f(Ve.uNoiseAmount,_.grain),c.uniform1i(Ve.uRayCount,_.rayCount),c.uniform1f(Ve.uZoom,_.zoom),c.uniform1f(Ve.uRayWidth,_.rayWidth),c.uniform1f(Ve.uTwist,_.twist),c.uniform1f(Ve.uFlow,x.flow),c.uniform1f(Ve.uCenterFade,_.centerFade*Math.max(1,_.zoom)),c.uniform4f(Ve.uPointer,x.smoothX*qe,(Ye-x.smoothY)*qe,_.mouseInteraction?.7*_.mouseStrength*$e:0,.45),c.uniform4fv(Ve.uPulses,_e),c.uniform3f(Ve.uIntro,Vt*(Bt+.6)/.7,1.6*(1-x.intro),x.intro<1?1:0),c.uniform1f(Ve.uEncode,A),c.drawArrays(c.TRIANGLES,0,3),_.glow>0){let m=pe;ye.forEach(([y,L])=>{let C=ze(y,ee);Ie(0,m.texture),c.uniform1i(C.uSource,0),c.uniform2f(C.uTarget,y.width,y.height),c.uniform2f(C.uTexel,1/m.width,1/m.height),c.uniform1f(C.uLimit,3*A),c.drawArrays(c.TRIANGLES,0,3);let D=ze(L,X);Ie(0,y.texture),c.uniform1i(D.uSource,0),c.uniform2f(D.uTarget,L.width,L.height),c.uniform2f(D.uStep,1/y.width,0),c.drawArrays(c.TRIANGLES,0,3),D=ze(y,X),Ie(0,L.texture),c.uniform1i(D.uSource,0),c.uniform2f(D.uTarget,y.width,y.height),c.uniform2f(D.uStep,0,1/L.height),c.drawArrays(c.TRIANGLES,0,3),m=y})}let at=ze(null,ge);Ie(0,pe.texture),c.uniform1i(at.uScene,0),ye.forEach(([m],y)=>{Ie(y+1,m.texture),c.uniform1i(at[`uBloom${y}`],y+1)}),c.uniform2f(at.uSceneSize,ft,pt),c.uniform2f(at.uView,fe,de),c.uniform1f(at.uExact,lt?1:0),c.uniform1f(at.uDecode,1/A),c.uniform1f(at.uBloom,_.glow),c.uniform1f(at.uFade,_.fade),c.uniform1f(at.uLightMode,_.lightMode?1:0),c.drawArrays(c.TRIANGLES,0,3);for(let m=sd;m>=0;m--)Ie(m,null)},S=_=>{_>1/40?(x.slow+=1,x.quick=0):_<1/55&&(x.quick+=1,x.slow=0),x.slow>20?(x.governor=Math.max(.5,x.governor*.85),x.slow=0):x.quick>180&&x.governor<1&&(x.governor=Math.min(1,x.governor*1.1),x.quick=0)},R=_=>{if(F=0,!ue||document.hidden)return;let fe=g.current,de=H?Math.min(.05,(_-H)/1e3):1/60;H&&S((_-H)/1e3),H=_,!fe.intro||$?x.intro=1:x.intro<1&&(x.intro=Math.min(1,x.intro+de/zh));let Me=3*Math.pow(1-x.intro,2),Ye=!fe.paused&&!$;Ye&&(x.time+=de,x.phase+=de*fe.speed*(1+Me)+x.kick*de,x.flow+=de*fe.flow*1.2),x.kick*=Math.exp(-de*3.5),x.kick<.001&&(x.kick=0);let be=fe.mouseInteraction&&E.inside&&!$,ft=.02+fe.hoverDampness*.5,pt=1-Math.exp(-de/ft);if(be&&x.touch<.01&&(x.smoothX=E.x,x.smoothY=E.y),x.smoothX+=(E.x-x.smoothX)*pt,x.smoothY+=(E.y-x.smoothY)*pt,x.touch+=((be?1:0)-x.touch)*(1-Math.exp(-de*(be?5:2.5))),fe.animation===2&&E.inside){let qe=Math.max(1,re.clientWidth),$e=Math.max(1,re.clientHeight);x.hoverX+=(lr(E.x/qe,0,1)-x.hoverX)*pt,x.hoverY+=(lr(E.y/$e,0,1)-x.hoverY)*pt}for(let qe=te.length-1;qe>=0;qe--)te[qe].age+=de,te[qe].age>md&&te.splice(qe,1);N();let lt=x.intro<1||te.length>0||x.kick>0||Math.abs((be?1:0)-x.touch)>.002||Math.abs(E.x-x.smoothX)+Math.abs(E.y-x.smoothY)>.2;Ye&&(fe.speed!==0||fe.grain>0||fe.flow!==0)||lt?F=requestAnimationFrame(R):H=0},le=()=>{!F&&ue&&!document.hidden&&(F=requestAnimationFrame(R))},Te=()=>{let _=g.current,fe=Math.max(1,re.clientWidth),de=Math.max(1,re.clientHeight),Me=Math.min(_.dpr||window.devicePixelRatio||1,2);O.width=Math.max(1,Math.round(fe*Me)),O.height=Math.max(1,Math.round(de*Me)),N(),le()},Oe=_=>{let fe=re.getBoundingClientRect(),de=_.clientX-fe.left,Me=_.clientY-fe.top;return{x:de,y:Me,inside:de>=0&&Me>=0&&de<=fe.width&&Me<=fe.height}},q=_=>{let fe=Oe(_);E.x=fe.x,E.y=fe.y,E.inside=fe.inside,le()},ae=_=>{let fe=Oe(_);if(!fe.inside)return;E.x=fe.x,E.y=fe.y,E.inside=!0;let de=g.current;de.mouseInteraction&&de.clickBurst&&!$&&(te.length>=cd&&te.shift(),te.push({age:0}),x.kick=Math.min(5,x.kick+2.4)),le()},Ee=()=>{E.inside=!1,le()},xe=()=>{H=0,le()},Ge=new ResizeObserver(Te);Ge.observe(re);let je=new IntersectionObserver(_=>{ue=_.some(fe=>fe.isIntersecting),ue&&(H=0,le())});je.observe(re),window.addEventListener("pointermove",q,{passive:!0}),window.addEventListener("pointerdown",ae,{passive:!0}),document.documentElement.addEventListener("pointerleave",Ee),document.addEventListener("visibilitychange",xe),Te();let tt=g.current.dpr;return me.current=()=>{let _=g.current;if(_.dpr!==tt){tt=_.dpr,Te();return}F||N(),le()},()=>{cancelAnimationFrame(F),me.current=null,O.removeEventListener("webglcontextlost",Se),O.removeEventListener("webglcontextrestored",B),Ge.disconnect(),je.disconnect(),window.removeEventListener("pointermove",q),window.removeEventListener("pointerdown",ae),document.documentElement.removeEventListener("pointerleave",Ee),document.removeEventListener("visibilitychange",xe),[pe,...ye.flat()].forEach(_=>{_.texture&&c.deleteTexture(_.texture),c.deleteFramebuffer(_.framebuffer)}),c.deleteTexture(he),[I,ee,X,ge].forEach(_=>c.deleteProgram(_.program)),c.deleteBuffer(se),c.deleteVertexArray(w),!O.isConnected&&!c.isContextLost()&&c.getExtension("WEBGL_lose_context")?.loseContext()}},[Fe]),(0,Sn.useEffect)(()=>{me.current?.()}),(0,Ja.jsx)("div",{ref:u,className:`prismatic-burst-container${K?` ${K}`:""}`,style:M,children:(0,Ja.jsx)("canvas",{ref:f,className:"prismatic-burst-canvas",style:Y&&Y!=="none"?{mixBlendMode:Y}:void 0,"aria-hidden":"true"})})},gd=Uh;var ur=We(Xt(),1);var es=We(gt(),1),Bh=`#version 300 es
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
}`,Vh=`#version 300 es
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
}`,Xh=`#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,Gh=`#version 300 es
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
}`,yd=1920,Rn=(e,t,n)=>Math.min(n,Math.max(t,e)),xd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},wd=(e,t,n)=>{let r=xd(e,e.VERTEX_SHADER,t),o=xd(e,e.FRAGMENT_SHADER,n),i=e.createProgram();return!r||!o||!i?null:(e.attachShader(i,r),e.attachShader(i,o),e.linkProgram(i),e.deleteShader(r),e.deleteShader(o),e.getProgramParameter(i,e.LINK_STATUS)?i:(e.deleteProgram(i),null))},Ed=(e,t,n)=>{let r={};for(let o of n)r[o]=e.getUniformLocation(t,o);return r},Wh=({color:e=[1,1,1],accentColor:t,amplitude:n=1.7,distance:r=.4,enableMouseInteraction:o=!1,lineCount:i=90,thickness:l=.6,softness:a=1.3,speed:s=.6,waves:h=1.05,split:P=.04,fray:b=.5,angle:T=25,seed:U=0,parting:V=0,taper:W=.85,brightness:Ce=1.4,fade:p=0,opacity:d=1,paused:v=!1,...k})=>{let G=(0,ur.useRef)(null),Q=(0,ur.useRef)(null),Y=(0,ur.useRef)(null),j=`${Array.isArray(e)?e.join(","):String(e)}|${Array.isArray(t)?t.join(","):String(t??"")}`,ce={color:e,accentColor:t,colorKey:j,amplitude:n,distance:r,enableMouseInteraction:o,lineCount:Rn(Math.round(i),1,400),thickness:Math.max(0,l),softness:Math.max(0,a),speed:s,waves:Math.max(0,h),split:Rn(P,0,1),fray:Rn(b,0,1),angle:T,seed:U,parting:Rn(V,0,1),taper:Rn(W,0,1),brightness:Rn(Ce,.25,2),fade:Rn(p,0,1),opacity:Rn(d,0,1),paused:v},K=(0,ur.useRef)(ce);K.current=ce,(0,ur.useEffect)(()=>{let f=G.current,me=Q.current,g=me?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!f||!me||!g)return;let Fe=wd(g,Bh,Vh),Le=wd(g,Xh,Gh);if(!Fe||!Le)return;let re=Ed(g,Fe,["uTime","uResolution","uFrame","uAmplitude","uDistance","uMouse","uCount","uThickness","uSoftness","uWaves","uSplit","uFray","uSeed","uTurn","uPart","uTaper","uColor","uAccent"]),O=Ed(g,Le,["uLines","uResolution","uFade","uOpacity","uCurve"]),c=g.createVertexArray(),ne=g.createBuffer();g.bindVertexArray(c),g.bindBuffer(g.ARRAY_BUFFER,ne);let I=g.getAttribLocation(Fe,"aPoint");g.enableVertexAttribArray(I),g.vertexAttribPointer(I,2,g.FLOAT,!1,0,0);let ee=g.createVertexArray(),X=g.createBuffer();g.bindVertexArray(ee),g.bindBuffer(g.ARRAY_BUFFER,X),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);let ge=g.getAttribLocation(Le,"aPosition");g.enableVertexAttribArray(ge),g.vertexAttribPointer(ge,2,g.FLOAT,!1,0,0),g.bindVertexArray(null);let Se=g.createTexture(),B=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,Se),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);let se=document.createElement("canvas");se.width=1,se.height=1;let w=se.getContext("2d",{willReadFrequently:!0}),J=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,A={time:0,width:1,height:1,segments:0,colorKey:"",color:[1,1,1],accent:[1,1,1],mouse:[.5,.5],targetMouse:[.5,.5],pointer:[0,0],targetPointer:[0,0],presence:0,inside:!1},ie=0,pe=0,ye=!0,Ne=!0,ze=F=>{if(Array.isArray(F))return[0,1,2].map(S=>Rn(Number(F[S]??1),0,1));if(!w)return[1,1,1];w.clearRect(0,0,1,1),w.fillStyle="#ffffff",w.fillStyle=String(F),w.fillRect(0,0,1,1);let[H,ue,N]=w.getImageData(0,0,1,1).data;return[H/255,ue/255,N/255]},Ie=F=>{F.colorKey!==A.colorKey&&(A.colorKey=F.colorKey,A.color=ze(F.color),A.accent=F.accentColor===void 0||F.accentColor===null?A.color:ze(F.accentColor))},he=F=>{if(F===A.segments)return;A.segments=F;let H=new Float32Array((F+1)*4);for(let ue=0;ue<=F;ue++){let N=ue/F;H.set([N,-1,N,1],ue*4)}g.bindBuffer(g.ARRAY_BUFFER,ne),g.bufferData(g.ARRAY_BUFFER,H,g.STATIC_DRAW)},ve=()=>{let F=Math.max(1,f.clientWidth),H=Math.max(1,f.clientHeight),ue=Math.min(window.devicePixelRatio||1,2),N=Math.max(F,H)*ue,S=N>yd?ue*yd/N:ue;me.width=Math.max(1,Math.round(F*S)),me.height=Math.max(1,Math.round(H*S)),A.width=F,A.height=H,g.bindTexture(g.TEXTURE_2D,Se),g.texImage2D(g.TEXTURE_2D,0,g.RGBA,me.width,me.height,0,g.RGBA,g.UNSIGNED_BYTE,null),g.bindFramebuffer(g.FRAMEBUFFER,B),g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Se,0),g.bindFramebuffer(g.FRAMEBUFFER,null),he(Rn(Math.round(F/3),96,640)),we()},we=()=>{let F=K.current;Ie(F);let H=me.width,ue=me.height,N=F.angle*Math.PI/180,S=Math.cos(N),R=Math.sin(N),le=Math.abs(H*S)+Math.abs(ue*R),Te=Math.abs(H*R)+Math.abs(ue*S),Oe=H/A.width,q=F.enableMouseInteraction?A.mouse:[.5,.5],ae=F.parting*A.presence*2,Ee=A.pointer[0]*Oe,xe=A.pointer[1]*Oe,Ge=[Ee*S+xe*R,-Ee*R+xe*S];g.bindFramebuffer(g.FRAMEBUFFER,B),g.viewport(0,0,H,ue),g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT),g.enable(g.BLEND),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA),g.useProgram(Fe),g.uniform1f(re.uTime,A.time),g.uniform2f(re.uResolution,H,ue),g.uniform2f(re.uFrame,le,Te),g.uniform1f(re.uAmplitude,F.amplitude),g.uniform1f(re.uDistance,F.distance),g.uniform2f(re.uMouse,q[0],q[1]),g.uniform1f(re.uCount,F.lineCount),g.uniform1f(re.uThickness,F.thickness),g.uniform1f(re.uSoftness,F.softness),g.uniform1f(re.uWaves,F.waves),g.uniform1f(re.uSplit,F.split),g.uniform1f(re.uFray,F.fray),g.uniform1f(re.uSeed,F.seed*13.37),g.uniform2f(re.uTurn,S,R),g.uniform4f(re.uPart,Ge[0],Ge[1],ae,Math.min(H,ue)*.16),g.uniform1f(re.uTaper,F.taper),g.uniform3f(re.uColor,A.color[0],A.color[1],A.color[2]),g.uniform3f(re.uAccent,A.accent[0],A.accent[1],A.accent[2]),g.bindVertexArray(c),g.drawArraysInstanced(g.TRIANGLE_STRIP,0,(A.segments+1)*2,F.lineCount),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,H,ue),g.disable(g.BLEND),g.clear(g.COLOR_BUFFER_BIT),g.useProgram(Le),g.activeTexture(g.TEXTURE0),g.bindTexture(g.TEXTURE_2D,Se),g.uniform1i(O.uLines,0),g.uniform2f(O.uResolution,H,ue),g.uniform1f(O.uFade,F.fade),g.uniform1f(O.uOpacity,F.opacity),g.uniform1f(O.uCurve,2/F.brightness),g.bindVertexArray(ee),g.drawArrays(g.TRIANGLES,0,3),g.bindVertexArray(null)},Re=F=>{if(ie=0,!Ne||!ye||document.hidden)return;let H=K.current,ue=pe?Math.min(.05,(F-pe)/1e3):1/60;pe=F;let N=!H.paused&&!J;N&&(A.time+=ue*H.speed);let S=1-Math.exp(-ue*3);A.mouse[0]+=(A.targetMouse[0]-A.mouse[0])*S,A.mouse[1]+=(A.targetMouse[1]-A.mouse[1])*S;let R=1-Math.exp(-ue*10);A.pointer[0]+=(A.targetPointer[0]-A.pointer[0])*R,A.pointer[1]+=(A.targetPointer[1]-A.pointer[1])*R,A.presence+=((A.inside&&H.parting>0?1:0)-A.presence)*(1-Math.exp(-ue*4)),we();let le=Math.abs(A.targetMouse[0]-A.mouse[0])>5e-4||Math.abs(A.targetMouse[1]-A.mouse[1])>5e-4||Math.abs(A.targetPointer[0]-A.pointer[0])>.05||Math.abs(A.targetPointer[1]-A.pointer[1])>.05||Math.abs((A.inside&&H.parting>0?1:0)-A.presence)>.002;N||le?ie=requestAnimationFrame(Re):pe=0},Z=()=>{!ie&&Ne&&ye&&!document.hidden&&(ie=requestAnimationFrame(Re))},$=F=>{let H=f.getBoundingClientRect(),ue=(F.clientX-H.left)/Math.max(1,H.width),N=(F.clientY-H.top)/Math.max(1,H.height),S=ue>=0&&ue<=1&&N>=0&&N<=1;S?(A.targetMouse=[ue,1-N],A.targetPointer=[F.clientX-H.left-H.width/2,H.height/2-(F.clientY-H.top)],!A.inside&&A.presence<.01&&(A.pointer=[...A.targetPointer])):A.inside&&(A.targetMouse=[.5,.5]),A.inside=S,Z()},E=()=>{A.inside=!1,A.targetMouse=[.5,.5],Z()},x=()=>{pe=0,Z()},te=new ResizeObserver(ve);te.observe(f);let _e=new IntersectionObserver(F=>{ye=F.some(H=>H.isIntersecting),ye&&(pe=0,Z())});return _e.observe(f),window.addEventListener("pointermove",$,{passive:!0}),document.documentElement.addEventListener("pointerleave",E),document.addEventListener("visibilitychange",x),ve(),Y.current=()=>{ie||we(),Z()},()=>{Ne=!1,cancelAnimationFrame(ie),Y.current=null,te.disconnect(),_e.disconnect(),window.removeEventListener("pointermove",$),document.documentElement.removeEventListener("pointerleave",E),document.removeEventListener("visibilitychange",x),g.deleteFramebuffer(B),g.deleteTexture(Se),g.deleteBuffer(ne),g.deleteBuffer(X),g.deleteVertexArray(c),g.deleteVertexArray(ee),g.deleteProgram(Fe),g.deleteProgram(Le)}},[]),(0,ur.useEffect)(()=>{Y.current?.()});let{className:M="",...u}=k;return(0,es.jsx)("div",{ref:G,className:`threads-container${M?` ${M}`:""}`,...u,children:(0,es.jsx)("canvas",{ref:Q,className:"threads-canvas","aria-hidden":"true"})})},Sd=Wh;var ar=We(Xt(),1);var ts=We(gt(),1),Hh=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,jh=`#version 300 es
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
}`,Yh=`#version 300 es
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
}`,$h=1.8,Rd=9e5,Ko=(e,t,n)=>Math.min(n,Math.max(t,e)),qh=e=>{let t=Number(e)||0;if(!t)return[0,0,0];let n=r=>{let o=Math.sin(t*12.9898+r*78.233)*43758.5453;return o-Math.floor(o)-.5};return[n(1),n(2),n(3)]},Td=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},Pd=(e,t)=>{let n=Td(e,e.VERTEX_SHADER,Hh),r=Td(e,e.FRAGMENT_SHADER,t),o=e.createProgram();if(!n||!r||!o)return null;if(e.attachShader(o,n),e.attachShader(o,r),e.bindAttribLocation(o,0,"aPosition"),e.linkProgram(o),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(o,e.LINK_STATUS))return e.deleteProgram(o),null;let i={},l=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let a=0;a<l;a++){let s=e.getActiveUniform(o,a);s&&(i[s.name]=e.getUniformLocation(o,s.name))}return{program:o,uniforms:i}},Qh=({color:e="#6b12ff",speed:t=.5,scale:n=1,rotation:r=0,flow:o=1,warp:i=0,variation:l=0,brightness:a=1,sheen:s=0,glow:h=.4,grain:P=.03,quality:b=.5,mouseInteraction:T=!0,mouseStrength:U=1,intro:V=!0,fade:W=0,opacity:Ce=1,lightMode:p=!1,paused:d=!1,dpr:v,className:k="",...G})=>{let Q=(0,ar.useRef)(null),Y=(0,ar.useRef)(null),j=(0,ar.useRef)(null),ce={color:String(e),speed:t,scale:Math.max(.1,n),rotation:r,flow:Math.max(0,o),warp:Math.max(0,i),variation:l,brightness:Math.max(0,a),sheen:Math.max(0,s),glow:Math.max(0,h),grain:Math.max(0,P),quality:Ko(b,.25,1),mouseInteraction:T,mouseStrength:Math.max(0,U),intro:V,fade:Ko(W,0,1),opacity:Ko(Ce,0,1),lightMode:p,paused:d,dpr:v},K=(0,ar.useRef)(ce);return K.current=ce,(0,ar.useEffect)(()=>{let M=Q.current,u=Y.current,f=u?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!M||!u||!f)return;let me=!!f.getExtension("EXT_color_buffer_float"),g=Pd(f,jh),Fe=Pd(f,Yh);if(!g||!Fe)return;let Le=f.createBuffer(),re=f.createVertexArray();f.bindVertexArray(re),f.bindBuffer(f.ARRAY_BUFFER,Le),f.bufferData(f.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),f.STATIC_DRAW),f.enableVertexAttribArray(0),f.vertexAttribPointer(0,2,f.FLOAT,!1,0,0);let O=f.createTexture(),c=f.createFramebuffer(),ne={width:0,height:0},I=(E,x)=>{if(ne.width===E&&ne.height===x)return;ne.width=E,ne.height=x,f.bindTexture(f.TEXTURE_2D,O);let te=Math.floor(Math.log2(Math.max(E,x)))+1;f.texStorage2D(f.TEXTURE_2D,te,me?f.RGBA16F:f.RGBA8,E,x),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.bindFramebuffer(f.FRAMEBUFFER,c),f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,O,0)},ee=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),X=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,ge=new Map,Se=E=>{let x=ge.get(E);if(x)return x;let te=[1,1,1];if(ee){ee.clearRect(0,0,1,1),ee.fillStyle="#ffffff",ee.fillStyle=E,ee.fillRect(0,0,1,1);let[_e,F,H]=ee.getImageData(0,0,1,1).data;te=[_e,F,H].map(ue=>Math.pow(ue/255,2.2))}return ge.set(E,te),te},B={width:1,height:1,fieldWidth:1,fieldHeight:1},se={x:0,y:0,inside:!1},w={clock:0,intro:K.current.intro&&!X?0:1,touch:0,x:0,y:0,vx:0,vy:0,dragX:0,dragY:0,lightX:.5,lightY:.15},J=0,A=0,ie=!0,pe=()=>{let E=K.current,x=w.intro*w.intro*w.intro*(w.intro*(w.intro*6-15)+10);f.bindVertexArray(re),I(B.fieldWidth,B.fieldHeight);let te=g.uniforms;f.bindFramebuffer(f.FRAMEBUFFER,c),f.viewport(0,0,ne.width,ne.height),f.useProgram(g.program);let _e=E.rotation*Math.PI/180,[F,H,ue]=qh(E.variation);f.uniform2f(te.uView,B.width,B.height),f.uniform2f(te.uScale,B.width/ne.width,B.height/ne.height),f.uniform1f(te.uZoom,E.scale),f.uniform2f(te.uTurn,Math.cos(_e),Math.sin(_e)),f.uniform1f(te.uTime,w.clock),f.uniform1f(te.uFlow,E.flow),f.uniform1f(te.uWarp,E.warp),f.uniform3f(te.uSeed,.3948333106474662+F,.36+H,.14+ue),f.uniform4f(te.uPointer,w.x,w.y,w.touch*E.mouseStrength*.9,.42),f.uniform2f(te.uDrag,w.dragX*2/B.height,w.dragY*2/B.height),f.uniform1f(te.uUnfold,(1-x)*.45),f.uniform1f(te.uDither,me?0:1/255),f.drawArrays(f.TRIANGLES,0,3),f.bindTexture(f.TEXTURE_2D,O),f.generateMipmap(f.TEXTURE_2D);let N=Fe.uniforms,S=Se(E.color),R=.2126*S[0]+.7152*S[1]+.0722*S[2],le=Math.min(1,.2/Math.max(R,.001)),Te=S.map(Oe=>Math.pow(Math.min(1,Oe*le),1/2.2));f.bindFramebuffer(f.FRAMEBUFFER,null),f.viewport(0,0,u.width,u.height),f.useProgram(Fe.program),f.uniform2f(N.uResolution,u.width,u.height),f.uniform2f(N.uTexel,1/ne.width,1/ne.height),f.uniform3fv(N.uColor,S),f.uniform3fv(N.uInk,Te),f.uniform1f(N.uGain,1.15*E.brightness),f.uniform1f(N.uSheen,.5*E.sheen),f.uniform1f(N.uGlow,E.glow),f.uniform1f(N.uPresence,x),f.uniform1f(N.uGrain,E.grain),f.uniform1f(N.uFade,E.fade),f.uniform1f(N.uOpacity,E.opacity),f.uniform1f(N.uTime,w.clock%1e3),f.uniform1f(N.uLightMode,E.lightMode?1:0),f.uniform4f(N.uLight,w.lightX*B.width/B.height,1-w.lightY,w.touch*E.mouseStrength,0),f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,O),f.uniform1i(N.uField,0),f.drawArrays(f.TRIANGLES,0,3)},ye=E=>{if(J=0,!ie||document.hidden)return;let x=K.current,te=A?Math.min(.05,(E-A)/1e3):1/60;A=E;let _e=!x.paused&&!X;_e&&(w.clock+=te*x.speed),!x.intro||X?w.intro=1:w.intro<1&&(w.intro=Math.min(1,w.intro+te/$h));let F=x.mouseInteraction&&se.inside&&!X;F&&w.touch<.01&&(w.x=se.x,w.y=se.y);let H=1-Math.exp(-te*9),ue=w.x,N=w.y;w.x+=(se.x-w.x)*H,w.y+=(se.y-w.y)*H;let S=(w.x-ue)/Math.max(te,.001),R=(w.y-N)/Math.max(te,.001),le=1-Math.exp(-te*5);w.dragX+=(Ko(S*.12,-120,120)-w.dragX)*le,w.dragY+=(Ko(-R*.12,-120,120)-w.dragY)*le,w.touch+=((F?1:0)-w.touch)*(1-Math.exp(-te*(F?3:1.6)));let Te=F?se.x/B.width:.5,Oe=F?se.y/B.height:.15,q=1-Math.exp(-te*4);w.lightX+=(Te-w.lightX)*q,w.lightY+=(Oe-w.lightY)*q,pe();let ae=w.intro<1||Math.abs((F?1:0)-w.touch)>.002||Math.abs(w.dragX)+Math.abs(w.dragY)>.05||Math.abs(se.x-w.x)+Math.abs(se.y-w.y)>.3||Math.abs(Te-w.lightX)+Math.abs(Oe-w.lightY)>5e-4;_e||ae?J=requestAnimationFrame(ye):A=0},Ne=()=>{!J&&ie&&!document.hidden&&(J=requestAnimationFrame(ye))},ze=()=>{let E=K.current,x=Math.max(1,M.clientWidth),te=Math.max(1,M.clientHeight),_e=Math.min(E.dpr||window.devicePixelRatio||1,2);B.width=x,B.height=te,u.width=Math.max(1,Math.round(x*_e)),u.height=Math.max(1,Math.round(te*_e));let F=E.quality;x*te*F*F>Rd&&(F=Math.sqrt(Rd/(x*te))),B.fieldWidth=Math.max(1,Math.round(x*F)),B.fieldHeight=Math.max(1,Math.round(te*F)),pe(),Ne()},Ie=E=>{let x=M.getBoundingClientRect();se.x=E.clientX-x.left,se.y=E.clientY-x.top,se.inside=se.x>=0&&se.y>=0&&se.x<=x.width&&se.y<=x.height,Ne()},he=()=>{se.inside=!1,Ne()},ve=()=>{A=0,Ne()},we=new ResizeObserver(ze);we.observe(M);let Re=new IntersectionObserver(E=>{ie=E.some(x=>x.isIntersecting),ie&&(A=0,Ne())});Re.observe(M),window.addEventListener("pointermove",Ie,{passive:!0}),document.documentElement.addEventListener("pointerleave",he),document.addEventListener("visibilitychange",ve),ze();let Z=K.current.quality,$=K.current.dpr;return j.current=()=>{let E=K.current;if(E.quality!==Z||E.dpr!==$){Z=E.quality,$=E.dpr,ze();return}J||pe(),Ne()},()=>{cancelAnimationFrame(J),j.current=null,we.disconnect(),Re.disconnect(),window.removeEventListener("pointermove",Ie),document.documentElement.removeEventListener("pointerleave",he),document.removeEventListener("visibilitychange",ve),f.deleteTexture(O),f.deleteFramebuffer(c),f.deleteProgram(g.program),f.deleteProgram(Fe.program),f.deleteBuffer(Le),f.deleteVertexArray(re),u.isConnected||f.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,ar.useEffect)(()=>{j.current?.()}),(0,ts.jsx)("div",{ref:Q,className:`dark-veil-container${k?` ${k}`:""}`,...G,children:(0,ts.jsx)("canvas",{ref:Y,className:"dark-veil-canvas","aria-hidden":"true"})})},Md=Qh;var sr=We(Xt(),1);var rs=We(gt(),1),ns=5,kd=3,Kh=2.4,Zh=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,Jh=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[${ns}];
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
  for (int k = 0; k < ${kd}; k++) {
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
}`,Zo=(e,t,n)=>Math.min(n,Math.max(t,e)),e1=e=>{let[t,n,r]=e.map(s=>s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)),o=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),l=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r),a=[.2104542553*o+.793617785*i-.0040720468*l,1.9779984951*o-2.428592205*i+.4505937099*l,.0259040371*o+.7827717662*i-.808675766*l];return[a[0],Math.hypot(a[1],a[2]),Math.atan2(a[2],a[1])]},t1=e=>{let t=e.findIndex(o=>o[1]>.02),r=t===-1?0:e[t][2];return e.map(o=>{let i=o[1]>.02?o[2]:r;for(;i-r>Math.PI;)i-=Math.PI*2;for(;i-r<-Math.PI;)i+=Math.PI*2;return r=i,[o[0],o[1],i]})},bd=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},n1=e=>{let t=bd(e,e.VERTEX_SHADER,Zh),n=bd(e,e.FRAGMENT_SHADER,Jh),r=e.createProgram();if(!t||!n||!r)return null;if(e.attachShader(r,t),e.attachShader(r,n),e.bindAttribLocation(r,0,"aPosition"),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS))return e.deleteProgram(r),null;let o={},i=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let l=0;l<i;l++){let a=e.getActiveUniform(r,l);a&&(o[a.name.replace("[0]","")]=e.getUniformLocation(r,a.name))}return{program:r,uniforms:o}},r1=({colorStops:e=["#5227FF","#7cff67","#5227FF"],amplitude:t=1,blend:n=.5,speed:r=1,time:o,height:i=.45,scale:l=1,glow:a=.6,brightness:s=1,layers:h=1,direction:P="top",mouseInteraction:b=!0,intro:T=!0,opacity:U=1,lightMode:V=!1,paused:W=!1,dpr:Ce,className:p="",style:d})=>{let v=(0,sr.useRef)(null),k=(0,sr.useRef)(null),G=(0,sr.useRef)(null),Q=(Array.isArray(e)?e:[]).filter(Boolean).map(String).slice(0,ns),Y={stops:Q.length>=2?Q:Q.length===1?[Q[0],Q[0]]:["#5227FF","#7cff67"],amplitude:Math.max(0,t),blend:Zo(n,0,1),speed:r,time:o,height:Zo(i,0,1),scale:Math.max(.1,l),glow:Math.max(0,a),brightness:Math.max(0,s),layers:Zo(Math.round(h),1,kd),flip:P==="bottom"?1:0,mouseInteraction:b,intro:T,opacity:Zo(U,0,1),lightMode:V,paused:W,dpr:Ce},j=(0,sr.useRef)(Y);return j.current=Y,(0,sr.useEffect)(()=>{let ce=v.current,K=k.current,M=K?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!ce||!K||!M)return;let u=n1(M);if(!u)return;let f=u.uniforms,me=M.createBuffer(),g=M.createVertexArray();M.bindVertexArray(g),M.bindBuffer(M.ARRAY_BUFFER,me),M.bufferData(M.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),M.STATIC_DRAW),M.enableVertexAttribArray(0),M.vertexAttribPointer(0,2,M.FLOAT,!1,0,0);let Fe=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),Le=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,re=new Map,O=he=>{let ve=re.get(he);if(ve)return ve;let we=[1,1,1];if(Fe){Fe.clearRect(0,0,1,1),Fe.fillStyle="#ffffff",Fe.fillStyle=he,Fe.fillRect(0,0,1,1);let[Re,Z,$]=Fe.getImageData(0,0,1,1).data;we=[Re/255,Z/255,$/255]}return re.set(he,we),we},c=new Float32Array(ns*3),ne={width:1,height:1},I={x:0,y:0,inside:!1},ee={clock:0,px:0,py:.5,reach:0,reveal:j.current.intro&&!Le?0:1},X=0,ge=0,Se=!0,B=()=>{let he=j.current;t1(he.stops.map(we=>e1(O(we)))).forEach((we,Re)=>c.set(we,Re*3));let ve=ee.reveal;M.viewport(0,0,K.width,K.height),M.useProgram(u.program),M.bindVertexArray(g),M.uniform2f(f.uResolution,K.width,K.height),M.uniform1f(f.uTime,he.time!==void 0?he.time*he.speed*.1:ee.clock),M.uniform3fv(f.uStops,c),M.uniform1i(f.uStopCount,he.stops.length),M.uniform1f(f.uAmplitude,he.amplitude),M.uniform1f(f.uBlend,he.blend),M.uniform1f(f.uHeight,he.height),M.uniform1f(f.uScale,he.scale),M.uniform1f(f.uGlow,he.glow),M.uniform1f(f.uBrightness,he.brightness),M.uniform1i(f.uLayers,he.layers),M.uniform1f(f.uFlip,he.flip),M.uniform3f(f.uPointer,ee.px,ee.py,ee.reach),M.uniform1f(f.uReveal,1-Math.pow(1-ve,3)),M.uniform1f(f.uOpacity,he.opacity),M.uniform1f(f.uLightMode,he.lightMode?1:0),M.drawArrays(M.TRIANGLES,0,3)},se=he=>{if(X=0,!Se||document.hidden)return;let ve=j.current,we=ge?Zo((he-ge)/1e3,5e-4,.05):1/60;if(ge=he,ve.paused){ee.reveal=1,B(),ge=0;return}let Re=Le?0:1;ee.clock+=we*ve.speed*Re;let Z=ve.mouseInteraction&&I.inside&&!Le,$=1-Math.exp(-we/.6);if(Z){let E=(I.x-ne.width/2)/ne.height,x=ve.flip?1-I.y/ne.height:I.y/ne.height;ee.px+=(E-ee.px)*$,ee.py+=(x-ee.py)*$}ee.reach+=((Z?1:0)-ee.reach)*(1-Math.exp(-we/(Z?.9:1.4))),!ve.intro||Le?ee.reveal=1:ee.reveal<1&&(ee.reveal=Math.min(1,ee.reveal+we/Kh)),B(),X=requestAnimationFrame(se)},w=()=>{!X&&Se&&!document.hidden&&(X=requestAnimationFrame(se))},J=()=>{let he=j.current,ve=Math.max(1,ce.clientWidth),we=Math.max(1,ce.clientHeight),Re=Math.min(he.dpr||window.devicePixelRatio||1,2);ne.width=ve,ne.height=we,K.width=Math.max(1,Math.round(ve*Re)),K.height=Math.max(1,Math.round(we*Re)),B(),w()},A=he=>{let ve=ce.getBoundingClientRect();I.x=he.clientX-ve.left,I.y=he.clientY-ve.top;let we=I.inside;if(I.inside=I.x>=0&&I.y>=0&&I.x<=ve.width&&I.y<=ve.height,I.inside&&!we){let Re=j.current;ee.px=(I.x-ve.width/2)/Math.max(1,ve.height),ee.py=Re.flip?1-I.y/Math.max(1,ve.height):I.y/Math.max(1,ve.height)}j.current.paused||w()},ie=he=>{he.pointerType!=="mouse"&&(I.inside=!1)},pe=()=>{I.inside=!1},ye=()=>{ge=0,w()},Ne=new ResizeObserver(J);Ne.observe(ce);let ze=new IntersectionObserver(he=>{Se=he.some(ve=>ve.isIntersecting),Se&&(ge=0,w())});ze.observe(ce),window.addEventListener("pointermove",A,{passive:!0}),window.addEventListener("pointerdown",A,{passive:!0}),window.addEventListener("pointerup",ie,{passive:!0}),window.addEventListener("pointercancel",ie,{passive:!0}),document.documentElement.addEventListener("pointerleave",pe),document.addEventListener("visibilitychange",ye),J();let Ie=j.current.dpr;return G.current=()=>{let he=j.current;if(he.dpr!==Ie){Ie=he.dpr,J();return}X||B(),w()},()=>{cancelAnimationFrame(X),G.current=null,Ne.disconnect(),ze.disconnect(),window.removeEventListener("pointermove",A),window.removeEventListener("pointerdown",A),window.removeEventListener("pointerup",ie),window.removeEventListener("pointercancel",ie),document.documentElement.removeEventListener("pointerleave",pe),document.removeEventListener("visibilitychange",ye),M.deleteProgram(u.program),M.deleteBuffer(me),M.deleteVertexArray(g),K.isConnected||M.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,sr.useEffect)(()=>{G.current?.()}),(0,rs.jsx)("div",{ref:v,className:`aurora-container${p?` ${p}`:""}`,style:d,children:(0,rs.jsx)("canvas",{ref:k,className:"aurora-canvas","aria-hidden":"true"})})},Cd=r1;var cr=We(Xt(),1);var ls=We(gt(),1),Jo=8,os=4,o1=1.8,is=1.6,i1=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,l1=`#version 300 es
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
    if (age < 0.0 || age > ${is.toFixed(2)}) continue;
    float life = age / ${is.toFixed(2)};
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
}`,In=(e,t,n)=>Math.min(n,Math.max(t,e)),Ld=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},u1=e=>{let t=Ld(e,e.VERTEX_SHADER,i1),n=Ld(e,e.FRAGMENT_SHADER,l1),r=e.createProgram();if(!t||!n||!r)return null;if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS))return e.deleteProgram(r),null;let o={},i=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let l=0;l<i;l++){let a=e.getActiveUniform(r,l);if(!a)continue;let s=a.name.replace(/\[0\]$/,"");o[s]=e.getUniformLocation(r,s)}return{program:r,uniforms:o}},Ad=e=>{let t=String(e||"").replace("#","").padEnd(6,"0"),n=parseInt(t.slice(0,2),16)/255,r=parseInt(t.slice(2,4),16)/255,o=parseInt(t.slice(4,6),16)/255;return[n||0,r||0,o||0]},_d=e=>{let t=(e&&e.length?e:["#FF9FFC","#5227FF"]).slice(0,Jo);for(t.length===1&&t.push(t[0]);t.length<Jo;)t.push(t[t.length-1]);let n=new Float32Array(Jo*3);for(let o=0;o<Jo;o++)n.set(Ad(t[o]),o*3);let r=Math.max(2,Math.min(Jo,e?.length??2));return{flat:n,count:r}},a1=({className:e="",style:t,dpr:n,paused:r=!1,gradientColors:o,angle:i=0,noise:l=.3,blindCount:a=16,blindMinWidth:s=60,mouseDampening:h=.15,mirrorGradient:P=!1,spotlightRadius:b=.5,spotlightSoftness:T=1,spotlightOpacity:U=1,distortAmount:V=0,shineDirection:W="left",lightColor:Ce="#ffffff",perspective:p=0,gradientSpeed:d=0,shine:v=.4,relief:k=.5,glow:G=.4,sway:Q=.35,speed:Y=1,hoverTilt:j=.6,clickEffect:ce="ripple",idle:K="drift",intro:M=!0,mixBlendMode:u="lighten",lightMode:f=!1})=>{let me=(0,cr.useRef)(null),g=(0,cr.useRef)(null),Fe=(0,cr.useRef)(null),Le=(o&&o.length?o:["#FF9FFC","#5227FF"]).join(","),re={paused:r,colorKey:Le,gradientColors:o,angle:i,noise:In(l,0,2),blindCount:Math.max(1,a||1),blindMinWidth:s,mouseDampening:Math.max(0,h),mirrorGradient:P,spotlightRadius:b,spotlightSoftness:T,spotlightOpacity:U,distortAmount:V,shineDirection:W,lightColor:Ce,perspective:In(p,-1,1),gradientSpeed:d,shine:In(v,0,2),relief:In(k,0,1),glow:In(G,0,2),sway:In(Q,0,1),speed:In(Y,0,4),hoverTilt:In(j,0,1.5),clickEffect:ce,idle:K,intro:M,lightMode:f,dpr:n},O=(0,cr.useRef)(re);return O.current=re,(0,cr.useEffect)(()=>{let c=me.current,ne=g.current,I=ne?.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});if(!c||!ne||!I)return;let ee=u1(I);if(!ee)return;let X=ee.uniforms,ge=I.createVertexArray(),Se=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,B={width:1,height:1,ratio:1,count:1},se={x:0,y:0,inside:!1},w={x:0,y:0,vx:0,vy:0,tx:0,ty:0,ready:!1},J=new Float32Array(os*4),A=0,ie=0,pe=0,ye=0,Ne=0,ze=0,Ie=O.current.intro&&!Se?0:1,he="",ve=_d(O.current.gradientColors),we=0,Re=0,Z=!0,$=q=>{if(q.blindMinWidth&&q.blindMinWidth>0){let ae=Math.max(1,Math.floor(B.width/q.blindMinWidth));return Math.max(1,q.blindCount?Math.min(q.blindCount,ae):ae)}return Math.max(1,q.blindCount)},E=()=>{let q=O.current;he!==q.colorKey&&(ve=_d(q.gradientColors),he=q.colorKey),I.viewport(0,0,ne.width,ne.height),I.useProgram(ee.program),I.bindVertexArray(ge),I.uniform2f(X.uResolution,ne.width,ne.height),I.uniform1f(X.uTime,pe),I.uniform2f(X.uMouse,w.x*B.ratio,(B.height-w.y)*B.ratio),I.uniform1f(X.uAngle,q.angle*Math.PI/180),I.uniform1f(X.uNoise,q.noise),I.uniform1f(X.uBlindCount,$(q)),I.uniform1f(X.uSpotlightRadius,q.spotlightRadius),I.uniform1f(X.uSpotlightSoftness,q.spotlightSoftness),I.uniform1f(X.uSpotlightOpacity,q.spotlightOpacity),I.uniform1f(X.uMirror,q.mirrorGradient?1:0),I.uniform1f(X.uDistort,q.distortAmount),I.uniform1f(X.uShineFlip,q.shineDirection==="right"?1:0),I.uniform3fv(X.uColors,ve.flat),I.uniform1i(X.uColorCount,ve.count),I.uniform1f(X.uLightMode,q.lightMode?1:0),I.uniform1f(X.uShine,q.shine),I.uniform1f(X.uRelief,q.relief),I.uniform1f(X.uGlow,q.glow),I.uniform1f(X.uSway,Se?0:q.sway),I.uniform1f(X.uSwayTime,ye),I.uniform1f(X.uHover,ie*q.hoverTilt),I.uniform4fv(X.uWaves,J),I.uniform1f(X.uIntro,Ie),I.uniform1f(X.uGrainTime,ze),I.uniform3fv(X.uLightColor,Ad(q.lightColor||"#ffffff")),I.uniform1f(X.uPerspective,q.perspective),I.uniform1f(X.uGradientShift,Ne),I.drawArrays(I.TRIANGLES,0,3),I.bindVertexArray(null)},x=q=>{se.inside?(w.tx=se.x,w.ty=se.y):q.idle==="center"?(w.tx=B.width/2,w.ty=B.height/2):q.idle==="drift"&&!Se&&(w.tx=B.width*(.5+.22*Math.sin(ye*.23)+.05*Math.sin(ye*.61+1.3)),w.ty=B.height*(.5+.16*Math.sin(ye*.31+.7)+.04*Math.sin(ye*.83)))},te=(q,ae)=>{let Ee=q.mouseDampening;if(Ee<=0){w.x=w.tx,w.y=w.ty,w.vx=0,w.vy=0;return}let xe=2.4/Ee,Ge=xe*xe,je=2*xe,tt=Math.max(1,Math.ceil(ae/.008)),_=ae/tt;for(let fe=0;fe<tt;fe++)w.vx+=(Ge*(w.tx-w.x)-je*w.vx)*_,w.vy+=(Ge*(w.ty-w.y)-je*w.vy)*_,w.x+=w.vx*_,w.y+=w.vy*_},_e=()=>{let q=O.current;B.width=Math.max(1,c.clientWidth),B.height=Math.max(1,c.clientHeight),B.ratio=Math.min(q.dpr||window.devicePixelRatio||1,2),ne.width=Math.max(1,Math.round(B.width*B.ratio)),ne.height=Math.max(1,Math.round(B.height*B.ratio)),w.ready||(w.ready=!0,w.x=w.tx=B.width/2,w.y=w.ty=B.height/2),E(),H()},F=q=>{if(we=0,!Z||document.hidden)return;let ae=O.current,Ee=Re?In((q-Re)/1e3,.001,1/20):1/60;if(Re=q,ae.paused)return;pe+=Ee,Se||(ye+=Ee*ae.speed,Ne=(Ne+Ee*ae.gradientSpeed*.06)%2),ze=Math.floor(pe*24)*17.13,Ie<1&&(Ie=Math.min(1,Ie+Ee/o1)),ie+=((se.inside?1:0)-ie)*(1-Math.exp(-Ee/.35)),x(ae),te(ae,Ee);for(let je=0;je<os;je++)J[je*4+3]>0&&pe-J[je*4+2]>is&&(J[je*4+3]=0);E(),(Math.abs(w.tx-w.x)>.05||Math.abs(w.ty-w.y)>.05||Math.abs(w.vx)+Math.abs(w.vy)>.05||Math.abs((se.inside?1:0)-ie)>.002||Ie<1||J.some((je,tt)=>tt%4===3&&je>0)||!Se&&(ae.noise>0||ae.gradientSpeed!==0||ae.sway>0&&ae.speed>0||ae.idle==="drift"&&!se.inside))&&(we=requestAnimationFrame(F))};function H(){!we&&Z&&!document.hidden&&(Re=0,we=requestAnimationFrame(F))}let ue=q=>{let ae=c.getBoundingClientRect(),Ee=q.clientX-ae.left,xe=q.clientY-ae.top;return{x:Ee,y:xe,inside:Ee>=0&&xe>=0&&Ee<=ae.width&&xe<=ae.height}},N=q=>{let{x:ae,y:Ee,inside:xe}=ue(q);se.x=ae,se.y=Ee,se.inside=xe,xe&&H()},S=q=>{let ae=O.current,{x:Ee,y:xe,inside:Ge}=ue(q);if(!Ge||Se||ae.clickEffect!=="ripple")return;let je=A*4;J[je]=Ee*B.ratio,J[je+1]=(B.height-xe)*B.ratio,J[je+2]=pe,J[je+3]=1,A=(A+1)%os,H()},R=()=>{se.inside=!1,H()},le=()=>{Re=0,H()},Te=new ResizeObserver(_e);Te.observe(c);let Oe=new IntersectionObserver(q=>{Z=q.some(ae=>ae.isIntersecting),Z&&H()});return Oe.observe(c),window.addEventListener("pointermove",N,{passive:!0}),window.addEventListener("pointerdown",S,{passive:!0}),document.documentElement.addEventListener("pointerleave",R),document.addEventListener("visibilitychange",le),_e(),Fe.current=H,()=>{cancelAnimationFrame(we),Fe.current=null,Te.disconnect(),Oe.disconnect(),window.removeEventListener("pointermove",N),window.removeEventListener("pointerdown",S),document.documentElement.removeEventListener("pointerleave",R),document.removeEventListener("visibilitychange",le),I.deleteVertexArray(ge),I.deleteProgram(ee.program),ne.isConnected||I.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,cr.useEffect)(()=>{Fe.current?.()}),(0,ls.jsx)("div",{ref:me,className:`gradient-blinds-container${e?` ${e}`:""}`,style:{...!f&&u?{mixBlendMode:u}:null,...t},children:(0,ls.jsx)("canvas",{ref:g,className:"gradient-blinds-canvas","aria-hidden":"true"})})},Fd=a1;var pn=We(Xt(),1);var cs=We(gt(),1),us={low:{sim:64,dye:512,iterations:10},medium:{sim:96,dye:1024,iterations:16},high:{sim:128,dye:1440,iterations:20}},Dd=256,s1=4,as=.3,c1=.7,f1="splash-cursor",d1="splash-cursor__canvas",m1=`#version 300 es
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
}`,p1=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
`,h1={copy:`uniform sampler2D uTexture;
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
}`},ss=(e,t,n)=>Math.min(n,Math.max(t,e)),v1=e=>{let t=String(e).replace("#","").trim();t.length===3&&(t=[...t].map(r=>r+r).join(""));let n=parseInt(t.slice(0,6),16);return Number.isNaN(n)?[1,1,1]:[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]},g1=(e,t,n)=>{let r=Math.floor(e*6),o=e*6-r,i=n*(1-t),l=n*(1-o*t),a=n*(1-(1-o)*t),s=(r%6+6)%6;return s===0?[n,a,i]:s===1?[l,n,i]:s===2?[i,n,a]:s===3?[i,l,n]:s===4?[a,i,n]:[n,i,l]};function y1({colors:e=["#4f8cff","#2dd4bf","#ffd166"],rainbow:t=!0,colorSpeed:n=1,intensity:r=1,size:o=1,force:i=1,swirl:l=3,trail:a=1,momentum:s=1,shading:h=1,glow:P=0,quality:b="high",clickSplash:T=!0,intro:U=!0,contained:V=!1,theme:W="dark",zIndex:Ce=50,className:p="",style:d}){let v=(0,pn.useRef)(null),k=(0,pn.useRef)(null),G=(0,pn.useRef)(0),[Q,Y]=(0,pn.useState)(0),j={palette:(Array.isArray(e)&&e.length?e:["#ffffff"]).map(v1),rainbow:t,colorSpeed:Math.max(0,n),intensity:Math.max(0,r),size:Math.max(.05,o),force:Math.max(0,i),swirl:Math.max(0,l),trail:Math.max(.05,a),momentum:Math.max(.05,s),shading:ss(h,0,1),glow:ss(P,0,1),quality:us[b]?b:"high",clickSplash:T,contained:V,light:W==="light"},ce=(0,pn.useRef)(j);ce.current=j;let K=(0,pn.useRef)(U);return(0,pn.useEffect)(()=>{let M=v.current?.parentElement;if(!V||!M||getComputedStyle(M).position!=="static")return;let u=M.style.position;return M.style.position="relative",()=>{M.style.position=u}},[V]),(0,pn.useEffect)(()=>{window.clearTimeout(G.current);let M=k.current;if(!M)return;let u=M.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!u)return;u.getExtension("EXT_color_buffer_float"),u.getExtension("EXT_color_buffer_half_float");let f=u.getExtension("KHR_parallel_shader_compile"),me=(m,y)=>{let L=u.createTexture();u.bindTexture(u.TEXTURE_2D,L),u.texImage2D(u.TEXTURE_2D,0,m,4,4,0,y,u.HALF_FLOAT,null);let C=u.createFramebuffer();u.bindFramebuffer(u.FRAMEBUFFER,C),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,L,0);let D=u.checkFramebufferStatus(u.FRAMEBUFFER)===u.FRAMEBUFFER_COMPLETE;return u.bindFramebuffer(u.FRAMEBUFFER,null),u.deleteFramebuffer(C),u.deleteTexture(L),D},g={internal:u.RGBA16F,format:u.RGBA};if(!me(g.internal,g.format))return;let Fe=me(u.RG16F,u.RG)?{internal:u.RG16F,format:u.RG}:g,Le=me(u.R16F,u.RED)?{internal:u.R16F,format:u.RED}:Fe,re=(m,y)=>{let L=u.createShader(m);return u.shaderSource(L,y),u.compileShader(L),L},O=re(u.VERTEX_SHADER,m1),c={};Object.entries(h1).forEach(([m,y])=>{let L=re(u.FRAGMENT_SHADER,p1+y),C=u.createProgram();u.attachShader(C,O),u.attachShader(C,L),u.bindAttribLocation(C,0,"aPosition"),u.linkProgram(C),u.deleteShader(L),c[m]={program:C,uniforms:{}}}),u.deleteShader(O);let ne=!1,I=!1,ee=()=>!f||Object.values(c).every(m=>u.getProgramParameter(m.program,f.COMPLETION_STATUS_KHR)),X=()=>ee()?(Object.values(c).forEach(m=>{u.getProgramParameter(m.program,u.LINK_STATUS)||(I=!0);let y=u.getProgramParameter(m.program,u.ACTIVE_UNIFORMS);for(let L=0;L<y;L++){let C=u.getActiveUniform(m.program,L);C&&(m.uniforms[C.name]=u.getUniformLocation(m.program,C.name))}}),ne=!0,!0):!1,ge=u.createBuffer(),Se=u.createVertexArray();u.bindVertexArray(Se),u.bindBuffer(u.ARRAY_BUFFER,ge),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),u.STATIC_DRAW),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,2,u.FLOAT,!1,0,0);let B=new Set,se=!1,w=!1,J=()=>{if(!u.isContextLost()){if(!ne&&!ee()){requestAnimationFrame(J);return}Object.values(c).forEach(m=>u.deleteProgram(m.program))}},A=()=>{u.isContextLost()||(B.forEach(m=>{u.deleteFramebuffer(m.fbo),u.deleteTexture(m.texture)}),B.clear(),J(),u.deleteBuffer(ge),u.deleteVertexArray(Se))};if(f||X(),I){A();return}let ie=m=>{let y=c[m];return u.useProgram(y.program),y.uniforms},pe=m=>{m?(u.viewport(0,0,m.width,m.height),u.bindFramebuffer(u.FRAMEBUFFER,m.fbo)):(u.viewport(0,0,u.drawingBufferWidth,u.drawingBufferHeight),u.bindFramebuffer(u.FRAMEBUFFER,null)),u.drawArrays(u.TRIANGLE_STRIP,0,4)},ye=(m,y,L,C)=>{u.activeTexture(u.TEXTURE0);let D=u.createTexture();u.bindTexture(u.TEXTURE_2D,D),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,C),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,C),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),u.texImage2D(u.TEXTURE_2D,0,L.internal,m,y,0,L.format,u.HALF_FLOAT,null);let Ae=u.createFramebuffer();u.bindFramebuffer(u.FRAMEBUFFER,Ae),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,D,0),u.viewport(0,0,m,y),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT);let Pe={texture:D,fbo:Ae,width:m,height:y,texelX:1/m,texelY:1/y,attach:dt=>(u.activeTexture(u.TEXTURE0+dt),u.bindTexture(u.TEXTURE_2D,D),dt)};return B.add(Pe),Pe},Ne=m=>{m&&(u.deleteFramebuffer(m.fbo),u.deleteTexture(m.texture),B.delete(m))},ze=(m,y,L,C)=>{u.bindTexture(u.TEXTURE_2D,m.texture),u.texImage2D(u.TEXTURE_2D,0,C.internal,y,L,0,C.format,u.HALF_FLOAT,null),m.width=y,m.height=L,m.texelX=1/y,m.texelY=1/L},Ie=(m,y,L,C)=>{let D={read:ye(m,y,L,C),write:ye(m,y,L,C),width:m,height:y,texelX:1/m,texelY:1/y,swap:()=>{let Ae=D.read;D.read=D.write,D.write=Ae}};return D},he=(m,y,L,C,D,Ae)=>{if(Ae){let Pe=ye(y,L,C,D),dt=ie("copy");u.uniform1i(dt.uTexture,m.read.attach(0)),pe(Pe),Ne(m.read),m.read=Pe}else ze(m.read,y,L,C);ze(m.write,y,L,C),m.width=y,m.height=L,m.texelX=1/y,m.texelY=1/L},ve=m=>{let y=u.drawingBufferWidth,L=u.drawingBufferHeight,C=Math.max(y,L)/Math.max(1,Math.min(y,L)),D=Math.round(m),Ae=Math.round(m*C);return y>L?{width:Ae,height:D}:{width:D,height:Ae}},we=()=>{let m=Math.min(window.devicePixelRatio||1,2),y=Math.max(1,Math.floor(M.clientWidth*m)),L=Math.max(1,Math.floor(M.clientHeight*m));M.width===y&&M.height===L||(M.width=y,M.height=L)},Re=()=>{let m=us[ce.current.quality],y=Math.min(u.drawingBufferWidth,u.drawingBufferHeight);return{sim:ve(m.sim),ink:ve(Math.max(m.sim,Math.min(m.dye,y)))}};we();let Z=Re(),$=Ie(Z.ink.width,Z.ink.height,g,u.LINEAR),E=Ie(Z.sim.width,Z.sim.height,Fe,u.LINEAR),x=Ie(Z.sim.width,Z.sim.height,Le,u.NEAREST),te=ye(Z.sim.width,Z.sim.height,Le,u.NEAREST),_e=ye(Z.sim.width,Z.sim.height,Le,u.NEAREST),F=null,H=[],ue=()=>{Ne(F),H.forEach(Ne),F=null,H=[]},N=()=>{if(F)return F;let m=ve(Dd),y=ye(m.width,m.height,g,u.LINEAR);for(let L=0;L<s1;L++){let C=m.width>>L+1,D=m.height>>L+1;if(C<2||D<2)break;H.push(ye(C,D,g,u.LINEAR))}return F=y,y},S=()=>{we();let m=Re();($.width!==m.ink.width||$.height!==m.ink.height)&&he($,m.ink.width,m.ink.height,g,u.LINEAR,!0),(E.width!==m.sim.width||E.height!==m.sim.height)&&(he(E,m.sim.width,m.sim.height,Fe,u.LINEAR,!0),he(x,m.sim.width,m.sim.height,Le,u.NEAREST,!1),ze(te,m.sim.width,m.sim.height,Le),ze(_e,m.sim.width,m.sim.height,Le));let y=ve(Dd);F&&(F.width!==y.width||F.height!==y.height)&&ue()},R=m=>{let y=M.width/M.height;return .2*ce.current.size*m/100*(y>1?y:1)},le=(m,y,L,C,D,Ae,Pe,dt)=>{let st=ie("splat");u.uniform1i(st.uTarget,E.read.attach(0)),u.uniform1f(st.aspectRatio,M.width/M.height),u.uniform2f(st.pointA,m,y),u.uniform2f(st.pointB,L,C),u.uniform3f(st.color,D,Ae,0),u.uniform1f(st.radius,dt),pe(E.write),E.swap(),u.uniform1i(st.uTarget,$.read.attach(0)),u.uniform3f(st.color,Pe[0],Pe[1],Pe[2]),pe($.write),$.swap()},Te=(m,y)=>{let L=ce.current,C=((m+y/1e3*L.colorSpeed*.6)%1+1)%1;if(L.rainbow)return g1(C,1,1);let D=L.palette;if(D.length===1)return D[0];let Ae=C*D.length,Pe=D[Math.floor(Ae)%D.length],dt=D[(Math.floor(Ae)+1)%D.length],st=Ae-Math.floor(Ae),Ct=st*st*(3-2*st);return[Pe[0]+(dt[0]-Pe[0])*Ct,Pe[1]+(dt[1]-Pe[1])*Ct,Pe[2]+(dt[2]-Pe[2])*Ct]},Oe=(m,y)=>m.map(L=>(ce.current.light?1-L:L)*y),q=(m,y,L)=>{let C=ce.current,D=M.width/M.height,Ae=Math.hypot((m.x-m.px)*D,m.y-m.py);if(Ae>.35){m.px=m.x,m.py=m.y;return}let Pe=m.x-m.px,dt=m.y-m.py;D<1?Pe*=D:dt/=D;let st=R(1),Ct=1+Ae/(1.77*Math.sqrt(st)),Tn=6e3*C.force/Math.sqrt(Ct),Od=.15*C.intensity*Math.min(y*60,1)/Math.sqrt(Ct),Ud=Oe(Te(m.offset,L),Od);le(m.px,m.py,m.x,m.y,Pe*Tn,dt*Tn,Ud,st),m.px=m.x,m.py=m.y},ae=(m,y,L)=>{let C=ce.current,D=Math.random()*Math.PI*2,Ae=M.width/M.height,Pe=ie("burst");u.uniform1i(Pe.uTarget,E.read.attach(0)),u.uniform1f(Pe.aspectRatio,Ae),u.uniform2f(Pe.point,m,y),u.uniform1f(Pe.radius,R(3)),u.uniform1f(Pe.strength,1100*C.force),u.uniform1f(Pe.seed,D),pe(E.write),E.swap();let dt=Math.random(),st=1.6*C.intensity,Ct=Oe(Te(dt,L),st),Tn=Oe(Te(dt+.3,L),st);Pe=ie("crown"),u.uniform1i(Pe.uTarget,$.read.attach(0)),u.uniform1f(Pe.aspectRatio,Ae),u.uniform2f(Pe.point,m,y),u.uniform1f(Pe.radius,R(1.6)),u.uniform3f(Pe.colorA,Ct[0],Ct[1],Ct[2]),u.uniform3f(Pe.colorB,Tn[0],Tn[1],Tn[2]),u.uniform1f(Pe.seed,D),pe($.write),$.swap()},Ee=m=>{let y=ce.current,L=us[y.quality].iterations;u.disable(u.BLEND);let C=ie("curl");u.uniform2f(C.texelSize,E.texelX,E.texelY),u.uniform1i(C.uVelocity,E.read.attach(0)),pe(_e),C=ie("vorticity"),u.uniform2f(C.texelSize,E.texelX,E.texelY),u.uniform1i(C.uVelocity,E.read.attach(0)),u.uniform1i(C.uCurl,_e.attach(1)),u.uniform1f(C.curl,y.swirl),u.uniform1f(C.dt,m),pe(E.write),E.swap(),C=ie("divergence"),u.uniform2f(C.texelSize,E.texelX,E.texelY),u.uniform1i(C.uVelocity,E.read.attach(0)),pe(te),C=ie("clear"),u.uniform1i(C.uTexture,x.read.attach(0)),u.uniform1f(C.value,.1),pe(x.write),x.swap(),C=ie("pressure"),u.uniform2f(C.texelSize,E.texelX,E.texelY),u.uniform1i(C.uDivergence,te.attach(0));for(let D=0;D<L;D++)u.uniform1i(C.uPressure,x.read.attach(1)),pe(x.write),x.swap();C=ie("gradient"),u.uniform2f(C.texelSize,E.texelX,E.texelY),u.uniform1i(C.uPressure,x.read.attach(0)),u.uniform1i(C.uVelocity,E.read.attach(1)),pe(E.write),E.swap(),C=ie("advection"),u.uniform2f(C.texelSize,E.texelX,E.texelY),u.uniform1i(C.uVelocity,E.read.attach(0)),u.uniform1i(C.uSource,E.read.attach(0)),u.uniform1f(C.dt,m),u.uniform1f(C.dissipation,2/y.momentum),pe(E.write),E.swap(),u.uniform1i(C.uVelocity,E.read.attach(0)),u.uniform1i(C.uSource,$.read.attach(1)),u.uniform1f(C.dissipation,3.5/y.trail),pe($.write),$.swap()},xe=m=>{let y=N();if(!H.length)return;u.disable(u.BLEND);let L=ie("prefilter"),C=as*c1+1e-4;u.uniform3f(L.curve,as-C,C*2,.25/C),u.uniform1f(L.threshold,as),u.uniform1i(L.uTexture,$.read.attach(0)),pe(y),L=ie("blur"),u.uniform1f(L.intensity,1);let D=y;H.forEach(Ae=>{u.uniform2f(L.texelSize,D.texelX,D.texelY),u.uniform1i(L.uTexture,D.attach(0)),pe(Ae),D=Ae}),u.blendFunc(u.ONE,u.ONE),u.enable(u.BLEND);for(let Ae=H.length-2;Ae>=0;Ae--){let Pe=H[Ae];u.uniform2f(L.texelSize,D.texelX,D.texelY),u.uniform1i(L.uTexture,D.attach(0)),pe(Pe),D=Pe}u.disable(u.BLEND),u.uniform1f(L.intensity,m),u.uniform2f(L.texelSize,D.texelX,D.texelY),u.uniform1i(L.uTexture,D.attach(0)),pe(y)},Ge=()=>{let m=ce.current;m.glow>0&&xe(2*m.glow),u.disable(u.BLEND);let y=ie("display");u.uniform2f(y.texelSize,1/u.drawingBufferWidth,1/u.drawingBufferHeight),u.uniform1i(y.uTexture,$.read.attach(0)),u.uniform1i(y.uBloom,(F??$.read).attach(1)),u.uniform1f(y.shading,m.shading),u.uniform1f(y.bloom,m.glow>0?1:0),u.uniform1f(y.light,m.light?1:0),pe(null)},je=()=>{u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,u.drawingBufferWidth,u.drawingBufferHeight),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT)},tt=new Map,_=[],fe=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,de={x:0,y:0,px:0,py:0,ready:!1,moved:!1,offset:Math.random()},Me=K.current&&!fe?performance.now()+150:-1,Ye=0,be=0,ft=performance.now(),pt=m=>{if(Me<0)return;let y=(m-Me)/1100;if(y<0)return;let L=Math.min(y,1),C=L*L*(3-2*L),D=.2+.6*C,Ae=.5+.12*Math.sin(C*Math.PI*2);de.ready?(de.x=D,de.y=Ae,de.moved=!0):(de.x=de.px=D,de.y=de.py=Ae,de.ready=!0),L>=1&&(Me=-1),ft=m},lt=()=>{let m=performance.now();Me>=0&&(Me=m+150),be=m,ft=m,tt.forEach(y=>{y.px=y.x,y.py=y.y,y.moved=!1})},qe=m=>{if(Ye=0,se||w)return;if(!ne){if(u.isContextLost())return;if(!X()){lt(),Ye=requestAnimationFrame(qe);return}if(I){at();return}}let y=ce.current,L=ss((m-be)/1e3,0,1/60);be=m,S(),pt(m),de.moved&&(de.moved=!1,q(de,L,m)),tt.forEach(D=>{D.moved&&(D.moved=!1,q(D,L,m))}),_.splice(0).forEach(D=>ae(D.x,D.y,m)),Ee(L),Ge();let C=(2.2*y.trail+.4)*1e3;Me>=0||m-ft<C?Ye=requestAnimationFrame(qe):je()},$e=()=>{ft=performance.now(),!(Ye||se||w)&&(be=performance.now(),Ye=requestAnimationFrame(qe))},rn=(m,y)=>{let L=M.getBoundingClientRect();if(!L.width||!L.height)return null;let C=(m-L.left)/L.width,D=1-(y-L.top)/L.height;return ce.current.contained&&(C<0||C>1||D<0||D>1)?null:{x:C,y:D}},on=(m,y,L)=>{let C=rn(y,L),D=tt.get(m);if(!C){D&&(D.ready=!1);return}if(D||(D={x:0,y:0,px:0,py:0,ready:!1,moved:!1,offset:Math.random()},tt.set(m,D)),!D.ready){D.x=D.px=C.x,D.y=D.py=C.y,D.ready=!0;return}D.x=C.x,D.y=C.y,D.moved=!0,$e()},Xe=(m,y)=>{if(!ce.current.clickSplash)return;let L=rn(m,y);L&&(_.push(L),$e())},Ue=m=>{m.pointerType!=="touch"&&on(`p${m.pointerId}`,m.clientX,m.clientY)},ut=m=>{m.pointerType!=="touch"&&Xe(m.clientX,m.clientY)},ke=m=>{Array.from(m.changedTouches).forEach(y=>{tt.delete(`t${y.identifier}`),on(`t${y.identifier}`,y.clientX,y.clientY),Xe(y.clientX,y.clientY)})},Rt=m=>{Array.from(m.changedTouches).forEach(y=>on(`t${y.identifier}`,y.clientX,y.clientY))},Ut=m=>{Array.from(m.changedTouches).forEach(y=>tt.delete(`t${y.identifier}`))},Bt=()=>{tt.forEach(m=>{m.ready=!1})},Vt=m=>{m.preventDefault(),w=!0,cancelAnimationFrame(Ye),Ye=0},Ve=()=>Y(m=>m+1);window.addEventListener("pointermove",Ue,{passive:!0}),window.addEventListener("pointerdown",ut,{passive:!0}),window.addEventListener("touchstart",ke,{passive:!0}),window.addEventListener("touchmove",Rt,{passive:!0}),window.addEventListener("touchend",Ut,{passive:!0}),window.addEventListener("touchcancel",Ut,{passive:!0}),document.documentElement.addEventListener("pointerleave",Bt),M.addEventListener("webglcontextlost",Vt),M.addEventListener("webglcontextrestored",Ve);let at=()=>{se||(se=!0,cancelAnimationFrame(Ye),window.removeEventListener("pointermove",Ue),window.removeEventListener("pointerdown",ut),window.removeEventListener("touchstart",ke),window.removeEventListener("touchmove",Rt),window.removeEventListener("touchend",Ut),window.removeEventListener("touchcancel",Ut),document.documentElement.removeEventListener("pointerleave",Bt),M.removeEventListener("webglcontextlost",Vt),M.removeEventListener("webglcontextrestored",Ve),A())};return ne&&S(),Me>=0&&$e(),()=>{at(),G.current=window.setTimeout(()=>{!M.isConnected&&!u.isContextLost()&&u.getExtension("WEBGL_lose_context")?.loseContext()},0)}},[Q]),(0,cs.jsx)("div",{ref:v,className:[f1,p].filter(Boolean).join(" "),style:{zIndex:Ce,...d},"data-contained":V?"":void 0,"aria-hidden":"true",children:(0,cs.jsx)("canvas",{ref:k,className:d1})})}var Nd=y1;var zd={LightRays:ed,Lightning:od,DotGrid:ad,PrismaticBurst:gd,Threads:Sd,DarkVeil:Md,Aurora:Cd,GradientBlinds:Fd,SplashCursor:Nd},Id=new Map;function x1(e,t,n){let r=Id.get(e);r||(r=(0,ds.createRoot)(e),Id.set(e,r)),r.render((0,fs.createElement)(zd[t],{key:t,...n,style:{width:"100%",height:"100%"}}))}var ei=null;function w1(e,t,n){ei||(ei=(0,ds.createRoot)(e)),ei.render((0,fs.createElement)(zd[t],{key:t,...n,style:{width:"100%",height:"100%"}}))}function E1(){ei&&ei.render(null)}return jd(S1);})();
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
