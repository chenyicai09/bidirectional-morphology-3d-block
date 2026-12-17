var p1=Object.defineProperty;var m1=(o,e,i)=>e in o?p1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var Ma=(o,e,i)=>m1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();function Vx(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var bd={exports:{}},gl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xv;function g1(){if(xv)return gl;xv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return gl.Fragment=e,gl.jsx=i,gl.jsxs=i,gl}var yv;function _1(){return yv||(yv=1,bd.exports=g1()),bd.exports}var U=_1(),Td={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sv;function v1(){if(Sv)return oe;Sv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(b){return b===null||typeof b!="object"?null:(b=M&&b[M]||b["@@iterator"],typeof b=="function"?b:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function P(b,H,rt){this.props=b,this.context=H,this.refs=y,this.updater=rt||T}P.prototype.isReactComponent={},P.prototype.setState=function(b,H){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,H,"setState")},P.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function L(){}L.prototype=P.prototype;function C(b,H,rt){this.props=b,this.context=H,this.refs=y,this.updater=rt||T}var j=C.prototype=new L;j.constructor=C,S(j,P.prototype),j.isPureReactComponent=!0;var G=Array.isArray;function O(){}var B={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function R(b,H,rt){var ot=rt.ref;return{$$typeof:o,type:b,key:H,ref:ot!==void 0?ot:null,props:rt}}function F(b,H){return R(b.type,H,b.props)}function et(b){return typeof b=="object"&&b!==null&&b.$$typeof===o}function nt(b){var H={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(rt){return H[rt]})}var pt=/\/+/g;function J(b,H){return typeof b=="object"&&b!==null&&b.key!=null?nt(""+b.key):H.toString(36)}function V(b){switch(b.status){case"fulfilled":return b.value;case"rejected":throw b.reason;default:switch(typeof b.status=="string"?b.then(O,O):(b.status="pending",b.then(function(H){b.status==="pending"&&(b.status="fulfilled",b.value=H)},function(H){b.status==="pending"&&(b.status="rejected",b.reason=H)})),b.status){case"fulfilled":return b.value;case"rejected":throw b.reason}}throw b}function q(b,H,rt,ot,Et){var Ot=typeof b;(Ot==="undefined"||Ot==="boolean")&&(b=null);var At=!1;if(b===null)At=!0;else switch(Ot){case"bigint":case"string":case"number":At=!0;break;case"object":switch(b.$$typeof){case o:case e:At=!0;break;case m:return At=b._init,q(At(b._payload),H,rt,ot,Et)}}if(At)return Et=Et(b),At=ot===""?"."+J(b,0):ot,G(Et)?(rt="",At!=null&&(rt=At.replace(pt,"$&/")+"/"),q(Et,H,rt,"",function(ne){return ne})):Et!=null&&(et(Et)&&(Et=F(Et,rt+(Et.key==null||b&&b.key===Et.key?"":(""+Et.key).replace(pt,"$&/")+"/")+At)),H.push(Et)),1;At=0;var Rt=ot===""?".":ot+":";if(G(b))for(var zt=0;zt<b.length;zt++)ot=b[zt],Ot=Rt+J(ot,zt),At+=q(ot,H,rt,Ot,Et);else if(zt=E(b),typeof zt=="function")for(b=zt.call(b),zt=0;!(ot=b.next()).done;)ot=ot.value,Ot=Rt+J(ot,zt++),At+=q(ot,H,rt,Ot,Et);else if(Ot==="object"){if(typeof b.then=="function")return q(V(b),H,rt,ot,Et);throw H=String(b),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return At}function Y(b,H,rt){if(b==null)return b;var ot=[],Et=0;return q(b,ot,"","",function(Ot){return H.call(rt,Ot,Et++)}),ot}function ut(b){if(b._status===-1){var H=b._result,rt=H();rt.then(function(ot){(b._status===0||b._status===-1)&&(b._status=1,b._result=ot,rt.status===void 0&&(rt.status="fulfilled",rt.value=ot))},function(ot){(b._status===0||b._status===-1)&&(b._status=2,b._result=ot,rt.status===void 0&&(rt.status="rejected",rt.reason=ot))}),b._status===-1&&(b._status=0,b._result=rt)}if(b._status===1)return b._result.default;throw b._result}var dt=typeof reportError=="function"?reportError:function(b){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof b=="object"&&b!==null&&typeof b.message=="string"?String(b.message):String(b),error:b});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",b);return}console.error(b)};function St(b){var H=B.T,rt={};rt.types=H!==null?H.types:null,B.T=rt;try{var ot=b(),Et=B.S;Et!==null&&Et(rt,ot),typeof ot=="object"&&ot!==null&&typeof ot.then=="function"&&ot.then(O,dt)}catch(Ot){dt(Ot)}finally{H!==null&&rt.types!==null&&(H.types=rt.types),B.T=H}}function Lt(b){var H=B.T;if(H!==null){var rt=H.types;rt===null?H.types=[b]:rt.indexOf(b)===-1&&rt.push(b)}else St(Lt.bind(null,b))}var Kt={map:Y,forEach:function(b,H,rt){Y(b,function(){H.apply(this,arguments)},rt)},count:function(b){var H=0;return Y(b,function(){H++}),H},toArray:function(b){return Y(b,function(H){return H})||[]},only:function(b){if(!et(b))throw Error("React.Children.only expected to receive a single React element child.");return b}};return oe.Activity=_,oe.Children=Kt,oe.Component=P,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=C,oe.StrictMode=s,oe.Suspense=p,oe.ViewTransition=v,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,oe.__COMPILER_RUNTIME={__proto__:null,c:function(b){return B.H.useMemoCache(b)}},oe.addTransitionType=Lt,oe.cache=function(b){return function(){return b.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(b,H,rt){if(b==null)throw Error("The argument must be a React element, but you passed "+b+".");var ot=S({},b.props),Et=b.key;if(H!=null)for(Ot in H.key!==void 0&&(Et=""+H.key),H)!N.call(H,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&H.ref===void 0||(ot[Ot]=H[Ot]);var Ot=arguments.length-2;if(Ot===1)ot.children=rt;else if(1<Ot){for(var At=Array(Ot),Rt=0;Rt<Ot;Rt++)At[Rt]=arguments[Rt+2];ot.children=At}return R(b.type,Et,ot)},oe.createContext=function(b){return b={$$typeof:h,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null},b.Provider=b,b.Consumer={$$typeof:u,_context:b},b},oe.createElement=function(b,H,rt){var ot,Et={},Ot=null;if(H!=null)for(ot in H.key!==void 0&&(Ot=""+H.key),H)N.call(H,ot)&&ot!=="key"&&ot!=="__self"&&ot!=="__source"&&(Et[ot]=H[ot]);var At=arguments.length-2;if(At===1)Et.children=rt;else if(1<At){for(var Rt=Array(At),zt=0;zt<At;zt++)Rt[zt]=arguments[zt+2];Et.children=Rt}if(b&&b.defaultProps)for(ot in At=b.defaultProps,At)Et[ot]===void 0&&(Et[ot]=At[ot]);return R(b,Ot,Et)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(b){return{$$typeof:d,render:b}},oe.isValidElement=et,oe.lazy=function(b){return{$$typeof:m,_payload:{_status:-1,_result:b},_init:ut}},oe.memo=function(b,H){return{$$typeof:g,type:b,compare:H===void 0?null:H}},oe.startTransition=St,oe.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},oe.use=function(b){return B.H.use(b)},oe.useActionState=function(b,H,rt){return B.H.useActionState(b,H,rt)},oe.useCallback=function(b,H){return B.H.useCallback(b,H)},oe.useContext=function(b){return B.H.useContext(b)},oe.useDebugValue=function(){},oe.useDeferredValue=function(b,H){return B.H.useDeferredValue(b,H)},oe.useEffect=function(b,H){return B.H.useEffect(b,H)},oe.useEffectEvent=function(b){return B.H.useEffectEvent(b)},oe.useId=function(){return B.H.useId()},oe.useImperativeHandle=function(b,H,rt){return B.H.useImperativeHandle(b,H,rt)},oe.useInsertionEffect=function(b,H){return B.H.useInsertionEffect(b,H)},oe.useLayoutEffect=function(b,H){return B.H.useLayoutEffect(b,H)},oe.useMemo=function(b,H){return B.H.useMemo(b,H)},oe.useOptimistic=function(b,H){return B.H.useOptimistic(b,H)},oe.useReducer=function(b,H,rt){return B.H.useReducer(b,H,rt)},oe.useRef=function(b){return B.H.useRef(b)},oe.useState=function(b){return B.H.useState(b)},oe.useSyncExternalStore=function(b,H,rt){return B.H.useSyncExternalStore(b,H,rt)},oe.useTransition=function(){return B.H.useTransition()},oe.version="19.3.1",oe}var Mv;function nm(){return Mv||(Mv=1,Td.exports=v1()),Td.exports}var ee=nm();const x1=Vx(ee);var Ad={exports:{}},_l={},Rd={exports:{}},Cd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ev;function y1(){return Ev||(Ev=1,(function(o){function e(V,q){var Y=V.length;V.push(q);t:for(;0<Y;){var ut=Y-1>>>1,dt=V[ut];if(0<l(dt,q))V[ut]=q,V[Y]=dt,Y=ut;else break t}}function i(V){return V.length===0?null:V[0]}function s(V){if(V.length===0)return null;var q=V[0],Y=V.pop();if(Y!==q){V[0]=Y;t:for(var ut=0,dt=V.length,St=dt>>>1;ut<St;){var Lt=2*(ut+1)-1,Kt=V[Lt],b=Lt+1,H=V[b];if(0>l(Kt,Y))b<dt&&0>l(H,Kt)?(V[ut]=H,V[b]=Y,ut=b):(V[ut]=Kt,V[Lt]=Y,ut=Lt);else if(b<dt&&0>l(H,Y))V[ut]=H,V[b]=Y,ut=b;else break t}}return q}function l(V,q){var Y=V.sortIndex-q.sortIndex;return Y!==0?Y:V.id-q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],m=1,_=null,v=3,M=!1,E=!1,T=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function C(V){for(var q=i(g);q!==null;){if(q.callback===null)s(g);else if(q.startTime<=V)s(g),q.sortIndex=q.expirationTime,e(p,q);else break;q=i(g)}}function j(V){if(T=!1,C(V),!E)if(i(p)!==null)E=!0,G||(G=!0,et());else{var q=i(g);q!==null&&J(j,q.startTime-V)}}var G=!1,O=-1,B=5,N=-1;function R(){return S?!0:!(o.unstable_now()-N<B)}function F(){if(S=!1,G){var V=o.unstable_now();N=V;var q=!0;try{t:{E=!1,T&&(T=!1,P(O),O=-1),M=!0;var Y=v;try{e:{for(C(V),_=i(p);_!==null&&!(_.expirationTime>V&&R());){var ut=_.callback;if(typeof ut=="function"){_.callback=null,v=_.priorityLevel;var dt=ut(_.expirationTime<=V);if(V=o.unstable_now(),typeof dt=="function"){_.callback=dt,C(V),q=!0;break e}_===i(p)&&s(p),C(V)}else s(p);_=i(p)}if(_!==null)q=!0;else{var St=i(g);St!==null&&J(j,St.startTime-V),q=!1}}break t}finally{_=null,v=Y,M=!1}q=void 0}}finally{q?et():G=!1}}}var et;if(typeof L=="function")et=function(){L(F)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,pt=nt.port2;nt.port1.onmessage=F,et=function(){pt.postMessage(null)}}else et=function(){y(F,0)};function J(V,q){O=y(function(){V(o.unstable_now())},q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(V){switch(v){case 1:case 2:case 3:var q=3;break;default:q=v}var Y=v;v=q;try{return V()}finally{v=Y}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(V,q){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var Y=v;v=V;try{return q()}finally{v=Y}},o.unstable_scheduleCallback=function(V,q,Y){var ut=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ut+Y:ut):Y=ut,V){case 1:var dt=-1;break;case 2:dt=250;break;case 5:dt=1073741823;break;case 4:dt=1e4;break;default:dt=5e3}return dt=Y+dt,V={id:m++,callback:q,priorityLevel:V,startTime:Y,expirationTime:dt,sortIndex:-1},Y>ut?(V.sortIndex=Y,e(g,V),i(p)===null&&V===i(g)&&(T?(P(O),O=-1):T=!0,J(j,Y-ut))):(V.sortIndex=dt,e(p,V),E||M||(E=!0,G||(G=!0,et()))),V},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(V){var q=v;return function(){var Y=v;v=q;try{return V.apply(this,arguments)}finally{v=Y}}}})(Cd)),Cd}var bv;function S1(){return bv||(bv=1,Rd.exports=y1()),Rd.exports}var wd={exports:{}},zn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tv;function M1(){if(Tv)return zn;Tv=1;var o=nm();function e(m){var _="https://react.dev/errors/"+m;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(m,_,v){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:m,containerInfo:_,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(m,_){if(m==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,zn.browser=function(m){return{$$typeof:u,_reason:m}},zn.createPortal=function(m,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(m,_,null,v)},zn.flushSync=function(m){var _=p.T,v=s.p;try{if(p.T=null,s.p=2,m)return m()}finally{p.T=_,s.p=v,s.d.f()}},zn.preconnect=function(m,_){typeof m=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(m,_))},zn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},zn.preinit=function(m,_){if(typeof m=="string"&&_&&typeof _.as=="string"){var v=_.as,M=g(v,_.crossOrigin),E=typeof _.integrity=="string"?_.integrity:void 0,T=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?s.d.S(m,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:T}):v==="script"&&s.d.X(m,{crossOrigin:M,integrity:E,fetchPriority:T,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},zn.preinitModule=function(m,_){if(typeof m=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=g(_.as,_.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(m)},zn.preload=function(m,_){if(typeof m=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,M=g(v,_.crossOrigin);s.d.L(m,v,{crossOrigin:M,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},zn.preloadModule=function(m,_){if(typeof m=="string")if(_){var v=g(_.as,_.crossOrigin);s.d.m(m,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(m)},zn.requestFormReset=function(m){s.d.r(m)},zn.unstable_batchedUpdates=function(m,_){return m(_)},zn.useFormState=function(m,_,v){return p.H.useFormState(m,_,v)},zn.useFormStatus=function(){return p.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var Av;function E1(){if(Av)return wd.exports;Av=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),wd.exports=M1(),wd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rv;function b1(){if(Rv)return _l;Rv=1;var o=S1(),e=nm(),i=E1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var x=!1,A=c.child;A;){if(A===a){x=!0,a=c,r=f;break}if(A===r){x=!0,r=c,a=f;break}A=A.sibling}if(!x){for(A=f.child;A;){if(A===a){x=!0,a=f,r=c;break}if(A===r){x=!0,r=f,a=c;break}A=A.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function m(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=m(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=v(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,P=null;function L(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function C(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(y=t),!0):!1}function j(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,B=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),J=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),ut=Symbol.for("react.memo"),dt=Symbol.for("react.lazy"),St=Symbol.for("react.activity"),Lt=Symbol.for("react.legacy_hidden"),Kt=Symbol.for("react.memo_cache_sentinel"),b=Symbol.for("react.view_transition"),H=Symbol.for("react.recoverable"),rt=Symbol.iterator;function ot(t){return t===null||typeof t!="object"?null:(t=rt&&t[rt]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case nt:return"Profiler";case et:return"StrictMode";case q:return"Suspense";case Y:return"SuspenseList";case St:return"Activity";case b:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case J:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case V:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ut:return n=t.displayName||null,n!==null?n:Ot(t.type)||"Memo";case dt:n=t._payload,t=t._init;try{return Ot(t(n))}catch{}}return null}var At=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,zt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne={pending:!1,data:null,method:null,action:null},k=[],nn=-1;function se(t){return{current:t}}function Qt(t){0>nn||(t.current=k[nn],k[nn]=null,nn--)}function wt(t,n){nn++,k[nn]=t.current,t.current=n}var ge=se(null),Yt=se(null),z=se(null),w=se(null);function lt(t,n){switch(wt(z,n),wt(Yt,t),wt(ge,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?C_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=C_(n),t=w_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(ge),wt(ge,t)}function xt(){Qt(ge),Qt(Yt),Qt(z)}function Mt(t){var n=t.memoizedState;n!==null&&(Vr._currentValue=n.memoizedState,wt(w,t)),n=ge.current;var a=w_(n,t.type);n!==a&&(wt(Yt,t),wt(ge,a))}function vt(t){Yt.current===t&&(Qt(ge),Qt(Yt)),w.current===t&&(Qt(w),Vr._currentValue=ne)}var qt,Bt;function Ht(t){if(qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qt=n&&n[1]||"",Bt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+t+Bt}var ve=!1;function Tt(t,n){if(!t||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Nt){var Z=Nt}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Nt){Z=Nt}_t=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){Z=Nt}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Nt){if(Nt&&Z&&typeof Nt.stack=="string")return[Nt.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],A=f[1];if(x&&A){var I=x.split(`
`),Q=A.split(`
`);for(c=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Q.length&&!Q[c].includes("DetermineComponentFrameRoot");)c++;if(r===I.length||c===Q.length)for(r=I.length-1,c=Q.length-1;1<=r&&0<=c&&I[r]!==Q[c];)c--;for(;1<=r&&0<=c;r--,c--)if(I[r]!==Q[c]){if(r!==1||c!==1)do if(r--,c--,0>c||I[r]!==Q[c]){var ct=`
`+I[r].replace(" at new "," at ");return t.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",t.displayName)),ct}while(1<=r&&0<=c);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ht(a):""}function jt(t,n){switch(t.tag){case 26:case 27:case 5:return Ht(t.type);case 16:return Ht("Lazy");case 13:return t.child!==n&&n!==null?Ht("Suspense Fallback"):Ht("Suspense");case 19:return Ht("SuspenseList");case 0:case 15:return Tt(t.type,!1);case 11:return Tt(t.type.render,!1);case 1:return Tt(t.type,!0);case 31:return Ht("Activity");case 30:return Ht("ViewTransition");default:return""}}function $t(t){try{var n="",a=null;do n+=jt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,kt=o.unstable_scheduleCallback,_e=o.unstable_cancelCallback,ce=o.unstable_shouldYield,Ie=o.unstable_requestPaint,W=o.unstable_now,It=o.unstable_getCurrentPriorityLevel,mt=o.unstable_ImmediatePriority,yt=o.unstable_UserBlockingPriority,Ft=o.unstable_NormalPriority,Gt=o.unstable_LowPriority,le=o.unstable_IdlePriority,Qe=o.log,Sn=o.unstable_setDisableYieldValue,Re=null,We=null;function Mn(t){if(typeof Qe=="function"&&Sn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Re,t)}catch{}}var Bn=Math.clz32?Math.clz32:To,zl=Math.log,aa=Math.LN2;function To(t){return t>>>=0,t===0?32:31-(zl(t)/aa|0)|0}var xs=256,ys=262144,sa=4194304;function Vi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ra(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~f,r!==0?c=Vi(r):(x&=A,x!==0?c=Vi(x):a||(a=A&~t,a!==0&&(c=Vi(a))))):(A=r&~f,A!==0?c=Vi(A):x!==0?c=Vi(x):a||(a=r&~t,a!==0&&(c=Vi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function La(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ao(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Bn(a),c=1<<r;n|=t[r],a&=~c}return n}function Qu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bl(){var t=sa;return sa<<=1,(sa&62914560)===0&&(sa=4194304),t}function Ro(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ss(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ju(t,n,a,r,c,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=x&~a;0<a;){var ct=31-Bn(a),_t=1<<ct;A[ct]=0,I[ct]=-1;var Z=Q[ct];if(Z!==null)for(Q[ct]=null,ct=0;ct<Z.length;ct++){var at=Z[ct];at!==null&&(at.lane&=-536870913)}a&=~_t}r!==0&&Il(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function Il(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Bn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Bn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:ft(a),(a&(t.suspendedLanes|n))!==0?0:a}function ft(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ht(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function tt(){var t=zt.p;return t!==0?t:(t=window.event,t===void 0?32:hv(t.type))}function bt(t,n){var a=zt.p;try{return zt.p=t,n()}finally{zt.p=a}}var Dt=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Dt,Ut="__reactProps$"+Dt,te="__reactContainer$"+Dt,re="__reactEvents$"+Dt,Jt="__reactListeners$"+Dt,Ce="__reactHandles$"+Dt,De="__reactResources$"+Dt,Xe="__reactMarker$"+Dt,Ve="__reactLoad$"+Dt;function xe(t){delete t[Ct],delete t[Ut],delete t[Jt],delete t[Ce]}function Wt(t){var n;if(n=t[Ct])return n;for(var a=t.parentNode;a;){if(n=a[te]||a[Ct]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Y_(t);t!==null;){if(a=t[Ct])return a;t=Y_(t)}return n}t=a,a=t.parentNode}return null}function Je(t){if(t=t[Ct]||t[te]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ee(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function En(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Xe]=!0}function In(t){t[Ve]=void 0}var Oa=new Set,ke={};function cn(t,n){gn(t,n),gn(t+"Capture",n)}function gn(t,n){for(ke[t]=n,t=0;t<n.length;t++)Oa.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dn={},sr={};function oa(t){return ae.call(sr,t)?!0:ae.call(Dn,t)?!1:wn.test(t)?sr[t]=!0:(Dn[t]=!0,!1)}var Ne=!1;function pm(){var t=Ne;return Ne=!1,t}function Fl(t,n,a){if(oa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Hl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function la(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function mm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Oy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function $u(t){if(!t._valueTracker){var n=mm(t)?"checked":"value";t._valueTracker=Oy(t,n,""+t[n])}}function gm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=mm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Py=/[\n"\\]/g;function mi(t){return t.replace(Py,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function tf(t,n,a,r,c,f,x,A){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ii(n)):t.value!==""+ii(n)&&(t.value=""+ii(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?ef(t,ii(t.value)):ef(t,ii(n)):a!=null?ef(t,ii(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+ii(A):t.removeAttribute("name")}function _m(t,n,a,r,c,f,x,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){$u(t);return}a=a!=null?""+ii(a):"",n=n!=null?""+ii(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),$u(t)}function ef(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function rr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ii(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function vm(t,n,a){if(n!=null&&(n=""+ii(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ii(a):""}function xm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(At(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ii(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),$u(t)}function or(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var zy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ym(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||zy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Sm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ne=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(ym(t,c,r),Ne=!0)}else for(var f in n)n.hasOwnProperty(f)&&ym(t,f,n[f])}function nf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var By=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Iy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(t){return Iy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ki(){}var af=null;function sf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var lr=null,cr=null;function Mm(t){var n=Je(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(tf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+mi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Ut]||null;if(!c)throw Error(s(90));tf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&gm(r)}break t;case"textarea":vm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&rr(t,!!a.multiple,n,!1)}}}var rf=!1;function Em(t,n,a){if(rf)return t(n,a);rf=!0;try{var r=t(n);return r}finally{if(rf=!1,(lr!==null||cr!==null)&&(Gc(),lr&&(n=lr,t=cr,cr=lr=null,Mm(n),t)))for(n=0;n<t.length;n++)Mm(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ut]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ca=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),of=!1;if(ca)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){of=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{of=!1}var Pa=null,lf=null,Vl=null;function bm(){if(Vl)return Vl;var t,n=lf,a=n.length,r,c="value"in Pa?Pa.value:Pa.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===c[f-r];r++);return Vl=c.slice(t,1<r?1-r:void 0)}function kl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function jl(){return!0}function Tm(){return!1}function Vn(t){function n(a,r,c,f,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?jl:Tm,this.isPropagationStopped=Tm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),n}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xl=Vn(za),Do=O({},za,{view:0,detail:0}),Fy=Vn(Do),cf,uf,No,Yl=O({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==No&&(No&&t.type==="mousemove"?(cf=t.screenX-No.screenX,uf=t.screenY-No.screenY):uf=cf=0,No=t),cf)},movementY:function(t){return"movementY"in t?t.movementY:uf}}),Am=Vn(Yl),Hy=O({},Yl,{dataTransfer:0}),Gy=Vn(Hy),Vy=O({},Do,{relatedTarget:0}),ff=Vn(Vy),ky=O({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),jy=Vn(ky),Xy=O({},za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Yy=Vn(Xy),qy=O({},za,{data:0}),Rm=Vn(qy),Wy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ky={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ky[t])?!!n[t]:!1}function hf(){return Qy}var Jy=O({},Do,{key:function(t){if(t.key){var n=Wy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Zy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hf,charCode:function(t){return t.type==="keypress"?kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),$y=Vn(Jy),tS=O({},Yl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cm=Vn(tS),eS=O({},za,{submitter:0}),nS=Vn(eS),iS=O({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hf}),aS=Vn(iS),sS=O({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),rS=Vn(sS),oS=O({},Yl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),lS=Vn(oS),cS=O({},za,{newState:0,oldState:0,source:0}),uS=Vn(cS),fS=[9,13,27,32],df=ca&&"CompositionEvent"in window,Uo=null;ca&&"documentMode"in document&&(Uo=document.documentMode);var hS=ca&&"TextEvent"in window&&!Uo,wm=ca&&(!df||Uo&&8<Uo&&11>=Uo),Dm=" ",Nm=!1;function Um(t,n){switch(t){case"keyup":return fS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ur=!1;function dS(t,n){switch(t){case"compositionend":return Lm(n);case"keypress":return n.which!==32?null:(Nm=!0,Dm);case"textInput":return t=n.data,t===Dm&&Nm?null:t;default:return null}}function pS(t,n){if(ur)return t==="compositionend"||!df&&Um(t,n)?(t=bm(),Vl=lf=Pa=null,ur=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return wm&&n.locale!=="ko"?null:n.data;default:return null}}var mS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Om(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!mS[t.type]:n==="textarea"}function Pm(t,n,a,r){lr?cr?cr.push(r):cr=[r]:lr=r,n=qc(n,"onChange"),0<n.length&&(a=new Xl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Lo=null,Oo=null;function gS(t){M_(t,0)}function ql(t){var n=Ee(t);if(gm(n))return t}function zm(t,n){if(t==="change")return n}var Bm=!1;if(ca){var pf;if(ca){var mf="oninput"in document;if(!mf){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),mf=typeof Im.oninput=="function"}pf=mf}else pf=!1;Bm=pf&&(!document.documentMode||9<document.documentMode)}function Fm(){Lo&&(Lo.detachEvent("onpropertychange",Hm),Oo=Lo=null)}function Hm(t){if(t.propertyName==="value"&&ql(Oo)){var n=[];Pm(n,Oo,t,sf(t)),Em(gS,n)}}function _S(t,n,a){t==="focusin"?(Fm(),Lo=n,Oo=a,Lo.attachEvent("onpropertychange",Hm)):t==="focusout"&&Fm()}function vS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ql(Oo)}function xS(t,n){if(t==="click")return ql(n)}function yS(t,n){if(t==="input"||t==="change")return ql(n)}function SS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:SS;function Po(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ae.call(n,c)||!ai(t[c],n[c]))return!1}return!0}function gf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Vm(t,n){var a=Gm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Gm(a)}}function km(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?km(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function jm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=gf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=gf(t.document)}return n}function _f(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var MS=ca&&"documentMode"in document&&11>=document.documentMode,fr=null,vf=null,zo=null,xf=!1;function Xm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;xf||fr==null||fr!==gf(r)||(r=fr,"selectionStart"in r&&_f(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zo&&Po(zo,r)||(zo=r,r=qc(vf,"onSelect"),0<r.length&&(n=new Xl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=fr)))}function Ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var hr={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},yf={},Ym={};ca&&(Ym=document.createElement("div").style,"AnimationEvent"in window||(delete hr.animationend.animation,delete hr.animationiteration.animation,delete hr.animationstart.animation),"TransitionEvent"in window||delete hr.transitionend.transition);function Es(t){if(yf[t])return yf[t];if(!hr[t])return t;var n=hr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Ym)return yf[t]=n[a];return t}var qm=Es("animationend"),Wm=Es("animationiteration"),Zm=Es("animationstart"),ES=Es("transitionrun"),bS=Es("transitionstart"),TS=Es("transitioncancel"),Km=Es("transitionend"),Qm=new Map,Sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sf.push("scrollEnd");function Ci(t,n){Qm.set(t,n),cn(n,[t])}var AS=0;function ua(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ui.identifierPrefix;var a=AS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Jm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ur;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function fa(t,n){return t=Jm(t),n=Jm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],dr=0,Mf=0;function Zl(){for(var t=dr,n=Mf=dr=0;n<t;){var a=gi[n];gi[n++]=null;var r=gi[n];gi[n++]=null;var c=gi[n];gi[n++]=null;var f=gi[n];if(gi[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}f!==0&&$m(a,c,f)}}function Kl(t,n,a,r){gi[dr++]=t,gi[dr++]=n,gi[dr++]=a,gi[dr++]=r,Mf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Ef(t,n,a,r){return Kl(t,n,a,r),Ql(t)}function bs(t,n){return Kl(t,null,null,n),Ql(t)}function $m(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Bn(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Ql(t){if(50<al)throw al=0,Hc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var pr={};function RS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,r){return new RS(t,n,a,r)}function bf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ha(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function t0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Jl(t,n,a,r,c,f){var x=0;if(r=t,typeof r=="function")bf(r)&&(x=1);else if(typeof r=="string")x=e1(t,a,ge.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case St:return t=Wn(31,a,n,c),t.elementType=St,t.lanes=f,t;case F:return Ts(a.children,c,f,n);case et:x=8,c|=24;break;case nt:return t=Wn(12,a,n,c|2),t.elementType=nt,t.lanes=f,t;case q:return t=Wn(13,a,n,c),t.elementType=q,t.lanes=f,t;case Y:return t=Wn(19,a,n,c),t.elementType=Y,t.lanes=f,t;case Lt:case b:return t=c|32,t=Wn(30,a,n,t),t.elementType=b,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case J:x=10;break t;case pt:x=9;break t;case V:x=11;break t;case ut:x=14;break t;case dt:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Wn(x,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Ts(t,n,a,r){return t=Wn(7,t,r,n),t.lanes=a,t}function Tf(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function e0(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function Af(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var n0=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=n0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:$t(n)},n0.set(t,n),n)}return{value:t,source:n,stack:$t(n)}}var mr=[],gr=0,$l=null,Bo=0,vi=[],xi=0,Ba=null,ji=1,Xi="";function da(t,n){mr[gr++]=Bo,mr[gr++]=$l,$l=t,Bo=n}function i0(t,n,a){vi[xi++]=ji,vi[xi++]=Xi,vi[xi++]=Ba,Ba=t;var r=ji;t=Xi;var c=32-Bn(r)-1;r&=~(1<<c),a+=1;var f=32-Bn(n)+c;if(30<f){var x=c-c%5;f=(r&(1<<x)-1).toString(32),r>>=x,c-=x,ji=1<<32-Bn(n)+c|a<<c|r,Xi=f+t}else ji=1<<f|a<<c|r,Xi=t}function tc(t){t.return!==null&&(da(t,1),i0(t,1,0))}function Rf(t){for(;t===$l;)$l=mr[--gr],mr[gr]=null,Bo=mr[--gr],mr[gr]=null;for(;t===Ba;)Ba=vi[--xi],vi[xi]=null,Xi=vi[--xi],vi[xi]=null,ji=vi[--xi],vi[xi]=null}function a0(t,n){vi[xi++]=ji,vi[xi++]=Xi,vi[xi++]=Ba,ji=n.id,Xi=n.overflow,Ba=t}var bn=null,Ye=null,me=!1,Ia=null,yi=!1,Cf=Error(s(519));function Fa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Io(_i(n,t)),Cf}function s0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ct]=t,n[Ut]=r,a){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(a=0;a<rl.length;a++)Se(rl[a],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),_m(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),xm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||A_(n.textContent,a)?(r.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),r.onScroll!=null&&Se("scroll",n),r.onScrollEnd!=null&&Se("scrollend",n),r.onClick!=null&&(n.onclick=ki),n=!0):n=!1,n||Fa(t,!0)}function ec(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:bn=bn.return}}function _r(t){if(t!==bn)return!1;if(!me)return ec(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ad(t.type,t.memoizedProps)),a=!a),a&&Ye&&Fa(t),ec(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=X_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=X_(t)}else n===27?(n=Ye,es(t.type)?(t=dd,dd=null,Ye=t):Ye=n):Ye=bn?Mi(t.stateNode.nextSibling):null;return!0}function As(){Ye=bn=null,me=!1}function wf(){var t=Ia;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),Ia=null),t}function Io(t){Ia===null?Ia=[t]:Ia.push(t)}var Df=se(null),Rs=null,pa=null;function Ha(t,n,a){wt(Df,n._currentValue),n._currentValue=a}function ma(t){t._currentValue=Df.current,Qt(Df)}function nc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Nf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=c;for(var I=0;I<n.length;I++)if(A.context===n[I]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),nc(f.return,a,t),r||(x=null);break t}f=A.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),nc(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),nc(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Cs(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var A=c.type;ai(c.pendingProps.value,x.value)||(t!==null?t.push(A):t=[A])}}else if(c===w.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Vr):t=[Vr])}c=c.return}return t!==null&&Nf(n,t,a,r),n.flags|=262144,t!==null}function ic(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ws(t){Rs=t,pa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Nn(t){return r0(Rs,t)}function ac(t,n){return Rs===null&&ws(t),r0(t,n)}function r0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},pa===null){if(t===null)throw Error(s(308));pa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else pa=pa.next=n;return a}var CS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},wS=o.unstable_scheduleCallback,DS=o.unstable_NormalPriority,un={$$typeof:J,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uf(){return{controller:new CS,data:new Map,refCount:0}}function Fo(t){t.refCount--,t.refCount===0&&wS(DS,function(){t.controller.abort()})}function o0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Ho=null;function NS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Go=null,Lf=0,Ds=0,vr=null;function US(t,n){if(Go===null){var a=Go=[];Lf=0,Ds=Zh(),vr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Lf++,n.then(l0,l0),n}function l0(){if(--Lf===0&&(Ho=null,Go!==null)){vr!==null&&(vr.status="fulfilled");var t=Go;Go=null,Ds=0,vr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function LS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var c0=Rt.S;Rt.S=function(t,n){if(e_=W(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&US(t,n),Ho!==null)for(var a=zr;a!==null;)o0(a,Ho),a=a.next;if(a=t.types,a!==null){for(var r=zr;r!==null;)o0(r,a),r=r.next;if(Ds!==0){r=Ho,r===null&&(r=Ho=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}c0!==null&&c0(t,n)};var Ns=se(null);function Of(){var t=Ns.current;return t!==null?t:je.pooledCache}function sc(t,n){n===null?wt(Ns,Ns.current):wt(Ns,n.pool)}function u0(){var t=Of();return t===null?null:{parent:un._currentValue,pool:t}}var xr=Error(s(460)),Pf=Error(s(474)),rc=Error(s(542)),oc={then:function(){}};function f0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function h0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ki,ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,p0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ki,ki);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,p0(t),t}throw Ls=n,xr}}function Us(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ls=a,xr):a}}var Ls=null;function d0(){if(Ls===null)throw Error(s(459));var t=Ls;return Ls=null,t}function p0(t){if(t===xr||t===rc)throw Error(s(483))}var yr=null,Vo=0;function lc(t){var n=Vo;return Vo+=1,yr===null&&(yr=[]),h0(yr,t,n)}function Ga(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function cc(t,n){throw n.$$typeof===B?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function m0(t){function n(K,X){if(t){var it=K.deletions;it===null?(K.deletions=[X],K.flags|=16):it.push(X)}}function a(K,X){if(!t)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function r(K){for(var X=new Map;K!==null;)K.key===null?X.set(K.index,K):X.set(K.key,K),K=K.sibling;return X}function c(K,X){return K=ha(K,X),K.index=0,K.sibling=null,K}function f(K,X,it){return K.index=it,t?(it=K.alternate,it!==null?(it=it.index,it<X?(K.flags|=2,X):it):(K.flags|=134217730,X)):(K.flags|=1048576,X)}function x(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function A(K,X,it,gt){return X===null||X.tag!==6?(X=Tf(it,K.mode,gt),X.return=K,X):(X=c(X,it),X.return=K,X)}function I(K,X,it,gt){var Vt=it.type;return Vt===F?(K=ct(K,X,it.props.children,gt,it.key),Ga(K,it),K):X!==null&&(X.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===dt&&Us(Vt)===X.type)?(X=c(X,it.props),Ga(X,it),X.return=K,X):(X=Jl(it.type,it.key,it.props,null,K.mode,gt),Ga(X,it),X.return=K,X)}function Q(K,X,it,gt){return X===null||X.tag!==4||X.stateNode.containerInfo!==it.containerInfo||X.stateNode.implementation!==it.implementation?(X=Af(it,K.mode,gt),X.return=K,X):(X=c(X,it.children||[]),X.return=K,X)}function ct(K,X,it,gt,Vt){return X===null||X.tag!==7?(X=Ts(it,K.mode,gt,Vt),X.return=K,X):(X=c(X,it),X.return=K,X)}function _t(K,X,it){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Tf(""+X,K.mode,it),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case N:return it=Jl(X.type,X.key,X.props,null,K.mode,it),Ga(it,X),it.return=K,it;case R:return X=Af(X,K.mode,it),X.return=K,X;case dt:return X=Us(X),_t(K,X,it)}if(At(X)||ot(X))return X=Ts(X,K.mode,it,null),X.return=K,X;if(typeof X.then=="function")return _t(K,lc(X),it);if(X.$$typeof===J)return _t(K,ac(K,X),it);cc(K,X)}return null}function Z(K,X,it,gt){var Vt=X!==null?X.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Vt!==null?null:A(K,X,""+it,gt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case N:return it.key===Vt?I(K,X,it,gt):null;case R:return it.key===Vt?Q(K,X,it,gt):null;case dt:return it=Us(it),Z(K,X,it,gt)}if(At(it)||ot(it))return Vt!==null?null:ct(K,X,it,gt,null);if(typeof it.then=="function")return Z(K,X,lc(it),gt);if(it.$$typeof===J)return Z(K,X,ac(K,it),gt);cc(K,it)}return null}function at(K,X,it,gt,Vt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(it)||null,A(X,K,""+gt,Vt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case N:return K=K.get(gt.key===null?it:gt.key)||null,I(X,K,gt,Vt);case R:return K=K.get(gt.key===null?it:gt.key)||null,Q(X,K,gt,Vt);case dt:return gt=Us(gt),at(K,X,it,gt,Vt)}if(At(gt)||ot(gt))return K=K.get(it)||null,ct(X,K,gt,Vt,null);if(typeof gt.then=="function")return at(K,X,it,lc(gt),Vt);if(gt.$$typeof===J)return at(K,X,it,ac(X,gt),Vt);cc(X,gt)}return null}function Nt(K,X,it,gt){for(var Vt=null,Te=null,Zt=X,ie=X=0,dn=null;Zt!==null&&ie<it.length;ie++){Zt.index>ie?(dn=Zt,Zt=null):dn=Zt.sibling;var we=Z(K,Zt,it[ie],gt);if(we===null){Zt===null&&(Zt=dn);break}t&&Zt&&we.alternate===null&&n(K,Zt),X=f(we,X,ie),Te===null?Vt=we:Te.sibling=we,Te=we,Zt=dn}if(ie===it.length)return a(K,Zt),me&&da(K,ie),Vt;if(Zt===null){for(;ie<it.length;ie++)Zt=_t(K,it[ie],gt),Zt!==null&&(X=f(Zt,X,ie),Te===null?Vt=Zt:Te.sibling=Zt,Te=Zt);return me&&da(K,ie),Vt}for(Zt=r(Zt);ie<it.length;ie++)dn=at(Zt,K,ie,it[ie],gt),dn!==null&&(t&&(we=dn.alternate,we!==null&&Zt.delete(we.key===null?ie:we.key)),X=f(dn,X,ie),Te===null?Vt=dn:Te.sibling=dn,Te=dn);return t&&Zt.forEach(function(rs){return n(K,rs)}),me&&da(K,ie),Vt}function Xt(K,X,it,gt){if(it==null)throw Error(s(151));for(var Vt=null,Te=null,Zt=X,ie=X=0,dn=null,we=it.next();Zt!==null&&!we.done;ie++,we=it.next()){Zt.index>ie?(dn=Zt,Zt=null):dn=Zt.sibling;var rs=Z(K,Zt,we.value,gt);if(rs===null){Zt===null&&(Zt=dn);break}t&&Zt&&rs.alternate===null&&n(K,Zt),X=f(rs,X,ie),Te===null?Vt=rs:Te.sibling=rs,Te=rs,Zt=dn}if(we.done)return a(K,Zt),me&&da(K,ie),Vt;if(Zt===null){for(;!we.done;ie++,we=it.next())we=_t(K,we.value,gt),we!==null&&(X=f(we,X,ie),Te===null?Vt=we:Te.sibling=we,Te=we);return me&&da(K,ie),Vt}for(Zt=r(Zt);!we.done;ie++,we=it.next())we=at(Zt,K,ie,we.value,gt),we!==null&&(t&&(dn=we.alternate,dn!==null&&Zt.delete(dn.key===null?ie:dn.key)),X=f(we,X,ie),Te===null?Vt=we:Te.sibling=we,Te=we);return t&&Zt.forEach(function(d1){return n(K,d1)}),me&&da(K,ie),Vt}function fe(K,X,it,gt){if(typeof it=="object"&&it!==null&&it.type===F&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case N:t:{for(var Vt=it.key;X!==null;){if(X.key===Vt){if(Vt=it.type,Vt===F){if(X.tag===7){a(K,X.sibling),gt=c(X,it.props.children),Ga(gt,it),gt.return=K,K=gt;break t}}else if(X.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===dt&&Us(Vt)===X.type){a(K,X.sibling),gt=c(X,it.props),Ga(gt,it),gt.return=K,K=gt;break t}a(K,X);break}else n(K,X);X=X.sibling}it.type===F?(gt=Ts(it.props.children,K.mode,gt,it.key),Ga(gt,it),gt.return=K,K=gt):(gt=Jl(it.type,it.key,it.props,null,K.mode,gt),Ga(gt,it),gt.return=K,K=gt)}return x(K);case R:t:{for(Vt=it.key;X!==null;){if(X.key===Vt)if(X.tag===4&&X.stateNode.containerInfo===it.containerInfo&&X.stateNode.implementation===it.implementation){a(K,X.sibling),gt=c(X,it.children||[]),gt.return=K,K=gt;break t}else{a(K,X);break}else n(K,X);X=X.sibling}gt=Af(it,K.mode,gt),gt.return=K,K=gt}return x(K);case dt:return it=Us(it),fe(K,X,it,gt)}if(At(it))return Nt(K,X,it,gt);if(ot(it)){if(Vt=ot(it),typeof Vt!="function")throw Error(s(150));return it=Vt.call(it),Xt(K,X,it,gt)}if(typeof it.then=="function")return fe(K,X,lc(it),gt);if(it.$$typeof===J)return fe(K,X,ac(K,it),gt);cc(K,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,X!==null&&X.tag===6?(a(K,X.sibling),gt=c(X,it),gt.return=K,K=gt):(a(K,X),gt=Tf(it,K.mode,gt),gt.return=K,K=gt),x(K)):a(K,X)}return function(K,X,it,gt){try{Vo=0;var Vt=fe(K,X,it,gt);return yr=null,Vt}catch(Zt){if(Zt===xr||Zt===rc)throw Zt;var Te=Wn(29,Zt,null,K.mode);return Te.lanes=gt,Te.return=K,Te}finally{}}}var Os=m0(!0),g0=m0(!1),Va=!1;function zf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Bf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ja(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Ql(t),$m(t,null,a),n}return Kl(t,r,n,a),Ql(t)}function ko(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}function If(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ff=!1;function jo(){if(Ff){var t=vr;if(t!==null)throw t}}function Xo(t,n,a,r){Ff=!1;var c=t.updateQueue;Va=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var I=A,Q=I.next;I.next=null,x===null?f=Q:x.next=Q,x=I;var ct=t.alternate;ct!==null&&(ct=ct.updateQueue,A=ct.lastBaseUpdate,A!==x&&(A===null?ct.firstBaseUpdate=Q:A.next=Q,ct.lastBaseUpdate=I))}if(f!==null){var _t=c.baseState;x=0,ct=Q=I=null,A=f;do{var Z=A.lane&-536870913,at=Z!==A.lane;if(at?(be&Z)===Z:(r&Z)===Z){Z!==0&&Z===Ds&&(Ff=!0),ct!==null&&(ct=ct.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Nt=t,Xt=A;Z=n;var fe=a;switch(Xt.tag){case 1:if(Nt=Xt.payload,typeof Nt=="function"){_t=Nt.call(fe,_t,Z);break t}_t=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=Xt.payload,Z=typeof Nt=="function"?Nt.call(fe,_t,Z):Nt,Z==null)break t;_t=O({},_t,Z);break t;case 2:Va=!0}}Z=A.callback,Z!==null&&(t.flags|=64,at&&(t.flags|=8192),at=c.callbacks,at===null?c.callbacks=[Z]:at.push(Z))}else at={lane:Z,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ct===null?(Q=ct=at,I=_t):ct=ct.next=at,x|=Z;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;at=A,A=at.next,at.next=null,c.lastBaseUpdate=at,c.shared.pending=null}}while(!0);ct===null&&(I=_t),c.baseState=I,c.firstBaseUpdate=Q,c.lastBaseUpdate=ct,f===null&&(c.shared.lanes=0),Qa|=x,t.lanes=x,t.memoizedState=_t}}function _0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function v0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)_0(a[t],n)}var Xa=se(null),uc=se(0);function x0(t,n){t=ya,wt(uc,t),wt(Xa,n),ya=t|n.baseLanes}function Hf(){wt(uc,ya),wt(Xa,Xa.current)}function Gf(){ya=uc.current,Qt(Xa),Qt(uc)}var Un=se(null),Fn=null;function Ya(t){var n=t.alternate;wt(Ln,Ln.current&1),wt(Un,t),Fn===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(Fn=t)}function Vf(t){wt(Ln,Ln.current),wt(Un,t),Fn===null&&(Fn=t)}function y0(t){t.tag===22?(wt(Ln,Ln.current),wt(Un,t),Fn===null&&(Fn=t)):qa()}function qa(){wt(Ln,Ln.current),wt(Un,Un.current)}function si(t){Qt(Un),Fn===t&&(Fn=null),Qt(Ln)}var Ln=se(0);function Yo(t,n){wt(Un,Un.current),wt(Ln,n)}function kf(t){Qt(Ln),Qt(Un),Fn===t&&(Fn=null)}function fc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||fd(a)||hd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ga=0,ue=null,Fe=null,fn=null,hc=!1,Sr=!1,Ps=!1,dc=0,qo=0,Mr=null,OS=0;function an(){throw Error(s(321))}function jf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function Xf(t,n,a,r,c,f){return ga=f,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?ig:ag,Ps=!1,f=a(r,c),Ps=!1,Sr&&(f=M0(n,a,r,c)),S0(t),f}function S0(t){Rt.H=yc;var n=Fe!==null&&Fe.next!==null;if(ga=0,fn=Fe=ue=null,hc=!1,qo=0,Mr=null,n)throw Error(s(300));t===null||hn||(t=t.dependencies,t!==null&&ic(t)&&(hn=!0))}function M0(t,n,a,r){ue=t;var c=0;do{if(Sr&&(Mr=null),qo=0,Sr=!1,25<=c)throw Error(s(301));if(c+=1,fn=Fe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Rt.H=VS,f=n(a,r)}while(Sr);return f}function PS(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?Wo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(ue.flags|=1024),n}function Yf(){var t=dc!==0;return dc=0,t}function qf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Wf(t){if(hc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}hc=!1}ga=0,fn=Fe=ue=null,Sr=!1,qo=dc=0,Mr=null}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?ue.memoizedState=fn=t:fn=fn.next=t,fn}function ln(){if(Fe===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=fn===null?ue.memoizedState:fn.next;if(n!==null)fn=n,Fe=t;else{if(t===null)throw ue.alternate===null?Error(s(467)):Error(s(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},fn===null?ue.memoizedState=fn=t:fn=fn.next=t}return fn}function pc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wo(t){var n=qo;return qo+=1,Mr===null&&(Mr=[]),t=h0(Mr,t,n),n=ue,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?ig:ag),t}function mc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Wo(t);if(t.$$typeof===H)return;if(t.$$typeof===J)return Nn(t)}throw Error(s(438,String(t)))}function Zf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ue.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=pc(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Kt;return n.index++,a}function _a(t,n){return typeof n=="function"?n(t):n}function gc(t){var n=ln();return Kf(n,Fe,t)}function Kf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var A=x=null,I=null,Q=n,ct=!1;do{var _t=Q.lane&-536870913;if(_t!==Q.lane?(be&_t)===_t:(ga&_t)===_t){var Z=Q.revertLane;if(Z===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),_t===Ds&&(ct=!0);else if((ga&Z)===Z){Q=Q.next,Z===Ds&&(ct=!0);continue}else _t={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(A=I=_t,x=f):I=I.next=_t,ue.lanes|=Z,Qa|=Z;_t=Q.action,Ps&&a(f,_t),f=Q.hasEagerState?Q.eagerState:a(f,_t)}else Z={lane:_t,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(A=I=Z,x=f):I=I.next=Z,ue.lanes|=_t,Qa|=_t;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?x=f:I.next=A,!ai(f,t.memoizedState)&&(hn=!0,ct&&(a=vr,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=I,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Qf(t){var n=ln(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=t(f,x.action),x=x.next;while(x!==c);ai(f,n.memoizedState)||(hn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function E0(t,n,a){var r=ue,c=ln(),f=me;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!ai((Fe||c).memoizedState,a);if(x&&(c.memoizedState=a,hn=!0),c=c.queue,th(A0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||x||fn!==null&&(fn.memoizedState.tag&1)!==0,Er(t?9:8,{destroy:void 0},T0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,je===null)throw Error(s(349));f||(ga&127)!==0||b0(r,n,a)}return a}function b0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=pc(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function T0(t,n,a,r){n.value=a,n.getSnapshot=r,R0(n)&&C0(t)}function A0(t,n,a){return a(function(){R0(n)&&C0(t)})}function R0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function C0(t){var n=bs(t,2);n!==null&&Jn(n,t,2)}function Jf(t){var n=kn();if(typeof t=="function"){var a=t;if(t=a(),Ps){Mn(!0);try{a()}finally{Mn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},n}function w0(t,n,a,r){return t.baseState=a,Kf(t,Fe,typeof r=="function"?r:_a)}function zS(t,n,a,r,c){if(xc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Rt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,D0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function D0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=Rt.T,x={};x.types=f!==null?f.types:null,Rt.T=x;try{var A=a(c,r),I=Rt.S;I!==null&&I(x,A),N0(t,n,A)}catch(Q){$f(t,n,Q)}finally{f!==null&&x.types!==null&&(f.types=x.types),Rt.T=f}}else try{f=a(c,r),N0(t,n,f)}catch(Q){$f(t,n,Q)}}function N0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){U0(t,n,r)},function(r){return $f(t,n,r)}):U0(t,n,a)}function U0(t,n,a){n.status="fulfilled",n.value=a,L0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,D0(t,a)))}function $f(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,L0(n),n=n.next;while(n!==r)}t.action=null}function L0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function O0(t,n){return n}function P0(t,n){if(me){var a=je.formState;if(a!==null){t:{var r=ue;if(me){if(Ye){e:{for(var c=Ye,f=yi;c.nodeType!==8;){if(!f){c=null;break e}if(c=Mi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Ye=Mi(c.nextSibling),r=c.data==="F!";break t}}Fa(r)}r=!1}r&&(n=a[0])}}return a=kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:O0,lastRenderedState:n},a.queue=r,a=tg.bind(null,ue,r),r.dispatch=a,r=Jf(!1),f=sh.bind(null,ue,!1,r.queue),r=kn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=zS.bind(null,ue,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function z0(t){var n=ln();return B0(n,Fe,t)}function B0(t,n,a){if(n=Kf(t,n,O0)[0],t=gc(_a)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Wo(n)}catch(x){throw x===xr?rc:x}else r=n;n=ln();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,Er(9,{destroy:void 0},BS.bind(null,c,a),null)),[r,f,t]}function BS(t,n){t.action=n}function I0(t){var n=ln(),a=Fe;if(a!==null)return B0(n,a,t);ln(),n=n.memoizedState,a=ln();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Er(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ue.updateQueue,n===null&&(n=pc(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function F0(){return ln().memoizedState}function _c(t,n,a,r){var c=kn();ue.flags|=t,c.memoizedState=Er(1|n,{destroy:void 0},a,r===void 0?null:r)}function vc(t,n,a,r){var c=ln();r=r===void 0?null:r;var f=c.memoizedState.inst;Fe!==null&&r!==null&&jf(r,Fe.memoizedState.deps)?c.memoizedState=Er(n,f,a,r):(ue.flags|=t,c.memoizedState=Er(1|n,f,a,r))}function H0(t,n){_c(8390656,8,t,n)}function th(t,n){vc(2048,8,t,n)}function IS(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=pc(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function G0(t){var n=ln().memoizedState;return IS({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function V0(t,n){return vc(4,2,t,n)}function k0(t,n){return vc(4,4,t,n)}function j0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function X0(t,n,a){a=a!=null?a.concat([t]):null,vc(4,4,j0.bind(null,n,t),a)}function eh(){}function Y0(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&jf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function q0(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&jf(n,r[1]))return r[0];if(r=t(),Ps){Mn(!0);try{t()}finally{Mn(!1)}}return a.memoizedState=[r,n],r}function nh(t,n,a){return a===void 0||(ga&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=i_(),ue.lanes|=t,Qa|=t,a)}function W0(t,n,a,r){return ai(a,n)?a:Xa.current!==null?(t=nh(t,a,r),ai(t,n)||(hn=!0),t):(ga&106)===0||(ga&1073741824)!==0&&(be&261930)===0?(hn=!0,t.memoizedState=a):(t=i_(),ue.lanes|=t,Qa|=t,n)}function Z0(t,n,a,r,c){var f=zt.p;zt.p=f!==0&&8>f?f:8;var x=Rt.T,A={};A.types=x!==null?x.types:null,Rt.T=A,sh(t,!1,n,a);try{var I=c(),Q=Rt.S;if(Q!==null&&Q(A,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ct=LS(I,r);Zo(t,n,ct,ci(t))}else Zo(t,n,r,ci(t))}catch(_t){Zo(t,n,{then:function(){},status:"rejected",reason:_t},ci())}finally{zt.p=f,x!==null&&A.types!==null&&(x.types=A.types),Rt.T=x}}function FS(){}function ih(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=K0(t).queue;Z0(t,c,n,ne,a===null?FS:function(){return Q0(t),a(r)})}function K0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ne,baseState:ne,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:ne},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Q0(t){var n=K0(t);n.next===null&&(n=t.alternate.memoizedState),Zo(t,n.next.queue,{},ci())}function ah(){return Nn(Vr)}function J0(){return ln().memoizedState}function $0(){return ln().memoizedState}function HS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();t=ka(a);var r=ja(n,t,a);r!==null&&(Jn(r,n,a),ko(r,n,a)),n={cache:Uf()},t.payload=n;return}n=n.return}}function GS(t,n,a){var r=ci();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xc(t)?eg(n,a):(a=Ef(t,n,a,r),a!==null&&(Jn(a,t,r),ng(a,n,r)))}function tg(t,n,a){var r=ci();Zo(t,n,a,r)}function Zo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(xc(t))eg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,A=f(x,a);if(c.hasEagerState=!0,c.eagerState=A,ai(A,x))return Kl(t,n,c,0),je===null&&Zl(),!1}catch{}finally{}if(a=Ef(t,n,c,r),a!==null)return Jn(a,t,r),ng(a,n,r),!0}return!1}function sh(t,n,a,r){if(r={lane:2,revertLane:Zh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},xc(t)){if(n)throw Error(s(479))}else n=Ef(t,a,r,2),n!==null&&Jn(n,t,2)}function xc(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function eg(t,n){Sr=hc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function ng(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}var yc={readContext:Nn,use:mc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},ig={readContext:Nn,use:mc,useCallback:function(t,n){return kn().memoizedState=[t,n===void 0?null:n],t},useContext:Nn,useEffect:H0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,_c(4194308,4,j0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return _c(4194308,4,t,n)},useInsertionEffect:function(t,n){_c(4,2,t,n)},useMemo:function(t,n){var a=kn();n=n===void 0?null:n;var r=t();if(Ps){Mn(!0);try{t()}finally{Mn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=kn();if(a!==void 0){var c=a(n);if(Ps){Mn(!0);try{a(n)}finally{Mn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=GS.bind(null,ue,t),[r.memoizedState,t]},useRef:function(t){var n=kn();return t={current:t},n.memoizedState=t},useState:function(t){t=Jf(t);var n=t.queue,a=tg.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:eh,useDeferredValue:function(t,n){var a=kn();return nh(a,t,n)},useTransition:function(){var t=Jf(!1);return t=Z0.bind(null,ue,t.queue,!0,!1),kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ue,c=kn();if(me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),je===null)throw Error(s(349));(be&127)!==0||b0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,H0(A0.bind(null,r,f,t),[t]),r.flags|=2048,Er(9,{destroy:void 0},T0.bind(null,r,f,a,n),null),a},useId:function(){var t=kn(),n=je.identifierPrefix;if(me){var a=Xi,r=ji;a=(r&~(1<<32-Bn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=dc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=OS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:ah,useFormState:P0,useActionState:P0,useOptimistic:function(t){var n=kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sh.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:Zf,useCacheRefresh:function(){return kn().memoizedState=HS.bind(null,ue)},useEffectEvent:function(t){var n=kn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ag={readContext:Nn,use:mc,useCallback:Y0,useContext:Nn,useEffect:th,useImperativeHandle:X0,useInsertionEffect:V0,useLayoutEffect:k0,useMemo:q0,useReducer:gc,useRef:F0,useState:function(){return gc(_a)},useDebugValue:eh,useDeferredValue:function(t,n){var a=ln();return W0(a,Fe.memoizedState,t,n)},useTransition:function(){var t=gc(_a)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Wo(t),n]},useSyncExternalStore:E0,useId:J0,useHostTransitionStatus:ah,useFormState:z0,useActionState:z0,useOptimistic:function(t,n){var a=ln();return w0(a,Fe,t,n)},useMemoCache:Zf,useCacheRefresh:$0,useEffectEvent:G0},VS={readContext:Nn,use:mc,useCallback:Y0,useContext:Nn,useEffect:th,useImperativeHandle:X0,useInsertionEffect:V0,useLayoutEffect:k0,useMemo:q0,useReducer:Qf,useRef:F0,useState:function(){return Qf(_a)},useDebugValue:eh,useDeferredValue:function(t,n){var a=ln();return Fe===null?nh(a,t,n):W0(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Qf(_a)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Wo(t),n]},useSyncExternalStore:E0,useId:J0,useHostTransitionStatus:ah,useFormState:I0,useActionState:I0,useOptimistic:function(t,n){var a=ln();return Fe!==null?w0(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Zf,useCacheRefresh:$0,useEffectEvent:G0};function rh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var oh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ci(),c=ka(r);c.payload=n,a!=null&&(c.callback=a),n=ja(t,c,r),n!==null&&(Jn(n,t,r),ko(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ci(),c=ka(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ja(t,c,r),n!==null&&(Jn(n,t,r),ko(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ci(),r=ka(a);r.tag=2,n!=null&&(r.callback=n),n=ja(t,r,a),n!==null&&(Jn(n,t,a),ko(n,t,a))}};function sg(t,n,a,r,c,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Po(a,r)||!Po(c,f):!0}function rg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&oh.enqueueReplaceState(n,n.state,null)}function zs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function og(t){Wl(t)}function lg(t){console.error(t)}function cg(t){Wl(t)}function Sc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function ug(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function lh(t,n,a){return a=ka(a),a.tag=3,a.payload={element:null},a.callback=function(){Sc(t,n)},a}function fg(t){return t=ka(t),t.tag=3,t}function hg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){ug(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){ug(n,a,r),typeof c!="function"&&(Ja===null?Ja=new Set([this]):Ja.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function kS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Cs(n,a,c,!0),a=Un.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Fn===null?Vc():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===oc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Yh(t,r,c)),!1;case 22:return a.flags|=65536,r===oc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Yh(t,r,c)),!1}throw Error(s(435,a.tag))}return Yh(t,r,c),Vc(),!1}if(me)return n=Un.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Cf&&(t=Error(s(422),{cause:r}),Io(_i(t,a)))):(r!==Cf&&(n=Error(s(423),{cause:r}),Io(_i(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=_i(r,a),c=lh(t.stateNode,r,c),If(t,c),sn!==4&&(sn=2)),!1;var f=Error(s(520),{cause:r});if(f=_i(f,a),il===null?il=[f]:il.push(f),sn!==4&&(sn=2),n===null)return!0;r=_i(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=lh(a.stateNode,r,t),If(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ja===null||!Ja.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=fg(c),hg(c,t,a,r),If(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ch=Error(s(461)),hn=!1;function _n(t,n,a,r){n.child=t===null?g0(n,null,a,r):Os(n,t.child,a,r)}function dg(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var A in r)A!=="ref"&&(x[A]=r[A])}else x=r;return ws(n),r=Xf(t,n,a,x,f,c),A=Yf(),t!==null&&!hn?(qf(t,n,c),va(t,n,c)):(me&&A&&tc(n),n.flags|=1,_n(t,n,r,c),n.child)}function pg(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!bf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,mg(t,n,f,r,c)):(t=Jl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!_h(t,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Po,a(x,r)&&t.ref===n.ref)return va(t,n,c)}return n.flags|=1,t=ha(f,r),t.ref=n.ref,t.return=n,n.child=t}function mg(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Po(f,r)&&t.ref===n.ref)if(hn=!1,n.pendingProps=r=f,_h(t,c))(t.flags&131072)!==0&&(hn=!0);else return n.lanes=t.lanes,va(t,n,c)}return uh(t,n,a,r,c)}function gg(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return _g(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&sc(n,f!==null?f.cachePool:null),f!==null?x0(n,f):Hf(),y0(n);else return r=n.lanes=536870912,_g(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(sc(n,f.cachePool),x0(n,f),qa(),n.memoizedState=null):(t!==null&&sc(n,null),Hf(),qa());return _n(t,n,c,a),n.child}function Ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function _g(t,n,a,r,c){var f=Of();return f=f===null?null:{parent:un._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&sc(n,null),Hf(),y0(n),t!==null&&Cs(t,n,r,!0),n.childLanes=c,null}function Mc(t,n){return n=Ec({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function vg(t,n,a){return Os(n,t.child,null,a),t=Mc(n,n.pendingProps),t.flags|=2,si(n),n.memoizedState=null,t}function jS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=Mc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ko(null,t);if(Vf(n),(t=Ye)?(t=j_(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:ji,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=e0(t),a.return=n,n.child=a,bn=n,Ye=null)):t=null,t===null)throw Fa(n);return n.lanes=536870912,null}return Mc(n,r)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Vf(n),c)if(n.flags&256)n.flags&=-257,n=vg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(hn||Cs(t,n,a,!1),c=(a&t.childLanes)!==0,hn||c){if(Xa.current===null){if(r=je,r!==null&&(x=$(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,bs(t,x),Jn(r,t,x),ch;Vc()}n=vg(t,n,a)}else t=f.treeContext,Ye=Mi(x.nextSibling),bn=n,me=!0,Ia=null,yi=!1,t!==null&&a0(n,t),n=Mc(n,r),n.flags|=134221824;return n}return t=ha(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function br(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function uh(t,n,a,r,c){return ws(n),a=Xf(t,n,a,r,void 0,c),r=Yf(),t!==null&&!hn?(qf(t,n,c),va(t,n,c)):(me&&r&&tc(n),n.flags|=1,_n(t,n,a,c),n.child)}function xg(t,n,a,r,c,f){return ws(n),n.updateQueue=null,a=M0(n,r,a,c),S0(t),r=Yf(),t!==null&&!hn?(qf(t,n,f),va(t,n,f)):(me&&r&&tc(n),n.flags|=1,_n(t,n,a,f),n.child)}function yg(t,n,a,r,c){if(ws(n),n.stateNode===null){var f=pr,x=a.contextType;typeof x=="object"&&x!==null&&(f=Nn(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=oh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},zf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Nn(x):pr,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(rh(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&oh.enqueueReplaceState(f,f.state,null),Xo(n,r,f,c),jo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,I=zs(a,A);f.props=I;var Q=f.context,ct=a.contextType;x=pr,typeof ct=="object"&&ct!==null&&(x=Nn(ct));var _t=a.getDerivedStateFromProps;ct=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ct||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||Q!==x)&&rg(n,f,r,x),Va=!1;var Z=n.memoizedState;f.state=Z,Xo(n,r,f,c),jo(),Q=n.memoizedState,A||Z!==Q||Va?(typeof _t=="function"&&(rh(n,a,_t,r),Q=n.memoizedState),(I=Va||sg(n,a,I,r,Z,Q,x))?(ct||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),f.props=r,f.state=Q,f.context=x,r=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Bf(t,n),x=n.memoizedProps,ct=zs(a,x),f.props=ct,_t=n.pendingProps,Z=f.context,Q=a.contextType,I=pr,typeof Q=="object"&&Q!==null&&(I=Nn(Q)),A=a.getDerivedStateFromProps,(Q=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==_t||Z!==I)&&rg(n,f,r,I),Va=!1,Z=n.memoizedState,f.state=Z,Xo(n,r,f,c),jo();var at=n.memoizedState;x!==_t||Z!==at||Va||t!==null&&t.dependencies!==null&&ic(t.dependencies)?(typeof A=="function"&&(rh(n,a,A,r),at=n.memoizedState),(ct=Va||sg(n,a,ct,r,Z,at,I)||t!==null&&t.dependencies!==null&&ic(t.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,at,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,at,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),f.props=r,f.state=at,f.context=I,r=ct):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,br(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Os(n,t.child,null,c),n.child=Os(n,null,a,c)):_n(t,n,a,c),n.memoizedState=f.state,t=n.child):t=va(t,n,c),t}function Sg(t,n,a,r){return As(),n.flags|=256,_n(t,n,a,r),n.child}var fh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hh(t){return{baseLanes:t,cachePool:u0()}}function dh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function Mg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(c?Ya(n):qa(),(t=Ye)?(t=j_(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:ji,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=e0(t),a.return=n,n.child=a,bn=n,Ye=null)):t=null,t===null)throw Fa(n);return hd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(qa(),c=n.mode,f=Ec({mode:"hidden",children:f},c),r=Ts(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=hh(a),r.childLanes=dh(t,x,a),n.memoizedState=fh,Ko(null,r)):(Ya(n),ph(n,f))}var A=t.memoizedState;if(A!==null){var I=A.dehydrated;if(I!==null)return XS(t,n,f,x,r,I,A,a)}return c?(qa(),c=r.fallback,f=n.mode,A=t.child,I=A.sibling,r=ha(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,I!==null?c=ha(I,c):(c=Ts(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Ko(null,r),r=n.child,c=t.child.memoizedState,c===null?c=hh(a):(f=c.cachePool,f!==null?(A=un._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=u0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=dh(t,x,a),n.memoizedState=fh,Ko(t.child,r)):(Ya(n),a=t.child,t=a.sibling,a=ha(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function ph(t,n){return n=Ec({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ec(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function bc(t,n,a){return Os(n,t.child,null,a),t=ph(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function XS(t,n,a,r,c,f,x,A){if(a)return n.flags&256?(Ya(n),n.flags&=-257,bc(t,n,A)):n.memoizedState!==null?(qa(),n.child=t.child,n.flags|=128,null):(qa(),f=c.fallback,x=n.mode,c=Ec({mode:"visible",children:c.children},x),f=Ts(f,x,A,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Os(n,t.child,null,A),c=n.child,c.memoizedState=hh(A),c.childLanes=dh(t,r,A),n.memoizedState=fh,Ko(null,c));if(Ya(n),hd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Io({value:c,source:null,stack:null})),bc(t,n,A)}if(hn||Cs(t,n,A,!1),r=(A&t.childLanes)!==0,hn||r){if(Xa.current!==null)return bc(t,n,A);if(r=je,r!==null&&(c=$(r,A),c!==0&&c!==x.retryLane))throw x.retryLane=c,bs(t,c),Jn(r,t,c),ch;return fd(f)||Vc(),bc(t,n,A)}return fd(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,Ye=Mi(f.nextSibling),bn=n,me=!0,Ia=null,yi=!1,t!==null&&a0(n,t),n=ph(n,c.children),n.flags|=134221824,n)}function Eg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),nc(t.return,n,a)}function bg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&fc(a)===null&&(n=t),t=t.sibling}return n}function Tc(t,n,a,r,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function mh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function gh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var x=Ln.current;if(n.flags&128)return Yo(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,Yo(n,x),c==="backwards"&&t!==null?(mh(t),_n(t,n,r,a),mh(t)):_n(t,n,r,a),r=me?Bo:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Eg(t,a,n);else if(t.tag===19)Eg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=bg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,mh(n)),Tc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&fc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Tc(n,!0,a,null,f,r);break;case"together":Tc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=bg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Tc(n,!1,c,a,f,r)}return n.child}function Tg(t,n,a){var r=n.pendingProps;return Ha(n,n.type,r.value),_n(t,n,r.children,a),n.child}function va(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Cs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ha(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ha(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function _h(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ic(t)))}function YS(t,n,a){switch(n.tag){case 3:lt(n,n.stateNode.containerInfo),Ha(n,un,t.memoizedState.cache),As();break;case 27:case 5:Mt(n);break;case 4:lt(n,n.stateNode.containerInfo);break;case 10:Ha(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Vf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ya(n),n.flags|=128,null;r=Cs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Mg(t,n,a):(Ya(n),t=va(t,n,a),t!==null?t.sibling:null)}Ya(n);break;case 19:if(n.flags&128)return gh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Cs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return gh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Yo(n,Ln.current),r)break;return null;case 22:return n.lanes=0,gg(t,n,a,n.pendingProps);case 24:Ha(n,un,t.memoizedState.cache)}return va(t,n,a)}function Ag(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)hn=!0;else{if(!_h(t,a)&&(n.flags&128)===0)return hn=!1,YS(t,n,a);hn=(t.flags&131072)!==0}else hn=!1,me&&(n.flags&1048576)!==0&&i0(n,Bo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Us(n.elementType),n.type=t,typeof t=="function")bf(t)?(r=zs(t,r),n.tag=1,n=yg(null,n,t,r,a)):(n.tag=0,n=uh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===V){n.tag=11,n=dg(null,n,t,r,a);break t}else if(c===ut){n.tag=14,n=pg(null,n,t,r,a);break t}else if(c===J){n.tag=10,n.type=t,n=Tg(null,n,a);break t}}throw n=Ot(t)||t,Error(s(306,n,""))}}return n;case 0:return uh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=zs(r,n.pendingProps),yg(t,n,r,c,a);case 3:t:{if(lt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Bf(t,n),Xo(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Ha(n,un,r),r!==f.cache&&Nf(n,[un],a,!0),jo(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Sg(t,n,r,a);break t}else if(r!==c){c=_i(Error(s(424)),n),Io(c),n=Sg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ye=Mi(t.firstChild),bn=n,me=!0,Ia=null,yi=!0,a=g0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(As(),r===c){n=va(t,n,a);break t}_n(t,n,r,a)}n=n.child}return n;case 26:return br(t,n),t===null?(a=Q_(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=D_(n.type,n.pendingProps,z.current,n)):n.memoizedState=Q_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Mt(n),t===null&&me&&(r=n.stateNode=q_(n.type,n.pendingProps,z.current),bn=n,yi=!0,c=Ye,es(n.type)?(dd=c,Ye=Mi(r.firstChild)):Ye=c),_n(t,n,n.pendingProps.children,a),br(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((c=r=Ye)&&(r=HM(r,n.type,n.pendingProps,yi),r!==null?(n.stateNode=r,bn=n,Ye=Mi(r.firstChild),yi=!1,c=!0):c=!1),c||Fa(n)),Mt(n),c=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,r=f.children,ad(c,f)?r=null:x!==null&&ad(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Xf(t,n,PS,null,null,a),Vr._currentValue=c),br(t,n),_n(t,n,r,a),n.child;case 6:return t===null&&me&&((t=a=Ye)&&(a=GM(a,n.pendingProps,yi),a!==null?(n.stateNode=a,bn=n,Ye=null,t=!0):t=!1),t||Fa(n)),null;case 13:return Mg(t,n,a);case 4:return lt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Os(n,null,r,a):_n(t,n,r,a),n.child;case 11:return dg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,br(t,n),_n(t,n,r,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return Tg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,ws(n),c=Nn(c),r=r(c),n.flags|=1,_n(t,n,r,a),n.child;case 14:return pg(t,n,n.type,n.pendingProps,a);case 15:return mg(t,n,n.type,n.pendingProps,a);case 19:return gh(t,n,a);case 31:return jS(t,n,a);case 22:return gg(t,n,a,n.pendingProps);case 24:return ws(n),r=Nn(un),t===null?(c=Of(),c===null&&(c=je,f=Uf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},zf(n),Ha(n,un,c)):((t.lanes&a)!==0&&(Bf(t,n),Xo(n,null,null,a),jo()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ha(n,un,r)):(r=f.cache,Ha(n,un,r),r!==c.cache&&Nf(n,[un],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&tc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:br(t,n),_n(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function xa(t){t.flags|=4}function vh(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?ev(n,r):ev(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(o_())t.flags|=8192;else throw Ls=oc,Pf}else t.flags&=-16777217}function Rg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!nv(n))if(o_())t.flags|=8192;else throw Ls=oc,Pf}function Ac(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Bl():536870912,t.lanes|=n,wr|=n)}function Qo(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function qS(t,n,a){var r=n.pendingProps;switch(Rf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ma(un),xt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(_r(n)?xa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,wf())),qe(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(xa(n),f!==null?(qe(n),Rg(n,f)):(qe(n),vh(n,c,null,r,a))):f?f!==t.memoizedState?(xa(n),qe(n),Rg(n,f)):(qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&xa(n),qe(n),vh(n,c,t,r,a)),null;case 27:if(vt(n),a=z.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&xa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}t=ge.current,_r(n)?s0(n):(t=q_(c,r,a),n.stateNode=t,xa(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(vt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&xa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}if(f=ge.current,_r(n))s0(n);else{var x=ll(z.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}f[Ct]=n,f[Ut]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Pn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&xa(n)}}return qe(n),n.subtreeFlags&=-33554433,vh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&xa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=z.current,_r(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=bn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Ct]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||A_(t.nodeValue,a)),t||Fa(n,!0)}else t=ll(t).createTextNode(r),t[Ct]=n,n.stateNode=t}return qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=_r(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ct]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),t=!1}else a=wf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(si(n),n):(si(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=_r(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Ct]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),c=!1}else c=wf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(si(n),n):(si(n),null)}return si(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Ac(n,n.updateQueue),qe(n),null);case 4:return xt(),t===null&&$h(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return ma(n.type),qe(n),null;case 19:if(kf(n),r=n.memoizedState,r===null)return qe(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Qo(r,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=fc(t),f!==null){for(n.flags|=128,Qo(r,!1),t=f.updateQueue,n.updateQueue=t,Ac(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)t0(a,t),a=a.sibling;return Yo(n,Ln.current&1|2),me&&da(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&W()>Ic&&(n.flags|=128,c=!0,Qo(r,!1),n.lanes=4194304)}else{if(!c)if(t=fc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Ac(n,t),Qo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!me)return qe(n),null}else 2*W()-r.renderingStartTime>Ic&&a!==536870912&&(n.flags|=128,c=!0,Qo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=W(),t.sibling=null,f=Ln.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||me?Yo(n,f):(a=f,wt(Un,n),wt(Ln,a),Fn===null&&(Fn=n)),me&&da(n,r.treeForkCount),t}return qe(n),null;case 22:case 23:return si(n),Gf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&Ac(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Qt(Ns),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ma(un),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(s(156,n.tag))}function WS(t,n){switch(Rf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ma(un),xt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return vt(n),null;case 31:if(n.memoizedState!==null){if(si(n),n.alternate===null)throw Error(s(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(si(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return kf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return xt(),null;case 10:return ma(n.type),null;case 22:case 23:return si(n),Gf(),t!==null&&Qt(Ns),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ma(un),null;case 25:return null;default:return null}}function Cg(t,n){switch(Rf(n),n.tag){case 3:ma(un),xt();break;case 26:case 27:case 5:vt(n);break;case 4:xt();break;case 31:n.memoizedState!==null&&si(n);break;case 13:si(n);break;case 19:kf(n);break;case 10:ma(n.type);break;case 22:case 23:si(n),Gf(),t!==null&&Qt(Ns);break;case 24:ma(un)}}function Jo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==c)}}catch(A){ze(n,n.return,A)}}function Wa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var x=r.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,c=n;var I=a,Q=A;try{Q()}catch(ct){ze(c,I,ct)}}}r=r.next}while(r!==f)}}catch(ct){ze(n,n.return,ct)}}function wg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{v0(n,a)}catch(r){ze(t,t.return,r)}}}function Dg(t,n,a){a.props=zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ze(t,n,r)}}function Yi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=ua(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=B_(f)),r=c.ref;break;case 7:if(t.stateNode===null){var x=new ui(t);_(t.child,!1,IM,x,void 0,void 0),t.stateNode=x}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){ze(t,n,A)}}function On(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){ze(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){ze(t,n,c)}else a.current=null}function Rc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)k_(t.stateNode,n[a])}function Ng(t){for(var n=t.return;n!==null&&(yh(n)&&k_(t.stateNode,n.stateNode),!xh(n));)n=n.return}function $o(t){for(var n=t.return;n!==null&&(yh(n)&&FM(t.stateNode,n.stateNode),!xh(n));)n=n.return}function xh(t){return t.tag===5||t.tag===3||t.tag===27}function yh(t){return t&&t.tag===7&&t.stateNode!==null}function Sh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){ze(t,t.return,c)}}function Mh(t,n,a){try{var r=t.stateNode;yM(r,t.type,a,n),r[Ut]=n}catch(c){ze(t,t.return,c)}}function Ug(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&es(t.type)||t.tag===4}function Eh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ug(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&es(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function bh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ki)),Rc(t,r),Ne=!0;else if(c!==4&&(c===27&&(Rc(t,r),r=null,es(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(bh(t,n,a,r),t=t.sibling;t!==null;)bh(t,n,a,r),t=t.sibling}function Cc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Rc(t,r),Ne=!0;else if(c!==4&&(c===27&&(Rc(t,r),r=null,es(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Cc(t,n,a,r),t=t.sibling;t!==null;)Cc(t,n,a,r),t=t.sibling}function Lg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Pn(n,r,a),n[Ct]=t,n[Ut]=a}catch(f){ze(t,t.return,f)}}var wc=!1,ri=null;function Og(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(wc=!0)}var qi=null;function Pg(){var t=qi;return qi=null,t}var Zn=0;function Tr(t,n,a,r,c){return Zn=0,zg(t.child,n,a,r,c)}function zg(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(r!==null){var A=od(x);r.push(A),A.view&&(f=!0)}else f||od(x).view&&(f=!0);wc=!0,P_(x,Zn===0?n:n+"_"+Zn,a),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||zg(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function Wi(t,n){for(;t!==null;)t.tag===5?z_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Dc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Dc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=fa(n.default,n.share),n!=="none"&&(Tr(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function Th(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=ua(r,a),f=fa(r.default,a.paired?r.share:r.enter);f!=="none"?Tr(t,c,f,null,!1)?(Dc(t),a.paired||n||Lr(t,r.onEnter)):Wi(t.child,!1):Dc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Th(t,n),t=t.sibling;else Dc(t)}function Ah(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=fa(a.default,a.share);if(f!=="none"&&(Tr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Lr(t,a.onShare)):Wi(t.child,!1)),n.delete(r),n.size===0)break}}}Ah(t)}t=t.sibling}}}function Rh(t){if(t.tag===30){var n=t.memoizedProps,a=ua(n,t.stateNode),r=ri!==null?ri.get(a):void 0,c=fa(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Tr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,ri.delete(a),Lr(t,n.onShare)):Lr(t,n.onExit):Wi(t.child,!1)),ri!==null&&Ah(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rh(t),t=t.sibling;else ri!==null&&Ah(t)}function Bg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ua(n,t.stateNode);n=fa(n.default,n.update),t.flags&=-5,n!=="none"&&Tr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Bg(t);t=t.sibling}}function Ch(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}Ch(t)}t=t.sibling}}function Nc(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),Ch(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nc(t),t=t.sibling;else Ch(t)}function Ig(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ig(t),t=t.sibling}function wh(t,n,a,r,c,f,x){for(var A=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(f!==null&&Zn<f.length){var Q=f[Zn],ct=od(I);(Q.view||ct.view)&&(A=!0);var _t;if(_t=(t.flags&4)===0)if(ct.clip)_t=!0;else{_t=Q.rect;var Z=ct.rect;_t=_t.y!==Z.y||_t.x!==Z.x||_t.height!==Z.height||_t.width!==Z.width}_t&&(t.flags|=4),ct.abs?ct=!Q.abs:(Q=Q.rect,ct=ct.rect,ct=Q.height!==ct.height||Q.width!==ct.width),ct&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&P_(I,Zn===0?a:a+"_"+Zn,c),A&&(t.flags&4)!==0||(qi===null&&(qi=[]),qi.push(I,Zn===0?r:r+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:wh(t,n.child,a,r,c,f,x)&&(A=!0));n=n.sibling}return A}function Fg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=ua(a,r),f=fa(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;Zn=0,c=wh(r,A,c,c,f,x,!1),(t.flags&4)!==0&&c&&Lr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Fg(t);t=t.sibling}}var Tn=!1,Oe=!1,Zi=!1,Dh=!1,Hg=typeof WeakSet=="function"?WeakSet:Set,An=null,Ki=!1,tl=!1,Uc=!1,Nh=!1;function ZS(t,n,a){if(t=t.containerInfo,nd=kr,t=jm(t),_f(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var A=0,I=-1,Q=-1,ct=0,_t=0,Z=t,at=null;e:for(;;){for(var Nt;Z!==r||f!==0&&Z.nodeType!==3||(I=A+f),Z!==x||c!==0&&Z.nodeType!==3||(Q=A+c),Z.nodeType===3&&(A+=Z.nodeValue.length),(Nt=Z.firstChild)!==null;)at=Z,Z=Nt;for(;;){if(Z===t)break e;if(at===r&&++ct===f&&(I=A),at===x&&++_t===c&&(Q=A),(Nt=Z.nextSibling)!==null)break;Z=at,at=Z.parentNode}Z=Nt}r=I===-1||Q===-1?null:{start:I,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(id={focusedElem:t,selectionRange:r},kr=!1,a=(a&335544064)===a,An=n,n=a?9270:1024;An!==null;){if(t=An,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Rh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Og(t),Lc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Rh(r),Lc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Og(t),Lc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,An=r):(a&&Bg(t),Lc(a))}}ri=null}function Lc(t){for(;An!==null;){var n=An,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var x=zs(n.type,c);a=f.getSnapshotBeforeUpdate(x,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){ze(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ud(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ud(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ua(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=fa(c.default,c.update),c!=="none"&&Tr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,An=r;break}An=n.return}}function Gg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Qi(t,a),r&4&&Jo(5,a);break;case 1:if(Qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){ze(a,a.return,x)}else{var c=zs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){ze(a,a.return,x)}}r&64&&wg(a),r&512&&Yi(a,a.return);break;case 3:if(Qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{v0(t,n)}catch(x){ze(a,a.return,x)}}break;case 27:n===null&&r&4&&Lg(a);case 26:case 5:Qi(t,a),n===null&&r&4&&Sh(a),r&512&&Yi(a,a.return);break;case 12:Qi(t,a);break;case 31:Qi(t,a),r&4&&Xg(t,a);break;case 13:Qi(t,a),r&4&&Yg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=oM.bind(null,a),VM(t,a))));break;case 22:if(r=a.memoizedState!==null||Tn,!r){var f=n!==null&&n.memoizedState!==null||Oe;n=Tn,c=Oe,Tn=r,(Oe=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ni(t,a,r)):Qi(t,a),Tn=n,Oe=c}break;case 30:Qi(t,a),r&512&&Yi(a,a.return);break;case 7:r&512&&Yi(a,a.return);default:Qi(t,a)}}function Uh(t,n){for(t=t.child;t!==null;)Vg(t,n),t=t.sibling}function Vg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(I){ze(t,t.return,I)}Lh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(I){ze(t,t.return,I)}break;case 18:try{var A=t.stateNode;n?O_(A,!0):O_(t.stateNode,!1)}catch(I){ze(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Uh(t,n);break;default:Uh(t,n)}}function Lh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Vg(a,r);break t;case 22:a.memoizedState===null&&Lh(a,r);break t;default:Lh(a,r)}}t=t.sibling}}function kg(t){var n=t.alternate;n!==null&&(t.alternate=null,kg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&xe(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Kn=!1;function wi(t,n,a){for(a=a.child;a!==null;)jg(t,n,a),a=a.sibling}function jg(t,n,a){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Oe||On(a,n),wi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||On(a,n),$o(a);var r=$e,c=Kn;es(a.type)&&($e=a.stateNode,Kn=!1),wi(t,n,a),W_(a.stateNode,a.type,a.memoizedProps),$e=r,Kn=c;break;case 5:Oe||On(a,n),$o(a);case 6:if(a.tag===6&&$o(a),r=$e,c=Kn,$e=null,wi(t,n,a),$e=r,Kn=c,$e!==null)if(Kn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Ne=!0}catch(f){ze(a,n,f)}else try{$e.removeChild(a.stateNode),Ne=!0}catch(f){ze(a,n,f)}break;case 18:$e!==null&&(Kn?(t=$e,L_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),jr(t)):L_($e,a.stateNode));break;case 4:r=$e,c=Kn,$e=a.stateNode.containerInfo,Kn=!0,wi(t,n,a),$e=r,Kn=c;break;case 0:case 11:case 14:case 15:Wa(2,a,n),Oe||Wa(4,a,n),wi(t,n,a);break;case 1:Oe||(On(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Dg(a,n,r)),wi(t,n,a);break;case 21:wi(t,n,a);break;case 22:Oe=(r=Oe)||a.memoizedState!==null,wi(t,n,a),Oe=r;break;case 30:On(a,n),wi(t,n,a);break;case 7:Oe||On(a,n),wi(t,n,a);break;default:wi(t,n,a)}}function Xg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{jr(t)}catch(a){ze(n,n.return,a)}}}function Yg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{jr(t)}catch(a){ze(n,n.return,a)}}function KS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Hg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Hg),n;default:throw Error(s(435,t.tag))}}function Oc(t,n){var a=KS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=lM.bind(null,t,r);r.then(c,c)}})}function jn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],x=t,A=n,I=A;t:for(;I!==null;){switch(I.tag){case 27:if(es(I.type)){$e=I.stateNode,Kn=!1;break t}break;case 5:$e=I.stateNode,Kn=!1;break t;case 3:case 4:$e=I.stateNode.containerInfo,Kn=!0;break t}I=I.return}if($e===null)throw Error(s(160));jg(x,A,f),$e=null,Kn=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)qg(n,t,a),n=n.sibling}var Di=null;function qg(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var x=r[f];x.ref.impl=x.nextImpl}jn(n,t,a),Xn(t),c&4&&(Wa(3,t,t.return),Jo(3,t),Wa(5,t,t.return));break;case 1:jn(n,t,a),Xn(t),c&512&&(Oe||r===null||On(r,r.return)),c&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Di,jn(n,t,a),Xn(t),c&512&&(Oe||r===null||On(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Tn)t.stateNode=D_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Xe]||r[Ct]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Pn(r,n,a),r[Ct]=t,Ze(r),n=r;break t;case"link":if(f=tv("link","href",c).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}r=c.createElement(n),Pn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=tv("meta","content",c).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}r=c.createElement(n),Pn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ct]=t,Ze(r),n=r}t.stateNode=n}else Tn||_d(f,t.type,t.stateNode);else t.stateNode=$_(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Oe||n.parentNode.removeChild(n)):c.count--,a===null?Tn||_d(f,t.type,t.stateNode):$_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Mh(t,t.memoizedProps,r.memoizedProps);break;case 27:jn(n,t,a),Xn(t),c&512&&(Oe||r===null||On(r,r.return)),r!==null&&c&4&&Mh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Zi,Zi=!1,jn(n,t,a),Zi=f,Xn(t),c&512&&(Oe||r===null||On(r,r.return)),t.flags&32){n=t.stateNode;try{or(n,""),Ne=!0}catch(ct){ze(t,t.return,ct)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Mh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Dh=!0);break;case 6:if(jn(n,t,a),Xn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(ct){ze(t,t.return,ct)}}break;case 3:if(Ne=!1,Zc=null,f=Di,Di=cl(n.containerInfo),jn(n,t,a),Di=f,Xn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{jr(n.containerInfo)}catch(ct){ze(t,t.return,ct)}Dh&&(Dh=!1,Wg(t)),Ne=!1;break;case 4:c=Zi,Zi=Tn,r=pm(),f=Di,Di=cl(t.stateNode.containerInfo),jn(n,t,a),Xn(t),Di=f,Ne&&tl&&(Uc=!0),Ne=r,Zi=c;break;case 12:jn(n,t,a),Xn(t);break;case 31:jn(n,t,a),Xn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Oc(t,n)));break;case 13:jn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Bc=W()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Oc(t,n)));break;case 22:f=t.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var A=Tn,I=Oe,Q=Zi;Tn=A||f,Zi=Q||f,Oe=I||x,jn(n,t,a),Oe=I,Zi=Q,Tn=A,Xn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||x||Tn||Oe||(n=x||Oe,a=Tn,r=Oe,Tn=f||Tn,Oe=n,Za(t,2),Tn=a,Oe=r),!f&&Zi||Uh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Oc(t,a))));break;case 19:jn(n,t,a),Xn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Oc(t,n)));break;case 30:c&512&&(Oe||r===null||On(r,r.return)),c=pm(),f=tl,x=(a&335544064)===a,A=t.memoizedProps,tl=x&&fa(A.default,A.update)!=="none",jn(n,t,a),Xn(t),x&&r!==null&&Ne&&(t.flags|=4),tl=f,Ne=c;break;case 21:break;case 7:c&512&&(Oe||r===null||On(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:jn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Ug(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(yh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(xh(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,I=Eh(t);Cc(t,I,A,x);break;case 5:var Q=a.stateNode;a.flags&32&&(or(Q,""),a.flags&=-33);var ct=Eh(t);Cc(t,ct,Q,x);break;case 3:case 4:var _t=a.stateNode.containerInfo,Z=Eh(t);bh(t,Z,_t,x);break;default:throw Error(s(161))}}catch(at){ze(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Wg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Wg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,kr=!0,n.reset(),kr=!1),t=t.sibling}}function Ar(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Zg(n,t),n=n.sibling;else Fg(n)}function Zg(t,n){var a=t.alternate;if(a===null)Th(t,!1);else switch(t.tag){case 3:if(Nh=Ki=!1,Pg(),Ar(n,t),!Ki&&!Uc){if(t=qi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];z_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Nh=!0}qi=null;break;case 5:Ar(n,t);break;case 4:r=Ki,Ki=!1,Ar(n,t),Ki&&(Uc=!0),Ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Th(t,!1):Ar(n,t));break;case 30:r=Ki,c=Pg(),Ki=!1,Ar(n,t),Ki&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=ua(f,x),x=ua(a.memoizedProps,x);var A=fa(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Zn=0,n=wh(t,a,n,x,A,f,!0),Zn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Lr(t,t.memoizedProps.onUpdate),qi=c):c!==null&&(c.push.apply(c,qi),qi=c),Ki=(t.flags&32)!==0?!0:r;break;default:Ar(n,t)}}function Qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Gg(t,n.alternate,n),n=n.sibling}function Za(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),Za(a,r);break;case 1:On(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Dg(a,a.return,c),Za(a,r);break;case 27:(r&2)!==0&&W_(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||$o(a),Za(a,r);break;case 6:$o(a);break;case 26:On(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Oe||c.parentNode.removeChild(c),Za(a,r);break;case 22:a.memoizedState===null&&Za(a,r);break;case 30:On(a,a.return),Za(a,r);break;case 7:On(a,a.return);default:Za(a,r)}t=t.sibling}}function Ni(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,x=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ni(c,f,a),Jo(4,f);break;case 1:if(Ni(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ct){ze(r,r.return,ct)}if(r=f,c=r.updateQueue,c!==null){var I=r.stateNode;try{var Q=c.shared.hiddenCallbacks;if(Q!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Q.length;c++)_0(Q[c],I)}catch(ct){ze(r,r.return,ct)}}A&&x&64&&wg(f),Yi(f,f.return);break;case 27:(a&2)!==0&&Lg(f);case 5:f.tag!==5&&f.tag!==27||Ng(f),Ni(c,f,a),A&&r===null&&x&4&&Sh(f),Yi(f,f.return);break;case 6:Ng(f);break;case 26:I=f.stateNode,f.memoizedState!==null||I===null||Tn||_d(cl(I.ownerDocument),f.type,I),Ni(c,f,a),A&&r===null&&x&4&&Sh(f),Yi(f,f.return);break;case 12:Ni(c,f,a);break;case 31:Ni(c,f,a),A&&x&4&&Xg(c,f);break;case 13:Ni(c,f,a),A&&x&4&&Yg(c,f);break;case 22:f.memoizedState===null&&Ni(c,f,a),Yi(f,f.return);break;case 30:Ni(c,f,a),Yi(f,f.return);break;case 7:Yi(f,f.return);default:Ni(c,f,a)}n=n.sibling}}function Oh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Fo(a))}function Ph(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Fo(t))}function Si(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Kg(t,n,a,r),n=n.sibling;else c&&Ig(n)}function Kg(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Nc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Si(t,n,a,r),f&2048&&Jo(9,n);break;case 1:Si(t,n,a,r);break;case 3:Si(t,n,a,r),c&&Nh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Fo(f)));break;case 12:if(f&2048){Si(t,n,a,r),f=n.stateNode;try{var x=n.memoizedProps,A=x.id,I=x.onPostCommit;typeof I=="function"&&I(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Q){ze(n,n.return,Q)}}else Si(t,n,a,r);break;case 31:Si(t,n,a,r);break;case 13:Si(t,n,a,r);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&Nc(A),x._visibility&2?Si(t,n,a,r):el(t,n)):(c&&A!==null&&A.memoizedState!==null&&Nc(n),x._visibility&2?Si(t,n,a,r):(x._visibility|=2,Rr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Oh(A,n);break;case 24:Si(t,n,a,r),f&2048&&Ph(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Wi(f.child,!0),Wi(n.child,!0))),Si(t,n,a,r);break;default:Si(t,n,a,r)}}function Rr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,A=a,I=r,Q=x.flags;switch(x.tag){case 0:case 11:case 15:Rr(f,x,A,I,c),Jo(8,x);break;case 23:break;case 22:var ct=x.stateNode;x.memoizedState!==null?ct._visibility&2?Rr(f,x,A,I,c):el(f,x):(ct._visibility|=2,Rr(f,x,A,I,c)),c&&Q&2048&&Oh(x.alternate,x);break;case 24:Rr(f,x,A,I,c),c&&Q&2048&&Ph(x.alternate,x);break;default:Rr(f,x,A,I,c)}n=n.sibling}}function el(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:el(a,r),c&2048&&Oh(r.alternate,r);break;case 24:el(a,r),c&2048&&Ph(r.alternate,r);break;default:el(a,r)}n=n.sibling}}var Bs=8192;function Is(t,n,a){if(t.subtreeFlags&Bs)for(t=t.child;t!==null;)Qg(t,n,a),t=t.sibling}function Qg(t,n,a){switch(t.tag){case 26:Is(t,n,a),t.flags&Bs&&(t.memoizedState!==null?n1(a,Di,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&av(a,t)));break;case 5:Is(t,n,a),t.flags&Bs&&(t=t.stateNode,(n&335544128)===n&&av(a,t));break;case 3:case 4:var r=Di;Di=cl(t.stateNode.containerInfo),Is(t,n,a),Di=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Bs,Bs=16777216,Is(t,n,a),Bs=r):Is(t,n,a));break;case 30:if((t.flags&Bs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,ri===null&&(ri=new Map),ri.set(r,c)}Is(t,n,a);break;default:Is(t,n,a)}}function Jg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function nl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];An=r,t_(r,t)}Jg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)$g(t),t=t.sibling}function $g(t){switch(t.tag){case 0:case 11:case 15:nl(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:nl(t);break;case 12:nl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Pc(t)):nl(t);break;default:nl(t)}}function Pc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];An=r,t_(r,t)}Jg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Pc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Pc(n));break;default:Pc(n)}t=t.sibling}}function t_(t,n){for(;An!==null;){var a=An;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,An=r;else t:for(a=t;An!==null;){r=An;var c=r.sibling,f=r.return;if(kg(r),r===a){An=null;break t}if(c!==null){c.return=f,An=c;break t}An=f}}}var QS={getCacheForType:function(t){var n=Nn(un),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Nn(un).controller.signal}},JS=typeof WeakMap=="function"?WeakMap:Map,Le=0,je=null,ye=null,be=0,Pe=0,oi=null,Ka=!1,Cr=!1,zh=!1,ya=0,sn=0,Qa=0,Fs=0,zc=0,li=0,wr=0,il=null,Qn=null,Bh=!1,Bc=0,e_=0,Ic=1/0,Fc=null,Ja=null,tn=0,Ui=null,Hs=null,Ji=0,Ih=0,Fh=null,n_=null,Dr=null,Nr=null,Ur=null,al=0,Hc=null;function ci(){return(Le&2)!==0&&be!==0?be&-be:Rt.T!==null?Zh():tt()}function i_(){if(li===0)if((be&536870912)===0||me){var t=ys;ys<<=1,(ys&3932160)===0&&(ys=262144),li=t}else li=536870912;return t=Un.current,t!==null&&(t.flags|=32),li}function Lr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=B_(ua(t.memoizedProps,a))),Nr===null&&(Nr=[]),Nr.push(n.bind(null,r))}}function Jn(t,n,a){(t===je&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Or(t,0),$a(t,be,li,!1)),Ss(t,a),((Le&2)===0||t!==je)&&(t===je&&((Le&2)===0&&(Fs|=a),sn===4&&$a(t,be,li,!1)),$i(t))}function a_(t,n,a){if((Le&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||La(t,n),c=r?eM(t,n):Gh(t,n,!0),f=r;do{if(c===0){Cr&&!r&&$a(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!$S(a)){c=Gh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var A=t;c=il;var I=A.current.memoizedState.isDehydrated;if(I&&(Or(A,x).flags|=256),x=Gh(A,x,!1),x!==2&&x!==6){if(zh&&!I){A.errorRecoveryDisabledLanes|=f,Fs|=f,c=4;break t}f=Qn,Qn=c,f!==null&&(Qn===null?Qn=f:Qn.push.apply(Qn,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){Or(t,0),$a(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:$a(r,n,li,!Ka);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Bc+300-W(),10<c)){if($a(r,n,li,!Ka),ra(r,0,!0)!==0)break t;Ji=n,r.timeoutHandle=rd(s_.bind(null,r,a,Qn,Fc,Bh,n,li,Fs,wr,Ka,f,"Throttled",-0,0),c);break t}s_(r,a,Qn,Fc,Bh,n,li,Fs,wr,Ka,f,null,-0,0)}}break}while(!0);$i(t)}function s_(t,n,a,r,c,f,x,A,I,Q,ct,_t,Z,at){t.timeoutHandle=-1;var Nt=n.subtreeFlags,Xt=(f&335544064)===f;if(_t=null,(Xt||Nt&8192||(Nt&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ki},ri=null,Qg(n,f,_t),Xt&&(Nt=_t,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=hl.bind(Nt),Xt.finished.then(Nt,Nt))),Nt=(f&62914560)===f?Bc-W():(f&4194048)===f?e_-W():0,Nt=i1(_t,Nt),Nt!==null)){Ji=f,t.cancelPendingCommit=Nt(d_.bind(null,t,n,f,a,r,c,x,A,I,Q,ct,_t,null,Z,at)),$a(t,f,x,!Q);return}d_(t,n,f,a,r,c,x,A,I,Q,ct,_t)}function $S(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!ai(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function $a(t,n,a,r){n=Ao(t,n),n&=~zc,n&=~Fs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Bn(c),x=1<<f;r[f]=-1,c&=~x}a!==0&&Il(t,a,n)}function Gc(){return(Le&6)===0?(sl(0),!1):!0}function Hh(){if(ye!==null){if(Pe===0)var t=ye.return;else t=ye,pa=Rs=null,Wf(t),yr=null,Vo=0,t=ye;for(;t!==null;)Cg(t.alternate,t),t=t.return;ye=null}}function Or(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,EM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ji=0,Hh(),je=t,ye=a=ha(t.current,null),be=n,Pe=0,oi=null,Ka=!1,Cr=La(t,n),zh=!1,wr=li=zc=Fs=Qa=sn=0,Qn=il=null,Bh=!1,ya=Ao(t,n),Zl(),a}function r_(t,n){ue=null,Rt.H=yc,n===xr||n===rc?(n=d0(),Pe=3):n===Pf?(n=d0(),Pe=4):Pe=n===ch?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,ye===null&&(sn=1,Sc(t,_i(n,t.current)))}function o_(){var t=Un.current;return t===null?!0:(be&4194048)===be?Fn===null:(be&62914560)===be||(be&536870912)!==0?t===Fn:!1}function l_(){var t=Rt.H;return Rt.H=yc,t===null?yc:t}function c_(){var t=Rt.A;return Rt.A=QS,t}function Vc(){sn=4,Ka||(be&4194048)!==be&&Un.current!==null||(Cr=!0),(Qa&134217727)===0&&(Fs&134217727)===0||je===null||$a(je,be,li,!1)}function Gh(t,n,a){var r=Le;Le|=2;var c=l_(),f=c_();(je!==t||be!==n)&&(Fc=null,Or(t,n)),n=!1;var x=sn;t:do try{if(Pe!==0&&ye!==null){var A=ye,I=oi;switch(Pe){case 8:Hh(),x=6;break t;case 3:case 2:case 9:case 6:Un.current===null&&(n=!0);var Q=Pe;if(Pe=0,oi=null,Pr(t,A,I,Q),a&&Cr){x=0;break t}break;default:Q=Pe,Pe=0,oi=null,Pr(t,A,I,Q)}}tM(),x=sn;break}catch(ct){r_(t,ct)}while(!0);return n&&t.shellSuspendCounter++,pa=Rs=null,Le=r,Rt.H=c,Rt.A=f,ye===null&&(je=null,be=0,Zl()),x}function tM(){for(;ye!==null;)u_(ye)}function eM(t,n){var a=Le;Le|=2;var r=l_(),c=c_();je!==t||be!==n?(Fc=null,Ic=W()+500,Or(t,n)):Cr=La(t,n);t:do try{if(Pe!==0&&ye!==null){n=ye;var f=oi;e:switch(Pe){case 1:Pe=0,oi=null,Pr(t,n,f,1);break;case 2:case 9:if(f0(f)){Pe=0,oi=null,f_(n);break}n=function(){Pe!==2&&Pe!==9||je!==t||(Pe=7),$i(t)},f.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:f0(f)?(Pe=0,oi=null,f_(n)):(Pe=0,oi=null,Pr(t,n,f,7));break;case 5:var x=null;switch(ye.tag){case 26:x=ye.memoizedState;case 5:case 27:var A=ye;if(x?nv(x):A.stateNode.complete){Pe=0,oi=null;var I=A.sibling;if(I!==null)ye=I;else{var Q=A.return;Q!==null?(ye=Q,kc(Q)):ye=null}break e}}Pe=0,oi=null,Pr(t,n,f,5);break;case 6:Pe=0,oi=null,Pr(t,n,f,6);break;case 8:Hh(),sn=6;break t;default:throw Error(s(462))}}nM();break}catch(ct){r_(t,ct)}while(!0);return pa=Rs=null,Rt.H=r,Rt.A=c,Le=a,ye!==null?0:(je=null,be=0,Zl(),sn)}function nM(){for(;ye!==null&&!ce();)u_(ye)}function u_(t){var n=Ag(t.alternate,t,ya);t.memoizedProps=t.pendingProps,n===null?kc(t):ye=n}function f_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=xg(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=xg(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Wf(n);var r=n;r===bn&&(me?(ec(r),r.tag===5&&r.stateNode!=null&&(Ye=r.stateNode)):(ec(r),me=!0));default:Cg(a,n),n=ye=t0(n,ya),n=Ag(a,n,ya)}t.memoizedProps=t.pendingProps,n===null?kc(t):ye=n}function Pr(t,n,a,r){pa=Rs=null,Wf(n),yr=null,Vo=0;var c=n.return;try{if(kS(t,c,n,a,be)){sn=1,Sc(t,_i(a,t.current)),ye=null;return}}catch(f){if(c!==null)throw ye=c,f;sn=1,Sc(t,_i(a,t.current)),ye=null;return}n.flags&32768?(me||r===1?t=!0:Cr||(be&536870912)!==0?t=!1:(Ka=t=!0,(r===2||r===9||r===3||r===6)&&(r=Un.current,r!==null&&r.tag===13&&(r.flags|=16384))),h_(n,t)):kc(n)}function kc(t){var n=t;do{if((n.flags&32768)!==0){h_(n,Ka);return}t=n.return;var a=qS(n.alternate,n,ya);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);sn===0&&(sn=5)}function h_(t,n){do{var a=WS(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);sn=6,ye=null}function d_(t,n,a,r,c,f,x,A,I,Q,ct,_t){t.cancelPendingCommit=null;do jc();while(tn!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===je&&(ye=je=null,be=0),Hs=n,Ui=t,Ji=a,Fh=c,n_=r,iM(t,n,a,x,A,I,_t)}}function iM(t,n,a,r,c,f,x){var A=n.lanes|n.childLanes;if(Ih=A,A|=Mf,Ju(t,a,A,r,c,f),Nr=null,(a&335544064)===a?(Ur=NS(t),r=10262):(Ur=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,cM(Ft,function(){return Xh(),null})):(t.callbackNode=null,t.callbackPriority=0),wc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,c=zt.p,zt.p=2,f=Le,Le|=4;try{ZS(t,n,a)}finally{Le=f,zt.p=c,Rt.T=r}}tn=1,wc?Dr=wM(x,t.containerInfo,Ur,Vh,kh,sM,jh,Xh,aM):(Vh(),kh(),jh())}function aM(t){if(tn!==0){var n=Ui.onRecoverableError;n(t,{componentStack:null})}}function sM(){tn===3&&(tn=0,Zg(Hs,Ui),tn=4)}function Vh(){if(tn===1){tn=0;var t=Ui,n=Hs,a=Ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var c=zt.p;zt.p=2;var f=Le;Le|=4;try{tl=Uc=!1,qg(n,t,a),a=id;var x=jm(t.containerInfo),A=a.focusedElem,I=a.selectionRange;if(x!==A&&A&&A.ownerDocument&&km(A.ownerDocument.documentElement,A)){if(I!==null&&_f(A)){var Q=I.start,ct=I.end;if(ct===void 0&&(ct=Q),"selectionStart"in A)A.selectionStart=Q,A.selectionEnd=Math.min(ct,A.value.length);else{var _t=A.ownerDocument||document,Z=_t&&_t.defaultView||window;if(Z.getSelection){var at=Z.getSelection(),Nt=A.textContent.length,Xt=Math.min(I.start,Nt),fe=I.end===void 0?Xt:Math.min(I.end,Nt);!at.extend&&Xt>fe&&(x=fe,fe=Xt,Xt=x);var K=Vm(A,Xt),X=Vm(A,fe);if(K&&X&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==X.node||at.focusOffset!==X.offset)){var it=_t.createRange();it.setStart(K.node,K.offset),at.removeAllRanges(),Xt>fe?(at.addRange(it),at.extend(X.node,X.offset)):(it.setEnd(X.node,X.offset),at.addRange(it))}}}}for(_t=[],at=A;at=at.parentNode;)at.nodeType===1&&_t.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var gt=_t[A];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}kr=!!nd,id=nd=null}finally{Le=f,zt.p=c,Rt.T=r}}t.current=n,tn=2}}function kh(){if(tn===2){tn=0;var t=Ui,n=Hs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var r=zt.p;zt.p=2;var c=Le;Le|=4;try{Gg(t,n.alternate,n)}finally{Le=c,zt.p=r,Rt.T=a}}tn=3}}function jh(){if(tn===4||tn===3){tn=0;var t=Dr;Dr=null,Ie();var n=Ui,a=Hs,r=Ji,c=n_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?tn=5:(tn=0,Hs=Ui=null,p_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ja=null),ht(r),a=a.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Rt.T,f=zt.p,zt.p=2,Rt.T=null;try{for(var x=n.onRecoverableError,A=0;A<c.length;A++){var I=c[A];x(I.value,{componentStack:I.stack})}}finally{Rt.T=a,zt.p=f}}if(c=Nr,x=Ur,Ur=null,c!==null&&(Nr=null,x===null&&(x=[]),t!==null))for(I=0;I<c.length;I++)a=(0,c[I])(x),a!==void 0&&t.finished.finally(a);(Ji&3)!==0&&jc(),$i(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Hc?al++:(al=0,Hc=n):(al=0,Hc=null),sl(0)}}function p_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Fo(n)))}function jc(){return Dr!==null&&(Dr.skipTransition(),Dr=null),Vh(),kh(),jh(),Xh()}function Xh(){if(tn!==5)return!1;var t=Ui,n=Ih;Ih=0;var a=ht(Ji),r=Rt.T,c=zt.p;try{zt.p=32>a?32:a,Rt.T=null,a=Fh,Fh=null;var f=Ui,x=Ji;if(tn=0,Hs=Ui=null,Ji=0,(Le&6)!==0)throw Error(s(331));var A=Le;if(Le|=4,$g(f.current),Kg(f,f.current,x,a),Le=A,sl(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{zt.p=c,Rt.T=r,p_(t,n)}}function m_(t,n,a){n=_i(a,n),n=lh(t.stateNode,n,2),t=ja(t,n,2),t!==null&&(Ss(t,2),$i(t))}function ze(t,n,a){if(t.tag===3)m_(t,t,a);else for(;n!==null;){if(n.tag===3){m_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ja===null||!Ja.has(r))){t=_i(a,t),a=fg(2),r=ja(n,a,2),r!==null&&(hg(a,r,n,t),Ss(r,2),$i(r));break}}n=n.return}}function Yh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new JS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(zh=!0,c.add(a),t=rM.bind(null,t,n,a),n.then(t,t))}function rM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(be&a)===a&&((sn===4||sn===3&&(be&62914560)===be&&300>W()-Bc)&&(Le&2)===0?Or(t,0):zc|=a,wr===be&&(wr=0)),$i(t)}function g_(t,n){n===0&&(n=Bl()),t=bs(t,n),t!==null&&(Ss(t,n),$i(t))}function oM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),g_(t,a)}function lM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),g_(t,a)}function cM(t,n){return kt(t,n)}var zr=null,Br=null,qh=!1,Xc=!1,Wh=!1,ts=0;function $i(t){t!==Br&&t.next===null&&(Br===null?zr=Br=t:Br=Br.next=t),Xc=!0,qh||(qh=!0,fM())}function sl(t,n){if(!Wh&&Xc){Wh=!0;do for(var a=!1,r=zr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var x=r.suspendedLanes,A=r.pingedLanes;f=(1<<31-Bn(42|t)+1)-1,f&=c&~(x&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,y_(r,f))}else f=be,f=ra(r,r===je?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||La(r,f)||(a=!0,y_(r,f));r=r.next}while(a);Wh=!1}}function uM(){__()}function __(){Xc=qh=!1;var t=0;ts!==0&&MM()&&(t=ts);for(var n=W(),a=null,r=zr;r!==null;){var c=r.next,f=v_(r,n);f===0?(r.next=null,a===null?zr=c:a.next=c,c===null&&(Br=a)):(a=r,(t!==0||(f&3)!==0)&&(Xc=!0)),r=c}tn!==0&&tn!==5||sl(t),ts!==0&&(ts=0)}function v_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Bn(f),A=1<<x,I=c[x];I===-1?((A&a)===0||(A&r)!==0)&&(c[x]=Qu(A,n)):I<=n&&(t.expiredLanes|=A),f&=~A}if(n=je,a=be,a=ra(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&_e(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||La(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&_e(r),ht(a)){case 2:case 8:a=yt;break;case 32:a=Ft;break;case 268435456:a=le;break;default:a=Ft}return r=x_.bind(null,t),a=kt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&_e(r),t.callbackPriority=2,t.callbackNode=null,2}function x_(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(jc()&&t.callbackNode!==a)return null;var r=be;return r=ra(t,t===je?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(a_(t,r,n),v_(t,W()),t.callbackNode!=null&&t.callbackNode===a?x_.bind(null,t):null)}function y_(t,n){if(jc())return null;a_(t,n,!0)}function fM(){bM(function(){(Le&6)!==0?kt(mt,uM):__()})}function Zh(){if(ts===0){var t=Ds;t===0&&(t=xs,xs<<=1,(xs&261888)===0&&(xs=256)),ts=t}return ts}function S_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Gl(t)}function hM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=S_((c[Ut]||null).action),x=r.submitter;x&&(n=(n=x[Ut]||null)?S_(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var A=new Xl("action","action",null,r,c);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ts!==0){var I=new FormData(c,x);ih(a,{pending:!0,data:I,method:c.method,action:f},null,I)}}else typeof f=="function"&&(A.preventDefault(),I=new FormData(c,x),ih(a,{pending:!0,data:I,method:c.method,action:f},f,I))},currentTarget:c}]})}}for(var Kh=0;Kh<Sf.length;Kh++){var Qh=Sf[Kh],dM=Qh.toLowerCase(),pM=Qh[0].toUpperCase()+Qh.slice(1);Ci(dM,"on"+pM)}Ci(qm,"onAnimationEnd"),Ci(Wm,"onAnimationIteration"),Ci(Zm,"onAnimationStart"),Ci("dblclick","onDoubleClick"),Ci("focusin","onFocus"),Ci("focusout","onBlur"),Ci(ES,"onTransitionRun"),Ci(bS,"onTransitionStart"),Ci(TS,"onTransitionCancel"),Ci(Km,"onTransitionEnd"),gn("onMouseEnter",["mouseout","mouseover"]),gn("onMouseLeave",["mouseout","mouseover"]),gn("onPointerEnter",["pointerout","pointerover"]),gn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rl));function M_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var A=r[x],I=A.instance,Q=A.currentTarget;if(A=A.listener,I!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=Q;try{f(c)}catch(ct){Wl(ct)}c.currentTarget=null,f=I}else for(x=0;x<r.length;x++){if(A=r[x],I=A.instance,Q=A.currentTarget,A=A.listener,I!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=Q;try{f(c)}catch(ct){Wl(ct)}c.currentTarget=null,f=I}}}}function Se(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var r=t+"__bubble";a.has(r)||(E_(n,t,2,!1),a.add(r))}function Jh(t,n,a){var r=0;n&&(r|=4),E_(a,t,r,n)}var Yc="_reactListening"+Math.random().toString(36).slice(2);function $h(t){if(!t[Yc]){t[Yc]=!0,Oa.forEach(function(a){a!=="selectionchange"&&(mM.has(a)||Jh(a,!1,t),Jh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Yc]||(n[Yc]=!0,Jh("selectionchange",!1,n))}}function E_(t,n,a,r){switch(hv(n)){case 2:var c=o1;break;case 8:c=l1;break;default:c=xd}a=c.bind(null,n,a,t),c=void 0,!of||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function td(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var A=r.stateNode.containerInfo;if(A===c)break;if(x===4)for(x=r.return;x!==null;){var I=x.tag;if((I===3||I===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;A!==null;){if(x=Wt(A),x===null)return;if(I=x.tag,I===5||I===6||I===26||I===27){r=f=x;continue t}A=A.parentNode}}r=r.return}Em(function(){var Q=f,ct=sf(a),_t=[];t:{var Z=Qm.get(t);if(Z!==void 0){var at=Xl,Nt=t;switch(t){case"keypress":if(kl(a)===0)break t;case"keydown":case"keyup":at=$y;break;case"focusin":Nt="focus",at=ff;break;case"focusout":Nt="blur",at=ff;break;case"beforeblur":case"afterblur":at=ff;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=Am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Gy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=aS;break;case qm:case Wm:case Zm:at=jy;break;case Km:at=rS;break;case"scroll":case"scrollend":at=Fy;break;case"wheel":at=lS;break;case"copy":case"cut":case"paste":at=Yy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Cm;break;case"submit":at=nS;break;case"toggle":case"beforetoggle":at=uS}var Xt=(n&4)!==0,fe=!Xt&&(t==="scroll"||t==="scrollend"),K=Xt?Z!==null?Z+"Capture":null:Z;Xt=[];for(var X=Q,it;X!==null;){var gt=X;if(it=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||it===null||K===null||(gt=Co(X,K),gt!=null&&Xt.push(ol(X,gt,it))),fe)break;X=X.return}0<Xt.length&&(Z=new at(Z,Nt,null,a,ct),_t.push({event:Z,listeners:Xt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",at&&a!==af&&(Nt=a.relatedTarget||a.fromElement)&&(Wt(Nt)||Nt[te]))break t;(Z||at)&&(Nt=ct.window===ct?ct:(at=ct.ownerDocument)?at.defaultView||at.parentWindow:window,Z?(at=a.relatedTarget||a.toElement,Z=Q,at=at?Wt(at):null,at!==null&&(fe=u(at),Xt=at.tag,at!==fe||Xt!==5&&Xt!==27&&Xt!==6)&&(at=null)):(Z=null,at=Q),Z!==at&&(Xt=Am,gt="onMouseLeave",K="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Cm,gt="onPointerLeave",K="onPointerEnter",X="pointer"),fe=Z==null?Nt:Ee(Z),it=at==null?Nt:Ee(at),Nt=new Xt(gt,X+"leave",Z,a,ct),Nt.target=fe,Nt.relatedTarget=it,gt=null,Wt(ct)===Q&&(Xt=new Xt(K,X+"enter",at,a,ct),Xt.target=it,Xt.relatedTarget=fe,gt=Xt),fe=gt,Xt=Z&&at?G(Z,at,gM):null,Z!==null&&b_(_t,Nt,Z,Xt,!1),at!==null&&fe!==null&&b_(_t,fe,at,Xt,!0)))}t:{if(Z=Q?Ee(Q):window,at=Z.nodeName&&Z.nodeName.toLowerCase(),at==="select"||at==="input"&&Z.type==="file")var Vt=zm;else if(Om(Z))if(Bm)Vt=yS;else{Vt=vS;var Te=_S}else at=Z.nodeName,!at||at.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&nf(Q.elementType)&&(Vt=zm):Vt=xS;if(Vt&&(Vt=Vt(t,Q))){Pm(_t,Vt,a,ct);break t}Te&&Te(t,Z,Q)}switch(Te=Q?Ee(Q):window,t){case"focusin":(Om(Te)||Te.contentEditable==="true")&&(fr=Te,vf=Q,zo=null);break;case"focusout":zo=vf=fr=null;break;case"mousedown":xf=!0;break;case"contextmenu":case"mouseup":case"dragend":xf=!1,Xm(_t,a,ct);break;case"selectionchange":if(MS)break;case"keydown":case"keyup":Xm(_t,a,ct)}var Zt;if(df)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else ur?Um(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(wm&&a.locale!=="ko"&&(ur||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&ur&&(Zt=bm()):(Pa=ct,lf="value"in Pa?Pa.value:Pa.textContent,ur=!0)),Te=qc(Q,ie),0<Te.length&&(ie=new Rm(ie,t,null,a,ct),_t.push({event:ie,listeners:Te}),Zt?ie.data=Zt:(Zt=Lm(a),Zt!==null&&(ie.data=Zt)))),(Zt=hS?dS(t,a):pS(t,a))&&(ie=qc(Q,"onBeforeInput"),0<ie.length&&(Te=new Rm("onBeforeInput","beforeinput",null,a,ct),_t.push({event:Te,listeners:ie}),Te.data=Zt)),hM(_t,t,Q,a,ct)}M_(_t,n)})}function ol(t,n,a){return{instance:t,listener:n,currentTarget:a}}function qc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Co(t,a),c!=null&&r.unshift(ol(t,c,f)),c=Co(t,n),c!=null&&r.push(ol(t,c,f))),t.tag===3)return r;t=t.return}return[]}function gM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function b_(t,n,a,r,c){for(var f=n._reactName,x=[];a!==null&&a!==r;){var A=a,I=A.alternate,Q=A.stateNode;if(A=A.tag,I!==null&&I===r)break;A!==5&&A!==26&&A!==27||Q===null||(I=Q,c?(Q=Co(a,f),Q!=null&&x.unshift(ol(a,Q,I))):c||(Q=Co(a,f),Q!=null&&x.push(ol(a,Q,I)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var _M=/\r\n?/g,vM=/\u0000|\uFFFD/g;function T_(t){return(typeof t=="string"?t:""+t).replace(_M,`
`).replace(vM,"")}function A_(t,n){return n=T_(n),T_(t)===n}function Be(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||or(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&or(t,""+r);else return;break;case"className":Hl(t,"class",r);break;case"tabIndex":Hl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Hl(t,a,r);break;case"style":Sm(t,r,f);return;case"data":if(n!=="object"){Hl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Gl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",c.name,c,null),Be(t,n,"formEncType",c.formEncType,c,null),Be(t,n,"formMethod",c.formMethod,c,null),Be(t,n,"formTarget",c.formTarget,c,null)):(Be(t,n,"encType",c.encType,c,null),Be(t,n,"method",c.method,c,null),Be(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Gl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=ki);return;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Gl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Se("beforetoggle",t),Se("toggle",t),Fl(t,"popover",r);break;case"xlinkActuate":la(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":la(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":la(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":la(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":la(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":la(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":la(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":la(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":la(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Fl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=By.get(a)||a,Fl(t,a,r);else return}Ne=!0}function ed(t,n,a,r,c,f){switch(a){case"style":Sm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")or(t,r);else if(typeof r=="number"||typeof r=="bigint")or(t,""+r);else return;break;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}Ne=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Fl(t,a,r)}return}Ne=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,f,x,a,null)}}c&&Be(t,n,"srcSet",a.srcSet,a,null),r&&Be(t,n,"src",a.src,a,null);return;case"input":Se("invalid",t);var A=f=x=c=null,I=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var ct=a[r];if(ct!=null)switch(r){case"name":c=ct;break;case"type":x=ct;break;case"checked":I=ct;break;case"defaultChecked":Q=ct;break;case"value":f=ct;break;case"defaultValue":A=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:Be(t,n,r,ct,a,null)}}_m(t,f,A,I,Q,x,c,!1);return;case"select":Se("invalid",t),r=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":f=A;break;case"defaultValue":x=A;break;case"multiple":r=A;default:Be(t,n,c,A,a,null)}n=f,a=x,t.multiple=!!r,n!=null?rr(t,!!r,n,!1):a!=null&&rr(t,!!r,a,!0);return;case"textarea":Se("invalid",t),f=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(A=a[x],A!=null))switch(x){case"value":r=A;break;case"defaultValue":c=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Be(t,n,x,A,a,null)}xm(t,r,c,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(r=a[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(t,n,I,r,a,null)}return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(r=0;r<rl.length;r++)Se(rl[r],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,Q,r,a,null)}return;default:if(nf(n)){for(ct in a)a.hasOwnProperty(ct)&&(r=a[ct],r!==void 0&&ed(t,n,ct,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Be(t,n,A,r,a,null))}var xM={};function yM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,A=null,I=null,Q=null,ct=null;for(at in a){var _t=a[at];if(a.hasOwnProperty(at)&&_t!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":I=_t;default:r.hasOwnProperty(at)||Be(t,n,at,null,r,_t)}}for(var Z in r){var at=r[Z];if(_t=a[Z],r.hasOwnProperty(Z)&&(at!=null||_t!=null))switch(Z){case"type":at!==_t&&(Ne=!0),f=at;break;case"name":at!==_t&&(Ne=!0),c=at;break;case"checked":at!==_t&&(Ne=!0),Q=at;break;case"defaultChecked":at!==_t&&(Ne=!0),ct=at;break;case"value":at!==_t&&(Ne=!0),x=at;break;case"defaultValue":at!==_t&&(Ne=!0),A=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==_t&&Be(t,n,Z,at,r,_t)}}tf(t,x,A,I,Q,ct,f,c);return;case"select":at=x=A=Z=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":at=I;default:r.hasOwnProperty(f)||Be(t,n,f,null,r,I)}for(c in r)if(f=r[c],I=a[c],r.hasOwnProperty(c)&&(f!=null||I!=null))switch(c){case"value":f!==I&&(Ne=!0),Z=f;break;case"defaultValue":f!==I&&(Ne=!0),A=f;break;case"multiple":f!==I&&(Ne=!0),x=f;default:f!==I&&Be(t,n,c,f,r,I)}n=A,a=x,r=at,Z!=null?rr(t,!!a,Z,!1):!!r!=!!a&&(n!=null?rr(t,!!a,n,!0):rr(t,!!a,a?[]:"",!1));return;case"textarea":at=Z=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Be(t,n,A,null,r,c)}for(x in r)if(c=r[x],f=a[x],r.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":c!==f&&(Ne=!0),Z=c;break;case"defaultValue":c!==f&&(Ne=!0),at=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Be(t,n,x,c,r,f)}vm(t,Z,at);return;case"option":for(var Nt in a)if(Z=a[Nt],a.hasOwnProperty(Nt)&&Z!=null&&!r.hasOwnProperty(Nt))switch(Nt){case"selected":t.selected=!1;break;default:Be(t,n,Nt,null,r,Z)}for(I in r)if(Z=r[I],at=a[I],r.hasOwnProperty(I)&&Z!==at&&(Z!=null||at!=null))switch(I){case"selected":Z!==at&&(Ne=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:Be(t,n,I,Z,r,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in a)Z=a[Xt],a.hasOwnProperty(Xt)&&Z!=null&&!r.hasOwnProperty(Xt)&&Be(t,n,Xt,null,r,Z);for(Q in r)if(Z=r[Q],at=a[Q],r.hasOwnProperty(Q)&&Z!==at&&(Z!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:Be(t,n,Q,Z,r,at)}return;default:if(nf(n)){for(var fe in a)Z=a[fe],a.hasOwnProperty(fe)&&Z!==void 0&&!r.hasOwnProperty(fe)&&ed(t,n,fe,void 0,r,Z);for(ct in r)Z=r[ct],at=a[ct],!r.hasOwnProperty(ct)||Z===at||Z===void 0&&at===void 0||ed(t,n,ct,Z,r,at);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!r.hasOwnProperty(K)&&Be(t,n,K,null,r,Z);for(_t in r)Z=r[_t],at=a[_t],!r.hasOwnProperty(_t)||Z===at||Z==null&&at==null||Be(t,n,_t,Z,r,at)}function R_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function SM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,x=c.initiatorType,A=c.duration;if(f&&A&&R_(x)){for(x=0,A=c.responseEnd,r+=1;r<a.length;r++){var I=a[r],Q=I.startTime;if(Q>A)break;var ct=I.transferSize,_t=I.initiatorType;ct&&R_(_t)&&(I=I.responseEnd,x+=ct*(I<A?1:(A-Q)/(I-Q)))}if(--r,n+=8*(f+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var nd=null,id=null;function ll(t){return t.nodeType===9?t:t.ownerDocument}function C_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function w_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function D_(t,n,a,r){return a=ll(a).createElement(t),a[Ct]=r,a[Ut]=n,Pn(a,t,n),Ze(a),a}function ad(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var sd=null;function MM(){var t=window.event;return t&&t.type==="popstate"?t===sd?!1:(sd=t,!0):(sd=null,!1)}var rd=typeof setTimeout=="function"?setTimeout:void 0,EM=typeof clearTimeout=="function"?clearTimeout:void 0,N_=typeof Promise=="function"?Promise:void 0,U_=typeof requestAnimationFrame=="function"?requestAnimationFrame:rd,bM=typeof queueMicrotask=="function"?queueMicrotask:typeof N_<"u"?function(t){return N_.resolve(null).then(t).catch(TM)}:rd;function TM(t){setTimeout(function(){throw t})}function es(t){return t==="head"}function L_(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")pd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,pd(a);for(var f=a.firstChild;f;){var x=f.nextSibling,A=f.nodeName;f[Xe]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&pd(t.ownerDocument.body);a=c}while(a);jr(n)}function O_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function P_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function z_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function AM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function od(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return AM(n,a,t)}function RM(t){return t.documentElement.clientHeight}function CM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function wM(t,n,a,r,c,f,x,A,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var ct=Q.startViewTransition({update:function(){var Z=Q.defaultView,at=Z.navigation&&Z.navigation.transition,Nt=Q.fonts.status;r();var Xt=[];if(Nt==="loaded"&&(RM(Q),Q.fonts.status==="loading"&&Xt.push(Q.fonts.ready)),Nt=Xt.length,t!==null)for(var fe=t.suspenseyImages,K=0,X=0;X<fe.length;X++){var it=fe[X];if(!it.complete){var gt=it.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<Z.innerHeight&&gt.left<Z.innerWidth){if(K+=iv(it),K>Kc){Xt.length=Nt;break}it=new Promise(CM.bind(it)),Xt.push(it)}}}if(0<Xt.length)return Z=Promise.race([Promise.all(Xt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(c,c),(at?Promise.allSettled([at.finished,Z]):Z).then(f,f);if(c(),at)return at.finished.then(f,f);f()},types:a});Q.__reactViewTransition=ct;var _t=[];return ct.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),at=0;at<Z.length;at++){var Nt=Z[at],Xt=Nt.effect,fe=Xt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){_t.push(Nt),Nt=Xt.getKeyframes();for(var K=fe=void 0,X=!0,it=0;it<Nt.length;it++){var gt=Nt[it],Vt=gt.width;if(fe===void 0)fe=Vt;else if(fe!==Vt){X=!1;break}if(Vt=gt.height,K===void 0)K=Vt;else if(K!==Vt){X=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}X&&fe!==void 0&&K!==void 0&&(Xt.setKeyframes(Nt),X=getComputedStyle(Xt.target,Xt.pseudoElement),X.width!==fe||X.height!==K)&&(X=Nt[0],X.width=fe,X.height=K,X=Nt[Nt.length-1],X.width=fe,X.height=K,Xt.setKeyframes(Nt))}}x()},function(Z){Q.__reactViewTransition===ct&&(Q.__reactViewTransition=null);try{if(typeof Z=="object"&&Z!==null)switch(Z.name){case"InvalidStateError":(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null)}Z!==null&&I(Z)}finally{r(),c(),x()}}),ct.finished.finally(function(){for(var Z=0;Z<_t.length;Z++)_t[Z].cancel();Q.__reactViewTransition===ct&&(Q.__reactViewTransition=null),A()}),ct}catch{return r(),c(),x(),null}}function Gs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Gs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Gs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},Gs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function B_(t){return{name:t,group:new Gs("group",t),imagePair:new Gs("image-pair",t),old:new Gs("old",t),new:new Gs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(F_(f,t,n,a)===-1){var x=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(I){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(c=x.removeEventListener.bind(x,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Ir(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),_(this._fragmentFiber.child,!1,DM,t,A,r)}this._eventListeners=f}};function DM(t,n,a,r){return S(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=F_(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Ir(c.optionsOrUseCapture),_(this._fragmentFiber.child,!1,NM,t,a,c),r.splice(n,1),f!==null&&f()}};function NM(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Ir(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function I_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function F_(t,n,a,r){if(t.length===0)return-1;r=I_(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&I_(f.optionsOrUseCapture)===r)return c}return-1}ui.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Ir(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Ir(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){_(this._fragmentFiber.child,!0,H_,t,void 0,void 0)};function H_(t,n){return t.tag===6?!1:(t=S(t),kM(t,n))}ui.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,ld,n,void 0,void 0);for(var a=n.length-1;0<=a&&!H_(n[a],t);a--);};function ld(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=S(t),t=ll(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,UM,t,void 0,void 0))};function UM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,LM,t,void 0,void 0)};function LM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,OM,t,void 0,void 0);for(var a=n=0;a<Li.length;a++){var r=Li[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Li[n++]=r}Li.length=n}};function OM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Li=[],cd=!1;function PM(t,n,a){Li.push({fragmentInstance:t,observer:n,instance:a}),cd||(cd=!0,jM(function(){cd=!1;var r=Li;Li=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,zM,t,void 0,void 0),t};function zM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,ld,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),A=c.compareDocumentPosition(t),I=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||I||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||BM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function BM(t,n,a,r,c){var f=Wt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=v(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=G(a,f,j),n===null?n=!1:(_(n,!0,L,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=G(r,f,j),n===null?n=!1:(_(n,!0,C,f,r),f=y,P=y=null,n=f!==null)),n):!1}function G_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,ld,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),G_(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=S(c),G_(c,a)):S(c).scrollIntoView(t),r+=a?-1:1}};function IM(t,n){return t=S(t),V_(t,n),!1}function V_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function k_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,A=0;A<Li.length;A++){var I=Li[A];(I.fragmentInstance!==n||I.observer!==f||I.instance!==t)&&(Li[x++]=I)}Li.length=x,f.observe(t)}),V_(t,n))}function FM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?PM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ud(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ud(a),xe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function HM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Xe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function GM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function j_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function fd(t){return t.data==="$?"||t.data==="$~"}function hd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function VM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var dd=null;function X_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Y_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function kM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function jM(t){U_(function(){U_(function(n){return t(n)})})}function q_(t,n,a){switch(n=ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function W_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Be(t,n,r,null,xM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ki&&(t.onclick=null),xe(t)}function pd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);xe(t)}var Ei=new Map,Z_=new Set;function cl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Sa=zt.d;zt.d={f:XM,r:YM,D:qM,C:WM,L:ZM,m:KM,X:JM,S:QM,M:$M};function XM(){var t=Sa.f(),n=Gc();return t||n}function YM(t){var n=Je(t);n!==null&&n.tag===5&&n.type==="form"?Q0(n):Sa.r(t)}var Fr=typeof document>"u"?null:document;function K_(t,n,a){var r=Fr;if(r&&typeof n=="string"&&n){var c=mi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Z_.has(c)||(Z_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Pn(n,"link",t),Ze(n),r.head.appendChild(n)))}}function qM(t){Sa.D(t),K_("dns-prefetch",t,null)}function WM(t,n){Sa.C(t,n),K_("preconnect",t,n)}function ZM(t,n,a){Sa.L(t,n,a);var r=Fr;if(r&&t&&n){var c='link[rel="preload"][as="'+mi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+mi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+mi(a.imageSizes)+'"]')):c+='[href="'+mi(t)+'"]';var f=c;switch(n){case"style":f=Hr(t);break;case"script":f=Gr(t)}if(!(Ei.has(f)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ei.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(ul(f))||n==="script"&&r.querySelector(fl(f))))){var x=r.createElement("link");Pn(x,"link",t),n==="style"&&(x[Ve]=!0,x.onload=x.onerror=function(){In(x)}),Ze(x),r.head.appendChild(x)}}}function KM(t,n){Sa.m(t,n);var a=Fr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+mi(r)+'"][href="'+mi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Gr(t)}if(!Ei.has(f)&&(t=O({rel:"modulepreload",href:t},n),Ei.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(f)))return}r=a.createElement("link"),Pn(r,"link",t),Ze(r),a.head.appendChild(r)}}}function QM(t,n,a){Sa.S(t,n,a);var r=Fr;if(r&&t){var c=En(r).hoistableStyles,f=Hr(t);n=n||"default";var x=c.get(f);if(!x){var A={loading:0,preload:null};if(x=r.querySelector(ul(f)))A.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ei.get(f))&&md(t,a);var I=x=r.createElement("link");Ze(I),Pn(I,"link",t),I._p=new Promise(function(Q,ct){I.onload=Q,I.onerror=ct}),I.addEventListener("load",function(){A.loading|=1}),I.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Wc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:A},c.set(f,x)}}}function JM(t,n){Sa.X(t,n);var a=Fr;if(a&&t){var r=En(a).hoistableScripts,c=Gr(t),f=r.get(c);f||(f=a.querySelector(fl(c)),f||(t=O({src:t,async:!0},n),(n=Ei.get(c))&&gd(t,n),f=a.createElement("script"),Ze(f),Pn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function $M(t,n){Sa.M(t,n);var a=Fr;if(a&&t){var r=En(a).hoistableScripts,c=Gr(t),f=r.get(c);f||(f=a.querySelector(fl(c)),f||(t=O({src:t,async:!0,type:"module"},n),(n=Ei.get(c))&&gd(t,n),f=a.createElement("script"),Ze(f),Pn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function Q_(t,n,a,r){var c=(c=z.current)?cl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Hr(a.href),n=En(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Hr(a.href);var f=En(c).hoistableStyles,x=f.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=c.querySelector(ul(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Ei.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ei.set(t,f)),t1(c,t,f,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Gr(a),n=En(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Hr(t){return'href="'+mi(t)+'"'}function ul(t){return'link[rel="stylesheet"]['+t+"]"}function J_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function t1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=In.bind(null,n),Pn(n,"link",a),Ze(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Gr(t){return'[src="'+mi(t)+'"]'}function fl(t){return"script[async]"+t}function $_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+mi(a.href)+'"]');if(r)return n.instance=r,Ze(r),r;var c=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ze(r),Pn(r,"style",c),Wc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Hr(a.href);var f=t.querySelector(ul(c));if(f)return n.state.loading|=4,n.instance=f,Ze(f),f;r=J_(a),(c=Ei.get(c))&&md(r,c),f=(t.ownerDocument||t).createElement("link"),Ze(f);var x=f;return x._p=new Promise(function(A,I){x.onload=A,x.onerror=I}),Pn(f,"link",r),n.state.loading|=4,Wc(f,a.precedence,t),n.instance=f;case"script":return f=Gr(a.src),(c=t.querySelector(fl(f)))?(n.instance=c,Ze(c),c):(r=a,(c=Ei.get(f))&&(r=O({},a),gd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ze(c),Pn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Wc(r,a.precedence,t));return n.instance}function Wc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,x=0;x<r.length;x++){var A=r[x];if(A.dataset.precedence===n)f=A;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function gd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Zc=null;function tv(t,n,a){if(Zc===null){var r=new Map,c=Zc=new Map;c.set(a,r)}else c=Zc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Xe]||f[Ct]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var A=r.get(x);A?A.push(f):r.set(x,[f])}}return r}function _d(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function e1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ev(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function nv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function iv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function av(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=iv(n),t.suspenseyImages.push(n)),t=a1.bind(t),n.decode().then(t,t))}function n1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Hr(r.href),f=n.querySelector(ul(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=hl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ze(f);return}f=n.ownerDocument||n,r=J_(r),(c=Ei.get(c))&&md(r,c),f=f.createElement("link"),Ze(f);var x=f;x._p=new Promise(function(A,I){x.onload=A,x.onerror=I}),Pn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=hl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Kc=0;function i1(t,n){return t.stylesheets&&t.count===0&&Jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Jc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Kc===0&&(Kc=62500*SM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Jc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Kc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function sv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Jc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function hl(){this.count--,sv(this)}function a1(){this.imgCount--,sv(this)}var Qc=null;function Jc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Qc=new Map,n.forEach(s1,t),Qc=null,hl.call(t))}function s1(t,n){if(!(n.state.loading&4)){var a=Qc.get(t);if(a)var r=a.get(null);else{a=new Map,Qc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,c),a.set(x,c),this.count++,r=hl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Vr={$$typeof:J,Provider:null,Consumer:null,_currentValue:ne,_currentValue2:ne,_threadCount:0};function r1(t,n,a,r,c,f,x,A,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ro(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ro(0),this.hiddenUpdates=Ro(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function rv(t,n,a,r,c,f,x,A,I,Q,ct,_t){return t=new r1(t,n,a,x,I,Q,ct,_t,A),n=1,f===!0&&(n|=24),f=Wn(3,null,null,n),t.current=f,f.stateNode=t,n=Uf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},zf(f),t}function ov(t){return t?(t=pr,t):pr}function lv(t,n,a,r,c,f){c=ov(c),r.context===null?r.context=c:r.pendingContext=c,r=ka(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ja(t,r,n),a!==null&&(Jn(a,t,n),ko(a,t,n))}function cv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function vd(t,n){cv(t,n),(t=t.alternate)&&cv(t,n)}function uv(t){if(t.tag===13||t.tag===31){var n=bs(t,67108864);n!==null&&Jn(n,t,67108864),vd(t,67108864)}}function fv(t){if(t.tag===13||t.tag===31){var n=ci();n=ft(n);var a=bs(t,n);a!==null&&Jn(a,t,n),vd(t,n)}}var kr=!0;function o1(t,n,a,r){var c=Rt.T;Rt.T=null;var f=zt.p;try{zt.p=2,xd(t,n,a,r)}finally{zt.p=f,Rt.T=c}}function l1(t,n,a,r){var c=Rt.T;Rt.T=null;var f=zt.p;try{zt.p=8,xd(t,n,a,r)}finally{zt.p=f,Rt.T=c}}function xd(t,n,a,r){if(kr){var c=yd(r);if(c===null)td(t,n,r,$c,a),dv(t,r);else if(u1(c,t,n,a,r))r.stopPropagation();else if(dv(t,r),n&4&&-1<c1.indexOf(t)){for(;c!==null;){var f=Je(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Vi(f.pendingLanes);if(x!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var I=1<<31-Bn(x);A.entanglements[1]|=I,x&=~I}$i(f),(Le&6)===0&&(Ic=W()+500,sl(0))}}break;case 31:case 13:A=bs(f,2),A!==null&&Jn(A,f,2),Gc(),vd(f,2)}if(f=yd(r),f===null&&td(t,n,r,$c,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else td(t,n,r,null,a)}}function yd(t){return t=sf(t),Sd(t)}var $c=null;function Sd(t){if($c=null,t=Wt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return $c=t,null}function hv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(It()){case mt:return 2;case yt:return 8;case Ft:case Gt:return 32;case le:return 268435456;default:return 32}default:return 32}}var Md=!1,ns=null,is=null,as=null,dl=new Map,pl=new Map,ss=[],c1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function dv(t,n){switch(t){case"focusin":case"focusout":ns=null;break;case"dragenter":case"dragleave":is=null;break;case"mouseover":case"mouseout":as=null;break;case"pointerover":case"pointerout":dl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(n.pointerId)}}function ml(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=Je(n),n!==null&&uv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function u1(t,n,a,r,c){switch(n){case"focusin":return ns=ml(ns,t,n,a,r,c),!0;case"dragenter":return is=ml(is,t,n,a,r,c),!0;case"mouseover":return as=ml(as,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return dl.set(f,ml(dl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,pl.set(f,ml(pl.get(f)||null,t,n,a,r,c)),!0}return!1}function pv(t){var n=Wt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,bt(t.priority,function(){fv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,bt(t.priority,function(){fv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=yd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);af=r,a.target.dispatchEvent(r),af=null}else return n=Je(a),n!==null&&uv(n),t.blockedOn=a,!1;n.shift()}return!0}function mv(t,n,a){tu(t)&&a.delete(n)}function f1(){Md=!1,ns!==null&&tu(ns)&&(ns=null),is!==null&&tu(is)&&(is=null),as!==null&&tu(as)&&(as=null),dl.forEach(mv),pl.forEach(mv)}function eu(t,n){t.blockedOn===n&&(t.blockedOn=null,Md||(Md=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,f1)))}var nu=null;function gv(t){nu!==t&&(nu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){nu===t&&(nu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Sd(r||a)===null)continue;break}var f=Je(a);f!==null&&(t.splice(n,3),n-=3,ih(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function jr(t){function n(I){return eu(I,t)}ns!==null&&eu(ns,t),is!==null&&eu(is,t),as!==null&&eu(as,t),dl.forEach(n),pl.forEach(n);for(var a=0;a<ss.length;a++){var r=ss[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ss.length&&(a=ss[0],a.blockedOn===null);)pv(a),a.blockedOn===null&&ss.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],x=c[Ut]||null;if(typeof f=="function")x||gv(a);else if(x){var A=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[Ut]||null)A=x.formAction;else if(Sd(c)!==null)continue}else A=x.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),gv(a)}}}function _v(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Ed(t){this._internalRoot=t}iu.prototype.render=Ed.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ci();lv(a,r,t,n,null,null)},iu.prototype.unmount=Ed.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;lv(t.current,2,null,t,null,null),Gc(),n[te]=null}};function iu(t){this._internalRoot=t}iu.prototype.unstable_scheduleHydration=function(t){if(t){var n=tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ss.length&&n!==0&&n<ss[a].priority;a++);ss.splice(a,0,t),a===0&&pv(t)}};var vv=e.version;if(vv!=="19.3.1")throw Error(s(527,vv,"19.3.1"));zt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?m(t):null,t=t===null?null:t.stateNode,t};var h1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var au=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!au.isDisabled&&au.supportsFiber)try{Re=au.inject(h1),We=au}catch{}}return _l.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=og,f=lg,x=cg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=rv(t,1,!1,null,null,a,r,null,c,f,x,_v),t[te]=n.current,$h(t),new Ed(n)},_l.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=og,x=lg,A=cg,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=rv(t,1,!0,n,a??null,r,c,I,f,x,A,_v),n.context=ov(null),a=n.current,r=ci(),r=ft(r),c=ka(r),c.callback=null,ja(a,c,r),a=r,n.current.lanes=a,Ss(n,a),$i(n),t[te]=n.current,$h(t),new iu(n)},_l.version="19.3.1",_l}var Cv;function T1(){if(Cv)return Ad.exports;Cv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ad.exports=b1(),Ad.exports}var A1=T1();const R1=Vx(A1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),kx=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var w1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=ee.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:h,...d},p)=>ee.createElement("svg",{ref:p,...w1,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:kx("lucide",l),...d},[...h.map(([g,m])=>ee.createElement(g,m)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=(o,e)=>{const i=ee.forwardRef(({className:s,...l},u)=>ee.createElement(D1,{ref:u,iconNode:e,className:kx(`lucide-${C1(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["path",{d:"m16 3 4 4-4 4",key:"1x1c3m"}],["path",{d:"M20 7H4",key:"zbl0bi"}],["path",{d:"m8 21-4-4 4-4",key:"h9nckh"}],["path",{d:"M4 17h16",key:"g4d7ey"}]],U1=Ke("ArrowRightLeft",N1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],O1=Ke("BookOpen",L1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],z1=Ke("Boxes",P1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7.5 3v18",key:"w0wo6v"}],["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M16.5 3v18",key:"10tjh1"}]],I1=Ke("Columns4",B1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],H1=Ke("Compass",F1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]],V1=Ke("Dices",G1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],j1=Ke("Download",k1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X1=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Y1=Ke("ExternalLink",X1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q1=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],W1=Ke("EyeOff",q1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],K1=Ke("Eye",Z1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],J1=Ke("Grid3x3",Q1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],tE=Ke("Layers",$1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],nE=Ke("LayoutGrid",eE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]],aE=Ke("Palette",iE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],rE=Ke("Play",sE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],lE=Ke("RefreshCw",oE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],jx=Ke("RotateCcw",cE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],fE=Ke("Search",uE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],dE=Ke("SlidersVertical",hE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],mE=Ke("Sparkles",pE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",key:"gugj83"}]],_E=Ke("Table2",gE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],xE=Ke("Target",vE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],SE=Ke("X",yE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],EE=Ke("ZoomIn",ME);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bE=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],TE=Ke("ZoomOut",bE),Rl=new Set;let lp=!1;function Iu(o,e,i=2){const s=e&&e.length,l=s?e[0]*i:o.length;Rl.size&&Rl.clear();let u=Xx(o,0,l,i,!0);const h=[];if(!u||u.next===u.prev)return h;let d=0,p=0,g=0;if(s&&(u=DE(o,e,u,i)),o.length>80*i){d=o[0],p=o[1];let m=d,_=p;for(let v=i;v<l;v+=i){const M=o[v],E=o[v+1];M<d&&(d=M),E<p&&(p=E),M>m&&(m=M),E>_&&(_=E)}g=Math.max(m-d,_-p),g=g!==0?32767/g:0}return cp(u,h,d,p,g),h}function Xx(o,e,i,s,l){let u=null;if(l===kE(o,e,i,s)>0)for(let h=e;h<i;h+=s)u=Nv(h/s|0,o[h],o[h+1],u);else for(let h=i-s;h>=e;h-=s)u=Nv(h/s|0,o[h],o[h+1],u);return u&&Cl(u,u.next)&&(Dl(u),u=u.next),u}function tr(o,e=o){const i=e===o;let s=o,l;do l=!1,s!==s.next&&(Rl.size===0||!Rl.has(s))&&(Cl(s,s.next)||mn(s.prev,s,s.next)===0)?((i||s===e)&&(e=s.prev),lp=!0,Dl(s),s=s.prev,l=!0):(i||s!==e)&&(s=s.next,l=!i);while(l||s!==e);return e}function cp(o,e,i,s,l){l&&BE(o,i,s,l);let u=o,h=!1;for(;o.prev!==o.next;){const d=o.prev,p=o.next;if(mn(d,o,p)<0&&(l?RE(o,i,s,l):AE(o))){e.push(d.i,o.i,p.i),Dl(o),o=p,u=p;continue}if(o=p,o===u){if(lp=!1,o=tr(o),lp){u=o;continue}if(!h){o=CE(o,e),u=o,h=!0;continue}wE(o,e,i,s,l);break}}}function AE(o){const e=o.prev,i=o,s=o.next,l=e.x,u=i.x,h=s.x,d=e.y,p=i.y,g=s.y,m=Math.min(l,u,h),_=Math.min(d,p,g),v=Math.max(l,u,h),M=Math.max(d,p,g);let E=s.next;for(;E!==e;){if(E.x>=m&&E.x<=v&&E.y>=_&&E.y<=M&&!(l===E.x&&d===E.y)&&Hu(l,d,u,p,h,g,E.x,E.y)&&mn(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function RE(o,e,i,s){const l=o.prev,u=o,h=o.next,d=l.x,p=u.x,g=h.x,m=l.y,_=u.y,v=h.y,M=Math.min(d,p,g),E=Math.min(m,_,v),T=Math.max(d,p,g),S=Math.max(m,_,v),y=dp(M,E,e,i,s),P=dp(T,S,e,i,s);let L=o.prevZ;for(;L&&L.z>=y;){if(L.x>=M&&L.x<=T&&L.y>=E&&L.y<=S&&L!==h&&!(d===L.x&&m===L.y)&&Hu(d,m,p,_,g,v,L.x,L.y)&&mn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}let C=o.nextZ;for(;C&&C.z<=P;){if(C.x>=M&&C.x<=T&&C.y>=E&&C.y<=S&&C!==h&&!(d===C.x&&m===C.y)&&Hu(d,m,p,_,g,v,C.x,C.y)&&mn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function CE(o,e){let i=o,s=!1;do{const l=i.prev,u=i.next.next;Wx(l,i,i.next,u,!1)&&wl(l,u)&&wl(u,l)&&(e.push(l.i,i.i,u.i),Dl(i),Dl(i.next),i=o=u,s=!0),i=i.next}while(i!==o);return s?tr(i):i}function wE(o,e,i,s,l){let u=o;do{let h=u.next.next;for(;h!==u.prev;){if(u.i!==h.i&&HE(u,h)){let d=Zx(u,h);u=tr(u,u.next),d=tr(d,d.next),cp(u,e,i,s,l),cp(d,e,i,s,l);return}h=h.next}u=u.next}while(u!==o)}let up=!1;function DE(o,e,i,s){const l=[];for(let u=0,h=e.length;u<h;u++){const d=e[u]*s,p=u<h-1?e[u+1]*s:o.length,g=Xx(o,d,p,s,!1);g===g.next&&Rl.add(g),l.push(FE(g))}l.sort(NE),LE(o.length/s,e.length),qx(i,i),up=!0;for(let u=0;u<l.length;u++)i=UE(l[u],i);return up=!1,tr(i)}function NE(o,e){return o.x-e.x||o.y-e.y||(o.next.y-o.y)/(o.next.x-o.x)-(e.next.y-e.y)/(e.next.x-e.x)}function UE(o,e){const i=PE(o,e);if(!i)return e;const s=Zx(i,o),l=s.next;return qx(i,l.next),tr(s,s.next),tr(i,i.next)}const Yx=16;let rn=new Float64Array(0),Fu=0;const fp=[],hp=[];function LE(o,e){const i=Math.ceil((o+2*e)/Yx)+e+2;rn.length<i*4&&(rn=new Float64Array(i*4)),Fu=0}function qx(o,e){let i=o;do{const s=Fu++;fp[s]=i;let l=i.x,u=i.y,h=i.x,d=i.y,p=0;do{const m=i.next;i.z=s,m.x<l&&(l=m.x),m.x>h&&(h=m.x),m.y<u&&(u=m.y),m.y>d&&(d=m.y),i=m}while(++p<Yx&&i!==e);hp[s]=i;const g=s*4;rn[g]=l,rn[g+1]=u,rn[g+2]=h,rn[g+3]=d}while(i!==e)}function OE(o,e){const i=o.z*4;e.x<rn[i]&&(rn[i]=e.x),e.y<rn[i+1]&&(rn[i+1]=e.y),e.x>rn[i+2]&&(rn[i+2]=e.x),e.y>rn[i+3]&&(rn[i+3]=e.y)}function wv(o){let e=hp[o];for(;e.prev.next!==e;)e=e.next;return hp[o]=e,e}function Dv(o){let e=fp[o];for(;e.prev.next!==e;)e=e.next;return fp[o]=e,e}function PE(o,e){let i=e;const s=o.x,l=o.y;let u=-1/0,h;if(Cl(o,i))return i;for(let v=0,M=0;v<Fu;v++,M+=4){if(l<rn[M+1]||l>rn[M+3]||rn[M]>s||rn[M+2]<=u)continue;const E=wv(v);i=Dv(v);do{if(i.prev.next===i){if(Cl(o,i.next))return i.next;if(l<=i.y&&l>=i.next.y&&i.next.y!==i.y){const T=i.x+(l-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(T<=s&&T>u&&(u=T,h=i.x<i.next.x?i:i.next,T===s))return h}}i=i.next}while(i!==E)}if(!h)return null;const d=h.x,p=h.y,g=Math.min(l,p),m=Math.max(l,p);let _=1/0;for(let v=0,M=0;v<Fu;v++,M+=4){if(rn[M+2]<d||rn[M]>s||rn[M+3]<g||rn[M+1]>m)continue;const E=wv(v);i=Dv(v);do{if(i.prev.next===i&&s>=i.x&&i.x>=d&&s!==i.x&&Hu(l<p?s:u,l,d,p,l<p?u:s,l,i.x,i.y)){const T=Math.abs(l-i.y)/(s-i.x);(wl(i,o)||i.y===l&&i.next.y===l&&i.next.x>s)&&(T<_||T===_&&(i.x>h.x||i.x===h.x&&zE(h,i)))&&(h=i,_=T)}i=i.next}while(i!==E)}return h}function zE(o,e){return mn(o.prev,o,e.prev)<0&&mn(e.next,o,o.next)<0}const di=[];let so=[],Vs=new Uint32Array(0),vl=new Uint32Array(0);const xl=new Uint32Array(256);function BE(o,e,i,s){let l=o,u=0;do l.z=dp(l.x,l.y,e,i,s),di[u++]=l,l=l.next;while(l!==o);IE(u);let h=null;for(let d=0;d<u;d++){const p=di[d];p.prevZ=h,h&&(h.nextZ=p),h=p}h.nextZ=null,di.fill(null,0,u),so.fill(null,0,u)}function IE(o){if(o<=32){for(let e=1;e<o;e++){const i=di[e],s=i.z;let l=e-1;for(;l>=0&&di[l].z>s;)di[l+1]=di[l],l--;di[l+1]=i}return}Vs.length<o&&(Vs=new Uint32Array(o),vl=new Uint32Array(o),so=new Array(o));for(let e=0;e<o;e++)Vs[e]=di[e].z;su(o,di,Vs,so,vl,0),su(o,so,vl,di,Vs,8),su(o,di,Vs,so,vl,16),su(o,so,vl,di,Vs,24)}function su(o,e,i,s,l,u){xl.fill(0);for(let d=0;d<o;d++)xl[i[d]>>>u&255]++;let h=0;for(let d=0;d<256;d++){const p=xl[d];xl[d]=h,h+=p}for(let d=0;d<o;d++){const p=i[d],g=xl[p>>>u&255]++;s[g]=e[d],l[g]=p}}function dp(o,e,i,s,l){return o=(o-i)*l|0,e=(e-s)*l|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function FE(o){let e=o,i=o;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==o);return i}function Hu(o,e,i,s,l,u,h,d){return(l-h)*(e-d)>=(o-h)*(u-d)&&(o-h)*(s-d)>=(i-h)*(e-d)&&(i-h)*(u-d)>=(l-h)*(s-d)}function HE(o,e){const i=Cl(o,e)&&mn(o.prev,o,o.next)>0&&mn(e.prev,e,e.next)>0;return o.next.i!==e.i&&(i||wl(o,e)&&wl(e,o)&&(mn(o.prev,o,e.prev)!==0||mn(o,e.prev,e)!==0))&&!GE(o,e)&&(i||VE(o,e))}function mn(o,e,i){return(e.y-o.y)*(i.x-e.x)-(e.x-o.x)*(i.y-e.y)}function Cl(o,e){return o.x===e.x&&o.y===e.y}function Wx(o,e,i,s,l=!0){const u=mn(o,e,i),h=mn(o,e,s),d=mn(i,s,o),p=mn(i,s,e);return(u>0&&h<0||u<0&&h>0)&&(d>0&&p<0||d<0&&p>0)?!0:l?!!(u===0&&ru(o,i,e)||h===0&&ru(o,s,e)||d===0&&ru(i,o,s)||p===0&&ru(i,e,s)):!1}function ru(o,e,i){return e.x<=Math.max(o.x,i.x)&&e.x>=Math.min(o.x,i.x)&&e.y<=Math.max(o.y,i.y)&&e.y>=Math.min(o.y,i.y)}function GE(o,e){const i=Math.min(o.x,e.x),s=Math.max(o.x,e.x),l=Math.min(o.y,e.y),u=Math.max(o.y,e.y);let h=o;do{const d=h.next;if(h.x>s&&d.x>s||h.x<i&&d.x<i||h.y>u&&d.y>u||h.y<l&&d.y<l){h=d;continue}if(h.i!==o.i&&d.i!==o.i&&h.i!==e.i&&d.i!==e.i&&Wx(h,d,o,e))return!0;h=d}while(h!==o);return!1}function wl(o,e){return mn(o.prev,o,o.next)<0?mn(o,e,o.next)>=0&&mn(o,o.prev,e)>=0:mn(o,e,o.prev)<0||mn(o,o.next,e)<0}function VE(o,e){let i=o,s=!1;const l=(o.x+e.x)/2,u=(o.y+e.y)/2;do{const h=i.next;i.y>u!=h.y>u&&l<(h.x-i.x)*(u-i.y)/(h.y-i.y)+i.x&&(s=!s),i=h}while(i!==o);return s}function Zx(o,e){const i=pp(o.i,o.x,o.y),s=pp(e.i,e.x,e.y),l=o.next,u=e.prev;return o.next=e,e.prev=o,i.next=l,l.prev=i,s.next=i,i.prev=s,u.next=s,s.prev=u,s}function Nv(o,e,i,s){const l=pp(o,e,i);return s?(l.next=s.next,l.prev=s,s.next.prev=l,s.next=l):(l.prev=l,l.next=l),l}function Dl(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ),up&&OE(o.prev,o.next)}function pp(o,e,i){return{i:o,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function kE(o,e,i,s){let l=0;for(let u=e,h=i-s;u<i;u+=s)l+=(o[h]-o[u])*(o[u+1]+o[h+1]),h=u;return l}const jE=150;class XE{constructor(){Ma(this,"cache",new Map);Ma(this,"shardPromises",new Map);Ma(this,"listeners",new Set)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(const e of this.listeners)e()}get(e){return this.cache.get(e)}async loadPreviewBundle(e="./data/som_previews.bin"){const i=await fetch(e);if(!i.ok)throw new Error(`Failed to fetch ${e}: ${i.status}`);const s=await i.arrayBuffer();this.decodePackBuffer(s),this.notify()}async ensureBlocks(e){const i=new Set;for(const s of e)s>=0&&!this.cache.has(s)&&i.add(Math.floor(s/jE));i.size!==0&&(await Promise.all(Array.from(i).map(s=>this.loadShard(s))),this.notify())}loadShard(e){const i=this.shardPromises.get(e);if(i)return i;const l=`./data/blocks/shard_${String(e).padStart(3,"0")}.bin`,u=fetch(l).then(h=>{if(!h.ok)throw new Error(`Failed to load shard ${l}`);return h.arrayBuffer()}).then(h=>{this.decodePackBuffer(h)});return this.shardPromises.set(e,u),u}decodePackBuffer(e){const i=new DataView(e),s=String.fromCharCode(i.getUint8(0))+String.fromCharCode(i.getUint8(1))+String.fromCharCode(i.getUint8(2))+String.fromCharCode(i.getUint8(3));if(s!=="BLK1")throw new Error(`Invalid block pack header: ${s}`);const l=i.getUint32(4,!0);let u=8;for(let h=0;h<l;h++){const d=i.getUint16(u,!0),p=i.getUint32(u+4,!0);u+=12,this.cache.has(d)||this.cache.set(d,this.decodeSingleBlock(i,p))}}decodeSingleBlock(e,i){const s=e.getUint16(i,!0),l=e.getUint16(i+2,!0),u=e.getFloat32(i+4,!0),h=e.getFloat32(i+8,!0),d=e.getFloat32(i+12,!0);let p=i+16,g=100;const m=e.getUint16(p,!0);p+=2;const _=[];for(let T=0;T<m;T++){const S=e.getUint16(p,!0);p+=2;const y=new Array(S);for(let P=0;P<S;P++){const L=e.getInt16(p,!0)*d,C=e.getInt16(p+2,!0)*d;p+=4,y[P]=[L,C];const j=L*L+C*C;j>g&&(g=j)}_.push(y)}const v=e.getUint16(p,!0);p+=2;const M=new Array(v);let E=0;for(let T=0;T<v;T++){const S=e.getFloat32(p,!0),y=e.getUint8(p+4);p+=5,S>E&&(E=S);const P=new Array(y);for(let L=0;L<y;L++){const C=e.getUint16(p,!0);p+=2;const j=new Array(C);for(let G=0;G<C;G++){const O=e.getInt16(p,!0)*d,B=e.getInt16(p+2,!0)*d;p+=4,j[G]=[O,B];const N=O*O+B*B;N>g&&(g=N)}P[L]=j}M[T]={height:S,rings:P}}return{sampleIndex:s,aoiId:l,lon:u,lat:h,aoiRings:_,buildings:M,radiusMeters:Math.sqrt(g),maxHeightMeters:E}}}const Ri=new XE;function YE(o){const e=[`# NYC 3D City Block - Sample #${o.sampleIndex} (AOI ID: ${o.aoiId})`,`# Center (Lon, Lat): ${o.lon.toFixed(6)}, ${o.lat.toFixed(6)}`,"# Units: meters (local Cartesian tangent plane)","# Reference: Cai et al. (2025), Sustainable Cities and Society 129, 106441",""];let i=1;e.push(`o Block_Footprint_AOI_${o.aoiId}`);for(const s of o.aoiRings){if(s.length<3)continue;const l=[];for(const[h,d]of s)l.push(h,d),e.push(`v ${h.toFixed(3)} ${d.toFixed(3)} 0.000`);const u=Iu(l);for(let h=0;h<u.length;h+=3){const d=i+u[h],p=i+u[h+1],g=i+u[h+2];e.push(`f ${d} ${p} ${g}`)}i+=s.length}e.push(""),e.push(`o Buildings_AOI_${o.aoiId}`);for(let s=0;s<o.buildings.length;s++){const l=o.buildings[s],u=l.height,h=[],d=[],p=[];for(let v=0;v<l.rings.length;v++){const M=l.rings[v];v>0&&d.push(p.length);for(const E of M)h.push(E[0],E[1]),p.push(E)}if(p.length<3)continue;const g=p.length;for(const[v,M]of p)e.push(`v ${v.toFixed(3)} ${M.toFixed(3)} 0.000`);for(const[v,M]of p)e.push(`v ${v.toFixed(3)} ${M.toFixed(3)} ${u.toFixed(3)}`);const m=Iu(h,d.length>0?d:void 0,2);for(let v=0;v<m.length;v+=3){const M=m[v],E=m[v+1],T=m[v+2];e.push(`f ${i+g+M} ${i+g+E} ${i+g+T}`),e.push(`f ${i+M} ${i+T} ${i+E}`)}let _=0;for(const v of l.rings){const M=v.length;for(let E=0;E<M;E++){const T=_+E,S=_+(E+1)%M,y=i+T,P=i+S,L=i+g+S,C=i+g+T;e.push(`f ${y} ${P} ${L} ${C}`)}_+=M}i+=2*g}return e.join(`
`)}function qE(o){const e=YE(o),i=new Blob([e],{type:"text/plain;charset=utf-8"}),s=URL.createObjectURL(i),l=document.createElement("a");l.href=s,l.download=`NYC_3D_Block_${o.aoiId}.obj`,document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(s)}const Uv=["AllBlockMetric","OneBMC","Spacemate","BlockShape"];class WE{constructor(e,i,s){Ma(this,"meta");Ma(this,"metrics15d");Ma(this,"locations");Ma(this,"numBlocks");Ma(this,"caches");this.meta=e,this.metrics15d=i,this.locations=s,this.numBlocks=e.numBlocks,this.caches={AllBlockMetric:this.buildSetCache(e.somModels.AllBlockMetric),OneBMC:this.buildSetCache(e.somModels.OneBMC),Spacemate:this.buildSetCache(e.somModels.Spacemate),BlockShape:this.buildSetCache(e.somModels.BlockShape)}}getBlockMetrics(e){const i=e*15,s=new Array(15);for(let l=0;l<15;l++)s[l]=this.metrics15d[i+l];return s}getBlockBmu(e,i){return this.caches[i].bmus[e]}getAllBmus(e){return this.caches[e].bmus}getBlockSomEncoding(e,i){return this.caches[i].somEncodings.subarray(e*100,e*100+100)}buildSetCache(e){const i=this.numBlocks,s=e.featureIndices,l=s.length,u=e.means,h=e.stds,d=e.weights,p=new Float32Array(i*l),g=new Float32Array(i*100),m=new Uint8Array(i),_=new Float64Array(l);for(let v=0;v<i;v++){const M=v*15;let E=0;for(let C=0;C<l;C++){const G=(this.metrics15d[M+s[C]]-u[C])/(h[C]||1);_[C]=G,E+=G*G}const T=E>0?1/Math.sqrt(E):1,S=v*l;for(let C=0;C<l;C++){const j=_[C]*T;_[C]=j,p[S+C]=j}const y=v*100;let P=0,L=1/0;for(let C=0;C<100;C++){const j=d[C];let G=0;for(let B=0;B<l;B++){const N=_[B]-j[B];G+=N*N}const O=Math.sqrt(G);g[y+C]=O,O<L&&(L=O,P=C)}m[v]=P}return{dim:l,normFeatures:p,somEncodings:g,bmus:m}}encodeMetricsVector(e,i){const s=this.meta.somModels[i],l=s.featureIndices,u=l.length,h=new Array(u);let d=0;for(let v=0;v<u;v++){const M=(e[l[v]]-s.means[v])/(s.stds[v]||1);h[v]=M,d+=M*M}const p=d>0?1/Math.sqrt(d):1,g=h.map(v=>v*p),m=new Float32Array(100),_=new Array(100);for(let v=0;v<100;v++){const M=s.weights[v];let E=0;for(let S=0;S<u;S++){const y=g[S]-M[S];E+=y*y}const T=Math.sqrt(E);m[v]=T,_[v]={neuron:v,dist:T}}return _.sort((v,M)=>v.dist-M.dist),{normalizedVector:g,somEncoding:m,bmu:_[0].neuron,topNeurons:_.slice(0,5)}}retrieveBySample(e,i,s="somEncoding",l=8){const u=this.getBlockMetrics(e);return this.retrieveInternal(u,i,s,l,e)}retrieveByCustomMetrics(e,i,s="somEncoding",l=8){return this.retrieveInternal(e,i,s,l,-1)}retrieveInternal(e,i,s,l,u){const h=this.encodeMetricsVector(e,i),d=this.caches[i],p=this.numBlocks,g=d.dim,m=[];if(s==="somEncoding"){const M=h.somEncoding,E=d.somEncodings;for(let T=0;T<p;T++){if(T===u)continue;const S=T*100;let y=0;for(let P=0;P<100;P++){const L=E[S+P]-M[P];y+=L*L}m.push({idx:T,dist:Math.sqrt(y)})}}else if(s==="directFeature"){const M=h.normalizedVector,E=d.normFeatures;for(let T=0;T<p;T++){if(T===u)continue;const S=T*g;let y=0;for(let P=0;P<g;P++){const L=E[S+P]-M[P];y+=L*L}m.push({idx:T,dist:Math.sqrt(y)})}}else{const M=h.bmu,E=h.normalizedVector,T=d.normFeatures,S=d.bmus;for(let y=0;y<p;y++){if(y===u||S[y]!==M)continue;const P=y*g;let L=0;for(let C=0;C<g;C++){const j=T[P+C]-E[C];L+=j*j}m.push({idx:y,dist:Math.sqrt(L)})}}m.sort((M,E)=>M.dist-E.dist);const v=m.slice(0,l).map((M,E)=>({rank:E+1,sampleIndex:M.idx,aoiId:this.meta.aoiIds[M.idx],distance:M.dist,bmu:d.bmus[M.idx],somEncoding:d.somEncodings.subarray(M.idx*100,M.idx*100+100)}));return{metricSetId:i,method:s,normalizedVector:h.normalizedVector,somEncoding:h.somEncoding,bmu:h.bmu,topNeurons:h.topNeurons,items:v}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const im="173",uo={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ZE=0,Lv=1,KE=2,Kx=1,Qx=2,Ca=3,_s=0,ei=1,Bi=2,ms=0,fo=1,Ov=2,Pv=3,zv=4,QE=5,Ks=100,JE=101,$E=102,tb=103,eb=104,nb=200,ib=201,ab=202,sb=203,mp=204,gp=205,rb=206,ob=207,lb=208,cb=209,ub=210,fb=211,hb=212,db=213,pb=214,_p=0,vp=1,xp=2,go=3,yp=4,Sp=5,Mp=6,Ep=7,Jx=0,mb=1,gb=2,gs=0,_b=1,vb=2,xb=3,yb=4,Sb=5,Mb=6,Eb=7,$x=300,_o=301,vo=302,bp=303,Tp=304,qu=306,Ap=1e3,Js=1001,Rp=1002,Gi=1003,bb=1004,ou=1005,ea=1006,Dd=1007,$s=1008,Ua=1009,ty=1010,ey=1011,Nl=1012,am=1013,er=1014,wa=1015,Ul=1016,sm=1017,rm=1018,xo=1020,ny=35902,iy=1021,ay=1022,Fi=1023,sy=1024,ry=1025,ho=1026,yo=1027,oy=1028,om=1029,ly=1030,lm=1031,cm=1033,Nu=33776,Uu=33777,Lu=33778,Ou=33779,Cp=35840,wp=35841,Dp=35842,Np=35843,Up=36196,Lp=37492,Op=37496,Pp=37808,zp=37809,Bp=37810,Ip=37811,Fp=37812,Hp=37813,Gp=37814,Vp=37815,kp=37816,jp=37817,Xp=37818,Yp=37819,qp=37820,Wp=37821,Pu=36492,Zp=36494,Kp=36495,cy=36283,Qp=36284,Jp=36285,$p=36286,Tb=3200,Ab=3201,uy=0,Rb=1,ps="",Ti="srgb",So="srgb-linear",Gu="linear",He="srgb",Xr=7680,Bv=519,Cb=512,wb=513,Db=514,fy=515,Nb=516,Ub=517,Lb=518,Ob=519,Iv=35044,Fv="300 es",Da=2e3,Vu=2001;class ar{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zu=Math.PI/180,tm=180/Math.PI;function Ll(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Hn[o&255]+Hn[o>>8&255]+Hn[o>>16&255]+Hn[o>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]).toLowerCase()}function Me(o,e,i){return Math.max(e,Math.min(i,o))}function Pb(o,e){return(o%e+e)%e}function Nd(o,e,i){return(1-i)*o+i*e}function yl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function $n(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const zb={DEG2RAD:zu};class de{constructor(e=0,i=0){de.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Me(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(e,i,s,l,u,h,d,p,g){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,g)}set(e,i,s,l,u,h,d,p,g){const m=this.elements;return m[0]=e,m[1]=l,m[2]=d,m[3]=i,m[4]=u,m[5]=p,m[6]=s,m[7]=h,m[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],g=s[1],m=s[4],_=s[7],v=s[2],M=s[5],E=s[8],T=l[0],S=l[3],y=l[6],P=l[1],L=l[4],C=l[7],j=l[2],G=l[5],O=l[8];return u[0]=h*T+d*P+p*j,u[3]=h*S+d*L+p*G,u[6]=h*y+d*C+p*O,u[1]=g*T+m*P+_*j,u[4]=g*S+m*L+_*G,u[7]=g*y+m*C+_*O,u[2]=v*T+M*P+E*j,u[5]=v*S+M*L+E*G,u[8]=v*y+M*C+E*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8];return i*h*m-i*d*g-s*u*m+s*d*p+l*u*g-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8],_=m*h-d*g,v=d*p-m*u,M=g*u-h*p,E=i*_+s*v+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(l*g-m*s)*T,e[2]=(d*s-l*h)*T,e[3]=v*T,e[4]=(m*i-l*p)*T,e[5]=(l*u-d*i)*T,e[6]=M*T,e[7]=(s*p-g*i)*T,e[8]=(h*i-s*u)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const p=Math.cos(u),g=Math.sin(u);return this.set(s*p,s*g,-s*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Ud.makeScale(e,i)),this}rotate(e){return this.premultiply(Ud.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ud.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ud=new he;function hy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function ku(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Bb(){const o=ku("canvas");return o.style.display="block",o}const Hv={};function ro(o){o in Hv||(Hv[o]=!0,console.warn(o))}function Ib(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function Fb(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hb(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Gv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gb(){const o={enabled:!0,workingColorSpace:So,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===He&&(l.r=Na(l.r),l.g=Na(l.g),l.b=Na(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(l.r=po(l.r),l.g=po(l.g),l.b=po(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ps?Gu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[So]:{primaries:e,whitePoint:s,transfer:Gu,toXYZ:Gv,fromXYZ:Vv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:e,whitePoint:s,transfer:He,toXYZ:Gv,fromXYZ:Vv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),o}const Ue=Gb();function Na(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function po(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Yr;class Vb{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yr===void 0&&(Yr=ku("canvas")),Yr.width=e.width,Yr.height=e.height;const s=Yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yr}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=ku("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Na(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Na(i[s]/255)*255):i[s]=Na(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kb=0;class dy{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=Ll(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Ld(l[h].image)):u.push(Ld(l[h]))}else u=Ld(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Ld(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Vb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jb=0;class ni extends ar{constructor(e=ni.DEFAULT_IMAGE,i=ni.DEFAULT_MAPPING,s=Js,l=Js,u=ea,h=$s,d=Fi,p=Ua,g=ni.DEFAULT_ANISOTROPY,m=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=Ll(),this.name="",this.source=new dy(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ap:e.x=e.x-Math.floor(e.x);break;case Js:e.x=e.x<0?0:1;break;case Rp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ap:e.y=e.y-Math.floor(e.y);break;case Js:e.y=e.y<0?0:1;break;case Rp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=$x;ni.DEFAULT_ANISOTROPY=1;class on{constructor(e=0,i=0,s=0,l=1){on.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,g=p[0],m=p[4],_=p[8],v=p[1],M=p[5],E=p[9],T=p[2],S=p[6],y=p[10];if(Math.abs(m-v)<.01&&Math.abs(_-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(m+v)<.1&&Math.abs(_+T)<.1&&Math.abs(E+S)<.1&&Math.abs(g+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(g+1)/2,C=(M+1)/2,j=(y+1)/2,G=(m+v)/4,O=(_+T)/4,B=(E+S)/4;return L>C&&L>j?L<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(L),l=G/s,u=O/s):C>j?C<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),s=G/l,u=B/l):j<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(j),s=O/u,l=B/u),this.set(s,l,u,i),this}let P=Math.sqrt((S-E)*(S-E)+(_-T)*(_-T)+(v-m)*(v-m));return Math.abs(P)<.001&&(P=1),this.x=(S-E)/P,this.y=(_-T)/P,this.z=(v-m)/P,this.w=Math.acos((g+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this.z=Me(this.z,e.z,i.z),this.w=Me(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this.z=Me(this.z,e,i),this.w=Me(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xb extends ar{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new on(0,0,e,i),this.scissorTest=!1,this.viewport=new on(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ea,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new ni(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new dy(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends Xb{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class py extends ni{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Gi,this.minFilter=Gi,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yb extends ni{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Gi,this.minFilter=Gi,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ir{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let p=s[l+0],g=s[l+1],m=s[l+2],_=s[l+3];const v=u[h+0],M=u[h+1],E=u[h+2],T=u[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=m,e[i+3]=_;return}if(d===1){e[i+0]=v,e[i+1]=M,e[i+2]=E,e[i+3]=T;return}if(_!==T||p!==v||g!==M||m!==E){let S=1-d;const y=p*v+g*M+m*E+_*T,P=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const j=Math.sqrt(L),G=Math.atan2(j,y*P);S=Math.sin(S*G)/j,d=Math.sin(d*G)/j}const C=d*P;if(p=p*S+v*C,g=g*S+M*C,m=m*S+E*C,_=_*S+T*C,S===1-d){const j=1/Math.sqrt(p*p+g*g+m*m+_*_);p*=j,g*=j,m*=j,_*=j}}e[i]=p,e[i+1]=g,e[i+2]=m,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],p=s[l+1],g=s[l+2],m=s[l+3],_=u[h],v=u[h+1],M=u[h+2],E=u[h+3];return e[i]=d*E+m*_+p*M-g*v,e[i+1]=p*E+m*v+g*_-d*M,e[i+2]=g*E+m*M+d*v-p*_,e[i+3]=m*E-d*_-p*v-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(s/2),m=d(l/2),_=d(u/2),v=p(s/2),M=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=v*m*_+g*M*E,this._y=g*M*_-v*m*E,this._z=g*m*E+v*M*_,this._w=g*m*_-v*M*E;break;case"YXZ":this._x=v*m*_+g*M*E,this._y=g*M*_-v*m*E,this._z=g*m*E-v*M*_,this._w=g*m*_+v*M*E;break;case"ZXY":this._x=v*m*_-g*M*E,this._y=g*M*_+v*m*E,this._z=g*m*E+v*M*_,this._w=g*m*_-v*M*E;break;case"ZYX":this._x=v*m*_-g*M*E,this._y=g*M*_+v*m*E,this._z=g*m*E-v*M*_,this._w=g*m*_+v*M*E;break;case"YZX":this._x=v*m*_+g*M*E,this._y=g*M*_+v*m*E,this._z=g*m*E-v*M*_,this._w=g*m*_-v*M*E;break;case"XZY":this._x=v*m*_-g*M*E,this._y=g*M*_-v*m*E,this._z=g*m*E+v*M*_,this._w=g*m*_+v*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],g=i[2],m=i[6],_=i[10],v=s+d+_;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(m-p)*M,this._y=(u-g)*M,this._z=(h-l)*M}else if(s>d&&s>_){const M=2*Math.sqrt(1+s-d-_);this._w=(m-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(u+g)/M}else if(d>_){const M=2*Math.sqrt(1+d-s-_);this._w=(u-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+m)/M}else{const M=2*Math.sqrt(1+_-s-d);this._w=(h-l)/M,this._x=(u+g)/M,this._y=(p+m)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Me(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,g=i._z,m=i._w;return this._x=s*m+h*d+l*g-u*p,this._y=l*m+h*p+u*d-s*g,this._z=u*m+h*g+s*p-l*d,this._w=h*m-s*d-l*p-u*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const g=Math.sqrt(p),m=Math.atan2(g,d),_=Math.sin((1-i)*m)/g,v=Math.sin(i*m)/g;return this._w=h*_+this._w*v,this._x=s*_+this._x*v,this._y=l*_+this._y*v,this._z=u*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class st{constructor(e=0,i=0,s=0){st.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(kv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(kv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*s),m=2*(d*i-u*l),_=2*(u*s-h*i);return this.x=i+p*g+h*_-d*m,this.y=s+p*m+d*g-u*_,this.z=l+p*_+u*m-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this.z=Me(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this.z=Me(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Od.copy(this).projectOnVector(e),this.sub(Od)}reflect(e){return this.sub(Od.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Me(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Od=new st,kv=new ir;class Ol{constructor(e=new st(1/0,1/0,1/0),i=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Oi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Oi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Oi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Oi):Oi.fromBufferAttribute(u,h),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),lu.copy(s.boundingBox)),lu.applyMatrix4(e.matrixWorld),this.union(lu)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),cu.subVectors(this.max,Sl),qr.subVectors(e.a,Sl),Wr.subVectors(e.b,Sl),Zr.subVectors(e.c,Sl),os.subVectors(Wr,qr),ls.subVectors(Zr,Wr),ks.subVectors(qr,Zr);let i=[0,-os.z,os.y,0,-ls.z,ls.y,0,-ks.z,ks.y,os.z,0,-os.x,ls.z,0,-ls.x,ks.z,0,-ks.x,-os.y,os.x,0,-ls.y,ls.x,0,-ks.y,ks.x,0];return!Pd(i,qr,Wr,Zr,cu)||(i=[1,0,0,0,1,0,0,0,1],!Pd(i,qr,Wr,Zr,cu))?!1:(uu.crossVectors(os,ls),i=[uu.x,uu.y,uu.z],Pd(i,qr,Wr,Zr,cu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ea),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ea=[new st,new st,new st,new st,new st,new st,new st,new st],Oi=new st,lu=new Ol,qr=new st,Wr=new st,Zr=new st,os=new st,ls=new st,ks=new st,Sl=new st,cu=new st,uu=new st,js=new st;function Pd(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){js.fromArray(o,u);const d=l.x*Math.abs(js.x)+l.y*Math.abs(js.y)+l.z*Math.abs(js.z),p=e.dot(js),g=i.dot(js),m=s.dot(js);if(Math.max(-Math.max(p,g,m),Math.min(p,g,m))>d)return!1}return!0}const qb=new Ol,Ml=new st,zd=new st;class Wu{constructor(e=new st,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):qb.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ml.subVectors(e,this.center);const i=Ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ml.copy(e.center).add(zd)),this.expandByPoint(Ml.copy(e.center).sub(zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ba=new st,Bd=new st,fu=new st,cs=new st,Id=new st,hu=new st,Fd=new st;class um{constructor(e=new st,i=new st(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ba)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ba.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ba.copy(this.origin).addScaledVector(this.direction,i),ba.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Bd.copy(e).add(i).multiplyScalar(.5),fu.copy(i).sub(e).normalize(),cs.copy(this.origin).sub(Bd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(fu),d=cs.dot(this.direction),p=-cs.dot(fu),g=cs.lengthSq(),m=Math.abs(1-h*h);let _,v,M,E;if(m>0)if(_=h*p-d,v=h*d-p,E=u*m,_>=0)if(v>=-E)if(v<=E){const T=1/m;_*=T,v*=T,M=_*(_+h*v+2*d)+v*(h*_+v+2*p)+g}else v=u,_=Math.max(0,-(h*v+d)),M=-_*_+v*(v+2*p)+g;else v=-u,_=Math.max(0,-(h*v+d)),M=-_*_+v*(v+2*p)+g;else v<=-E?(_=Math.max(0,-(-h*u+d)),v=_>0?-u:Math.min(Math.max(-u,-p),u),M=-_*_+v*(v+2*p)+g):v<=E?(_=0,v=Math.min(Math.max(-u,-p),u),M=v*(v+2*p)+g):(_=Math.max(0,-(h*u+d)),v=_>0?u:Math.min(Math.max(-u,-p),u),M=-_*_+v*(v+2*p)+g);else v=h>0?-u:u,_=Math.max(0,-(h*v+d)),M=-_*_+v*(v+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Bd).addScaledVector(fu,v),M}intersectSphere(e,i){ba.subVectors(e.center,this.origin);const s=ba.dot(this.direction),l=ba.dot(ba)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,p;const g=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,v=this.origin;return g>=0?(s=(e.min.x-v.x)*g,l=(e.max.x-v.x)*g):(s=(e.max.x-v.x)*g,l=(e.min.x-v.x)*g),m>=0?(u=(e.min.y-v.y)*m,h=(e.max.y-v.y)*m):(u=(e.max.y-v.y)*m,h=(e.min.y-v.y)*m),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),_>=0?(d=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(d=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ba)!==null}intersectTriangle(e,i,s,l,u){Id.subVectors(i,e),hu.subVectors(s,e),Fd.crossVectors(Id,hu);let h=this.direction.dot(Fd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;cs.subVectors(this.origin,e);const p=d*this.direction.dot(hu.crossVectors(cs,hu));if(p<0)return null;const g=d*this.direction.dot(Id.cross(cs));if(g<0||p+g>h)return null;const m=-d*cs.dot(Fd);return m<0?null:this.at(m/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(e,i,s,l,u,h,d,p,g,m,_,v,M,E,T,S){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,g,m,_,v,M,E,T,S)}set(e,i,s,l,u,h,d,p,g,m,_,v,M,E,T,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=h,y[9]=d,y[13]=p,y[2]=g,y[6]=m,y[10]=_,y[14]=v,y[3]=M,y[7]=E,y[11]=T,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Kr.setFromMatrixColumn(e,0).length(),u=1/Kr.setFromMatrixColumn(e,1).length(),h=1/Kr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),g=Math.sin(l),m=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const v=h*m,M=h*_,E=d*m,T=d*_;i[0]=p*m,i[4]=-p*_,i[8]=g,i[1]=M+E*g,i[5]=v-T*g,i[9]=-d*p,i[2]=T-v*g,i[6]=E+M*g,i[10]=h*p}else if(e.order==="YXZ"){const v=p*m,M=p*_,E=g*m,T=g*_;i[0]=v+T*d,i[4]=E*d-M,i[8]=h*g,i[1]=h*_,i[5]=h*m,i[9]=-d,i[2]=M*d-E,i[6]=T+v*d,i[10]=h*p}else if(e.order==="ZXY"){const v=p*m,M=p*_,E=g*m,T=g*_;i[0]=v-T*d,i[4]=-h*_,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*m,i[9]=T-v*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const v=h*m,M=h*_,E=d*m,T=d*_;i[0]=p*m,i[4]=E*g-M,i[8]=v*g+T,i[1]=p*_,i[5]=T*g+v,i[9]=M*g-E,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const v=h*p,M=h*g,E=d*p,T=d*g;i[0]=p*m,i[4]=T-v*_,i[8]=E*_+M,i[1]=_,i[5]=h*m,i[9]=-d*m,i[2]=-g*m,i[6]=M*_+E,i[10]=v-T*_}else if(e.order==="XZY"){const v=h*p,M=h*g,E=d*p,T=d*g;i[0]=p*m,i[4]=-_,i[8]=g*m,i[1]=v*_+T,i[5]=h*m,i[9]=M*_-E,i[2]=E*_-M,i[6]=d*m,i[10]=T*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wb,e,Zb)}lookAt(e,i,s){const l=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),us.crossVectors(s,fi),us.lengthSq()===0&&(Math.abs(s.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),us.crossVectors(s,fi)),us.normalize(),du.crossVectors(fi,us),l[0]=us.x,l[4]=du.x,l[8]=fi.x,l[1]=us.y,l[5]=du.y,l[9]=fi.y,l[2]=us.z,l[6]=du.z,l[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],g=s[12],m=s[1],_=s[5],v=s[9],M=s[13],E=s[2],T=s[6],S=s[10],y=s[14],P=s[3],L=s[7],C=s[11],j=s[15],G=l[0],O=l[4],B=l[8],N=l[12],R=l[1],F=l[5],et=l[9],nt=l[13],pt=l[2],J=l[6],V=l[10],q=l[14],Y=l[3],ut=l[7],dt=l[11],St=l[15];return u[0]=h*G+d*R+p*pt+g*Y,u[4]=h*O+d*F+p*J+g*ut,u[8]=h*B+d*et+p*V+g*dt,u[12]=h*N+d*nt+p*q+g*St,u[1]=m*G+_*R+v*pt+M*Y,u[5]=m*O+_*F+v*J+M*ut,u[9]=m*B+_*et+v*V+M*dt,u[13]=m*N+_*nt+v*q+M*St,u[2]=E*G+T*R+S*pt+y*Y,u[6]=E*O+T*F+S*J+y*ut,u[10]=E*B+T*et+S*V+y*dt,u[14]=E*N+T*nt+S*q+y*St,u[3]=P*G+L*R+C*pt+j*Y,u[7]=P*O+L*F+C*J+j*ut,u[11]=P*B+L*et+C*V+j*dt,u[15]=P*N+L*nt+C*q+j*St,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],g=e[13],m=e[2],_=e[6],v=e[10],M=e[14],E=e[3],T=e[7],S=e[11],y=e[15];return E*(+u*p*_-l*g*_-u*d*v+s*g*v+l*d*M-s*p*M)+T*(+i*p*M-i*g*v+u*h*v-l*h*M+l*g*m-u*p*m)+S*(+i*g*_-i*d*M-u*h*_+s*h*M+u*d*m-s*g*m)+y*(-l*d*m-i*p*_+i*d*v+l*h*_-s*h*v+s*p*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],g=e[7],m=e[8],_=e[9],v=e[10],M=e[11],E=e[12],T=e[13],S=e[14],y=e[15],P=_*S*g-T*v*g+T*p*M-d*S*M-_*p*y+d*v*y,L=E*v*g-m*S*g-E*p*M+h*S*M+m*p*y-h*v*y,C=m*T*g-E*_*g+E*d*M-h*T*M-m*d*y+h*_*y,j=E*_*p-m*T*p-E*d*v+h*T*v+m*d*S-h*_*S,G=i*P+s*L+l*C+u*j;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/G;return e[0]=P*O,e[1]=(T*v*u-_*S*u-T*l*M+s*S*M+_*l*y-s*v*y)*O,e[2]=(d*S*u-T*p*u+T*l*g-s*S*g-d*l*y+s*p*y)*O,e[3]=(_*p*u-d*v*u-_*l*g+s*v*g+d*l*M-s*p*M)*O,e[4]=L*O,e[5]=(m*S*u-E*v*u+E*l*M-i*S*M-m*l*y+i*v*y)*O,e[6]=(E*p*u-h*S*u-E*l*g+i*S*g+h*l*y-i*p*y)*O,e[7]=(h*v*u-m*p*u+m*l*g-i*v*g-h*l*M+i*p*M)*O,e[8]=C*O,e[9]=(E*_*u-m*T*u-E*s*M+i*T*M+m*s*y-i*_*y)*O,e[10]=(h*T*u-E*d*u+E*s*g-i*T*g-h*s*y+i*d*y)*O,e[11]=(m*d*u-h*_*u-m*s*g+i*_*g+h*s*M-i*d*M)*O,e[12]=j*O,e[13]=(m*T*l-E*_*l+E*s*v-i*T*v-m*s*S+i*_*S)*O,e[14]=(E*d*l-h*T*l-E*s*p+i*T*p+h*s*S-i*d*S)*O,e[15]=(h*_*l-m*d*l+m*s*p-i*_*p-h*s*v+i*d*v)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,p=e.z,g=u*h,m=u*d;return this.set(g*h+s,g*d-l*p,g*p+l*d,0,g*d+l*p,m*d+s,m*p-l*h,0,g*p-l*d,m*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,g=u+u,m=h+h,_=d+d,v=u*g,M=u*m,E=u*_,T=h*m,S=h*_,y=d*_,P=p*g,L=p*m,C=p*_,j=s.x,G=s.y,O=s.z;return l[0]=(1-(T+y))*j,l[1]=(M+C)*j,l[2]=(E-L)*j,l[3]=0,l[4]=(M-C)*G,l[5]=(1-(v+y))*G,l[6]=(S+P)*G,l[7]=0,l[8]=(E+L)*O,l[9]=(S-P)*O,l[10]=(1-(v+T))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=Kr.set(l[0],l[1],l[2]).length();const h=Kr.set(l[4],l[5],l[6]).length(),d=Kr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Pi.copy(this);const g=1/u,m=1/h,_=1/d;return Pi.elements[0]*=g,Pi.elements[1]*=g,Pi.elements[2]*=g,Pi.elements[4]*=m,Pi.elements[5]*=m,Pi.elements[6]*=m,Pi.elements[8]*=_,Pi.elements[9]*=_,Pi.elements[10]*=_,i.setFromRotationMatrix(Pi),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=Da){const p=this.elements,g=2*u/(i-e),m=2*u/(s-l),_=(i+e)/(i-e),v=(s+l)/(s-l);let M,E;if(d===Da)M=-(h+u)/(h-u),E=-2*h*u/(h-u);else if(d===Vu)M=-h/(h-u),E=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=m,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=Da){const p=this.elements,g=1/(i-e),m=1/(s-l),_=1/(h-u),v=(i+e)*g,M=(s+l)*m;let E,T;if(d===Da)E=(h+u)*_,T=-2*_;else if(d===Vu)E=u*_,T=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*m,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Kr=new st,Pi=new en,Wb=new st(0,0,0),Zb=new st(1,1,1),us=new st,du=new st,fi=new st,jv=new en,Xv=new ir;class ia{constructor(e=0,i=0,s=0,l=ia.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],g=l[5],m=l[9],_=l[2],v=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,M),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(v,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Me(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Me(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-m,g),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(v,g),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-m,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return jv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Xv.setFromEuler(this),this.setFromQuaternion(Xv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ia.DEFAULT_ORDER="XYZ";class my{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kb=0;const Yv=new st,Qr=new ir,Ta=new en,pu=new st,El=new st,Qb=new st,Jb=new ir,qv=new st(1,0,0),Wv=new st(0,1,0),Zv=new st(0,0,1),Kv={type:"added"},$b={type:"removed"},Jr={type:"childadded",child:null},Hd={type:"childremoved",child:null};class Cn extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=Ll(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new st,i=new ia,s=new ir,l=new st(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new en},normalMatrix:{value:new he}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new my,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Qr.setFromAxisAngle(e,i),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,i){return Qr.setFromAxisAngle(e,i),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(qv,e)}rotateY(e){return this.rotateOnAxis(Wv,e)}rotateZ(e){return this.rotateOnAxis(Zv,e)}translateOnAxis(e,i){return Yv.copy(e).applyQuaternion(this.quaternion),this.position.add(Yv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(qv,e)}translateY(e){return this.translateOnAxis(Wv,e)}translateZ(e){return this.translateOnAxis(Zv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ta.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?pu.copy(e):pu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),El.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ta.lookAt(El,pu,this.up):Ta.lookAt(pu,El,this.up),this.quaternion.setFromRotationMatrix(Ta),l&&(Ta.extractRotation(l.matrixWorld),Qr.setFromRotationMatrix(Ta),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kv),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent($b),Hd.child=e,this.dispatchEvent(Hd),Hd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kv),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,e,Qb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,Jb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,m=p.length;g<m;g++){const _=p[g];u(e.shapes,_)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),m=h(e.images),_=h(e.shapes),v=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),m.length>0&&(s.images=m),_.length>0&&(s.shapes=_),v.length>0&&(s.skeletons=v),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const g in d){const m=d[g];delete m.metadata,p.push(m)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Cn.DEFAULT_UP=new st(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new st,Aa=new st,Gd=new st,Ra=new st,$r=new st,to=new st,Qv=new st,Vd=new st,kd=new st,jd=new st,Xd=new on,Yd=new on,qd=new on;class Ii{constructor(e=new st,i=new st,s=new st){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),zi.subVectors(e,i),l.cross(zi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){zi.subVectors(l,i),Aa.subVectors(s,i),Gd.subVectors(e,i);const h=zi.dot(zi),d=zi.dot(Aa),p=zi.dot(Gd),g=Aa.dot(Aa),m=Aa.dot(Gd),_=h*g-d*d;if(_===0)return u.set(0,0,0),null;const v=1/_,M=(g*p-d*m)*v,E=(h*m-d*p)*v;return u.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ra)===null?!1:Ra.x>=0&&Ra.y>=0&&Ra.x+Ra.y<=1}static getInterpolation(e,i,s,l,u,h,d,p){return this.getBarycoord(e,i,s,l,Ra)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ra.x),p.addScaledVector(h,Ra.y),p.addScaledVector(d,Ra.z),p)}static getInterpolatedAttribute(e,i,s,l,u,h){return Xd.setScalar(0),Yd.setScalar(0),qd.setScalar(0),Xd.fromBufferAttribute(e,i),Yd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Xd,u.x),h.addScaledVector(Yd,u.y),h.addScaledVector(qd,u.z),h}static isFrontFacing(e,i,s,l){return zi.subVectors(s,i),Aa.subVectors(e,i),zi.cross(Aa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Aa.subVectors(this.a,this.b),zi.cross(Aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ii.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Ii.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;$r.subVectors(l,s),to.subVectors(u,s),Vd.subVectors(e,s);const p=$r.dot(Vd),g=to.dot(Vd);if(p<=0&&g<=0)return i.copy(s);kd.subVectors(e,l);const m=$r.dot(kd),_=to.dot(kd);if(m>=0&&_<=m)return i.copy(l);const v=p*_-m*g;if(v<=0&&p>=0&&m<=0)return h=p/(p-m),i.copy(s).addScaledVector($r,h);jd.subVectors(e,u);const M=$r.dot(jd),E=to.dot(jd);if(E>=0&&M<=E)return i.copy(u);const T=M*g-p*E;if(T<=0&&g>=0&&E<=0)return d=g/(g-E),i.copy(s).addScaledVector(to,d);const S=m*E-M*_;if(S<=0&&_-m>=0&&M-E>=0)return Qv.subVectors(u,l),d=(_-m)/(_-m+(M-E)),i.copy(l).addScaledVector(Qv,d);const y=1/(S+T+v);return h=T*y,d=v*y,i.copy(s).addScaledVector($r,h).addScaledVector(to,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},mu={h:0,s:0,l:0};function Wd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ae{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ue.workingColorSpace){if(e=Pb(e,1),i=Me(i,0,1),s=Me(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Wd(h,u,e+1/3),this.g=Wd(h,u,e),this.b=Wd(h,u,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=Ti){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ti){const s=gy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return Ue.fromWorkingColorSpace(Gn.copy(this),e),Math.round(Me(Gn.r*255,0,255))*65536+Math.round(Me(Gn.g*255,0,255))*256+Math.round(Me(Gn.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Gn.copy(this),i);const s=Gn.r,l=Gn.g,u=Gn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,g;const m=(d+h)/2;if(d===h)p=0,g=0;else{const _=h-d;switch(g=m<=.5?_/(h+d):_/(2-h-d),h){case s:p=(l-u)/_+(l<u?6:0);break;case l:p=(u-s)/_+2;break;case u:p=(s-l)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=m,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Gn.copy(this),i),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Ti){Ue.fromWorkingColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,l=Gn.b;return e!==Ti?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+i,fs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(fs),e.getHSL(mu);const s=Nd(fs.h,mu.h,i),l=Nd(fs.s,mu.s,i),u=Nd(fs.l,mu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Ae;Ae.NAMES=gy;let tT=0;class Eo extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tT++}),this.uuid=Ll(),this.name="",this.type="Material",this.blending=fo,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mp,this.blendDst=gp,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(s.blending=this.blending),this.side!==_s&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==mp&&(s.blendSrc=this.blendSrc),this.blendDst!==gp&&(s.blendDst=this.blendDst),this.blendEquation!==Ks&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _y extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=Jx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new st,gu=new de;let eT=0;class na{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Iv,this.updateRanges=[],this.gpuType=wa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)gu.fromBufferAttribute(this,i),gu.applyMatrix3(e),this.setXY(i,gu.x,gu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=yl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=$n(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=yl(i,this.array)),i}setX(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=yl(i,this.array)),i}setY(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=yl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=yl(i,this.array)),i}setW(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array),u=$n(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iv&&(e.usage=this.usage),e}}class vy extends na{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class xy extends na{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class qn extends na{constructor(e,i,s){super(new Float32Array(e),i,s)}}let nT=0;const bi=new en,Zd=new Cn,eo=new st,hi=new Ol,bl=new Ol,Rn=new st;class pi extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=Ll(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hy(e)?xy:vy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new he().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,s){return bi.makeTranslation(e,i,s),this.applyMatrix4(bi),this}scale(e,i,s){return bi.makeScale(e,i,s),this.applyMatrix4(bi),this}lookAt(e){return Zd.lookAt(e),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new qn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ol);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];hi.setFromBufferAttribute(u),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(e){const s=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];bl.setFromBufferAttribute(d),this.morphTargetsRelative?(Rn.addVectors(hi.min,bl.min),hi.expandByPoint(Rn),Rn.addVectors(hi.max,bl.max),hi.expandByPoint(Rn)):(hi.expandByPoint(bl.min),hi.expandByPoint(bl.max))}hi.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)Rn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Rn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let g=0,m=d.count;g<m;g++)Rn.fromBufferAttribute(d,g),p&&(eo.fromBufferAttribute(e,g),Rn.add(eo)),l=Math.max(l,s.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new na(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let B=0;B<s.count;B++)d[B]=new st,p[B]=new st;const g=new st,m=new st,_=new st,v=new de,M=new de,E=new de,T=new st,S=new st;function y(B,N,R){g.fromBufferAttribute(s,B),m.fromBufferAttribute(s,N),_.fromBufferAttribute(s,R),v.fromBufferAttribute(u,B),M.fromBufferAttribute(u,N),E.fromBufferAttribute(u,R),m.sub(g),_.sub(g),M.sub(v),E.sub(v);const F=1/(M.x*E.y-E.x*M.y);isFinite(F)&&(T.copy(m).multiplyScalar(E.y).addScaledVector(_,-M.y).multiplyScalar(F),S.copy(_).multiplyScalar(M.x).addScaledVector(m,-E.x).multiplyScalar(F),d[B].add(T),d[N].add(T),d[R].add(T),p[B].add(S),p[N].add(S),p[R].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let B=0,N=P.length;B<N;++B){const R=P[B],F=R.start,et=R.count;for(let nt=F,pt=F+et;nt<pt;nt+=3)y(e.getX(nt+0),e.getX(nt+1),e.getX(nt+2))}const L=new st,C=new st,j=new st,G=new st;function O(B){j.fromBufferAttribute(l,B),G.copy(j);const N=d[B];L.copy(N),L.sub(j.multiplyScalar(j.dot(N))).normalize(),C.crossVectors(G,N);const F=C.dot(p[B])<0?-1:1;h.setXYZW(B,L.x,L.y,L.z,F)}for(let B=0,N=P.length;B<N;++B){const R=P[B],F=R.start,et=R.count;for(let nt=F,pt=F+et;nt<pt;nt+=3)O(e.getX(nt+0)),O(e.getX(nt+1)),O(e.getX(nt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new na(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,M=s.count;v<M;v++)s.setXYZ(v,0,0,0);const l=new st,u=new st,h=new st,d=new st,p=new st,g=new st,m=new st,_=new st;if(e)for(let v=0,M=e.count;v<M;v+=3){const E=e.getX(v+0),T=e.getX(v+1),S=e.getX(v+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),m.subVectors(h,u),_.subVectors(l,u),m.cross(_),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,S),d.add(m),p.add(m),g.add(m),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(S,g.x,g.y,g.z)}else for(let v=0,M=i.count;v<M;v+=3)l.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),h.fromBufferAttribute(i,v+2),m.subVectors(h,u),_.subVectors(l,u),m.cross(_),s.setXYZ(v+0,m.x,m.y,m.z),s.setXYZ(v+1,m.x,m.y,m.z),s.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Rn.fromBufferAttribute(e,i),Rn.normalize(),e.setXYZ(i,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(d,p){const g=d.array,m=d.itemSize,_=d.normalized,v=new g.constructor(p.length*m);let M=0,E=0;for(let T=0,S=p.length;T<S;T++){d.isInterleavedBufferAttribute?M=p[T]*d.data.stride+d.offset:M=p[T]*m;for(let y=0;y<m;y++)v[E++]=g[M++]}return new na(v,m,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pi,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,s);i.setAttribute(d,g)}const u=this.morphAttributes;for(const d in u){const p=[],g=u[d];for(let m=0,_=g.length;m<_;m++){const v=g[m],M=e(v,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],m=[];for(let _=0,v=g.length;_<v;_++){const M=g[_];m.push(M.toJSON(e.data))}m.length>0&&(l[p]=m,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const g in l){const m=l[g];this.setAttribute(g,m.clone(i))}const u=e.morphAttributes;for(const g in u){const m=[],_=u[g];for(let v=0,M=_.length;v<M;v++)m.push(_[v].clone(i));this.morphAttributes[g]=m}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,m=h.length;g<m;g++){const _=h[g];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jv=new en,Xs=new um,_u=new Wu,$v=new st,vu=new st,xu=new st,yu=new st,Kd=new st,Su=new st,tx=new st,Mu=new st;class Hi extends Cn{constructor(e=new pi,i=new _y){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){Su.set(0,0,0);for(let p=0,g=u.length;p<g;p++){const m=d[p],_=u[p];m!==0&&(Kd.fromBufferAttribute(_,e),h?Su.addScaledVector(Kd,m):Su.addScaledVector(Kd.sub(i),m))}i.add(Su)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),_u.copy(s.boundingSphere),_u.applyMatrix4(u),Xs.copy(e.ray).recast(e.near),!(_u.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(_u,$v)===null||Xs.origin.distanceToSquared($v)>(e.far-e.near)**2))&&(Jv.copy(u).invert(),Xs.copy(e.ray).applyMatrix4(Jv),!(s.boundingBox!==null&&Xs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Xs)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,g=u.attributes.uv,m=u.attributes.uv1,_=u.attributes.normal,v=u.groups,M=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=v.length;E<T;E++){const S=v[E],y=h[S.materialIndex],P=Math.max(S.start,M.start),L=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let C=P,j=L;C<j;C+=3){const G=d.getX(C),O=d.getX(C+1),B=d.getX(C+2);l=Eu(this,y,e,s,g,m,_,G,O,B),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let S=E,y=T;S<y;S+=3){const P=d.getX(S),L=d.getX(S+1),C=d.getX(S+2);l=Eu(this,h,e,s,g,m,_,P,L,C),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=v.length;E<T;E++){const S=v[E],y=h[S.materialIndex],P=Math.max(S.start,M.start),L=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let C=P,j=L;C<j;C+=3){const G=C,O=C+1,B=C+2;l=Eu(this,y,e,s,g,m,_,G,O,B),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),T=Math.min(p.count,M.start+M.count);for(let S=E,y=T;S<y;S+=3){const P=S,L=S+1,C=S+2;l=Eu(this,h,e,s,g,m,_,P,L,C),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function iT(o,e,i,s,l,u,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,e.side===_s,d),p===null)return null;Mu.copy(d),Mu.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Mu);return g<i.near||g>i.far?null:{distance:g,point:Mu.clone(),object:o}}function Eu(o,e,i,s,l,u,h,d,p,g){o.getVertexPosition(d,vu),o.getVertexPosition(p,xu),o.getVertexPosition(g,yu);const m=iT(o,e,i,s,vu,xu,yu,tx);if(m){const _=new st;Ii.getBarycoord(tx,vu,xu,yu,_),l&&(m.uv=Ii.getInterpolatedAttribute(l,d,p,g,_,new de)),u&&(m.uv1=Ii.getInterpolatedAttribute(u,d,p,g,_,new de)),h&&(m.normal=Ii.getInterpolatedAttribute(h,d,p,g,_,new st),m.normal.dot(s.direction)>0&&m.normal.multiplyScalar(-1));const v={a:d,b:p,c:g,normal:new st,materialIndex:0};Ii.getNormal(vu,xu,yu,v.normal),m.face=v,m.barycoord=_}return m}class Pl extends pi{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],g=[],m=[],_=[];let v=0,M=0;E("z","y","x",-1,-1,s,i,e,h,u,0),E("z","y","x",1,-1,s,i,-e,h,u,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new qn(g,3)),this.setAttribute("normal",new qn(m,3)),this.setAttribute("uv",new qn(_,2));function E(T,S,y,P,L,C,j,G,O,B,N){const R=C/O,F=j/B,et=C/2,nt=j/2,pt=G/2,J=O+1,V=B+1;let q=0,Y=0;const ut=new st;for(let dt=0;dt<V;dt++){const St=dt*F-nt;for(let Lt=0;Lt<J;Lt++){const Kt=Lt*R-et;ut[T]=Kt*P,ut[S]=St*L,ut[y]=pt,g.push(ut.x,ut.y,ut.z),ut[T]=0,ut[S]=0,ut[y]=G>0?1:-1,m.push(ut.x,ut.y,ut.z),_.push(Lt/O),_.push(1-dt/B),q+=1}}for(let dt=0;dt<B;dt++)for(let St=0;St<O;St++){const Lt=v+St+J*dt,Kt=v+St+J*(dt+1),b=v+(St+1)+J*(dt+1),H=v+(St+1)+J*dt;p.push(Lt,Kt,H),p.push(Kt,b,H),Y+=6}d.addGroup(M,Y,N),M+=Y,v+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const s=Mo(o[i]);for(const l in s)e[l]=s[l]}return e}function aT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function yy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const sT={clone:Mo,merge:Yn};var rT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vs extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rT,this.fragmentShader=oT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mo(e.uniforms),this.uniformsGroups=aT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Sy extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Da}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new st,ex=new de,nx=new de;class Ai extends Sy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=tm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tm*2*Math.atan(Math.tan(zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,i){return this.getViewBounds(e,ex,nx),i.subVectors(nx,ex)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(zu*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/g,l*=h.width/p,s*=h.height/g}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const no=-90,io=1;class lT extends Cn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ai(no,io,e,i);l.layers=this.layers,this.add(l);const u=new Ai(no,io,e,i);u.layers=this.layers,this.add(u);const h=new Ai(no,io,e,i);h.layers=this.layers,this.add(h);const d=new Ai(no,io,e,i);d.layers=this.layers,this.add(d);const p=new Ai(no,io,e,i);p.layers=this.layers,this.add(p);const g=new Ai(no,io,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const g of i)this.remove(g);if(e===Da)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Vu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,g,m]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,m),e.setRenderTarget(_,v,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class My extends ni{constructor(e,i,s,l,u,h,d,p,g,m){e=e!==void 0?e:[],i=i!==void 0?i:_o,super(e,i,s,l,u,h,d,p,g,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cT extends nr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new My(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ea}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Pl(5,5,5),u=new vs({name:"CubemapFromEquirect",uniforms:Mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:ms});u.uniforms.tEquirect.value=i;const h=new Hi(l,u),d=i.minFilter;return i.minFilter===$s&&(i.minFilter=ea),new lT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class lo extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uT={type:"move"};class Qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const T of e.hand.values()){const S=i.getJointPose(T,s),y=this._getHandJoint(g,T);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const m=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],v=m.position.distanceTo(_.position),M=.02,E=.005;g.inputState.pinching&&v>M+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&v<=M-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(uT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new lo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class fT extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ia,this.environmentIntensity=1,this.environmentRotation=new ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Jd=new st,hT=new st,dT=new he;class ds{constructor(e=new st(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Jd.subVectors(s,i).cross(hT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Jd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||dT.getNormalMatrix(e),l=this.coplanarPoint(Jd).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ys=new Wu,bu=new st;class fm{constructor(e=new ds,i=new ds,s=new ds,l=new ds,u=new ds,h=new ds){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Da){const s=this.planes,l=e.elements,u=l[0],h=l[1],d=l[2],p=l[3],g=l[4],m=l[5],_=l[6],v=l[7],M=l[8],E=l[9],T=l[10],S=l[11],y=l[12],P=l[13],L=l[14],C=l[15];if(s[0].setComponents(p-u,v-g,S-M,C-y).normalize(),s[1].setComponents(p+u,v+g,S+M,C+y).normalize(),s[2].setComponents(p+h,v+m,S+E,C+P).normalize(),s[3].setComponents(p-h,v-m,S-E,C-P).normalize(),s[4].setComponents(p-d,v-_,S-T,C-L).normalize(),i===Da)s[5].setComponents(p+d,v+_,S+T,C+L).normalize();else if(i===Vu)s[5].setComponents(d,_,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){return Ys.center.set(0,0,0),Ys.radius=.7071067811865476,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(bu.x=l.normal.x>0?e.max.x:e.min.x,bu.y=l.normal.y>0?e.max.y:e.min.y,bu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(bu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ju extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Xu=new st,Yu=new st,ix=new en,Tl=new um,Tu=new Wu,$d=new st,ax=new st;class Ey extends Cn{constructor(e=new pi,i=new ju){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)Xu.fromBufferAttribute(i,l-1),Yu.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Xu.distanceTo(Yu);e.setAttribute("lineDistance",new qn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Tu.copy(s.boundingSphere),Tu.applyMatrix4(l),Tu.radius+=u,e.ray.intersectsSphere(Tu)===!1)return;ix.copy(l).invert(),Tl.copy(e.ray).applyMatrix4(ix);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,m=s.index,v=s.attributes.position;if(m!==null){const M=Math.max(0,h.start),E=Math.min(m.count,h.start+h.count);for(let T=M,S=E-1;T<S;T+=g){const y=m.getX(T),P=m.getX(T+1),L=Au(this,e,Tl,p,y,P,T);L&&i.push(L)}if(this.isLineLoop){const T=m.getX(E-1),S=m.getX(M),y=Au(this,e,Tl,p,T,S,E-1);y&&i.push(y)}}else{const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let T=M,S=E-1;T<S;T+=g){const y=Au(this,e,Tl,p,T,T+1,T);y&&i.push(y)}if(this.isLineLoop){const T=Au(this,e,Tl,p,E-1,M,E-1);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Au(o,e,i,s,l,u,h){const d=o.geometry.attributes.position;if(Xu.fromBufferAttribute(d,l),Yu.fromBufferAttribute(d,u),i.distanceSqToSegment(Xu,Yu,$d,ax)>s)return;$d.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo($d);if(!(g<e.near||g>e.far))return{distance:g,point:ax.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const sx=new st,rx=new st;class by extends Ey{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,u=i.count;l<u;l+=2)sx.fromBufferAttribute(i,l),rx.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+sx.distanceTo(rx);e.setAttribute("lineDistance",new qn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ty extends ni{constructor(e,i,s,l,u,h,d,p,g,m=ho){if(m!==ho&&m!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&m===ho&&(s=er),s===void 0&&m===yo&&(s=xo),super(null,l,u,h,d,p,m,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Gi,this.minFilter=p!==void 0?p:Gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Zu extends pi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),g=d+1,m=p+1,_=e/d,v=i/p,M=[],E=[],T=[],S=[];for(let y=0;y<m;y++){const P=y*v-h;for(let L=0;L<g;L++){const C=L*_-u;E.push(C,-P,0),T.push(0,0,1),S.push(L/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let P=0;P<d;P++){const L=P+g*y,C=P+g*(y+1),j=P+1+g*(y+1),G=P+1+g*y;M.push(L,C,G),M.push(C,j,G)}this.setIndex(M),this.setAttribute("position",new qn(E,3)),this.setAttribute("normal",new qn(T,3)),this.setAttribute("uv",new qn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zu(e.width,e.height,e.widthSegments,e.heightSegments)}}class ox extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uy,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pT extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mT extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ay extends Cn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class gT extends Ay{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const tp=new en,lx=new st,cx=new st;class _T{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fm,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;lx.setFromMatrixPosition(e.matrixWorld),i.position.copy(lx),cx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(cx),i.updateMatrixWorld(),tp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(tp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ry extends Sy{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,h=u+g*this.view.width,d-=m*this.view.offsetY,p=d-m*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class vT extends _T{constructor(){super(new Ry(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ux extends Ay{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new vT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xT extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class fx{constructor(e=1,i=0,s=0){return this.radius=e,this.phi=i,this.theta=s,this}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Me(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class yT extends by{constructor(e=10,i=10,s=4473924,l=8947848){s=new Ae(s),l=new Ae(l);const u=i/2,h=e/i,d=e/2,p=[],g=[];for(let v=0,M=0,E=-d;v<=i;v++,E+=h){p.push(-d,0,E,d,0,E),p.push(E,0,-d,E,0,d);const T=v===u?s:l;T.toArray(g,M),M+=3,T.toArray(g,M),M+=3,T.toArray(g,M),M+=3,T.toArray(g,M),M+=3}const m=new pi;m.setAttribute("position",new qn(p,3)),m.setAttribute("color",new qn(g,3));const _=new ju({vertexColors:!0,toneMapped:!1});super(m,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ST extends ar{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function hx(o,e,i,s){const l=MT(s);switch(i){case iy:return o*e;case sy:return o*e;case ry:return o*e*2;case oy:return o*e/l.components*l.byteLength;case om:return o*e/l.components*l.byteLength;case ly:return o*e*2/l.components*l.byteLength;case lm:return o*e*2/l.components*l.byteLength;case ay:return o*e*3/l.components*l.byteLength;case Fi:return o*e*4/l.components*l.byteLength;case cm:return o*e*4/l.components*l.byteLength;case Nu:case Uu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Lu:case Ou:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case wp:case Np:return Math.max(o,16)*Math.max(e,8)/4;case Cp:case Dp:return Math.max(o,8)*Math.max(e,8)/2;case Up:case Lp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case zp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Bp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ip:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Fp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Hp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Gp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Vp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case kp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Xp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Yp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case qp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Wp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Pu:case Zp:case Kp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case cy:case Qp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Jp:case $p:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function MT(o){switch(o){case Ua:case ty:return{byteLength:1,components:1};case Nl:case ey:case Ul:return{byteLength:2,components:1};case sm:case rm:return{byteLength:2,components:4};case er:case am:case wa:return{byteLength:4,components:1};case ny:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:im}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=im);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cy(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function ET(o){const e=new WeakMap;function i(d,p){const g=d.array,m=d.usage,_=g.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,g,m),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,p,g){const m=p.array,_=p.updateRanges;if(o.bindBuffer(g,d),_.length===0)o.bufferSubData(g,0,m);else{_.sort((M,E)=>M.start-E.start);let v=0;for(let M=1;M<_.length;M++){const E=_[v],T=_[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++v,_[v]=T)}_.length=v+1;for(let M=0,E=_.length;M<E;M++){const T=_[M];o.bufferSubData(g,T.start*m.BYTES_PER_ELEMENT,m,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,p),g.version=d.version}}return{get:l,remove:u,update:h}}var bT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,TT=`#ifdef USE_ALPHAHASH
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
#endif`,AT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,RT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,CT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DT=`#ifdef USE_AOMAP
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
#endif`,NT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UT=`#ifdef USE_BATCHING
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
#endif`,LT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,BT=`#ifdef USE_IRIDESCENCE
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
#endif`,IT=`#ifdef USE_BUMPMAP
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
#endif`,FT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,HT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,GT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,VT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,XT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,YT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qT=`#define PI 3.141592653589793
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
} // validated`,WT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ZT=`vec3 transformedNormal = objectNormal;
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
#endif`,KT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$T=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tA="gl_FragColor = linearToOutputTexel( gl_FragColor );",eA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nA=`#ifdef USE_ENVMAP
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
#endif`,iA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,aA=`#ifdef USE_ENVMAP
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
#endif`,sA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rA=`#ifdef USE_ENVMAP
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
#endif`,oA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fA=`#ifdef USE_GRADIENTMAP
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
}`,hA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mA=`uniform bool receiveShadow;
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
#endif`,gA=`#ifdef USE_ENVMAP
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
#endif`,_A=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SA=`PhysicalMaterial material;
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
#endif`,MA=`struct PhysicalMaterial {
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
}`,EA=`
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
#endif`,bA=`#if defined( RE_IndirectDiffuse )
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
#endif`,TA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AA=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RA=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CA=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wA=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LA=`#if defined( USE_POINTS_UV )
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
#endif`,OA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,IA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FA=`#ifdef USE_MORPHTARGETS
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
#endif`,HA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,VA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,YA=`#ifdef USE_NORMALMAP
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
#endif`,qA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$A=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l2=`float getShadowMask() {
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
}`,c2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u2=`#ifdef USE_SKINNING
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
#endif`,f2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h2=`#ifdef USE_SKINNING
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
#endif`,d2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_2=`#ifdef USE_TRANSMISSION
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
#endif`,v2=`#ifdef USE_TRANSMISSION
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b2=`uniform sampler2D t2D;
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
}`,T2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w2=`#include <common>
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
}`,D2=`#if DEPTH_PACKING == 3200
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
}`,N2=`#define DISTANCE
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
}`,U2=`#define DISTANCE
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`uniform float scale;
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
}`,z2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,I2=`uniform vec3 diffuse;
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
}`,F2=`#define LAMBERT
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
}`,H2=`#define LAMBERT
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
}`,G2=`#define MATCAP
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
}`,V2=`#define MATCAP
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
}`,k2=`#define NORMAL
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
}`,X2=`#define PHONG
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
}`,Y2=`#define PHONG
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
}`,q2=`#define STANDARD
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
}`,W2=`#define STANDARD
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
}`,Z2=`#define TOON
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
}`,K2=`#define TOON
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
}`,Q2=`uniform float size;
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
}`,J2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,tR=`uniform vec3 color;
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
}`,eR=`uniform float rotation;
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
}`,nR=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:bT,alphahash_pars_fragment:TT,alphamap_fragment:AT,alphamap_pars_fragment:RT,alphatest_fragment:CT,alphatest_pars_fragment:wT,aomap_fragment:DT,aomap_pars_fragment:NT,batching_pars_vertex:UT,batching_vertex:LT,begin_vertex:OT,beginnormal_vertex:PT,bsdfs:zT,iridescence_fragment:BT,bumpmap_pars_fragment:IT,clipping_planes_fragment:FT,clipping_planes_pars_fragment:HT,clipping_planes_pars_vertex:GT,clipping_planes_vertex:VT,color_fragment:kT,color_pars_fragment:jT,color_pars_vertex:XT,color_vertex:YT,common:qT,cube_uv_reflection_fragment:WT,defaultnormal_vertex:ZT,displacementmap_pars_vertex:KT,displacementmap_vertex:QT,emissivemap_fragment:JT,emissivemap_pars_fragment:$T,colorspace_fragment:tA,colorspace_pars_fragment:eA,envmap_fragment:nA,envmap_common_pars_fragment:iA,envmap_pars_fragment:aA,envmap_pars_vertex:sA,envmap_physical_pars_fragment:gA,envmap_vertex:rA,fog_vertex:oA,fog_pars_vertex:lA,fog_fragment:cA,fog_pars_fragment:uA,gradientmap_pars_fragment:fA,lightmap_pars_fragment:hA,lights_lambert_fragment:dA,lights_lambert_pars_fragment:pA,lights_pars_begin:mA,lights_toon_fragment:_A,lights_toon_pars_fragment:vA,lights_phong_fragment:xA,lights_phong_pars_fragment:yA,lights_physical_fragment:SA,lights_physical_pars_fragment:MA,lights_fragment_begin:EA,lights_fragment_maps:bA,lights_fragment_end:TA,logdepthbuf_fragment:AA,logdepthbuf_pars_fragment:RA,logdepthbuf_pars_vertex:CA,logdepthbuf_vertex:wA,map_fragment:DA,map_pars_fragment:NA,map_particle_fragment:UA,map_particle_pars_fragment:LA,metalnessmap_fragment:OA,metalnessmap_pars_fragment:PA,morphinstance_vertex:zA,morphcolor_vertex:BA,morphnormal_vertex:IA,morphtarget_pars_vertex:FA,morphtarget_vertex:HA,normal_fragment_begin:GA,normal_fragment_maps:VA,normal_pars_fragment:kA,normal_pars_vertex:jA,normal_vertex:XA,normalmap_pars_fragment:YA,clearcoat_normal_fragment_begin:qA,clearcoat_normal_fragment_maps:WA,clearcoat_pars_fragment:ZA,iridescence_pars_fragment:KA,opaque_fragment:QA,packing:JA,premultiplied_alpha_fragment:$A,project_vertex:t2,dithering_fragment:e2,dithering_pars_fragment:n2,roughnessmap_fragment:i2,roughnessmap_pars_fragment:a2,shadowmap_pars_fragment:s2,shadowmap_pars_vertex:r2,shadowmap_vertex:o2,shadowmask_pars_fragment:l2,skinbase_vertex:c2,skinning_pars_vertex:u2,skinning_vertex:f2,skinnormal_vertex:h2,specularmap_fragment:d2,specularmap_pars_fragment:p2,tonemapping_fragment:m2,tonemapping_pars_fragment:g2,transmission_fragment:_2,transmission_pars_fragment:v2,uv_pars_fragment:x2,uv_pars_vertex:y2,uv_vertex:S2,worldpos_vertex:M2,background_vert:E2,background_frag:b2,backgroundCube_vert:T2,backgroundCube_frag:A2,cube_vert:R2,cube_frag:C2,depth_vert:w2,depth_frag:D2,distanceRGBA_vert:N2,distanceRGBA_frag:U2,equirect_vert:L2,equirect_frag:O2,linedashed_vert:P2,linedashed_frag:z2,meshbasic_vert:B2,meshbasic_frag:I2,meshlambert_vert:F2,meshlambert_frag:H2,meshmatcap_vert:G2,meshmatcap_frag:V2,meshnormal_vert:k2,meshnormal_frag:j2,meshphong_vert:X2,meshphong_frag:Y2,meshphysical_vert:q2,meshphysical_frag:W2,meshtoon_vert:Z2,meshtoon_frag:K2,points_vert:Q2,points_frag:J2,shadow_vert:$2,shadow_frag:tR,sprite_vert:eR,sprite_frag:nR},Pt={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ta={basic:{uniforms:Yn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Yn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Yn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Yn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Yn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Yn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Yn([Pt.points,Pt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Yn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Yn([Pt.common,Pt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Yn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Yn([Pt.sprite,Pt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Yn([Pt.common,Pt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Yn([Pt.lights,Pt.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ta.physical={uniforms:Yn([ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Ru={r:0,b:0,g:0},qs=new ia,iR=new en;function aR(o,e,i,s,l,u,h){const d=new Ae(0);let p=u===!0?0:1,g,m,_=null,v=0,M=null;function E(L){let C=L.isScene===!0?L.background:null;return C&&C.isTexture&&(C=(L.backgroundBlurriness>0?i:e).get(C)),C}function T(L){let C=!1;const j=E(L);j===null?y(d,p):j&&j.isColor&&(y(j,1),C=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,h):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||C)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,C){const j=E(C);j&&(j.isCubeTexture||j.mapping===qu)?(m===void 0&&(m=new Hi(new Pl(1,1,1),new vs({name:"BackgroundCubeMaterial",uniforms:Mo(ta.backgroundCube.uniforms),vertexShader:ta.backgroundCube.vertexShader,fragmentShader:ta.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(G,O,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(m)),qs.copy(C.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),m.material.uniforms.envMap.value=j,m.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(iR.makeRotationFromEuler(qs)),m.material.toneMapped=Ue.getTransfer(j.colorSpace)!==He,(_!==j||v!==j.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,_=j,v=j.version,M=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null)):j&&j.isTexture&&(g===void 0&&(g=new Hi(new Zu(2,2),new vs({name:"BackgroundMaterial",uniforms:Mo(ta.background.uniforms),vertexShader:ta.background.vertexShader,fragmentShader:ta.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=j,g.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(j.colorSpace)!==He,j.matrixAutoUpdate===!0&&j.updateMatrix(),g.material.uniforms.uvTransform.value.copy(j.matrix),(_!==j||v!==j.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,_=j,v=j.version,M=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null))}function y(L,C){L.getRGB(Ru,yy(o)),s.buffers.color.setClear(Ru.r,Ru.g,Ru.b,C,h)}function P(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,C=1){d.set(L),p=C,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,y(d,p)},render:T,addToRenderList:S,dispose:P}}function sR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let u=l,h=!1;function d(R,F,et,nt,pt){let J=!1;const V=_(nt,et,F);u!==V&&(u=V,g(u.object)),J=M(R,nt,et,pt),J&&E(R,nt,et,pt),pt!==null&&e.update(pt,o.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,C(R,F,et,nt),pt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function p(){return o.createVertexArray()}function g(R){return o.bindVertexArray(R)}function m(R){return o.deleteVertexArray(R)}function _(R,F,et){const nt=et.wireframe===!0;let pt=s[R.id];pt===void 0&&(pt={},s[R.id]=pt);let J=pt[F.id];J===void 0&&(J={},pt[F.id]=J);let V=J[nt];return V===void 0&&(V=v(p()),J[nt]=V),V}function v(R){const F=[],et=[],nt=[];for(let pt=0;pt<i;pt++)F[pt]=0,et[pt]=0,nt[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:et,attributeDivisors:nt,object:R,attributes:{},index:null}}function M(R,F,et,nt){const pt=u.attributes,J=F.attributes;let V=0;const q=et.getAttributes();for(const Y in q)if(q[Y].location>=0){const dt=pt[Y];let St=J[Y];if(St===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(St=R.instanceColor)),dt===void 0||dt.attribute!==St||St&&dt.data!==St.data)return!0;V++}return u.attributesNum!==V||u.index!==nt}function E(R,F,et,nt){const pt={},J=F.attributes;let V=0;const q=et.getAttributes();for(const Y in q)if(q[Y].location>=0){let dt=J[Y];dt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(dt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(dt=R.instanceColor));const St={};St.attribute=dt,dt&&dt.data&&(St.data=dt.data),pt[Y]=St,V++}u.attributes=pt,u.attributesNum=V,u.index=nt}function T(){const R=u.newAttributes;for(let F=0,et=R.length;F<et;F++)R[F]=0}function S(R){y(R,0)}function y(R,F){const et=u.newAttributes,nt=u.enabledAttributes,pt=u.attributeDivisors;et[R]=1,nt[R]===0&&(o.enableVertexAttribArray(R),nt[R]=1),pt[R]!==F&&(o.vertexAttribDivisor(R,F),pt[R]=F)}function P(){const R=u.newAttributes,F=u.enabledAttributes;for(let et=0,nt=F.length;et<nt;et++)F[et]!==R[et]&&(o.disableVertexAttribArray(et),F[et]=0)}function L(R,F,et,nt,pt,J,V){V===!0?o.vertexAttribIPointer(R,F,et,pt,J):o.vertexAttribPointer(R,F,et,nt,pt,J)}function C(R,F,et,nt){T();const pt=nt.attributes,J=et.getAttributes(),V=F.defaultAttributeValues;for(const q in J){const Y=J[q];if(Y.location>=0){let ut=pt[q];if(ut===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(ut=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(ut=R.instanceColor)),ut!==void 0){const dt=ut.normalized,St=ut.itemSize,Lt=e.get(ut);if(Lt===void 0)continue;const Kt=Lt.buffer,b=Lt.type,H=Lt.bytesPerElement,rt=b===o.INT||b===o.UNSIGNED_INT||ut.gpuType===am;if(ut.isInterleavedBufferAttribute){const ot=ut.data,Et=ot.stride,Ot=ut.offset;if(ot.isInstancedInterleavedBuffer){for(let At=0;At<Y.locationSize;At++)y(Y.location+At,ot.meshPerAttribute);R.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let At=0;At<Y.locationSize;At++)S(Y.location+At);o.bindBuffer(o.ARRAY_BUFFER,Kt);for(let At=0;At<Y.locationSize;At++)L(Y.location+At,St/Y.locationSize,b,dt,Et*H,(Ot+St/Y.locationSize*At)*H,rt)}else{if(ut.isInstancedBufferAttribute){for(let ot=0;ot<Y.locationSize;ot++)y(Y.location+ot,ut.meshPerAttribute);R.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let ot=0;ot<Y.locationSize;ot++)S(Y.location+ot);o.bindBuffer(o.ARRAY_BUFFER,Kt);for(let ot=0;ot<Y.locationSize;ot++)L(Y.location+ot,St/Y.locationSize,b,dt,St*H,St/Y.locationSize*ot*H,rt)}}else if(V!==void 0){const dt=V[q];if(dt!==void 0)switch(dt.length){case 2:o.vertexAttrib2fv(Y.location,dt);break;case 3:o.vertexAttrib3fv(Y.location,dt);break;case 4:o.vertexAttrib4fv(Y.location,dt);break;default:o.vertexAttrib1fv(Y.location,dt)}}}}P()}function j(){B();for(const R in s){const F=s[R];for(const et in F){const nt=F[et];for(const pt in nt)m(nt[pt].object),delete nt[pt];delete F[et]}delete s[R]}}function G(R){if(s[R.id]===void 0)return;const F=s[R.id];for(const et in F){const nt=F[et];for(const pt in nt)m(nt[pt].object),delete nt[pt];delete F[et]}delete s[R.id]}function O(R){for(const F in s){const et=s[F];if(et[R.id]===void 0)continue;const nt=et[R.id];for(const pt in nt)m(nt[pt].object),delete nt[pt];delete et[R.id]}}function B(){N(),h=!0,u!==l&&(u=l,g(u.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:B,resetDefaultState:N,dispose:j,releaseStatesOfGeometry:G,releaseStatesOfProgram:O,initAttributes:T,enableAttribute:S,disableUnusedAttributes:P}}function rR(o,e,i){let s;function l(g){s=g}function u(g,m){o.drawArrays(s,g,m),i.update(m,s,1)}function h(g,m,_){_!==0&&(o.drawArraysInstanced(s,g,m,_),i.update(m,s,_))}function d(g,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,m,0,_);let M=0;for(let E=0;E<_;E++)M+=m[E];i.update(M,s,1)}function p(g,m,_,v){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<g.length;E++)h(g[E],m[E],v[E]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,m,0,v,0,_);let E=0;for(let T=0;T<_;T++)E+=m[T]*v[T];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function oR(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Fi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const B=O===Ul&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Ua&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==wa&&!B)}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const m=p(g);m!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",m,"instead."),g=m);const _=i.logarithmicDepthBuffer===!0,v=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),j=E>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:P,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:j,maxSamples:G}}function lR(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new ds,d=new he,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const M=_.length!==0||v||s!==0||l;return l=v,s=_.length,M},this.beginShadows=function(){u=!0,m(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){i=m(_,v,0)},this.setState=function(_,v,M){const E=_.clippingPlanes,T=_.clipIntersection,S=_.clipShadows,y=o.get(_);if(!l||E===null||E.length===0||u&&!S)u?m(null):g();else{const P=u?0:s,L=P*4;let C=y.clippingState||null;p.value=C,C=m(E,v,L,M);for(let j=0;j!==L;++j)C[j]=i[j];y.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=P}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function m(_,v,M,E){const T=_!==null?_.length:0;let S=null;if(T!==0){if(S=p.value,E!==!0||S===null){const y=M+T*4,P=v.matrixWorldInverse;d.getNormalMatrix(P),(S===null||S.length<y)&&(S=new Float32Array(y));for(let L=0,C=M;L!==T;++L,C+=4)h.copy(_[L]).applyMatrix4(P,d),h.normal.toArray(S,C),S[C+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}function cR(o){let e=new WeakMap;function i(h,d){return d===bp?h.mapping=_o:d===Tp&&(h.mapping=vo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===bp||d===Tp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new cT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const co=4,dx=[.125,.215,.35,.446,.526,.582],Qs=20,ep=new Ry,px=new Ae;let np=null,ip=0,ap=0,sp=!1;const Zs=(1+Math.sqrt(5))/2,ao=1/Zs,mx=[new st(-Zs,ao,0),new st(Zs,ao,0),new st(-ao,0,Zs),new st(ao,0,Zs),new st(0,Zs,-ao),new st(0,Zs,ao),new st(-1,1,-1),new st(1,1,-1),new st(-1,1,1),new st(1,1,1)];class gx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,s,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(np,ip,ap),this._renderer.xr.enabled=sp,e.scissorTest=!1,Cu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===_o||e.mapping===vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ea,minFilter:ea,generateMipmaps:!1,type:Ul,format:Fi,colorSpace:So,depthBuffer:!1},l=_x(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_x(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uR(u)),this._blurMaterial=fR(u,e,i)}return l}_compileMaterial(e){const i=new Hi(this._lodPlanes[0],e);this._renderer.compile(i,ep)}_sceneToCubeUV(e,i,s,l){const d=new Ai(90,1,i,s),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,v=m.toneMapping;m.getClearColor(px),m.toneMapping=gs,m.autoClear=!1;const M=new _y({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),E=new Hi(new Pl,M);let T=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,T=!0):(M.color.copy(px),T=!0);for(let y=0;y<6;y++){const P=y%3;P===0?(d.up.set(0,p[y],0),d.lookAt(g[y],0,0)):P===1?(d.up.set(0,0,p[y]),d.lookAt(0,g[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,g[y]));const L=this._cubeSize;Cu(l,P*L,y>2?L:0,L,L),m.setRenderTarget(l),T&&m.render(E,d),m.render(e,d)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=v,m.autoClear=_,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===_o||e.mapping===vo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=xx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new Hi(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;Cu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,ep)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=mx[(l-u-1)%mx.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,_=new Hi(this._lodPlanes[l],g),v=g.uniforms,M=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Qs-1),T=u/E,S=isFinite(u)?1+Math.floor(m*T):Qs;S>Qs&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Qs}`);const y=[];let P=0;for(let O=0;O<Qs;++O){const B=O/T,N=Math.exp(-B*B/2);y.push(N),O===0?P+=N:O<S&&(P+=2*N)}for(let O=0;O<y.length;O++)y[O]=y[O]/P;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=y,v.latitudinal.value=h==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:L}=this;v.dTheta.value=E,v.mipInt.value=L-s;const C=this._sizeLods[l],j=3*C*(l>L-co?l-L+co:0),G=4*(this._cubeSize-C);Cu(i,j,G,3*C,2*C),p.setRenderTarget(i),p.render(_,ep)}}function uR(o){const e=[],i=[],s=[];let l=o;const u=o-co+1+dx.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-co?p=dx[h-o+co-1]:h===0&&(p=0),s.push(p);const g=1/(d-2),m=-g,_=1+g,v=[m,m,_,m,_,_,m,m,_,_,m,_],M=6,E=6,T=3,S=2,y=1,P=new Float32Array(T*E*M),L=new Float32Array(S*E*M),C=new Float32Array(y*E*M);for(let G=0;G<M;G++){const O=G%3*2/3-1,B=G>2?0:-1,N=[O,B,0,O+2/3,B,0,O+2/3,B+1,0,O,B,0,O+2/3,B+1,0,O,B+1,0];P.set(N,T*E*G),L.set(v,S*E*G);const R=[G,G,G,G,G,G];C.set(R,y*E*G)}const j=new pi;j.setAttribute("position",new na(P,T)),j.setAttribute("uv",new na(L,S)),j.setAttribute("faceIndex",new na(C,y)),e.push(j),l>co&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function _x(o,e,i){const s=new nr(o,e,i);return s.texture.mapping=qu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Cu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function fR(o,e,i){const s=new Float32Array(Qs),l=new st(0,1,0);return new vs({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:hm(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function vx(){return new vs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hm(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function xx(){return new vs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function hm(){return`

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
	`}function hR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,g=p===bp||p===Tp,m=p===_o||p===vo;if(g||m){let _=e.get(d);const v=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new gx(o)),_=g?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const M=d.image;return g&&M&&M.height>0||m&&M&&l(M)?(i===null&&(i=new gx(o)),_=g?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function l(d){let p=0;const g=6;for(let m=0;m<g;m++)d[m]!==void 0&&p++;return p===g}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function dR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ro("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function pR(o,e,i,s){const l={},u=new WeakMap;function h(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const E in v.attributes)e.remove(v.attributes[E]);v.removeEventListener("dispose",h),delete l[v.id];const M=u.get(v);M&&(e.remove(M),u.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function d(_,v){return l[v.id]===!0||(v.addEventListener("dispose",h),l[v.id]=!0,i.memory.geometries++),v}function p(_){const v=_.attributes;for(const M in v)e.update(v[M],o.ARRAY_BUFFER)}function g(_){const v=[],M=_.index,E=_.attributes.position;let T=0;if(M!==null){const P=M.array;T=M.version;for(let L=0,C=P.length;L<C;L+=3){const j=P[L+0],G=P[L+1],O=P[L+2];v.push(j,G,G,O,O,j)}}else if(E!==void 0){const P=E.array;T=E.version;for(let L=0,C=P.length/3-1;L<C;L+=3){const j=L+0,G=L+1,O=L+2;v.push(j,G,G,O,O,j)}}else return;const S=new(hy(v)?xy:vy)(v,1);S.version=T;const y=u.get(_);y&&e.remove(y),u.set(_,S)}function m(_){const v=u.get(_);if(v){const M=_.index;M!==null&&v.version<M.version&&g(_)}else g(_);return u.get(_)}return{get:d,update:p,getWireframeAttribute:m}}function mR(o,e,i){let s;function l(v){s=v}let u,h;function d(v){u=v.type,h=v.bytesPerElement}function p(v,M){o.drawElements(s,M,u,v*h),i.update(M,s,1)}function g(v,M,E){E!==0&&(o.drawElementsInstanced(s,M,u,v*h,E),i.update(M,s,E))}function m(v,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,u,v,0,E);let S=0;for(let y=0;y<E;y++)S+=M[y];i.update(S,s,1)}function _(v,M,E,T){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<v.length;y++)g(v[y]/h,M[y],T[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,u,v,0,T,0,E);let y=0;for(let P=0;P<E;P++)y+=M[P]*T[P];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=m,this.renderMultiDrawInstances=_}function gR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function _R(o,e,i){const s=new WeakMap,l=new on;function u(h,d,p){const g=h.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=m!==void 0?m.length:0;let v=s.get(d);if(v===void 0||v.count!==_){let R=function(){B.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;v!==void 0&&v.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),T===!0&&(C=2),S===!0&&(C=3);let j=d.attributes.position.count*C,G=1;j>e.maxTextureSize&&(G=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);const O=new Float32Array(j*G*4*_),B=new py(O,j,G,_);B.type=wa,B.needsUpdate=!0;const N=C*4;for(let F=0;F<_;F++){const et=y[F],nt=P[F],pt=L[F],J=j*G*4*F;for(let V=0;V<et.count;V++){const q=V*N;E===!0&&(l.fromBufferAttribute(et,V),O[J+q+0]=l.x,O[J+q+1]=l.y,O[J+q+2]=l.z,O[J+q+3]=0),T===!0&&(l.fromBufferAttribute(nt,V),O[J+q+4]=l.x,O[J+q+5]=l.y,O[J+q+6]=l.z,O[J+q+7]=0),S===!0&&(l.fromBufferAttribute(pt,V),O[J+q+8]=l.x,O[J+q+9]=l.y,O[J+q+10]=l.z,O[J+q+11]=pt.itemSize===4?l.w:1)}}v={count:_,texture:B,size:new de(j,G)},s.set(d,v),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let S=0;S<g.length;S++)E+=g[S];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:u}}function vR(o,e,i,s){let l=new WeakMap;function u(p){const g=s.render.frame,m=p.geometry,_=e.get(p,m);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==g&&(v.update(),l.set(v,g))}return _}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:u,dispose:h}}const wy=new ni,yx=new Ty(1,1),Dy=new py,Ny=new Yb,Uy=new My,Sx=[],Mx=[],Ex=new Float32Array(16),bx=new Float32Array(9),Tx=new Float32Array(4);function bo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=Sx[l];if(u===void 0&&(u=new Float32Array(l),Sx[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function xn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Ku(o,e){let i=Mx[e];i===void 0&&(i=new Int32Array(e),Mx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function xR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function yR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(xn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function ER(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;Tx.set(s),o.uniformMatrix2fv(this.addr,!1,Tx),yn(i,s)}}function bR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;bx.set(s),o.uniformMatrix3fv(this.addr,!1,bx),yn(i,s)}}function TR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;Ex.set(s),o.uniformMatrix4fv(this.addr,!1,Ex),yn(i,s)}}function AR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function RR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function DR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function NR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function UR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function OR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(yx.compareFunction=fy,u=yx):u=wy,i.setTexture2D(e||u,l)}function PR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Ny,l)}function zR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Uy,l)}function BR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Dy,l)}function IR(o){switch(o){case 5126:return xR;case 35664:return yR;case 35665:return SR;case 35666:return MR;case 35674:return ER;case 35675:return bR;case 35676:return TR;case 5124:case 35670:return AR;case 35667:case 35671:return RR;case 35668:case 35672:return CR;case 35669:case 35673:return wR;case 5125:return DR;case 36294:return NR;case 36295:return UR;case 36296:return LR;case 35678:case 36198:case 36298:case 36306:case 35682:return OR;case 35679:case 36299:case 36307:return PR;case 35680:case 36300:case 36308:case 36293:return zR;case 36289:case 36303:case 36311:case 36292:return BR}}function FR(o,e){o.uniform1fv(this.addr,e)}function HR(o,e){const i=bo(e,this.size,2);o.uniform2fv(this.addr,i)}function GR(o,e){const i=bo(e,this.size,3);o.uniform3fv(this.addr,i)}function VR(o,e){const i=bo(e,this.size,4);o.uniform4fv(this.addr,i)}function kR(o,e){const i=bo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function jR(o,e){const i=bo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function XR(o,e){const i=bo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function YR(o,e){o.uniform1iv(this.addr,e)}function qR(o,e){o.uniform2iv(this.addr,e)}function WR(o,e){o.uniform3iv(this.addr,e)}function ZR(o,e){o.uniform4iv(this.addr,e)}function KR(o,e){o.uniform1uiv(this.addr,e)}function QR(o,e){o.uniform2uiv(this.addr,e)}function JR(o,e){o.uniform3uiv(this.addr,e)}function $R(o,e){o.uniform4uiv(this.addr,e)}function tC(o,e,i){const s=this.cache,l=e.length,u=Ku(i,l);xn(s,u)||(o.uniform1iv(this.addr,u),yn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||wy,u[h])}function eC(o,e,i){const s=this.cache,l=e.length,u=Ku(i,l);xn(s,u)||(o.uniform1iv(this.addr,u),yn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Ny,u[h])}function nC(o,e,i){const s=this.cache,l=e.length,u=Ku(i,l);xn(s,u)||(o.uniform1iv(this.addr,u),yn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Uy,u[h])}function iC(o,e,i){const s=this.cache,l=e.length,u=Ku(i,l);xn(s,u)||(o.uniform1iv(this.addr,u),yn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Dy,u[h])}function aC(o){switch(o){case 5126:return FR;case 35664:return HR;case 35665:return GR;case 35666:return VR;case 35674:return kR;case 35675:return jR;case 35676:return XR;case 5124:case 35670:return YR;case 35667:case 35671:return qR;case 35668:case 35672:return WR;case 35669:case 35673:return ZR;case 5125:return KR;case 36294:return QR;case 36295:return JR;case 36296:return $R;case 35678:case 36198:case 36298:case 36306:case 35682:return tC;case 35679:case 36299:case 36307:return eC;case 35680:case 36300:case 36308:case 36293:return nC;case 36289:case 36303:case 36311:case 36292:return iC}}class sC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=IR(i.type)}}class rC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=aC(i.type)}}class oC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const rp=/(\w+)(\])?(\[|\.)?/g;function Ax(o,e){o.seq.push(e),o.map[e.id]=e}function lC(o,e,i){const s=o.name,l=s.length;for(rp.lastIndex=0;;){const u=rp.exec(s),h=rp.lastIndex;let d=u[1];const p=u[2]==="]",g=u[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){Ax(i,g===void 0?new sC(d,o,e):new rC(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new oC(d),Ax(i,_)),i=_}}}class Bu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);lC(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Rx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const cC=37297;let uC=0;function fC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Cx=new he;function hC(o){Ue._getMatrix(Cx,Ue.workingColorSpace,o);const e=`mat3( ${Cx.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Gu:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function wx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+fC(o.getShaderSource(e),h)}else return l}function dC(o,e){const i=hC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function pC(o,e){let i;switch(e){case _b:i="Linear";break;case vb:i="Reinhard";break;case xb:i="Cineon";break;case yb:i="ACESFilmic";break;case Mb:i="AgX";break;case Eb:i="Neutral";break;case Sb:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const wu=new st;function mC(){Ue.getLuminanceCoefficients(wu);const o=wu.x.toFixed(4),e=wu.y.toFixed(4),i=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function _C(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function vC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Al(o){return o!==""}function Dx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xC=/^[ \t]*#include +<([\w\d./]+)>/gm;function em(o){return o.replace(xC,SC)}const yC=new Map;function SC(o,e){let i=pe[e];if(i===void 0){const s=yC.get(e);if(s!==void 0)i=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return em(i)}const MC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ux(o){return o.replace(MC,EC)}function EC(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Lx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Kx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Qx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ca&&(e="SHADOWMAP_TYPE_VSM"),e}function TC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case _o:case vo:e="ENVMAP_TYPE_CUBE";break;case qu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function AC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case vo:e="ENVMAP_MODE_REFRACTION";break}return e}function RC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Jx:e="ENVMAP_BLENDING_MULTIPLY";break;case mb:e="ENVMAP_BLENDING_MIX";break;case gb:e="ENVMAP_BLENDING_ADD";break}return e}function CC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function wC(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=bC(i),g=TC(i),m=AC(i),_=RC(i),v=CC(i),M=gC(i),E=_C(u),T=l.createProgram();let S,y,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Al).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Al).join(`
`),y.length>0&&(y+=`
`)):(S=[Lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),y=[Lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==gs?"#define TONE_MAPPING":"",i.toneMapping!==gs?pe.tonemapping_pars_fragment:"",i.toneMapping!==gs?pC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,dC("linearToOutputTexel",i.outputColorSpace),mC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Al).join(`
`)),h=em(h),h=Dx(h,i),h=Nx(h,i),d=em(d),d=Dx(d,i),d=Nx(d,i),h=Ux(h),d=Ux(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===Fv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Fv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=P+S+h,C=P+y+d,j=Rx(l,l.VERTEX_SHADER,L),G=Rx(l,l.FRAGMENT_SHADER,C);l.attachShader(T,j),l.attachShader(T,G),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(F){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(T).trim(),nt=l.getShaderInfoLog(j).trim(),pt=l.getShaderInfoLog(G).trim();let J=!0,V=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(J=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,j,G);else{const q=wx(l,j,"vertex"),Y=wx(l,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+et+`
`+q+`
`+Y)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(nt===""||pt==="")&&(V=!1);V&&(F.diagnostics={runnable:J,programLog:et,vertexShader:{log:nt,prefix:S},fragmentShader:{log:pt,prefix:y}})}l.deleteShader(j),l.deleteShader(G),B=new Bu(l,T),N=vC(l,T)}let B;this.getUniforms=function(){return B===void 0&&O(this),B};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(T,cC)),R},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=uC++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=j,this.fragmentShader=G,this}let DC=0;class NC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new UC(e),i.set(e,s)),s}}class UC{constructor(e){this.id=DC++,this.code=e,this.usedTimes=0}}function LC(o,e,i,s,l,u,h){const d=new my,p=new NC,g=new Set,m=[],_=l.logarithmicDepthBuffer,v=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return g.add(N),N===0?"uv":`uv${N}`}function S(N,R,F,et,nt){const pt=et.fog,J=nt.geometry,V=N.isMeshStandardMaterial?et.environment:null,q=(N.isMeshStandardMaterial?i:e).get(N.envMap||V),Y=q&&q.mapping===qu?q.image.height:null,ut=E[N.type];N.precision!==null&&(M=l.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const dt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,St=dt!==void 0?dt.length:0;let Lt=0;J.morphAttributes.position!==void 0&&(Lt=1),J.morphAttributes.normal!==void 0&&(Lt=2),J.morphAttributes.color!==void 0&&(Lt=3);let Kt,b,H,rt;if(ut){const Re=ta[ut];Kt=Re.vertexShader,b=Re.fragmentShader}else Kt=N.vertexShader,b=N.fragmentShader,p.update(N),H=p.getVertexShaderID(N),rt=p.getFragmentShaderID(N);const ot=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Ot=nt.isInstancedMesh===!0,At=nt.isBatchedMesh===!0,Rt=!!N.map,zt=!!N.matcap,ne=!!q,k=!!N.aoMap,nn=!!N.lightMap,se=!!N.bumpMap,Qt=!!N.normalMap,wt=!!N.displacementMap,ge=!!N.emissiveMap,Yt=!!N.metalnessMap,z=!!N.roughnessMap,w=N.anisotropy>0,lt=N.clearcoat>0,xt=N.dispersion>0,Mt=N.iridescence>0,vt=N.sheen>0,qt=N.transmission>0,Bt=w&&!!N.anisotropyMap,Ht=lt&&!!N.clearcoatMap,ve=lt&&!!N.clearcoatNormalMap,Tt=lt&&!!N.clearcoatRoughnessMap,jt=Mt&&!!N.iridescenceMap,$t=Mt&&!!N.iridescenceThicknessMap,ae=vt&&!!N.sheenColorMap,kt=vt&&!!N.sheenRoughnessMap,_e=!!N.specularMap,ce=!!N.specularColorMap,Ie=!!N.specularIntensityMap,W=qt&&!!N.transmissionMap,It=qt&&!!N.thicknessMap,mt=!!N.gradientMap,yt=!!N.alphaMap,Ft=N.alphaTest>0,Gt=!!N.alphaHash,le=!!N.extensions;let Qe=gs;N.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const Sn={shaderID:ut,shaderType:N.type,shaderName:N.name,vertexShader:Kt,fragmentShader:b,defines:N.defines,customVertexShaderID:H,customFragmentShaderID:rt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:At,batchingColor:At&&nt._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&nt.instanceColor!==null,instancingMorph:Ot&&nt.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ot===null?o.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:So,alphaToCoverage:!!N.alphaToCoverage,map:Rt,matcap:zt,envMap:ne,envMapMode:ne&&q.mapping,envMapCubeUVHeight:Y,aoMap:k,lightMap:nn,bumpMap:se,normalMap:Qt,displacementMap:v&&wt,emissiveMap:ge,normalMapObjectSpace:Qt&&N.normalMapType===Rb,normalMapTangentSpace:Qt&&N.normalMapType===uy,metalnessMap:Yt,roughnessMap:z,anisotropy:w,anisotropyMap:Bt,clearcoat:lt,clearcoatMap:Ht,clearcoatNormalMap:ve,clearcoatRoughnessMap:Tt,dispersion:xt,iridescence:Mt,iridescenceMap:jt,iridescenceThicknessMap:$t,sheen:vt,sheenColorMap:ae,sheenRoughnessMap:kt,specularMap:_e,specularColorMap:ce,specularIntensityMap:Ie,transmission:qt,transmissionMap:W,thicknessMap:It,gradientMap:mt,opaque:N.transparent===!1&&N.blending===fo&&N.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ft,alphaHash:Gt,combine:N.combine,mapUv:Rt&&T(N.map.channel),aoMapUv:k&&T(N.aoMap.channel),lightMapUv:nn&&T(N.lightMap.channel),bumpMapUv:se&&T(N.bumpMap.channel),normalMapUv:Qt&&T(N.normalMap.channel),displacementMapUv:wt&&T(N.displacementMap.channel),emissiveMapUv:ge&&T(N.emissiveMap.channel),metalnessMapUv:Yt&&T(N.metalnessMap.channel),roughnessMapUv:z&&T(N.roughnessMap.channel),anisotropyMapUv:Bt&&T(N.anisotropyMap.channel),clearcoatMapUv:Ht&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:ve&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:kt&&T(N.sheenRoughnessMap.channel),specularMapUv:_e&&T(N.specularMap.channel),specularColorMapUv:ce&&T(N.specularColorMap.channel),specularIntensityMapUv:Ie&&T(N.specularIntensityMap.channel),transmissionMapUv:W&&T(N.transmissionMap.channel),thicknessMapUv:It&&T(N.thicknessMap.channel),alphaMapUv:yt&&T(N.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Qt||w),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!J.attributes.uv&&(Rt||yt),fog:!!pt,useFog:N.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Et,skinning:nt.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Lt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Rt&&N.map.isVideoTexture===!0&&Ue.getTransfer(N.map.colorSpace)===He,decodeVideoTextureEmissive:ge&&N.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(N.emissiveMap.colorSpace)===He,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Bi,flipSided:N.side===ei,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:le&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&N.extensions.multiDraw===!0||At)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Sn.vertexUv1s=g.has(1),Sn.vertexUv2s=g.has(2),Sn.vertexUv3s=g.has(3),g.clear(),Sn}function y(N){const R=[];if(N.shaderID?R.push(N.shaderID):(R.push(N.customVertexShaderID),R.push(N.customFragmentShaderID)),N.defines!==void 0)for(const F in N.defines)R.push(F),R.push(N.defines[F]);return N.isRawShaderMaterial===!1&&(P(R,N),L(R,N),R.push(o.outputColorSpace)),R.push(N.customProgramCacheKey),R.join()}function P(N,R){N.push(R.precision),N.push(R.outputColorSpace),N.push(R.envMapMode),N.push(R.envMapCubeUVHeight),N.push(R.mapUv),N.push(R.alphaMapUv),N.push(R.lightMapUv),N.push(R.aoMapUv),N.push(R.bumpMapUv),N.push(R.normalMapUv),N.push(R.displacementMapUv),N.push(R.emissiveMapUv),N.push(R.metalnessMapUv),N.push(R.roughnessMapUv),N.push(R.anisotropyMapUv),N.push(R.clearcoatMapUv),N.push(R.clearcoatNormalMapUv),N.push(R.clearcoatRoughnessMapUv),N.push(R.iridescenceMapUv),N.push(R.iridescenceThicknessMapUv),N.push(R.sheenColorMapUv),N.push(R.sheenRoughnessMapUv),N.push(R.specularMapUv),N.push(R.specularColorMapUv),N.push(R.specularIntensityMapUv),N.push(R.transmissionMapUv),N.push(R.thicknessMapUv),N.push(R.combine),N.push(R.fogExp2),N.push(R.sizeAttenuation),N.push(R.morphTargetsCount),N.push(R.morphAttributeCount),N.push(R.numDirLights),N.push(R.numPointLights),N.push(R.numSpotLights),N.push(R.numSpotLightMaps),N.push(R.numHemiLights),N.push(R.numRectAreaLights),N.push(R.numDirLightShadows),N.push(R.numPointLightShadows),N.push(R.numSpotLightShadows),N.push(R.numSpotLightShadowsWithMaps),N.push(R.numLightProbes),N.push(R.shadowMapType),N.push(R.toneMapping),N.push(R.numClippingPlanes),N.push(R.numClipIntersection),N.push(R.depthPacking)}function L(N,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),N.push(d.mask)}function C(N){const R=E[N.type];let F;if(R){const et=ta[R];F=sT.clone(et.uniforms)}else F=N.uniforms;return F}function j(N,R){let F;for(let et=0,nt=m.length;et<nt;et++){const pt=m[et];if(pt.cacheKey===R){F=pt,++F.usedTimes;break}}return F===void 0&&(F=new wC(o,R,N,u),m.push(F)),F}function G(N){if(--N.usedTimes===0){const R=m.indexOf(N);m[R]=m[m.length-1],m.pop(),N.destroy()}}function O(N){p.remove(N)}function B(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:C,acquireProgram:j,releaseProgram:G,releaseShaderCache:O,programs:m,dispose:B}}function OC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function PC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Ox(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Px(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(_,v,M,E,T,S){let y=o[e];return y===void 0?(y={id:_.id,object:_,geometry:v,material:M,groupOrder:E,renderOrder:_.renderOrder,z:T,group:S},o[e]=y):(y.id=_.id,y.object=_,y.geometry=v,y.material=M,y.groupOrder=E,y.renderOrder=_.renderOrder,y.z=T,y.group=S),e++,y}function d(_,v,M,E,T,S){const y=h(_,v,M,E,T,S);M.transmission>0?s.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(_,v,M,E,T,S){const y=h(_,v,M,E,T,S);M.transmission>0?s.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function g(_,v){i.length>1&&i.sort(_||PC),s.length>1&&s.sort(v||Ox),l.length>1&&l.sort(v||Ox)}function m(){for(let _=e,v=o.length;_<v;_++){const M=o[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:p,finish:m,sort:g}}function zC(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new Px,o.set(s,[h])):l>=u.length?(h=new Px,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function BC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new st,color:new Ae};break;case"SpotLight":i={position:new st,direction:new st,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new st,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":i={direction:new st,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":i={color:new Ae,position:new st,halfWidth:new st,halfHeight:new st};break}return o[e.id]=i,i}}}function IC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let FC=0;function HC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function GC(o){const e=new BC,i=IC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new st);const l=new st,u=new en,h=new en;function d(g){let m=0,_=0,v=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let M=0,E=0,T=0,S=0,y=0,P=0,L=0,C=0,j=0,G=0,O=0;g.sort(HC);for(let N=0,R=g.length;N<R;N++){const F=g[N],et=F.color,nt=F.intensity,pt=F.distance,J=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)m+=et.r*nt,_+=et.g*nt,v+=et.b*nt;else if(F.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(F.sh.coefficients[V],nt);O++}else if(F.isDirectionalLight){const V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const q=F.shadow,Y=i.get(F);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,s.directionalShadow[M]=Y,s.directionalShadowMap[M]=J,s.directionalShadowMatrix[M]=F.shadow.matrix,P++}s.directional[M]=V,M++}else if(F.isSpotLight){const V=e.get(F);V.position.setFromMatrixPosition(F.matrixWorld),V.color.copy(et).multiplyScalar(nt),V.distance=pt,V.coneCos=Math.cos(F.angle),V.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),V.decay=F.decay,s.spot[T]=V;const q=F.shadow;if(F.map&&(s.spotLightMap[j]=F.map,j++,q.updateMatrices(F),F.castShadow&&G++),s.spotLightMatrix[T]=q.matrix,F.castShadow){const Y=i.get(F);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,s.spotShadow[T]=Y,s.spotShadowMap[T]=J,C++}T++}else if(F.isRectAreaLight){const V=e.get(F);V.color.copy(et).multiplyScalar(nt),V.halfWidth.set(F.width*.5,0,0),V.halfHeight.set(0,F.height*.5,0),s.rectArea[S]=V,S++}else if(F.isPointLight){const V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),V.distance=F.distance,V.decay=F.decay,F.castShadow){const q=F.shadow,Y=i.get(F);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,s.pointShadow[E]=Y,s.pointShadowMap[E]=J,s.pointShadowMatrix[E]=F.shadow.matrix,L++}s.point[E]=V,E++}else if(F.isHemisphereLight){const V=e.get(F);V.skyColor.copy(F.color).multiplyScalar(nt),V.groundColor.copy(F.groundColor).multiplyScalar(nt),s.hemi[y]=V,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2)),s.ambient[0]=m,s.ambient[1]=_,s.ambient[2]=v;const B=s.hash;(B.directionalLength!==M||B.pointLength!==E||B.spotLength!==T||B.rectAreaLength!==S||B.hemiLength!==y||B.numDirectionalShadows!==P||B.numPointShadows!==L||B.numSpotShadows!==C||B.numSpotMaps!==j||B.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=S,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+j-G,s.spotLightMap.length=j,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=O,B.directionalLength=M,B.pointLength=E,B.spotLength=T,B.rectAreaLength=S,B.hemiLength=y,B.numDirectionalShadows=P,B.numPointShadows=L,B.numSpotShadows=C,B.numSpotMaps=j,B.numLightProbes=O,s.version=FC++)}function p(g,m){let _=0,v=0,M=0,E=0,T=0;const S=m.matrixWorldInverse;for(let y=0,P=g.length;y<P;y++){const L=g[y];if(L.isDirectionalLight){const C=s.directional[_];C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),_++}else if(L.isSpotLight){const C=s.spot[M];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),M++}else if(L.isRectAreaLight){const C=s.rectArea[E];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),h.identity(),u.copy(L.matrixWorld),u.premultiply(S),h.extractRotation(u),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const C=s.point[v];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),v++}else if(L.isHemisphereLight){const C=s.hemi[T];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(S),T++}}}return{setup:d,setupView:p,state:s}}function zx(o){const e=new GC(o),i=[],s=[];function l(m){g.camera=m,i.length=0,s.length=0}function u(m){i.push(m)}function h(m){s.push(m)}function d(){e.setup(i)}function p(m){e.setupView(i,m)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:h}}function VC(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new zx(o),e.set(l,[d])):u>=h.length?(d=new zx(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const kC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jC=`uniform sampler2D shadow_pass;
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
}`;function XC(o,e,i){let s=new fm;const l=new de,u=new de,h=new on,d=new pT({depthPacking:Ab}),p=new mT,g={},m=i.maxTextureSize,_={[_s]:ei,[ei]:_s,[Bi]:Bi},v=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:kC,fragmentShader:jC}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const E=new pi;E.setAttribute("position",new na(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Hi(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kx;let y=this.type;this.render=function(G,O,B){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||G.length===0)return;const N=o.getRenderTarget(),R=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),et=o.state;et.setBlending(ms),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const nt=y!==Ca&&this.type===Ca,pt=y===Ca&&this.type!==Ca;for(let J=0,V=G.length;J<V;J++){const q=G[J],Y=q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const ut=Y.getFrameExtents();if(l.multiply(ut),u.copy(Y.mapSize),(l.x>m||l.y>m)&&(l.x>m&&(u.x=Math.floor(m/ut.x),l.x=u.x*ut.x,Y.mapSize.x=u.x),l.y>m&&(u.y=Math.floor(m/ut.y),l.y=u.y*ut.y,Y.mapSize.y=u.y)),Y.map===null||nt===!0||pt===!0){const St=this.type!==Ca?{minFilter:Gi,magFilter:Gi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new nr(l.x,l.y,St),Y.map.texture.name=q.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const dt=Y.getViewportCount();for(let St=0;St<dt;St++){const Lt=Y.getViewport(St);h.set(u.x*Lt.x,u.y*Lt.y,u.x*Lt.z,u.y*Lt.w),et.viewport(h),Y.updateMatrices(q,St),s=Y.getFrustum(),C(O,B,Y.camera,q,this.type)}Y.isPointLightShadow!==!0&&this.type===Ca&&P(Y,B),Y.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(N,R,F)};function P(G,O){const B=e.update(T);v.defines.VSM_SAMPLES!==G.blurSamples&&(v.defines.VSM_SAMPLES=G.blurSamples,M.defines.VSM_SAMPLES=G.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new nr(l.x,l.y)),v.uniforms.shadow_pass.value=G.map.texture,v.uniforms.resolution.value=G.mapSize,v.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(O,null,B,v,T,null),M.uniforms.shadow_pass.value=G.mapPass.texture,M.uniforms.resolution.value=G.mapSize,M.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(O,null,B,M,T,null)}function L(G,O,B,N){let R=null;const F=B.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(F!==void 0)R=F;else if(R=B.isPointLight===!0?p:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const et=R.uuid,nt=O.uuid;let pt=g[et];pt===void 0&&(pt={},g[et]=pt);let J=pt[nt];J===void 0&&(J=R.clone(),pt[nt]=J,O.addEventListener("dispose",j)),R=J}if(R.visible=O.visible,R.wireframe=O.wireframe,N===Ca?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:_[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,B.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const et=o.properties.get(R);et.light=B}return R}function C(G,O,B,N,R){if(G.visible===!1)return;if(G.layers.test(O.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&R===Ca)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,G.matrixWorld);const nt=e.update(G),pt=G.material;if(Array.isArray(pt)){const J=nt.groups;for(let V=0,q=J.length;V<q;V++){const Y=J[V],ut=pt[Y.materialIndex];if(ut&&ut.visible){const dt=L(G,ut,N,R);G.onBeforeShadow(o,G,O,B,nt,dt,Y),o.renderBufferDirect(B,null,nt,dt,G,Y),G.onAfterShadow(o,G,O,B,nt,dt,Y)}}}else if(pt.visible){const J=L(G,pt,N,R);G.onBeforeShadow(o,G,O,B,nt,J,null),o.renderBufferDirect(B,null,nt,J,G,null),G.onAfterShadow(o,G,O,B,nt,J,null)}}const et=G.children;for(let nt=0,pt=et.length;nt<pt;nt++)C(et[nt],O,B,N,R)}function j(G){G.target.removeEventListener("dispose",j);for(const B in g){const N=g[B],R=G.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}const YC={[_p]:vp,[xp]:Mp,[yp]:Ep,[go]:Sp,[vp]:_p,[Mp]:xp,[Ep]:yp,[Sp]:go};function qC(o,e){function i(){let W=!1;const It=new on;let mt=null;const yt=new on(0,0,0,0);return{setMask:function(Ft){mt!==Ft&&!W&&(o.colorMask(Ft,Ft,Ft,Ft),mt=Ft)},setLocked:function(Ft){W=Ft},setClear:function(Ft,Gt,le,Qe,Sn){Sn===!0&&(Ft*=Qe,Gt*=Qe,le*=Qe),It.set(Ft,Gt,le,Qe),yt.equals(It)===!1&&(o.clearColor(Ft,Gt,le,Qe),yt.copy(It))},reset:function(){W=!1,mt=null,yt.set(-1,0,0,0)}}}function s(){let W=!1,It=!1,mt=null,yt=null,Ft=null;return{setReversed:function(Gt){if(It!==Gt){const le=e.get("EXT_clip_control");It?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT);const Qe=Ft;Ft=null,this.setClear(Qe)}It=Gt},getReversed:function(){return It},setTest:function(Gt){Gt?ot(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(Gt){mt!==Gt&&!W&&(o.depthMask(Gt),mt=Gt)},setFunc:function(Gt){if(It&&(Gt=YC[Gt]),yt!==Gt){switch(Gt){case _p:o.depthFunc(o.NEVER);break;case vp:o.depthFunc(o.ALWAYS);break;case xp:o.depthFunc(o.LESS);break;case go:o.depthFunc(o.LEQUAL);break;case yp:o.depthFunc(o.EQUAL);break;case Sp:o.depthFunc(o.GEQUAL);break;case Mp:o.depthFunc(o.GREATER);break;case Ep:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=Gt}},setLocked:function(Gt){W=Gt},setClear:function(Gt){Ft!==Gt&&(It&&(Gt=1-Gt),o.clearDepth(Gt),Ft=Gt)},reset:function(){W=!1,mt=null,yt=null,Ft=null,It=!1}}}function l(){let W=!1,It=null,mt=null,yt=null,Ft=null,Gt=null,le=null,Qe=null,Sn=null;return{setTest:function(Re){W||(Re?ot(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(Re){It!==Re&&!W&&(o.stencilMask(Re),It=Re)},setFunc:function(Re,We,Mn){(mt!==Re||yt!==We||Ft!==Mn)&&(o.stencilFunc(Re,We,Mn),mt=Re,yt=We,Ft=Mn)},setOp:function(Re,We,Mn){(Gt!==Re||le!==We||Qe!==Mn)&&(o.stencilOp(Re,We,Mn),Gt=Re,le=We,Qe=Mn)},setLocked:function(Re){W=Re},setClear:function(Re){Sn!==Re&&(o.clearStencil(Re),Sn=Re)},reset:function(){W=!1,It=null,mt=null,yt=null,Ft=null,Gt=null,le=null,Qe=null,Sn=null}}}const u=new i,h=new s,d=new l,p=new WeakMap,g=new WeakMap;let m={},_={},v=new WeakMap,M=[],E=null,T=!1,S=null,y=null,P=null,L=null,C=null,j=null,G=null,O=new Ae(0,0,0),B=0,N=!1,R=null,F=null,et=null,nt=null,pt=null;const J=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,q=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=q>=1):Y.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=q>=2);let ut=null,dt={};const St=o.getParameter(o.SCISSOR_BOX),Lt=o.getParameter(o.VIEWPORT),Kt=new on().fromArray(St),b=new on().fromArray(Lt);function H(W,It,mt,yt){const Ft=new Uint8Array(4),Gt=o.createTexture();o.bindTexture(W,Gt),o.texParameteri(W,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(W,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let le=0;le<mt;le++)W===o.TEXTURE_3D||W===o.TEXTURE_2D_ARRAY?o.texImage3D(It,0,o.RGBA,1,1,yt,0,o.RGBA,o.UNSIGNED_BYTE,Ft):o.texImage2D(It+le,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ft);return Gt}const rt={};rt[o.TEXTURE_2D]=H(o.TEXTURE_2D,o.TEXTURE_2D,1),rt[o.TEXTURE_CUBE_MAP]=H(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[o.TEXTURE_2D_ARRAY]=H(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),rt[o.TEXTURE_3D]=H(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ot(o.DEPTH_TEST),h.setFunc(go),se(!1),Qt(Lv),ot(o.CULL_FACE),k(ms);function ot(W){m[W]!==!0&&(o.enable(W),m[W]=!0)}function Et(W){m[W]!==!1&&(o.disable(W),m[W]=!1)}function Ot(W,It){return _[W]!==It?(o.bindFramebuffer(W,It),_[W]=It,W===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=It),W===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=It),!0):!1}function At(W,It){let mt=M,yt=!1;if(W){mt=v.get(It),mt===void 0&&(mt=[],v.set(It,mt));const Ft=W.textures;if(mt.length!==Ft.length||mt[0]!==o.COLOR_ATTACHMENT0){for(let Gt=0,le=Ft.length;Gt<le;Gt++)mt[Gt]=o.COLOR_ATTACHMENT0+Gt;mt.length=Ft.length,yt=!0}}else mt[0]!==o.BACK&&(mt[0]=o.BACK,yt=!0);yt&&o.drawBuffers(mt)}function Rt(W){return E!==W?(o.useProgram(W),E=W,!0):!1}const zt={[Ks]:o.FUNC_ADD,[JE]:o.FUNC_SUBTRACT,[$E]:o.FUNC_REVERSE_SUBTRACT};zt[tb]=o.MIN,zt[eb]=o.MAX;const ne={[nb]:o.ZERO,[ib]:o.ONE,[ab]:o.SRC_COLOR,[mp]:o.SRC_ALPHA,[ub]:o.SRC_ALPHA_SATURATE,[lb]:o.DST_COLOR,[rb]:o.DST_ALPHA,[sb]:o.ONE_MINUS_SRC_COLOR,[gp]:o.ONE_MINUS_SRC_ALPHA,[cb]:o.ONE_MINUS_DST_COLOR,[ob]:o.ONE_MINUS_DST_ALPHA,[fb]:o.CONSTANT_COLOR,[hb]:o.ONE_MINUS_CONSTANT_COLOR,[db]:o.CONSTANT_ALPHA,[pb]:o.ONE_MINUS_CONSTANT_ALPHA};function k(W,It,mt,yt,Ft,Gt,le,Qe,Sn,Re){if(W===ms){T===!0&&(Et(o.BLEND),T=!1);return}if(T===!1&&(ot(o.BLEND),T=!0),W!==QE){if(W!==S||Re!==N){if((y!==Ks||C!==Ks)&&(o.blendEquation(o.FUNC_ADD),y=Ks,C=Ks),Re)switch(W){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ov:o.blendFunc(o.ONE,o.ONE);break;case Pv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ov:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Pv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}P=null,L=null,j=null,G=null,O.set(0,0,0),B=0,S=W,N=Re}return}Ft=Ft||It,Gt=Gt||mt,le=le||yt,(It!==y||Ft!==C)&&(o.blendEquationSeparate(zt[It],zt[Ft]),y=It,C=Ft),(mt!==P||yt!==L||Gt!==j||le!==G)&&(o.blendFuncSeparate(ne[mt],ne[yt],ne[Gt],ne[le]),P=mt,L=yt,j=Gt,G=le),(Qe.equals(O)===!1||Sn!==B)&&(o.blendColor(Qe.r,Qe.g,Qe.b,Sn),O.copy(Qe),B=Sn),S=W,N=!1}function nn(W,It){W.side===Bi?Et(o.CULL_FACE):ot(o.CULL_FACE);let mt=W.side===ei;It&&(mt=!mt),se(mt),W.blending===fo&&W.transparent===!1?k(ms):k(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),h.setFunc(W.depthFunc),h.setTest(W.depthTest),h.setMask(W.depthWrite),u.setMask(W.colorWrite);const yt=W.stencilWrite;d.setTest(yt),yt&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ge(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ot(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(W){R!==W&&(W?o.frontFace(o.CW):o.frontFace(o.CCW),R=W)}function Qt(W){W!==ZE?(ot(o.CULL_FACE),W!==F&&(W===Lv?o.cullFace(o.BACK):W===KE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),F=W}function wt(W){W!==et&&(V&&o.lineWidth(W),et=W)}function ge(W,It,mt){W?(ot(o.POLYGON_OFFSET_FILL),(nt!==It||pt!==mt)&&(o.polygonOffset(It,mt),nt=It,pt=mt)):Et(o.POLYGON_OFFSET_FILL)}function Yt(W){W?ot(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function z(W){W===void 0&&(W=o.TEXTURE0+J-1),ut!==W&&(o.activeTexture(W),ut=W)}function w(W,It,mt){mt===void 0&&(ut===null?mt=o.TEXTURE0+J-1:mt=ut);let yt=dt[mt];yt===void 0&&(yt={type:void 0,texture:void 0},dt[mt]=yt),(yt.type!==W||yt.texture!==It)&&(ut!==mt&&(o.activeTexture(mt),ut=mt),o.bindTexture(W,It||rt[W]),yt.type=W,yt.texture=It)}function lt(){const W=dt[ut];W!==void 0&&W.type!==void 0&&(o.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function xt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{o.texSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{o.texSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Bt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ht(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ve(){try{o.texStorage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{o.texStorage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function jt(){try{o.texImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $t(){try{o.texImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(W){Kt.equals(W)===!1&&(o.scissor(W.x,W.y,W.z,W.w),Kt.copy(W))}function kt(W){b.equals(W)===!1&&(o.viewport(W.x,W.y,W.z,W.w),b.copy(W))}function _e(W,It){let mt=g.get(It);mt===void 0&&(mt=new WeakMap,g.set(It,mt));let yt=mt.get(W);yt===void 0&&(yt=o.getUniformBlockIndex(It,W.name),mt.set(W,yt))}function ce(W,It){const yt=g.get(It).get(W);p.get(It)!==yt&&(o.uniformBlockBinding(It,yt,W.__bindingPointIndex),p.set(It,yt))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),m={},ut=null,dt={},_={},v=new WeakMap,M=[],E=null,T=!1,S=null,y=null,P=null,L=null,C=null,j=null,G=null,O=new Ae(0,0,0),B=0,N=!1,R=null,F=null,et=null,nt=null,pt=null,Kt.set(0,0,o.canvas.width,o.canvas.height),b.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:ot,disable:Et,bindFramebuffer:Ot,drawBuffers:At,useProgram:Rt,setBlending:k,setMaterial:nn,setFlipSided:se,setCullFace:Qt,setLineWidth:wt,setPolygonOffset:ge,setScissorTest:Yt,activeTexture:z,bindTexture:w,unbindTexture:lt,compressedTexImage2D:xt,compressedTexImage3D:Mt,texImage2D:jt,texImage3D:$t,updateUBOMapping:_e,uniformBlockBinding:ce,texStorage2D:ve,texStorage3D:Tt,texSubImage2D:vt,texSubImage3D:qt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ht,scissor:ae,viewport:kt,reset:Ie}}function WC(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new de,m=new WeakMap;let _;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(z,w){return M?new OffscreenCanvas(z,w):ku("canvas")}function T(z,w,lt){let xt=1;const Mt=Yt(z);if((Mt.width>lt||Mt.height>lt)&&(xt=lt/Math.max(Mt.width,Mt.height)),xt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const vt=Math.floor(xt*Mt.width),qt=Math.floor(xt*Mt.height);_===void 0&&(_=E(vt,qt));const Bt=w?E(vt,qt):_;return Bt.width=vt,Bt.height=qt,Bt.getContext("2d").drawImage(z,0,0,vt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+vt+"x"+qt+")."),Bt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),z;return z}function S(z){return z.generateMipmaps}function y(z){o.generateMipmap(z)}function P(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(z,w,lt,xt,Mt=!1){if(z!==null){if(o[z]!==void 0)return o[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let vt=w;if(w===o.RED&&(lt===o.FLOAT&&(vt=o.R32F),lt===o.HALF_FLOAT&&(vt=o.R16F),lt===o.UNSIGNED_BYTE&&(vt=o.R8)),w===o.RED_INTEGER&&(lt===o.UNSIGNED_BYTE&&(vt=o.R8UI),lt===o.UNSIGNED_SHORT&&(vt=o.R16UI),lt===o.UNSIGNED_INT&&(vt=o.R32UI),lt===o.BYTE&&(vt=o.R8I),lt===o.SHORT&&(vt=o.R16I),lt===o.INT&&(vt=o.R32I)),w===o.RG&&(lt===o.FLOAT&&(vt=o.RG32F),lt===o.HALF_FLOAT&&(vt=o.RG16F),lt===o.UNSIGNED_BYTE&&(vt=o.RG8)),w===o.RG_INTEGER&&(lt===o.UNSIGNED_BYTE&&(vt=o.RG8UI),lt===o.UNSIGNED_SHORT&&(vt=o.RG16UI),lt===o.UNSIGNED_INT&&(vt=o.RG32UI),lt===o.BYTE&&(vt=o.RG8I),lt===o.SHORT&&(vt=o.RG16I),lt===o.INT&&(vt=o.RG32I)),w===o.RGB_INTEGER&&(lt===o.UNSIGNED_BYTE&&(vt=o.RGB8UI),lt===o.UNSIGNED_SHORT&&(vt=o.RGB16UI),lt===o.UNSIGNED_INT&&(vt=o.RGB32UI),lt===o.BYTE&&(vt=o.RGB8I),lt===o.SHORT&&(vt=o.RGB16I),lt===o.INT&&(vt=o.RGB32I)),w===o.RGBA_INTEGER&&(lt===o.UNSIGNED_BYTE&&(vt=o.RGBA8UI),lt===o.UNSIGNED_SHORT&&(vt=o.RGBA16UI),lt===o.UNSIGNED_INT&&(vt=o.RGBA32UI),lt===o.BYTE&&(vt=o.RGBA8I),lt===o.SHORT&&(vt=o.RGBA16I),lt===o.INT&&(vt=o.RGBA32I)),w===o.RGB&&lt===o.UNSIGNED_INT_5_9_9_9_REV&&(vt=o.RGB9_E5),w===o.RGBA){const qt=Mt?Gu:Ue.getTransfer(xt);lt===o.FLOAT&&(vt=o.RGBA32F),lt===o.HALF_FLOAT&&(vt=o.RGBA16F),lt===o.UNSIGNED_BYTE&&(vt=qt===He?o.SRGB8_ALPHA8:o.RGBA8),lt===o.UNSIGNED_SHORT_4_4_4_4&&(vt=o.RGBA4),lt===o.UNSIGNED_SHORT_5_5_5_1&&(vt=o.RGB5_A1)}return(vt===o.R16F||vt===o.R32F||vt===o.RG16F||vt===o.RG32F||vt===o.RGBA16F||vt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),vt}function C(z,w){let lt;return z?w===null||w===er||w===xo?lt=o.DEPTH24_STENCIL8:w===wa?lt=o.DEPTH32F_STENCIL8:w===Nl&&(lt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===er||w===xo?lt=o.DEPTH_COMPONENT24:w===wa?lt=o.DEPTH_COMPONENT32F:w===Nl&&(lt=o.DEPTH_COMPONENT16),lt}function j(z,w){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==Gi&&z.minFilter!==ea?Math.log2(Math.max(w.width,w.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?w.mipmaps.length:1}function G(z){const w=z.target;w.removeEventListener("dispose",G),B(w),w.isVideoTexture&&m.delete(w)}function O(z){const w=z.target;w.removeEventListener("dispose",O),R(w)}function B(z){const w=s.get(z);if(w.__webglInit===void 0)return;const lt=z.source,xt=v.get(lt);if(xt){const Mt=xt[w.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&N(z),Object.keys(xt).length===0&&v.delete(lt)}s.remove(z)}function N(z){const w=s.get(z);o.deleteTexture(w.__webglTexture);const lt=z.source,xt=v.get(lt);delete xt[w.__cacheKey],h.memory.textures--}function R(z){const w=s.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),s.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(w.__webglFramebuffer[xt]))for(let Mt=0;Mt<w.__webglFramebuffer[xt].length;Mt++)o.deleteFramebuffer(w.__webglFramebuffer[xt][Mt]);else o.deleteFramebuffer(w.__webglFramebuffer[xt]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[xt])}else{if(Array.isArray(w.__webglFramebuffer))for(let xt=0;xt<w.__webglFramebuffer.length;xt++)o.deleteFramebuffer(w.__webglFramebuffer[xt]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let xt=0;xt<w.__webglColorRenderbuffer.length;xt++)w.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[xt]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const lt=z.textures;for(let xt=0,Mt=lt.length;xt<Mt;xt++){const vt=s.get(lt[xt]);vt.__webglTexture&&(o.deleteTexture(vt.__webglTexture),h.memory.textures--),s.remove(lt[xt])}s.remove(z)}let F=0;function et(){F=0}function nt(){const z=F;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),F+=1,z}function pt(z){const w=[];return w.push(z.wrapS),w.push(z.wrapT),w.push(z.wrapR||0),w.push(z.magFilter),w.push(z.minFilter),w.push(z.anisotropy),w.push(z.internalFormat),w.push(z.format),w.push(z.type),w.push(z.generateMipmaps),w.push(z.premultiplyAlpha),w.push(z.flipY),w.push(z.unpackAlignment),w.push(z.colorSpace),w.join()}function J(z,w){const lt=s.get(z);if(z.isVideoTexture&&wt(z),z.isRenderTargetTexture===!1&&z.version>0&&lt.__version!==z.version){const xt=z.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{b(lt,z,w);return}}i.bindTexture(o.TEXTURE_2D,lt.__webglTexture,o.TEXTURE0+w)}function V(z,w){const lt=s.get(z);if(z.version>0&&lt.__version!==z.version){b(lt,z,w);return}i.bindTexture(o.TEXTURE_2D_ARRAY,lt.__webglTexture,o.TEXTURE0+w)}function q(z,w){const lt=s.get(z);if(z.version>0&&lt.__version!==z.version){b(lt,z,w);return}i.bindTexture(o.TEXTURE_3D,lt.__webglTexture,o.TEXTURE0+w)}function Y(z,w){const lt=s.get(z);if(z.version>0&&lt.__version!==z.version){H(lt,z,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,lt.__webglTexture,o.TEXTURE0+w)}const ut={[Ap]:o.REPEAT,[Js]:o.CLAMP_TO_EDGE,[Rp]:o.MIRRORED_REPEAT},dt={[Gi]:o.NEAREST,[bb]:o.NEAREST_MIPMAP_NEAREST,[ou]:o.NEAREST_MIPMAP_LINEAR,[ea]:o.LINEAR,[Dd]:o.LINEAR_MIPMAP_NEAREST,[$s]:o.LINEAR_MIPMAP_LINEAR},St={[Cb]:o.NEVER,[Ob]:o.ALWAYS,[wb]:o.LESS,[fy]:o.LEQUAL,[Db]:o.EQUAL,[Lb]:o.GEQUAL,[Nb]:o.GREATER,[Ub]:o.NOTEQUAL};function Lt(z,w){if(w.type===wa&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ea||w.magFilter===Dd||w.magFilter===ou||w.magFilter===$s||w.minFilter===ea||w.minFilter===Dd||w.minFilter===ou||w.minFilter===$s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,ut[w.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,ut[w.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,ut[w.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,dt[w.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,dt[w.minFilter]),w.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,St[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gi||w.minFilter!==ou&&w.minFilter!==$s||w.type===wa&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const lt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(z,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(z,w){let lt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,w.addEventListener("dispose",G));const xt=w.source;let Mt=v.get(xt);Mt===void 0&&(Mt={},v.set(xt,Mt));const vt=pt(w);if(vt!==z.__cacheKey){Mt[vt]===void 0&&(Mt[vt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,lt=!0),Mt[vt].usedTimes++;const qt=Mt[z.__cacheKey];qt!==void 0&&(Mt[z.__cacheKey].usedTimes--,qt.usedTimes===0&&N(w)),z.__cacheKey=vt,z.__webglTexture=Mt[vt].texture}return lt}function b(z,w,lt){let xt=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(xt=o.TEXTURE_3D);const Mt=Kt(z,w),vt=w.source;i.bindTexture(xt,z.__webglTexture,o.TEXTURE0+lt);const qt=s.get(vt);if(vt.version!==qt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+lt);const Bt=Ue.getPrimaries(Ue.workingColorSpace),Ht=w.colorSpace===ps?null:Ue.getPrimaries(w.colorSpace),ve=w.colorSpace===ps||Bt===Ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Tt=T(w.image,!1,l.maxTextureSize);Tt=ge(w,Tt);const jt=u.convert(w.format,w.colorSpace),$t=u.convert(w.type);let ae=L(w.internalFormat,jt,$t,w.colorSpace,w.isVideoTexture);Lt(xt,w);let kt;const _e=w.mipmaps,ce=w.isVideoTexture!==!0,Ie=qt.__version===void 0||Mt===!0,W=vt.dataReady,It=j(w,Tt);if(w.isDepthTexture)ae=C(w.format===yo,w.type),Ie&&(ce?i.texStorage2D(o.TEXTURE_2D,1,ae,Tt.width,Tt.height):i.texImage2D(o.TEXTURE_2D,0,ae,Tt.width,Tt.height,0,jt,$t,null));else if(w.isDataTexture)if(_e.length>0){ce&&Ie&&i.texStorage2D(o.TEXTURE_2D,It,ae,_e[0].width,_e[0].height);for(let mt=0,yt=_e.length;mt<yt;mt++)kt=_e[mt],ce?W&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,jt,$t,kt.data):i.texImage2D(o.TEXTURE_2D,mt,ae,kt.width,kt.height,0,jt,$t,kt.data);w.generateMipmaps=!1}else ce?(Ie&&i.texStorage2D(o.TEXTURE_2D,It,ae,Tt.width,Tt.height),W&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Tt.width,Tt.height,jt,$t,Tt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,Tt.width,Tt.height,0,jt,$t,Tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ce&&Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ae,_e[0].width,_e[0].height,Tt.depth);for(let mt=0,yt=_e.length;mt<yt;mt++)if(kt=_e[mt],w.format!==Fi)if(jt!==null)if(ce){if(W)if(w.layerUpdates.size>0){const Ft=hx(kt.width,kt.height,w.format,w.type);for(const Gt of w.layerUpdates){const le=kt.data.subarray(Gt*Ft/kt.data.BYTES_PER_ELEMENT,(Gt+1)*Ft/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,Gt,kt.width,kt.height,1,jt,le)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,kt.width,kt.height,Tt.depth,jt,kt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,mt,ae,kt.width,kt.height,Tt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?W&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,kt.width,kt.height,Tt.depth,jt,$t,kt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,mt,ae,kt.width,kt.height,Tt.depth,0,jt,$t,kt.data)}else{ce&&Ie&&i.texStorage2D(o.TEXTURE_2D,It,ae,_e[0].width,_e[0].height);for(let mt=0,yt=_e.length;mt<yt;mt++)kt=_e[mt],w.format!==Fi?jt!==null?ce?W&&i.compressedTexSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,jt,kt.data):i.compressedTexImage2D(o.TEXTURE_2D,mt,ae,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?W&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,jt,$t,kt.data):i.texImage2D(o.TEXTURE_2D,mt,ae,kt.width,kt.height,0,jt,$t,kt.data)}else if(w.isDataArrayTexture)if(ce){if(Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ae,Tt.width,Tt.height,Tt.depth),W)if(w.layerUpdates.size>0){const mt=hx(Tt.width,Tt.height,w.format,w.type);for(const yt of w.layerUpdates){const Ft=Tt.data.subarray(yt*mt/Tt.data.BYTES_PER_ELEMENT,(yt+1)*mt/Tt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,Tt.width,Tt.height,1,jt,$t,Ft)}w.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,jt,$t,Tt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,Tt.width,Tt.height,Tt.depth,0,jt,$t,Tt.data);else if(w.isData3DTexture)ce?(Ie&&i.texStorage3D(o.TEXTURE_3D,It,ae,Tt.width,Tt.height,Tt.depth),W&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,jt,$t,Tt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,Tt.width,Tt.height,Tt.depth,0,jt,$t,Tt.data);else if(w.isFramebufferTexture){if(Ie)if(ce)i.texStorage2D(o.TEXTURE_2D,It,ae,Tt.width,Tt.height);else{let mt=Tt.width,yt=Tt.height;for(let Ft=0;Ft<It;Ft++)i.texImage2D(o.TEXTURE_2D,Ft,ae,mt,yt,0,jt,$t,null),mt>>=1,yt>>=1}}else if(_e.length>0){if(ce&&Ie){const mt=Yt(_e[0]);i.texStorage2D(o.TEXTURE_2D,It,ae,mt.width,mt.height)}for(let mt=0,yt=_e.length;mt<yt;mt++)kt=_e[mt],ce?W&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,jt,$t,kt):i.texImage2D(o.TEXTURE_2D,mt,ae,jt,$t,kt);w.generateMipmaps=!1}else if(ce){if(Ie){const mt=Yt(Tt);i.texStorage2D(o.TEXTURE_2D,It,ae,mt.width,mt.height)}W&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,jt,$t,Tt)}else i.texImage2D(o.TEXTURE_2D,0,ae,jt,$t,Tt);S(w)&&y(xt),qt.__version=vt.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function H(z,w,lt){if(w.image.length!==6)return;const xt=Kt(z,w),Mt=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+lt);const vt=s.get(Mt);if(Mt.version!==vt.__version||xt===!0){i.activeTexture(o.TEXTURE0+lt);const qt=Ue.getPrimaries(Ue.workingColorSpace),Bt=w.colorSpace===ps?null:Ue.getPrimaries(w.colorSpace),Ht=w.colorSpace===ps||qt===Bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);const ve=w.isCompressedTexture||w.image[0].isCompressedTexture,Tt=w.image[0]&&w.image[0].isDataTexture,jt=[];for(let yt=0;yt<6;yt++)!ve&&!Tt?jt[yt]=T(w.image[yt],!0,l.maxCubemapSize):jt[yt]=Tt?w.image[yt].image:w.image[yt],jt[yt]=ge(w,jt[yt]);const $t=jt[0],ae=u.convert(w.format,w.colorSpace),kt=u.convert(w.type),_e=L(w.internalFormat,ae,kt,w.colorSpace),ce=w.isVideoTexture!==!0,Ie=vt.__version===void 0||xt===!0,W=Mt.dataReady;let It=j(w,$t);Lt(o.TEXTURE_CUBE_MAP,w);let mt;if(ve){ce&&Ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,It,_e,$t.width,$t.height);for(let yt=0;yt<6;yt++){mt=jt[yt].mipmaps;for(let Ft=0;Ft<mt.length;Ft++){const Gt=mt[Ft];w.format!==Fi?ae!==null?ce?W&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft,0,0,Gt.width,Gt.height,ae,Gt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft,_e,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft,0,0,Gt.width,Gt.height,ae,kt,Gt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft,_e,Gt.width,Gt.height,0,ae,kt,Gt.data)}}}else{if(mt=w.mipmaps,ce&&Ie){mt.length>0&&It++;const yt=Yt(jt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,It,_e,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Tt){ce?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,jt[yt].width,jt[yt].height,ae,kt,jt[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_e,jt[yt].width,jt[yt].height,0,ae,kt,jt[yt].data);for(let Ft=0;Ft<mt.length;Ft++){const le=mt[Ft].image[yt].image;ce?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft+1,0,0,le.width,le.height,ae,kt,le.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft+1,_e,le.width,le.height,0,ae,kt,le.data)}}else{ce?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ae,kt,jt[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_e,ae,kt,jt[yt]);for(let Ft=0;Ft<mt.length;Ft++){const Gt=mt[Ft];ce?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft+1,0,0,ae,kt,Gt.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft+1,_e,ae,kt,Gt.image[yt])}}}S(w)&&y(o.TEXTURE_CUBE_MAP),vt.__version=Mt.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function rt(z,w,lt,xt,Mt,vt){const qt=u.convert(lt.format,lt.colorSpace),Bt=u.convert(lt.type),Ht=L(lt.internalFormat,qt,Bt,lt.colorSpace),ve=s.get(w),Tt=s.get(lt);if(Tt.__renderTarget=w,!ve.__hasExternalTextures){const jt=Math.max(1,w.width>>vt),$t=Math.max(1,w.height>>vt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,vt,Ht,jt,$t,w.depth,0,qt,Bt,null):i.texImage2D(Mt,vt,Ht,jt,$t,0,qt,Bt,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Qt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,Mt,Tt.__webglTexture,0,se(w)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,Mt,Tt.__webglTexture,vt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ot(z,w,lt){if(o.bindRenderbuffer(o.RENDERBUFFER,z),w.depthBuffer){const xt=w.depthTexture,Mt=xt&&xt.isDepthTexture?xt.type:null,vt=C(w.stencilBuffer,Mt),qt=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=se(w);Qt(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Bt,vt,w.width,w.height):lt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Bt,vt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,vt,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,z)}else{const xt=w.textures;for(let Mt=0;Mt<xt.length;Mt++){const vt=xt[Mt],qt=u.convert(vt.format,vt.colorSpace),Bt=u.convert(vt.type),Ht=L(vt.internalFormat,qt,Bt,vt.colorSpace),ve=se(w);lt&&Qt(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,Ht,w.width,w.height):Qt(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,Ht,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Ht,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Et(z,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=s.get(w.depthTexture);xt.__renderTarget=w,(!xt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),J(w.depthTexture,0);const Mt=xt.__webglTexture,vt=se(w);if(w.depthTexture.format===ho)Qt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(w.depthTexture.format===yo)Qt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ot(z){const w=s.get(z),lt=z.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==z.depthTexture){const xt=z.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),xt){const Mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,xt.removeEventListener("dispose",Mt)};xt.addEventListener("dispose",Mt),w.__depthDisposeCallback=Mt}w.__boundDepthTexture=xt}if(z.depthTexture&&!w.__autoAllocateDepthBuffer){if(lt)throw new Error("target.depthTexture not supported in Cube render targets");Et(w.__webglFramebuffer,z)}else if(lt){w.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[xt]),w.__webglDepthbuffer[xt]===void 0)w.__webglDepthbuffer[xt]=o.createRenderbuffer(),ot(w.__webglDepthbuffer[xt],z,!1);else{const Mt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,vt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),ot(w.__webglDepthbuffer,z,!1);else{const xt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function At(z,w,lt){const xt=s.get(z);w!==void 0&&rt(xt.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),lt!==void 0&&Ot(z)}function Rt(z){const w=z.texture,lt=s.get(z),xt=s.get(w);z.addEventListener("dispose",O);const Mt=z.textures,vt=z.isWebGLCubeRenderTarget===!0,qt=Mt.length>1;if(qt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=w.version,h.memory.textures++),vt){lt.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(w.mipmaps&&w.mipmaps.length>0){lt.__webglFramebuffer[Bt]=[];for(let Ht=0;Ht<w.mipmaps.length;Ht++)lt.__webglFramebuffer[Bt][Ht]=o.createFramebuffer()}else lt.__webglFramebuffer[Bt]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){lt.__webglFramebuffer=[];for(let Bt=0;Bt<w.mipmaps.length;Bt++)lt.__webglFramebuffer[Bt]=o.createFramebuffer()}else lt.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Bt=0,Ht=Mt.length;Bt<Ht;Bt++){const ve=s.get(Mt[Bt]);ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture(),h.memory.textures++)}if(z.samples>0&&Qt(z)===!1){lt.__webglMultisampledFramebuffer=o.createFramebuffer(),lt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let Bt=0;Bt<Mt.length;Bt++){const Ht=Mt[Bt];lt.__webglColorRenderbuffer[Bt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,lt.__webglColorRenderbuffer[Bt]);const ve=u.convert(Ht.format,Ht.colorSpace),Tt=u.convert(Ht.type),jt=L(Ht.internalFormat,ve,Tt,Ht.colorSpace,z.isXRRenderTarget===!0),$t=se(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,jt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,lt.__webglColorRenderbuffer[Bt])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(lt.__webglDepthRenderbuffer=o.createRenderbuffer(),ot(lt.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(vt){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),Lt(o.TEXTURE_CUBE_MAP,w);for(let Bt=0;Bt<6;Bt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ht=0;Ht<w.mipmaps.length;Ht++)rt(lt.__webglFramebuffer[Bt][Ht],z,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ht);else rt(lt.__webglFramebuffer[Bt],z,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);S(w)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Bt=0,Ht=Mt.length;Bt<Ht;Bt++){const ve=Mt[Bt],Tt=s.get(ve);i.bindTexture(o.TEXTURE_2D,Tt.__webglTexture),Lt(o.TEXTURE_2D,ve),rt(lt.__webglFramebuffer,z,ve,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,0),S(ve)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Bt=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Bt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Bt,xt.__webglTexture),Lt(Bt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ht=0;Ht<w.mipmaps.length;Ht++)rt(lt.__webglFramebuffer[Ht],z,w,o.COLOR_ATTACHMENT0,Bt,Ht);else rt(lt.__webglFramebuffer,z,w,o.COLOR_ATTACHMENT0,Bt,0);S(w)&&y(Bt),i.unbindTexture()}z.depthBuffer&&Ot(z)}function zt(z){const w=z.textures;for(let lt=0,xt=w.length;lt<xt;lt++){const Mt=w[lt];if(S(Mt)){const vt=P(z),qt=s.get(Mt).__webglTexture;i.bindTexture(vt,qt),y(vt),i.unbindTexture()}}}const ne=[],k=[];function nn(z){if(z.samples>0){if(Qt(z)===!1){const w=z.textures,lt=z.width,xt=z.height;let Mt=o.COLOR_BUFFER_BIT;const vt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(z),Bt=w.length>1;if(Bt)for(let Ht=0;Ht<w.length;Ht++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Ht=0;Ht<w.length;Ht++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Bt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Ht]);const ve=s.get(w[Ht]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ve,0)}o.blitFramebuffer(0,0,lt,xt,0,0,lt,xt,Mt,o.NEAREST),p===!0&&(ne.length=0,k.length=0,ne.push(o.COLOR_ATTACHMENT0+Ht),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ne.push(vt),k.push(vt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,k)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ne))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Bt)for(let Ht=0;Ht<w.length;Ht++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Ht]);const ve=s.get(w[Ht]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,ve,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&p){const w=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function se(z){return Math.min(l.maxSamples,z.samples)}function Qt(z){const w=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(z){const w=h.render.frame;m.get(z)!==w&&(m.set(z,w),z.update())}function ge(z,w){const lt=z.colorSpace,xt=z.format,Mt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||lt!==So&&lt!==ps&&(Ue.getTransfer(lt)===He?(xt!==Fi||Mt!==Ua)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",lt)),w}function Yt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(g.width=z.naturalWidth||z.width,g.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(g.width=z.displayWidth,g.height=z.displayHeight):(g.width=z.width,g.height=z.height),g}this.allocateTextureUnit=nt,this.resetTextureUnits=et,this.setTexture2D=J,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=Y,this.rebindTextures=At,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Qt}function ZC(o,e){function i(s,l=ps){let u;const h=Ue.getTransfer(l);if(s===Ua)return o.UNSIGNED_BYTE;if(s===sm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===rm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ny)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===ty)return o.BYTE;if(s===ey)return o.SHORT;if(s===Nl)return o.UNSIGNED_SHORT;if(s===am)return o.INT;if(s===er)return o.UNSIGNED_INT;if(s===wa)return o.FLOAT;if(s===Ul)return o.HALF_FLOAT;if(s===iy)return o.ALPHA;if(s===ay)return o.RGB;if(s===Fi)return o.RGBA;if(s===sy)return o.LUMINANCE;if(s===ry)return o.LUMINANCE_ALPHA;if(s===ho)return o.DEPTH_COMPONENT;if(s===yo)return o.DEPTH_STENCIL;if(s===oy)return o.RED;if(s===om)return o.RED_INTEGER;if(s===ly)return o.RG;if(s===lm)return o.RG_INTEGER;if(s===cm)return o.RGBA_INTEGER;if(s===Nu||s===Uu||s===Lu||s===Ou)if(h===He)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Nu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Uu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Lu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ou)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Nu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Uu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Lu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ou)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Cp||s===wp||s===Dp||s===Np)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Cp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===wp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Dp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Np)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Up||s===Lp||s===Op)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Up||s===Lp)return h===He?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Op)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Pp||s===zp||s===Bp||s===Ip||s===Fp||s===Hp||s===Gp||s===Vp||s===kp||s===jp||s===Xp||s===Yp||s===qp||s===Wp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Pp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===zp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Bp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ip)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Fp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Hp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Gp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Vp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===kp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===jp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Xp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Yp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===qp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Wp)return h===He?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Pu||s===Zp||s===Kp)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Pu)return h===He?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Zp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Kp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===cy||s===Qp||s===Jp||s===$p)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Pu)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Qp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Jp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===$p)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===xo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const KC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QC=`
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

}`;class JC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new ni,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new vs({vertexShader:KC,fragmentShader:QC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Hi(new Zu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $C extends ar{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,g=null,m=null,_=null,v=null,M=null,E=null;const T=new JC,S=i.getContextAttributes();let y=null,P=null;const L=[],C=[],j=new de;let G=null;const O=new Ai;O.viewport=new on;const B=new Ai;B.viewport=new on;const N=[O,B],R=new xT;let F=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let H=L[b];return H===void 0&&(H=new Qd,L[b]=H),H.getTargetRaySpace()},this.getControllerGrip=function(b){let H=L[b];return H===void 0&&(H=new Qd,L[b]=H),H.getGripSpace()},this.getHand=function(b){let H=L[b];return H===void 0&&(H=new Qd,L[b]=H),H.getHandSpace()};function nt(b){const H=C.indexOf(b.inputSource);if(H===-1)return;const rt=L[H];rt!==void 0&&(rt.update(b.inputSource,b.frame,g||h),rt.dispatchEvent({type:b.type,data:b.inputSource}))}function pt(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",pt),l.removeEventListener("inputsourceschange",J);for(let b=0;b<L.length;b++){const H=C[b];H!==null&&(C[b]=null,L[b].disconnect(H))}F=null,et=null,T.reset(),e.setRenderTarget(y),M=null,v=null,_=null,l=null,P=null,Kt.stop(),s.isPresenting=!1,e.setPixelRatio(G),e.setSize(j.width,j.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){u=b,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){d=b,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(b){g=b},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(b){if(l=b,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",pt),l.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await i.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(j),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ot=null,Et=null;S.depth&&(Et=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,rt=S.stencil?yo:ho,ot=S.stencil?xo:er);const Ot={colorFormat:i.RGBA8,depthFormat:Et,scaleFactor:u};_=new XRWebGLBinding(l,i),v=_.createProjectionLayer(Ot),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),P=new nr(v.textureWidth,v.textureHeight,{format:Fi,type:Ua,depthTexture:new Ty(v.textureWidth,v.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}else{const rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,rt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new nr(M.framebufferWidth,M.framebufferHeight,{format:Fi,type:Ua,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}P.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),Kt.setContext(l),Kt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function J(b){for(let H=0;H<b.removed.length;H++){const rt=b.removed[H],ot=C.indexOf(rt);ot>=0&&(C[ot]=null,L[ot].disconnect(rt))}for(let H=0;H<b.added.length;H++){const rt=b.added[H];let ot=C.indexOf(rt);if(ot===-1){for(let Ot=0;Ot<L.length;Ot++)if(Ot>=C.length){C.push(rt),ot=Ot;break}else if(C[Ot]===null){C[Ot]=rt,ot=Ot;break}if(ot===-1)break}const Et=L[ot];Et&&Et.connect(rt)}}const V=new st,q=new st;function Y(b,H,rt){V.setFromMatrixPosition(H.matrixWorld),q.setFromMatrixPosition(rt.matrixWorld);const ot=V.distanceTo(q),Et=H.projectionMatrix.elements,Ot=rt.projectionMatrix.elements,At=Et[14]/(Et[10]-1),Rt=Et[14]/(Et[10]+1),zt=(Et[9]+1)/Et[5],ne=(Et[9]-1)/Et[5],k=(Et[8]-1)/Et[0],nn=(Ot[8]+1)/Ot[0],se=At*k,Qt=At*nn,wt=ot/(-k+nn),ge=wt*-k;if(H.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(ge),b.translateZ(wt),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),Et[10]===-1)b.projectionMatrix.copy(H.projectionMatrix),b.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const Yt=At+wt,z=Rt+wt,w=se-ge,lt=Qt+(ot-ge),xt=zt*Rt/z*Yt,Mt=ne*Rt/z*Yt;b.projectionMatrix.makePerspective(w,lt,xt,Mt,Yt,z),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}}function ut(b,H){H===null?b.matrixWorld.copy(b.matrix):b.matrixWorld.multiplyMatrices(H.matrixWorld,b.matrix),b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(l===null)return;let H=b.near,rt=b.far;T.texture!==null&&(T.depthNear>0&&(H=T.depthNear),T.depthFar>0&&(rt=T.depthFar)),R.near=B.near=O.near=H,R.far=B.far=O.far=rt,(F!==R.near||et!==R.far)&&(l.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,et=R.far),O.layers.mask=b.layers.mask|2,B.layers.mask=b.layers.mask|4,R.layers.mask=O.layers.mask|B.layers.mask;const ot=b.parent,Et=R.cameras;ut(R,ot);for(let Ot=0;Ot<Et.length;Ot++)ut(Et[Ot],ot);Et.length===2?Y(R,O,B):R.projectionMatrix.copy(O.projectionMatrix),dt(b,R,ot)};function dt(b,H,rt){rt===null?b.matrix.copy(H.matrixWorld):(b.matrix.copy(rt.matrixWorld),b.matrix.invert(),b.matrix.multiply(H.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(H.projectionMatrix),b.projectionMatrixInverse.copy(H.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=tm*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(v===null&&M===null))return p},this.setFoveation=function(b){p=b,v!==null&&(v.fixedFoveation=b),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=b)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(R)};let St=null;function Lt(b,H){if(m=H.getViewerPose(g||h),E=H,m!==null){const rt=m.views;M!==null&&(e.setRenderTargetFramebuffer(P,M.framebuffer),e.setRenderTarget(P));let ot=!1;rt.length!==R.cameras.length&&(R.cameras.length=0,ot=!0);for(let At=0;At<rt.length;At++){const Rt=rt[At];let zt=null;if(M!==null)zt=M.getViewport(Rt);else{const k=_.getViewSubImage(v,Rt);zt=k.viewport,At===0&&(e.setRenderTargetTextures(P,k.colorTexture,v.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(P))}let ne=N[At];ne===void 0&&(ne=new Ai,ne.layers.enable(At),ne.viewport=new on,N[At]=ne),ne.matrix.fromArray(Rt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Rt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(zt.x,zt.y,zt.width,zt.height),At===0&&(R.matrix.copy(ne.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ot===!0&&R.cameras.push(ne)}const Et=l.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&_){const At=_.getDepthInformation(rt[0]);At&&At.isValid&&At.texture&&T.init(e,At,l.renderState)}}for(let rt=0;rt<L.length;rt++){const ot=C[rt],Et=L[rt];ot!==null&&Et!==void 0&&Et.update(ot,H,g||h)}St&&St(b,H),H.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:H}),E=null}const Kt=new Cy;Kt.setAnimationLoop(Lt),this.setAnimationLoop=function(b){St=b},this.dispose=function(){}}}const Ws=new ia,tw=new en;function ew(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,yy(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,P,L,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?u(S,y):y.isMeshToonMaterial?(u(S,y),_(S,y)):y.isMeshPhongMaterial?(u(S,y),m(S,y)):y.isMeshStandardMaterial?(u(S,y),v(S,y),y.isMeshPhysicalMaterial&&M(S,y,C)):y.isMeshMatcapMaterial?(u(S,y),E(S,y)):y.isMeshDepthMaterial?u(S,y):y.isMeshDistanceMaterial?(u(S,y),T(S,y)):y.isMeshNormalMaterial?u(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,P,L):y.isSpriteMaterial?g(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ei&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ei&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const P=e.get(y),L=P.envMap,C=P.envMapRotation;L&&(S.envMap.value=L,Ws.copy(C),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),S.envMapRotation.value.setFromMatrix4(tw.makeRotationFromEuler(Ws)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,P,L){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*P,S.scale.value=L*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function _(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function v(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,P){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function T(S,y){const P=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function nw(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,L){const C=L.program;s.uniformBlockBinding(P,C)}function g(P,L){let C=l[P.id];C===void 0&&(E(P),C=m(P),l[P.id]=C,P.addEventListener("dispose",S));const j=L.program;s.updateUBOMapping(P,j);const G=e.render.frame;u[P.id]!==G&&(v(P),u[P.id]=G)}function m(P){const L=_();P.__bindingPointIndex=L;const C=o.createBuffer(),j=P.__size,G=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,j,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,C),C}function _(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(P){const L=l[P.id],C=P.uniforms,j=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let G=0,O=C.length;G<O;G++){const B=Array.isArray(C[G])?C[G]:[C[G]];for(let N=0,R=B.length;N<R;N++){const F=B[N];if(M(F,G,N,j)===!0){const et=F.__offset,nt=Array.isArray(F.value)?F.value:[F.value];let pt=0;for(let J=0;J<nt.length;J++){const V=nt[J],q=T(V);typeof V=="number"||typeof V=="boolean"?(F.__data[0]=V,o.bufferSubData(o.UNIFORM_BUFFER,et+pt,F.__data)):V.isMatrix3?(F.__data[0]=V.elements[0],F.__data[1]=V.elements[1],F.__data[2]=V.elements[2],F.__data[3]=0,F.__data[4]=V.elements[3],F.__data[5]=V.elements[4],F.__data[6]=V.elements[5],F.__data[7]=0,F.__data[8]=V.elements[6],F.__data[9]=V.elements[7],F.__data[10]=V.elements[8],F.__data[11]=0):(V.toArray(F.__data,pt),pt+=q.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(P,L,C,j){const G=P.value,O=L+"_"+C;if(j[O]===void 0)return typeof G=="number"||typeof G=="boolean"?j[O]=G:j[O]=G.clone(),!0;{const B=j[O];if(typeof G=="number"||typeof G=="boolean"){if(B!==G)return j[O]=G,!0}else if(B.equals(G)===!1)return B.copy(G),!0}return!1}function E(P){const L=P.uniforms;let C=0;const j=16;for(let O=0,B=L.length;O<B;O++){const N=Array.isArray(L[O])?L[O]:[L[O]];for(let R=0,F=N.length;R<F;R++){const et=N[R],nt=Array.isArray(et.value)?et.value:[et.value];for(let pt=0,J=nt.length;pt<J;pt++){const V=nt[pt],q=T(V),Y=C%j,ut=Y%q.boundary,dt=Y+ut;C+=ut,dt!==0&&j-dt<q.storage&&(C+=j-dt),et.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=C,C+=q.storage}}}const G=C%j;return G>0&&(C+=j-G),P.__size=C,P.__cache={},this}function T(P){const L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=48,L.storage=48):P.isMatrix4?(L.boundary=64,L.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),L}function S(P){const L=P.target;L.removeEventListener("dispose",S);const C=h.indexOf(L.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function y(){for(const P in l)o.deleteBuffer(l[P]);h=[],l={},u={}}return{bind:p,update:g,dispose:y}}class iw{constructor(e={}){const{canvas:i=Bb(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),T=new Int32Array(4);let S=null,y=null;const P=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ti,this.toneMapping=gs,this.toneMappingExposure=1;const C=this;let j=!1,G=0,O=0,B=null,N=-1,R=null;const F=new on,et=new on;let nt=null;const pt=new Ae(0);let J=0,V=i.width,q=i.height,Y=1,ut=null,dt=null;const St=new on(0,0,V,q),Lt=new on(0,0,V,q);let Kt=!1;const b=new fm;let H=!1,rt=!1;this.transmissionResolutionScale=1;const ot=new en,Et=new en,Ot=new st,At=new on,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function ne(){return B===null?Y:1}let k=s;function nn(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${im}`),i.addEventListener("webglcontextlost",yt,!1),i.addEventListener("webglcontextrestored",Ft,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),k===null){const $="webgl2";if(k=nn($,D),k===null)throw nn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let se,Qt,wt,ge,Yt,z,w,lt,xt,Mt,vt,qt,Bt,Ht,ve,Tt,jt,$t,ae,kt,_e,ce,Ie,W;function It(){se=new dR(k),se.init(),ce=new ZC(k,se),Qt=new oR(k,se,e,ce),wt=new qC(k,se),Qt.reverseDepthBuffer&&v&&wt.buffers.depth.setReversed(!0),ge=new gR(k),Yt=new OC,z=new WC(k,se,wt,Yt,Qt,ce,ge),w=new cR(C),lt=new hR(C),xt=new ET(k),Ie=new sR(k,xt),Mt=new pR(k,xt,ge,Ie),vt=new vR(k,Mt,xt,ge),ae=new _R(k,Qt,z),Tt=new lR(Yt),qt=new LC(C,w,lt,se,Qt,Ie,Tt),Bt=new ew(C,Yt),Ht=new zC,ve=new VC(se),$t=new aR(C,w,lt,wt,vt,M,p),jt=new XC(C,vt,Qt),W=new nw(k,ge,Qt,wt),kt=new rR(k,se,ge),_e=new mR(k,se,ge),ge.programs=qt.programs,C.capabilities=Qt,C.extensions=se,C.properties=Yt,C.renderLists=Ht,C.shadowMap=jt,C.state=wt,C.info=ge}It();const mt=new $C(C,k);this.xr=mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const D=se.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=se.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(V,q,!1))},this.getSize=function(D){return D.set(V,q)},this.setSize=function(D,$,ft=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=D,q=$,i.width=Math.floor(D*Y),i.height=Math.floor($*Y),ft===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(V*Y,q*Y).floor()},this.setDrawingBufferSize=function(D,$,ft){V=D,q=$,Y=ft,i.width=Math.floor(D*ft),i.height=Math.floor($*ft),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(St)},this.setViewport=function(D,$,ft,ht){D.isVector4?St.set(D.x,D.y,D.z,D.w):St.set(D,$,ft,ht),wt.viewport(F.copy(St).multiplyScalar(Y).round())},this.getScissor=function(D){return D.copy(Lt)},this.setScissor=function(D,$,ft,ht){D.isVector4?Lt.set(D.x,D.y,D.z,D.w):Lt.set(D,$,ft,ht),wt.scissor(et.copy(Lt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(D){wt.setScissorTest(Kt=D)},this.setOpaqueSort=function(D){ut=D},this.setTransparentSort=function(D){dt=D},this.getClearColor=function(D){return D.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(D=!0,$=!0,ft=!0){let ht=0;if(D){let tt=!1;if(B!==null){const bt=B.texture.format;tt=bt===cm||bt===lm||bt===om}if(tt){const bt=B.texture.type,Dt=bt===Ua||bt===er||bt===Nl||bt===xo||bt===sm||bt===rm,Ct=$t.getClearColor(),Ut=$t.getClearAlpha(),te=Ct.r,re=Ct.g,Jt=Ct.b;Dt?(E[0]=te,E[1]=re,E[2]=Jt,E[3]=Ut,k.clearBufferuiv(k.COLOR,0,E)):(T[0]=te,T[1]=re,T[2]=Jt,T[3]=Ut,k.clearBufferiv(k.COLOR,0,T))}else ht|=k.COLOR_BUFFER_BIT}$&&(ht|=k.DEPTH_BUFFER_BIT),ft&&(ht|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",yt,!1),i.removeEventListener("webglcontextrestored",Ft,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),$t.dispose(),Ht.dispose(),ve.dispose(),Yt.dispose(),w.dispose(),lt.dispose(),vt.dispose(),Ie.dispose(),W.dispose(),qt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Bn),mt.removeEventListener("sessionend",zl),aa.stop()};function yt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const D=ge.autoReset,$=jt.enabled,ft=jt.autoUpdate,ht=jt.needsUpdate,tt=jt.type;It(),ge.autoReset=D,jt.enabled=$,jt.autoUpdate=ft,jt.needsUpdate=ht,jt.type=tt}function Gt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function le(D){const $=D.target;$.removeEventListener("dispose",le),Qe($)}function Qe(D){Sn(D),Yt.remove(D)}function Sn(D){const $=Yt.get(D).programs;$!==void 0&&($.forEach(function(ft){qt.releaseProgram(ft)}),D.isShaderMaterial&&qt.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ft,ht,tt,bt){$===null&&($=Rt);const Dt=tt.isMesh&&tt.matrixWorld.determinant()<0,Ct=Qu(D,$,ft,ht,tt);wt.setMaterial(ht,Dt);let Ut=ft.index,te=1;if(ht.wireframe===!0){if(Ut=Mt.getWireframeAttribute(ft),Ut===void 0)return;te=2}const re=ft.drawRange,Jt=ft.attributes.position;let Ce=re.start*te,De=(re.start+re.count)*te;bt!==null&&(Ce=Math.max(Ce,bt.start*te),De=Math.min(De,(bt.start+bt.count)*te)),Ut!==null?(Ce=Math.max(Ce,0),De=Math.min(De,Ut.count)):Jt!=null&&(Ce=Math.max(Ce,0),De=Math.min(De,Jt.count));const Xe=De-Ce;if(Xe<0||Xe===1/0)return;Ie.setup(tt,ht,Ct,ft,Ut);let Ve,xe=kt;if(Ut!==null&&(Ve=xt.get(Ut),xe=_e,xe.setIndex(Ve)),tt.isMesh)ht.wireframe===!0?(wt.setLineWidth(ht.wireframeLinewidth*ne()),xe.setMode(k.LINES)):xe.setMode(k.TRIANGLES);else if(tt.isLine){let Wt=ht.linewidth;Wt===void 0&&(Wt=1),wt.setLineWidth(Wt*ne()),tt.isLineSegments?xe.setMode(k.LINES):tt.isLineLoop?xe.setMode(k.LINE_LOOP):xe.setMode(k.LINE_STRIP)}else tt.isPoints?xe.setMode(k.POINTS):tt.isSprite&&xe.setMode(k.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)xe.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))xe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Wt=tt._multiDrawStarts,Je=tt._multiDrawCounts,Ee=tt._multiDrawCount,En=Ut?xt.get(Ut).bytesPerElement:1,Ze=Yt.get(ht).currentProgram.getUniforms();for(let In=0;In<Ee;In++)Ze.setValue(k,"_gl_DrawID",In),xe.render(Wt[In]/En,Je[In])}else if(tt.isInstancedMesh)xe.renderInstances(Ce,Xe,tt.count);else if(ft.isInstancedBufferGeometry){const Wt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Je=Math.min(ft.instanceCount,Wt);xe.renderInstances(Ce,Xe,Je)}else xe.render(Ce,Xe)};function Re(D,$,ft){D.transparent===!0&&D.side===Bi&&D.forceSinglePass===!1?(D.side=ei,D.needsUpdate=!0,ra(D,$,ft),D.side=_s,D.needsUpdate=!0,ra(D,$,ft),D.side=Bi):ra(D,$,ft)}this.compile=function(D,$,ft=null){ft===null&&(ft=D),y=ve.get(ft),y.init($),L.push(y),ft.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),D!==ft&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const ht=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const bt=tt.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){const Ct=bt[Dt];Re(Ct,ft,tt),ht.add(Ct)}else Re(bt,ft,tt),ht.add(bt)}),L.pop(),y=null,ht},this.compileAsync=function(D,$,ft=null){const ht=this.compile(D,$,ft);return new Promise(tt=>{function bt(){if(ht.forEach(function(Dt){Yt.get(Dt).currentProgram.isReady()&&ht.delete(Dt)}),ht.size===0){tt(D);return}setTimeout(bt,10)}se.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let We=null;function Mn(D){We&&We(D)}function Bn(){aa.stop()}function zl(){aa.start()}const aa=new Cy;aa.setAnimationLoop(Mn),typeof self<"u"&&aa.setContext(self),this.setAnimationLoop=function(D){We=D,mt.setAnimationLoop(D),D===null?aa.stop():aa.start()},mt.addEventListener("sessionstart",Bn),mt.addEventListener("sessionend",zl),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera($),$=mt.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,$,B),y=ve.get(D,L.length),y.init($),L.push(y),Et.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),b.setFromProjectionMatrix(Et),rt=this.localClippingEnabled,H=Tt.init(this.clippingPlanes,rt),S=Ht.get(D,P.length),S.init(),P.push(S),mt.enabled===!0&&mt.isPresenting===!0){const bt=C.xr.getDepthSensingMesh();bt!==null&&To(bt,$,-1/0,C.sortObjects)}To(D,$,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(ut,dt),zt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,zt&&$t.addToRenderList(S,D),this.info.render.frame++,H===!0&&Tt.beginShadows();const ft=y.state.shadowsArray;jt.render(ft,D,$),H===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=S.opaque,tt=S.transmissive;if(y.setupLights(),$.isArrayCamera){const bt=$.cameras;if(tt.length>0)for(let Dt=0,Ct=bt.length;Dt<Ct;Dt++){const Ut=bt[Dt];ys(ht,tt,D,Ut)}zt&&$t.render(D);for(let Dt=0,Ct=bt.length;Dt<Ct;Dt++){const Ut=bt[Dt];xs(S,D,Ut,Ut.viewport)}}else tt.length>0&&ys(ht,tt,D,$),zt&&$t.render(D),xs(S,D,$);B!==null&&O===0&&(z.updateMultisampleRenderTarget(B),z.updateRenderTargetMipmap(B)),D.isScene===!0&&D.onAfterRender(C,D,$),Ie.resetDefaultState(),N=-1,R=null,L.pop(),L.length>0?(y=L[L.length-1],H===!0&&Tt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function To(D,$,ft,ht){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ft=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||b.intersectsSprite(D)){ht&&At.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Et);const Dt=vt.update(D),Ct=D.material;Ct.visible&&S.push(D,Dt,Ct,ft,At.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||b.intersectsObject(D))){const Dt=vt.update(D),Ct=D.material;if(ht&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),At.copy(D.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),At.copy(Dt.boundingSphere.center)),At.applyMatrix4(D.matrixWorld).applyMatrix4(Et)),Array.isArray(Ct)){const Ut=Dt.groups;for(let te=0,re=Ut.length;te<re;te++){const Jt=Ut[te],Ce=Ct[Jt.materialIndex];Ce&&Ce.visible&&S.push(D,Dt,Ce,ft,At.z,Jt)}}else Ct.visible&&S.push(D,Dt,Ct,ft,At.z,null)}}const bt=D.children;for(let Dt=0,Ct=bt.length;Dt<Ct;Dt++)To(bt[Dt],$,ft,ht)}function xs(D,$,ft,ht){const tt=D.opaque,bt=D.transmissive,Dt=D.transparent;y.setupLightsView(ft),H===!0&&Tt.setGlobalState(C.clippingPlanes,ft),ht&&wt.viewport(F.copy(ht)),tt.length>0&&sa(tt,$,ft),bt.length>0&&sa(bt,$,ft),Dt.length>0&&sa(Dt,$,ft),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ys(D,$,ft,ht){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ht.id]===void 0&&(y.state.transmissionRenderTarget[ht.id]=new nr(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ul:Ua,minFilter:$s,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const bt=y.state.transmissionRenderTarget[ht.id],Dt=ht.viewport||F;bt.setSize(Dt.z*C.transmissionResolutionScale,Dt.w*C.transmissionResolutionScale);const Ct=C.getRenderTarget();C.setRenderTarget(bt),C.getClearColor(pt),J=C.getClearAlpha(),J<1&&C.setClearColor(16777215,.5),C.clear(),zt&&$t.render(ft);const Ut=C.toneMapping;C.toneMapping=gs;const te=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),y.setupLightsView(ht),H===!0&&Tt.setGlobalState(C.clippingPlanes,ht),sa(D,ft,ht),z.updateMultisampleRenderTarget(bt),z.updateRenderTargetMipmap(bt),se.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Jt=0,Ce=$.length;Jt<Ce;Jt++){const De=$[Jt],Xe=De.object,Ve=De.geometry,xe=De.material,Wt=De.group;if(xe.side===Bi&&Xe.layers.test(ht.layers)){const Je=xe.side;xe.side=ei,xe.needsUpdate=!0,Vi(Xe,ft,ht,Ve,xe,Wt),xe.side=Je,xe.needsUpdate=!0,re=!0}}re===!0&&(z.updateMultisampleRenderTarget(bt),z.updateRenderTargetMipmap(bt))}C.setRenderTarget(Ct),C.setClearColor(pt,J),te!==void 0&&(ht.viewport=te),C.toneMapping=Ut}function sa(D,$,ft){const ht=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,bt=D.length;tt<bt;tt++){const Dt=D[tt],Ct=Dt.object,Ut=Dt.geometry,te=ht===null?Dt.material:ht,re=Dt.group;Ct.layers.test(ft.layers)&&Vi(Ct,$,ft,Ut,te,re)}}function Vi(D,$,ft,ht,tt,bt){D.onBeforeRender(C,$,ft,ht,tt,bt),D.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(C,$,ft,ht,D,bt),tt.transparent===!0&&tt.side===Bi&&tt.forceSinglePass===!1?(tt.side=ei,tt.needsUpdate=!0,C.renderBufferDirect(ft,$,ht,tt,D,bt),tt.side=_s,tt.needsUpdate=!0,C.renderBufferDirect(ft,$,ht,tt,D,bt),tt.side=Bi):C.renderBufferDirect(ft,$,ht,tt,D,bt),D.onAfterRender(C,$,ft,ht,tt,bt)}function ra(D,$,ft){$.isScene!==!0&&($=Rt);const ht=Yt.get(D),tt=y.state.lights,bt=y.state.shadowsArray,Dt=tt.state.version,Ct=qt.getParameters(D,tt.state,bt,$,ft),Ut=qt.getProgramCacheKey(Ct);let te=ht.programs;ht.environment=D.isMeshStandardMaterial?$.environment:null,ht.fog=$.fog,ht.envMap=(D.isMeshStandardMaterial?lt:w).get(D.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,te===void 0&&(D.addEventListener("dispose",le),te=new Map,ht.programs=te);let re=te.get(Ut);if(re!==void 0){if(ht.currentProgram===re&&ht.lightsStateVersion===Dt)return Ao(D,Ct),re}else Ct.uniforms=qt.getUniforms(D),D.onBeforeCompile(Ct,C),re=qt.acquireProgram(Ct,Ut),te.set(Ut,re),ht.uniforms=Ct.uniforms;const Jt=ht.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Jt.clippingPlanes=Tt.uniform),Ao(D,Ct),ht.needsLights=Ro(D),ht.lightsStateVersion=Dt,ht.needsLights&&(Jt.ambientLightColor.value=tt.state.ambient,Jt.lightProbe.value=tt.state.probe,Jt.directionalLights.value=tt.state.directional,Jt.directionalLightShadows.value=tt.state.directionalShadow,Jt.spotLights.value=tt.state.spot,Jt.spotLightShadows.value=tt.state.spotShadow,Jt.rectAreaLights.value=tt.state.rectArea,Jt.ltc_1.value=tt.state.rectAreaLTC1,Jt.ltc_2.value=tt.state.rectAreaLTC2,Jt.pointLights.value=tt.state.point,Jt.pointLightShadows.value=tt.state.pointShadow,Jt.hemisphereLights.value=tt.state.hemi,Jt.directionalShadowMap.value=tt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Jt.spotShadowMap.value=tt.state.spotShadowMap,Jt.spotLightMatrix.value=tt.state.spotLightMatrix,Jt.spotLightMap.value=tt.state.spotLightMap,Jt.pointShadowMap.value=tt.state.pointShadowMap,Jt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=re,ht.uniformsList=null,re}function La(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=Bu.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Ao(D,$){const ft=Yt.get(D);ft.outputColorSpace=$.outputColorSpace,ft.batching=$.batching,ft.batchingColor=$.batchingColor,ft.instancing=$.instancing,ft.instancingColor=$.instancingColor,ft.instancingMorph=$.instancingMorph,ft.skinning=$.skinning,ft.morphTargets=$.morphTargets,ft.morphNormals=$.morphNormals,ft.morphColors=$.morphColors,ft.morphTargetsCount=$.morphTargetsCount,ft.numClippingPlanes=$.numClippingPlanes,ft.numIntersection=$.numClipIntersection,ft.vertexAlphas=$.vertexAlphas,ft.vertexTangents=$.vertexTangents,ft.toneMapping=$.toneMapping}function Qu(D,$,ft,ht,tt){$.isScene!==!0&&($=Rt),z.resetTextureUnits();const bt=$.fog,Dt=ht.isMeshStandardMaterial?$.environment:null,Ct=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:So,Ut=(ht.isMeshStandardMaterial?lt:w).get(ht.envMap||Dt),te=ht.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,re=!!ft.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Jt=!!ft.morphAttributes.position,Ce=!!ft.morphAttributes.normal,De=!!ft.morphAttributes.color;let Xe=gs;ht.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Xe=C.toneMapping);const Ve=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,xe=Ve!==void 0?Ve.length:0,Wt=Yt.get(ht),Je=y.state.lights;if(H===!0&&(rt===!0||D!==R)){const wn=D===R&&ht.id===N;Tt.setState(ht,D,wn)}let Ee=!1;ht.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Je.state.version||Wt.outputColorSpace!==Ct||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==Ut||ht.fog===!0&&Wt.fog!==bt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Tt.numPlanes||Wt.numIntersection!==Tt.numIntersection)||Wt.vertexAlphas!==te||Wt.vertexTangents!==re||Wt.morphTargets!==Jt||Wt.morphNormals!==Ce||Wt.morphColors!==De||Wt.toneMapping!==Xe||Wt.morphTargetsCount!==xe)&&(Ee=!0):(Ee=!0,Wt.__version=ht.version);let En=Wt.currentProgram;Ee===!0&&(En=ra(ht,$,tt));let Ze=!1,In=!1,Oa=!1;const ke=En.getUniforms(),cn=Wt.uniforms;if(wt.useProgram(En.program)&&(Ze=!0,In=!0,Oa=!0),ht.id!==N&&(N=ht.id,In=!0),Ze||R!==D){wt.buffers.depth.getReversed()?(ot.copy(D.projectionMatrix),Fb(ot),Hb(ot),ke.setValue(k,"projectionMatrix",ot)):ke.setValue(k,"projectionMatrix",D.projectionMatrix),ke.setValue(k,"viewMatrix",D.matrixWorldInverse);const Dn=ke.map.cameraPosition;Dn!==void 0&&Dn.setValue(k,Ot.setFromMatrixPosition(D.matrixWorld)),Qt.logarithmicDepthBuffer&&ke.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ke.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),R!==D&&(R=D,In=!0,Oa=!0)}if(tt.isSkinnedMesh){ke.setOptional(k,tt,"bindMatrix"),ke.setOptional(k,tt,"bindMatrixInverse");const wn=tt.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),ke.setValue(k,"boneTexture",wn.boneTexture,z))}tt.isBatchedMesh&&(ke.setOptional(k,tt,"batchingTexture"),ke.setValue(k,"batchingTexture",tt._matricesTexture,z),ke.setOptional(k,tt,"batchingIdTexture"),ke.setValue(k,"batchingIdTexture",tt._indirectTexture,z),ke.setOptional(k,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ke.setValue(k,"batchingColorTexture",tt._colorsTexture,z));const gn=ft.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ae.update(tt,ft,En),(In||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,ke.setValue(k,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(cn.envMap.value=Ut,cn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&$.environment!==null&&(cn.envMapIntensity.value=$.environmentIntensity),In&&(ke.setValue(k,"toneMappingExposure",C.toneMappingExposure),Wt.needsLights&&Bl(cn,Oa),bt&&ht.fog===!0&&Bt.refreshFogUniforms(cn,bt),Bt.refreshMaterialUniforms(cn,ht,Y,q,y.state.transmissionRenderTarget[D.id]),Bu.upload(k,La(Wt),cn,z)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Bu.upload(k,La(Wt),cn,z),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ke.setValue(k,"center",tt.center),ke.setValue(k,"modelViewMatrix",tt.modelViewMatrix),ke.setValue(k,"normalMatrix",tt.normalMatrix),ke.setValue(k,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const wn=ht.uniformsGroups;for(let Dn=0,sr=wn.length;Dn<sr;Dn++){const oa=wn[Dn];W.update(oa,En),W.bind(oa,En)}}return En}function Bl(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function Ro(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(D,$,ft){Yt.get(D.texture).__webglTexture=$,Yt.get(D.depthTexture).__webglTexture=ft;const ht=Yt.get(D);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=ft===void 0,ht.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,$){const ft=Yt.get(D);ft.__webglFramebuffer=$,ft.__useDefaultFramebuffer=$===void 0};const Ss=k.createFramebuffer();this.setRenderTarget=function(D,$=0,ft=0){B=D,G=$,O=ft;let ht=!0,tt=null,bt=!1,Dt=!1;if(D){const Ut=Yt.get(D);if(Ut.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(k.FRAMEBUFFER,null),ht=!1;else if(Ut.__webglFramebuffer===void 0)z.setupRenderTarget(D);else if(Ut.__hasExternalTextures)z.rebindTextures(D,Yt.get(D.texture).__webglTexture,Yt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Jt=D.depthTexture;if(Ut.__boundDepthTexture!==Jt){if(Jt!==null&&Yt.has(Jt)&&(D.width!==Jt.image.width||D.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(D)}}const te=D.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Dt=!0);const re=Yt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(re[$])?tt=re[$][ft]:tt=re[$],bt=!0):D.samples>0&&z.useMultisampledRTT(D)===!1?tt=Yt.get(D).__webglMultisampledFramebuffer:Array.isArray(re)?tt=re[ft]:tt=re,F.copy(D.viewport),et.copy(D.scissor),nt=D.scissorTest}else F.copy(St).multiplyScalar(Y).floor(),et.copy(Lt).multiplyScalar(Y).floor(),nt=Kt;if(ft!==0&&(tt=Ss),wt.bindFramebuffer(k.FRAMEBUFFER,tt)&&ht&&wt.drawBuffers(D,tt),wt.viewport(F),wt.scissor(et),wt.setScissorTest(nt),bt){const Ut=Yt.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ft)}else if(Dt){const Ut=Yt.get(D.texture),te=$;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.__webglTexture,ft,te)}else if(D!==null&&ft!==0){const Ut=Yt.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,ft)}N=-1},this.readRenderTargetPixels=function(D,$,ft,ht,tt,bt,Dt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Ct){wt.bindFramebuffer(k.FRAMEBUFFER,Ct);try{const Ut=D.texture,te=Ut.format,re=Ut.type;if(!Qt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ht&&ft>=0&&ft<=D.height-tt&&k.readPixels($,ft,ht,tt,ce.convert(te),ce.convert(re),bt)}finally{const Ut=B!==null?Yt.get(B).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(D,$,ft,ht,tt,bt,Dt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Ct){const Ut=D.texture,te=Ut.format,re=Ut.type;if(!Qt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=D.width-ht&&ft>=0&&ft<=D.height-tt){wt.bindFramebuffer(k.FRAMEBUFFER,Ct);const Jt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Jt),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels($,ft,ht,tt,ce.convert(te),ce.convert(re),0);const Ce=B!==null?Yt.get(B).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,Ce);const De=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ib(k,De,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Jt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.deleteBuffer(Jt),k.deleteSync(De),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,$=null,ft=0){D.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,D=arguments[1]);const ht=Math.pow(2,-ft),tt=Math.floor(D.image.width*ht),bt=Math.floor(D.image.height*ht),Dt=$!==null?$.x:0,Ct=$!==null?$.y:0;z.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,ft,0,0,Dt,Ct,tt,bt),wt.unbindTexture()};const Ju=k.createFramebuffer(),Il=k.createFramebuffer();this.copyTextureToTexture=function(D,$,ft=null,ht=null,tt=0,bt=null){D.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,D=arguments[1],$=arguments[2],bt=arguments[3]||0,ft=null),bt===null&&(tt!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=tt,tt=0):bt=0);let Dt,Ct,Ut,te,re,Jt,Ce,De,Xe;const Ve=D.isCompressedTexture?D.mipmaps[bt]:D.image;if(ft!==null)Dt=ft.max.x-ft.min.x,Ct=ft.max.y-ft.min.y,Ut=ft.isBox3?ft.max.z-ft.min.z:1,te=ft.min.x,re=ft.min.y,Jt=ft.isBox3?ft.min.z:0;else{const gn=Math.pow(2,-tt);Dt=Math.floor(Ve.width*gn),Ct=Math.floor(Ve.height*gn),D.isDataArrayTexture?Ut=Ve.depth:D.isData3DTexture?Ut=Math.floor(Ve.depth*gn):Ut=1,te=0,re=0,Jt=0}ht!==null?(Ce=ht.x,De=ht.y,Xe=ht.z):(Ce=0,De=0,Xe=0);const xe=ce.convert($.format),Wt=ce.convert($.type);let Je;$.isData3DTexture?(z.setTexture3D($,0),Je=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(z.setTexture2DArray($,0),Je=k.TEXTURE_2D_ARRAY):(z.setTexture2D($,0),Je=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);const Ee=k.getParameter(k.UNPACK_ROW_LENGTH),En=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ze=k.getParameter(k.UNPACK_SKIP_PIXELS),In=k.getParameter(k.UNPACK_SKIP_ROWS),Oa=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ve.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ve.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,te),k.pixelStorei(k.UNPACK_SKIP_ROWS,re),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Jt);const ke=D.isDataArrayTexture||D.isData3DTexture,cn=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){const gn=Yt.get(D),wn=Yt.get($),Dn=Yt.get(gn.__renderTarget),sr=Yt.get(wn.__renderTarget);wt.bindFramebuffer(k.READ_FRAMEBUFFER,Dn.__webglFramebuffer),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,sr.__webglFramebuffer);for(let oa=0;oa<Ut;oa++)ke&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(D).__webglTexture,tt,Jt+oa),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get($).__webglTexture,bt,Xe+oa)),k.blitFramebuffer(te,re,Dt,Ct,Ce,De,Dt,Ct,k.DEPTH_BUFFER_BIT,k.NEAREST);wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||Yt.has(D)){const gn=Yt.get(D),wn=Yt.get($);wt.bindFramebuffer(k.READ_FRAMEBUFFER,Ju),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Il);for(let Dn=0;Dn<Ut;Dn++)ke?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gn.__webglTexture,tt,Jt+Dn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gn.__webglTexture,tt),cn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wn.__webglTexture,bt,Xe+Dn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wn.__webglTexture,bt),tt!==0?k.blitFramebuffer(te,re,Dt,Ct,Ce,De,Dt,Ct,k.COLOR_BUFFER_BIT,k.NEAREST):cn?k.copyTexSubImage3D(Je,bt,Ce,De,Xe+Dn,te,re,Dt,Ct):k.copyTexSubImage2D(Je,bt,Ce,De,te,re,Dt,Ct);wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else cn?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(Je,bt,Ce,De,Xe,Dt,Ct,Ut,xe,Wt,Ve.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(Je,bt,Ce,De,Xe,Dt,Ct,Ut,xe,Ve.data):k.texSubImage3D(Je,bt,Ce,De,Xe,Dt,Ct,Ut,xe,Wt,Ve):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,Ce,De,Dt,Ct,xe,Wt,Ve.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,Ce,De,Ve.width,Ve.height,xe,Ve.data):k.texSubImage2D(k.TEXTURE_2D,bt,Ce,De,Dt,Ct,xe,Wt,Ve);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ee),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,En),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ze),k.pixelStorei(k.UNPACK_SKIP_ROWS,In),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Oa),bt===0&&$.generateMipmaps&&k.generateMipmap(Je),wt.unbindTexture()},this.copyTextureToTexture3D=function(D,$,ft=null,ht=null,tt=0){return D.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,ht=arguments[1]||null,D=arguments[2],$=arguments[3],tt=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,$,ft,ht,tt)},this.initRenderTarget=function(D){Yt.get(D).__webglFramebuffer===void 0&&z.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?z.setTextureCube(D,0):D.isData3DTexture?z.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?z.setTexture2DArray(D,0):z.setTexture2D(D,0),wt.unbindTexture()},this.resetState=function(){G=0,O=0,B=null,wt.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const Bx={type:"change"},dm={type:"start"},Ly={type:"end"},Du=new um,Ix=new ds,aw=Math.cos(70*zb.DEG2RAD),vn=new st,ti=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},op=1e-6;class sw extends ST{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new st,this.cursor=new st,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:uo.ROTATE,MIDDLE:uo.DOLLY,RIGHT:uo.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new st,this._lastQuaternion=new ir,this._lastTargetPosition=new st,this._quat=new ir().setFromUnitVectors(e.up,new st(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fx,this._sphericalDelta=new fx,this._scale=1,this._panOffset=new st,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new st,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ow.bind(this),this._onPointerDown=rw.bind(this),this._onPointerUp=lw.bind(this),this._onContextMenu=mw.bind(this),this._onMouseWheel=fw.bind(this),this._onKeyDown=hw.bind(this),this._onTouchStart=dw.bind(this),this._onTouchMove=pw.bind(this),this._onMouseDown=cw.bind(this),this._onMouseMove=uw.bind(this),this._interceptControlDown=gw.bind(this),this._interceptControlUp=_w.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bx),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;vn.copy(i).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),l<-Math.PI?l+=ti:l>Math.PI&&(l-=ti),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let u=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),u=h!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),i.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=vn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),u=!!p}else if(this.object.isOrthographicCamera){const d=new st(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),u=p!==this.object.zoom;const g=new st(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Du.origin.copy(this.object.position),Du.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Du.direction))<aw?this.object.lookAt(this.target):(Ix.setFromNormalAndCoplanarPoint(this.object.up,this.target),Du.intersectPlane(Ix,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),u=!0)}return this._scale=1,this._performCursorZoom=!1,u||this._lastPosition.distanceToSquared(this.object.position)>op||8*(1-this._lastQuaternion.dot(this.object.quaternion))>op||this._lastTargetPosition.distanceToSquared(this.target)>op?(this.dispatchEvent(Bx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){vn.setFromMatrixColumn(i,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,i){this.screenSpacePanning===!0?vn.setFromMatrixColumn(i,1):(vn.setFromMatrixColumn(i,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;vn.copy(l).sub(this.target);let u=vn.length();u*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*u/s.clientHeight,this.object.matrix),this._panUp(2*i*u/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,u=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(u/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyStart.set(0,u)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),u=.5*(e.pageY+s.y);this._rotateEnd.set(l,u)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,u),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new de,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function rw(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function ow(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function lw(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ly),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function cw(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case uo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case uo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case uo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(dm)}function uw(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function fw(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(dm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Ly))}function hw(o){this.enabled!==!1&&this._handleKeyDown(o)}function dw(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(dm)}function pw(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function mw(o){this.enabled!==!1&&o.preventDefault()}function gw(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _w(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vw(o){if(o<15){const e=Math.min(1,o/15);return[(90+e*25)/255,(155+e*50)/255,(235-e*20)/255]}else if(o<50){const e=(o-15)/35;return[(75+e*155)/255,(200-e*15)/255,(190-e*110)/255]}else{const e=Math.min(1,(o-50)/80);return[(240+e*15)/255,(175-e*75)/255,(75-e*30)/255]}}function xw(o,e){const i=new lo;for(const d of o.aoiRings){if(d.length<3)continue;const p=[];for(const[y,P]of d)p.push(y,P);const g=Iu(p),m=[];for(let y=0;y<g.length;y+=3){const P=g[y],L=g[y+1],C=g[y+2];m.push(d[P][0],.05,-d[P][1]),m.push(d[L][0],.05,-d[L][1]),m.push(d[C][0],.05,-d[C][1])}const _=new pi;_.setAttribute("position",new qn(m,3)),_.computeVertexNormals();const v=new ox({color:1976635,roughness:.9,metalness:.05,side:Bi}),M=new Hi(_,v);M.receiveShadow=!0,i.add(M);const E=d.map(([y,P])=>new st(y,.25,-P));E.push(E[0].clone());const T=new pi().setFromPoints(E),S=new ju({color:3718648,transparent:!0,opacity:.7});i.add(new Ey(T,S))}const s=[],l=[],u=[],h=(d,p,g,m,_,v,M,E,T,S)=>{s.push(d,p,g,m,_,v,M,E,T),l.push(S[0],S[1],S[2],S[0],S[1],S[2],S[0],S[1],S[2])};for(const d of o.buildings){const p=d.height,g=[],m=[],_=[];for(let E=0;E<d.rings.length;E++){const T=d.rings[E];E>0&&m.push(_.length);for(const S of T)g.push(S[0],S[1]),_.push(S)}if(_.length<3)continue;const v=e==="height"?vw(p):[.93,.95,.98],M=Iu(g,m.length>0?m:void 0,2);for(let E=0;E<M.length;E+=3){const T=_[M[E]],S=_[M[E+1]],y=_[M[E+2]],P=S[0]-T[0],L=-S[1]- -T[1],C=y[0]-T[0],j=-y[1]- -T[1];L*C-P*j>=0?h(T[0],p,-T[1],S[0],p,-S[1],y[0],p,-y[1],v):h(T[0],p,-T[1],y[0],p,-y[1],S[0],p,-S[1],v)}for(const E of d.rings){const T=E.length;let S=0;for(let P=0;P<T;P++){const[L,C]=E[P],[j,G]=E[(P+1)%T];S+=L*G-j*C}const y=S>0;for(let P=0;P<T;P++){const[L,C]=E[P],[j,G]=E[(P+1)%T],O=-C,B=-G;y?(h(L,0,O,j,0,B,j,p,B,v),h(L,0,O,j,p,B,L,p,O,v)):(h(L,0,O,j,p,B,j,0,B,v),h(L,0,O,L,p,O,j,p,B,v)),u.push(L,p+.05,O,j,p+.05,B),u.push(L,.1,O,j,.1,B),u.push(L,.1,O,L,p+.05,O)}}}if(s.length>0){const d=new pi;d.setAttribute("position",new qn(s,3)),d.setAttribute("color",new qn(l,3)),d.computeVertexNormals();const p=new ox({vertexColors:!0,roughness:.62,metalness:.08,side:Bi}),g=new Hi(d,p);g.castShadow=!0,g.receiveShadow=!0,i.add(g)}if(u.length>0){const d=new pi;d.setAttribute("position",new qn(u,3));const p=new ju({color:e==="studio"?3359061:988970,transparent:!0,opacity:.42});i.add(new by(d,p))}return i}const yw=({sampleIndex:o,metrics15d:e,titleBadge:i})=>{const s=ee.useRef(null),[l,u]=ee.useState(()=>Ri.get(o)),[h,d]=ee.useState("height"),[p,g]=ee.useState(!0),m=ee.useRef(null);ee.useEffect(()=>{const v=Ri.get(o);return v?u(v):Ri.ensureBlocks([o]).catch(()=>{}),Ri.subscribe(()=>{const M=Ri.get(o);M&&u(M)})},[o]),ee.useEffect(()=>{const v=s.current;if(!v)return;const M=v.clientWidth||480,E=v.clientHeight||340,T=new fT;T.background=new Ae(593174);const S=new Ai(38,M/E,1,15e3);S.position.set(220,190,220);const y=new iw({antialias:!0,powerPreference:"high-performance"});y.setPixelRatio(Math.min(window.devicePixelRatio,2)),y.setSize(M,E),y.shadowMap.enabled=!0,y.shadowMap.type=Qx,v.innerHTML="",v.appendChild(y.domElement);const P=new gT(14870768,1976635,1.05);T.add(P);const L=new ux(16777215,1.45);L.position.set(260,420,180),L.castShadow=!0,L.shadow.mapSize.width=1024,L.shadow.mapSize.height=1024,T.add(L);const C=new ux(8246268,.4);C.position.set(-240,160,-200),T.add(C);const j=new yT(1200,30,1976635,1120295);j.position.y=-.2,T.add(j);const G=new lo;T.add(G);const O=new sw(S,y.domElement);O.enableDamping=!0,O.dampingFactor=.07,O.autoRotate=!0,O.autoRotateSpeed=1.1,O.maxPolarAngle=Math.PI*.485,m.current={scene:T,camera:S,controls:O,modelRoot:G};let B=0;const N=()=>{B=requestAnimationFrame(N),O.update(),y.render(T,S)};N();const R=new ResizeObserver(()=>{requestAnimationFrame(()=>{if(!v)return;const F=v.clientWidth,et=v.clientHeight;F>0&&et>0&&(S.aspect=F/et,S.updateProjectionMatrix(),y.setSize(F,et))})});return R.observe(v),()=>{cancelAnimationFrame(B),R.disconnect(),O.dispose(),y.dispose()}},[]),ee.useEffect(()=>{m.current&&(m.current.controls.autoRotate=p)},[p]),ee.useEffect(()=>{const v=m.current;if(!v||!l)return;for(;v.modelRoot.children.length>0;){const T=v.modelRoot.children[0];v.modelRoot.remove(T)}const M=xw(l,h);v.modelRoot.add(M);const E=Math.max(l.radiusMeters*1.65,l.maxHeightMeters*1.4,85);v.camera.position.set(E*.92,E*.78,E*.92),v.controls.target.set(0,Math.min(l.maxHeightMeters*.25,25),0),v.controls.update()},[l,h]);const _=()=>{const v=m.current;if(!v||!l)return;const M=Math.max(l.radiusMeters*1.65,l.maxHeightMeters*1.4,85);v.camera.position.set(M*.92,M*.78,M*.92),v.controls.target.set(0,Math.min(l.maxHeightMeters*.25,25),0),v.controls.update()};return U.jsxs("div",{className:"relative w-full h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-800 bg-[#090d16] flex flex-col",children:[U.jsxs("div",{className:"absolute top-2.5 left-3 right-3 z-10 flex items-start justify-between gap-2 pointer-events-none",children:[U.jsxs("div",{className:"bg-slate-900/85 backdrop-blur-md border border-slate-700/70 rounded-lg px-3 py-1.5 pointer-events-auto shadow-lg",children:[U.jsxs("div",{className:"flex items-center gap-2",children:[i&&U.jsx("span",{className:"px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-sky-500/20 text-sky-300 border border-sky-500/30",children:i}),U.jsxs("span",{className:"text-xs font-semibold text-slate-100",children:["AOI #",l?l.aoiId:"..."]}),U.jsxs("span",{className:"text-[11px] text-slate-400",children:["(Sample #",o,")"]})]}),l&&U.jsxs("div",{className:"text-[11px] text-slate-400 mt-0.5 flex flex-wrap gap-x-3",children:[U.jsxs("span",{children:[l.buildings.length," bldgs"]}),e&&U.jsxs(U.Fragment,{children:[U.jsxs("span",{children:["FAR ",e[2].toFixed(2)]}),U.jsxs("span",{children:["BCR ",e[1].toFixed(2)]}),U.jsxs("span",{children:["WAH ",e[6].toFixed(1),"m"]})]}),U.jsxs("span",{className:"text-slate-500",children:[l.lat.toFixed(4),"°N, ",Math.abs(l.lon).toFixed(4),"°W"]})]})]}),U.jsxs("div",{className:"flex items-center gap-1.5 pointer-events-auto",children:[U.jsx("button",{onClick:()=>d(v=>v==="height"?"studio":"height"),title:"Toggle Studio White / Height Color",className:"p-1.5 rounded-lg bg-slate-900/85 hover:bg-slate-800 border border-slate-700/70 text-slate-300 hover:text-white transition cursor-pointer",children:U.jsx(aE,{className:"w-3.5 h-3.5"})}),U.jsx("button",{onClick:()=>g(v=>!v),title:"Toggle Auto-Orbit",className:`p-1.5 rounded-lg border transition cursor-pointer ${p?"bg-sky-500/20 border-sky-500/50 text-sky-300":"bg-slate-900/85 border-slate-700/70 text-slate-400 hover:text-white"}`,children:U.jsx(lE,{className:"w-3.5 h-3.5"})}),U.jsx("button",{onClick:_,title:"Reset View",className:"p-1.5 rounded-lg bg-slate-900/85 hover:bg-slate-800 border border-slate-700/70 text-slate-300 hover:text-white transition cursor-pointer",children:U.jsx(jx,{className:"w-3.5 h-3.5"})}),l&&U.jsxs("button",{onClick:()=>qE(l),title:"Download 3D .OBJ Model",className:"flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-medium transition cursor-pointer",children:[U.jsx(j1,{className:"w-3.5 h-3.5"}),U.jsx("span",{children:".OBJ"})]})]})]}),U.jsx("div",{ref:s,className:"w-full flex-1 min-h-[280px] cursor-grab active:cursor-grabbing"}),h==="height"&&U.jsxs("div",{className:"absolute bottom-2.5 left-3 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur px-2.5 py-1 rounded-md border border-slate-800 text-[10px] text-slate-300 pointer-events-none",children:[U.jsx(tE,{className:"w-3 h-3 text-sky-400"}),U.jsx("span",{children:"Height:"}),U.jsxs("span",{className:"inline-flex items-center gap-1",children:[U.jsx("span",{className:"w-2 h-2 rounded-full bg-sky-400"})," <15m"]}),U.jsxs("span",{className:"inline-flex items-center gap-1",children:[U.jsx("span",{className:"w-2 h-2 rounded-full bg-teal-400"})," 15–50m"]}),U.jsxs("span",{className:"inline-flex items-center gap-1",children:[U.jsx("span",{className:"w-2 h-2 rounded-full bg-amber-400"})," >50m"]})]})]})};function Fx(o,e){let i,s,l;if(o<15){const u=Math.min(1,o/15);i=95+u*25,s=155+u*45,l=225-u*15}else if(o<50){const u=(o-15)/35;i=70+u*145,s=195-u*10,l=185-u*105}else{const u=Math.min(1,(o-50)/80);i=235+u*20,s=175-u*65,l=75-u*30}return`rgb(${Math.round(i*e)},${Math.round(s*e)},${Math.round(l*e)})`}const mo=({sampleIndex:o,size:e=120,colorMode:i="studio",darkBg:s=!0,className:l=""})=>{const u=ee.useRef(null),[h,d]=ee.useState(()=>Ri.get(o));return ee.useEffect(()=>{const p=Ri.get(o);return p?d(p):(d(void 0),Ri.ensureBlocks([o]).catch(()=>{})),Ri.subscribe(()=>{const g=Ri.get(o);g&&d(g)})},[o]),ee.useEffect(()=>{const p=u.current;if(!p)return;const g=Math.min(window.devicePixelRatio||1,2);p.width=e*g,p.height=e*g;const m=p.getContext("2d");if(!m)return;if(m.save(),m.scale(g,g),m.clearRect(0,0,e,e),!h){m.restore();return}const _=-.68,v=Math.cos(_),M=Math.sin(_),E=.56,T=.84,S=(V,q,Y)=>{const ut=V*v-q*M,dt=V*M+q*v;return[ut,-dt*E-Y*T]};let y=1/0,P=-1/0,L=1/0,C=-1/0;const j=(V,q,Y)=>{const[ut,dt]=S(V,q,Y);ut<y&&(y=ut),ut>P&&(P=ut),dt<L&&(L=dt),dt>C&&(C=dt)};for(const V of h.aoiRings)for(const[q,Y]of V)j(q,Y,0);for(const V of h.buildings){const q=V.rings[0];if(q)for(const[Y,ut]of q)j(Y,ut,0),j(Y,ut,V.height)}if(!Number.isFinite(y)){m.restore();return}const G=Math.max(P-y,10),O=Math.max(C-L,10),B=e*.1,N=Math.min((e-2*B)/G,(e-2*B)/O),R=.5*(y+P),F=.5*(L+C),et=(V,q,Y)=>{const[ut,dt]=S(V,q,Y);return[e*.5+(ut-R)*N,e*.5+(dt-F)*N]};for(const V of h.aoiRings)if(!(V.length<3)){m.beginPath();for(let q=0;q<V.length;q++){const[Y,ut]=et(V[q][0],V[q][1],0);q===0?m.moveTo(Y,ut):m.lineTo(Y,ut)}m.closePath(),m.fillStyle=s?"rgba(255, 255, 255, 0.08)":"rgba(15, 23, 42, 0.06)",m.fill(),m.strokeStyle=s?"rgba(226, 232, 240, 0.42)":"rgba(51, 65, 85, 0.45)",m.lineWidth=Math.max(.7,e/150),m.stroke()}const nt=h.buildings.map(V=>{const q=V.rings[0];let Y=0,ut=0;for(const[Kt,b]of q)Y+=Kt,ut+=b;const dt=Y/q.length,St=ut/q.length,Lt=dt*M+St*v;return{b:V,depth:Lt}}).sort((V,q)=>q.depth-V.depth),pt=e<65?"rgba(15, 23, 42, 0.25)":s?"rgba(15, 23, 42, 0.5)":"rgba(30, 41, 59, 0.45)",J=e<65?.35:.6;for(const{b:V}of nt){const q=V.height,Y=[];for(const ut of V.rings){const dt=ut.length;for(let St=0;St<dt;St++){const[Lt,Kt]=ut[St],[b,H]=ut[(St+1)%dt],rt=.5*(Lt+b),ot=.5*(Kt+H),Et=rt*M+ot*v,Ot=Lt*v-Kt*M,At=Lt*M+Kt*v,Rt=b*v-H*M,zt=b*M+H*v,ne=Rt-Ot,k=zt-At,nn=Math.hypot(ne,k)||1,se=k/nn,Qt=-ne/nn,wt=.5*(se*.75-Qt*.65+1),ge=.56+.3*Math.max(0,Math.min(1,wt));Y.push({depth:Et,shade:ge,pts:[et(Lt,Kt,0),et(b,H,0),et(b,H,q),et(Lt,Kt,q)]})}}Y.sort((ut,dt)=>dt.depth-ut.depth);for(const ut of Y){if(m.beginPath(),m.moveTo(ut.pts[0][0],ut.pts[0][1]),m.lineTo(ut.pts[1][0],ut.pts[1][1]),m.lineTo(ut.pts[2][0],ut.pts[2][1]),m.lineTo(ut.pts[3][0],ut.pts[3][1]),m.closePath(),i==="height")m.fillStyle=Fx(q,ut.shade);else{const dt=Math.round(248*ut.shade);m.fillStyle=`rgb(${dt},${dt},${Math.min(255,dt+5)})`}m.fill(),e>=48&&(m.strokeStyle=pt,m.lineWidth=J,m.stroke())}m.beginPath();for(const ut of V.rings){for(let dt=0;dt<ut.length;dt++){const[St,Lt]=et(ut[dt][0],ut[dt][1],q);dt===0?m.moveTo(St,Lt):m.lineTo(St,Lt)}m.closePath()}m.fillStyle=i==="height"?Fx(q,1):"rgb(248, 250, 252)",m.fill("evenodd"),m.strokeStyle=pt,m.lineWidth=J,m.stroke()}m.restore()},[h,e,i,s]),U.jsx("canvas",{ref:u,style:{width:e,height:e},className:`block select-none ${l}`})};function Hx(o,e=.85){const i=Math.max(0,Math.min(1,o));let s,l,u;if(i<.5){const h=i*2;s=68+h*-35,l=1+h*144,u=84+h*56}else{const h=(i-.5)*2;s=33+h*220,l=145+h*86,u=140+h*-103}return`rgba(${Math.round(s)}, ${Math.round(l)}, ${Math.round(u)}, ${e})`}const Sw=({som:o,indicators:e,aoiIds:i,activeEncoding:s,activeBmu:l,topNeurons:u,selectedSampleIndex:h,onSelectSample:d,onUserInteract:p})=>{const[g,m]=ee.useState("rgb"),[_,v]=ee.useState("1x1"),[M,E]=ee.useState(0),[T,S]=ee.useState(l),y=M<o.featureIds.length?M:0,P=ee.useMemo(()=>{if(g==="rgb")return o.rgbColors.map(([B,N,R])=>`rgba(${Math.round(B*255)}, ${Math.round(N*255)}, ${Math.round(R*255)}, 0.82)`);if(g==="activation"){let B=1/0,N=-1/0;for(let F=0;F<100;F++)s[F]<B&&(B=s[F]),s[F]>N&&(N=s[F]);const R=Math.max(N-B,1e-6);return Array.from({length:100},(F,et)=>{const nt=Math.pow(1-(s[et]-B)/R,2.6),pt=Math.round(14+nt*56),J=Math.round(20+nt*189),V=Math.round(35+nt*220);return`rgba(${pt}, ${J}, ${V}, 0.92)`})}if(g==="component"){const B=o.weights.map(et=>et[y]),N=Math.min(...B),R=Math.max(...B),F=Math.max(R-N,1e-6);return B.map(et=>Hx((et-N)/F,.82))}const O=Math.max(...o.neuronCounts,1);return o.neuronCounts.map(B=>B===0?"rgba(15, 23, 42, 0.95)":Hx(Math.sqrt(B/O),.8))},[g,o,s,y]),L=ee.useMemo(()=>{const O=new Map;return u.slice(0,3).forEach((B,N)=>O.set(B.neuron,N+1)),O},[u]),C=T>=0&&T<100?T:l,j=o.neuronTopSamples[C]||[],G=o.neuronCounts.filter(O=>O===0).length;return U.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col gap-3",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("div",{children:[U.jsxs("div",{className:"flex items-center gap-2",children:[U.jsxs("h2",{className:"text-sm font-semibold text-white",children:["10×10 SOM Topology Map — ",o.id]}),U.jsxs("span",{className:"px-2 py-0.5 text-[10px] font-mono rounded-full bg-slate-800 text-slate-300 border border-slate-700",children:[100-G,"/100 active neurons"]})]}),U.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Click any neuron to inspect its clustered 3D NYC blocks. Glowing rings indicate Target BMU (#1–#3)."})]}),U.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[U.jsx("div",{className:"inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800 text-[11px]",children:[["rgb","Weight RGB (Fig.6)"],["activation","SOMEncoding"],["component","UMI Plane"],["density","Density"]].map(([O,B])=>U.jsx("button",{onClick:()=>m(O),className:`px-2 py-1 rounded-md font-medium transition cursor-pointer ${g===O?"bg-sky-500/25 text-sky-300 border border-sky-500/40":"text-slate-400 hover:text-slate-200"}`,children:B},O))}),g==="component"&&U.jsx("select",{value:y,onChange:O=>E(Number(O.target.value)),className:"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-sky-300 focus:outline-none focus:border-sky-500",children:o.featureIds.map((O,B)=>{const N=e[o.featureIndices[B]];return U.jsxs("option",{value:B,children:[O," — ",N==null?void 0:N.name]},O)})}),U.jsxs("div",{className:"inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800",children:[U.jsx("button",{onClick:()=>v("1x1"),title:"1 Block per Neuron (Paper Fig. 6)",className:`p-1.5 rounded-md transition cursor-pointer ${_==="1x1"?"bg-slate-800 text-sky-300":"text-slate-400 hover:text-white"}`,children:U.jsx(J1,{className:"w-3.5 h-3.5"})}),U.jsx("button",{onClick:()=>v("2x2"),title:"4 Blocks per Neuron (Paper Fig. 7)",className:`p-1.5 rounded-md transition cursor-pointer ${_==="2x2"?"bg-slate-800 text-sky-300":"text-slate-400 hover:text-white"}`,children:U.jsx(nE,{className:"w-3.5 h-3.5"})}),U.jsx("button",{onClick:()=>v("none"),title:"Color Cells Only",className:`p-1.5 rounded-md transition cursor-pointer ${_==="none"?"bg-slate-800 text-sky-300":"text-slate-400 hover:text-white"}`,children:U.jsx(W1,{className:"w-3.5 h-3.5"})})]})]})]}),U.jsx("div",{className:"w-full aspect-square max-w-[680px] mx-auto grid grid-cols-10 grid-rows-10 gap-1 p-1.5 rounded-xl bg-slate-950 border border-slate-800 shadow-inner",children:Array.from({length:100},(O,B)=>{const N=o.neuronCounts[B],R=o.neuronTopSamples[B],F=L.get(B),et=B===l,nt=B===C;return U.jsxs("div",{onClick:()=>{S(B),p==null||p()},style:{backgroundColor:P[B]},title:`Neuron (${Math.floor(B/10)}, ${B%10}) | ${N} blocks | d(x̂, w) = ${s[B].toFixed(3)}`,className:`relative rounded overflow-hidden flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.05] hover:z-20 select-none ${et?"ring-2 ring-rose-400 shadow-[0_0_14px_rgba(251,113,133,0.75)] z-10":F?"ring-1 ring-sky-300/90 z-10":nt?"ring-2 ring-amber-300 z-10":"border border-white/10"}`,children:[N===0?U.jsx("span",{className:"text-[9px] font-mono text-slate-600",children:"∅"}):_==="1x1"&&R.length>0?U.jsx(mo,{sampleIndex:R[0],size:56,colorMode:"studio",darkBg:!0}):_==="2x2"&&R.length>0?U.jsx("div",{className:"grid grid-cols-2 grid-rows-2 w-full h-full place-items-center",children:R.slice(0,4).map(pt=>U.jsx(mo,{sampleIndex:pt,size:27,colorMode:"studio",darkBg:!0},pt))}):U.jsx("span",{className:"text-[10px] font-mono font-semibold text-white drop-shadow",children:N}),F&&U.jsx("span",{className:`absolute top-0.5 left-0.5 px-1 py-0 text-[8px] font-bold rounded leading-tight shadow ${F===1?"bg-rose-500 text-white":"bg-sky-500/90 text-slate-950"}`,children:F===1?"BMU":`#${F}`})]},B)})}),U.jsxs("div",{className:"rounded-lg bg-slate-950/80 border border-slate-800 p-3",children:[U.jsxs("div",{className:"flex items-center justify-between mb-2",children:[U.jsxs("div",{className:"flex items-center gap-2 text-xs",children:[U.jsx(mE,{className:"w-3.5 h-3.5 text-amber-400"}),U.jsxs("span",{className:"font-semibold text-slate-200",children:["Neuron (",Math.floor(C/10),", ",C%10,") Cluster Representatives"]}),U.jsxs("span",{className:"text-slate-400",children:["(",o.neuronCounts[C]," blocks in BMU)"]})]}),U.jsx("span",{className:"text-[11px] text-slate-500",children:"Click a block to set as Target"})]}),j.length===0?U.jsx("div",{className:"text-xs text-slate-500 py-4 text-center",children:"Unused SOM neuron (0 blocks assigned as BMU — see Paper Fig. A.15 discussion)."}):U.jsx("div",{className:"grid grid-cols-3 sm:grid-cols-6 gap-2",children:j.slice(0,6).map(O=>{const B=O===h;return U.jsxs("button",{onClick:()=>d(O),className:`flex flex-col items-center p-1.5 rounded-lg border transition cursor-pointer ${B?"bg-sky-500/15 border-sky-400":"bg-slate-900/70 border-slate-800 hover:border-slate-600"}`,children:[U.jsx(mo,{sampleIndex:O,size:74,colorMode:"height",darkBg:!0}),U.jsxs("span",{className:"text-[10px] font-mono text-slate-300 mt-1",children:["AOI #",i[O]]})]},O)})})]})]})},Gx=({encoding:o,size:e=96,highlightBmu:i,label:s,sublabel:l,onClick:u})=>{let h=1/0,d=-1/0;for(let g=0;g<100;g++){const m=o[g];m<h&&(h=m),m>d&&(d=m)}const p=Math.max(d-h,1e-6);return U.jsxs("div",{onClick:u,className:`inline-flex flex-col items-center gap-1 ${u?"cursor-pointer group":""}`,children:[U.jsx("div",{style:{width:e,height:e},className:"grid grid-cols-10 grid-rows-10 rounded-md overflow-hidden border border-slate-700 group-hover:border-sky-400 transition shadow-inner bg-black",children:Array.from({length:100},(g,m)=>{const _=1-(o[m]-h)/p,v=Math.pow(Math.max(0,Math.min(1,_)),3.2),M=Math.round(v*255),E=i===m;return U.jsx("div",{title:`Neuron (${Math.floor(m/10)}, ${m%10}) | d = ${o[m].toFixed(3)}`,style:{backgroundColor:`rgb(${M},${M},${M})`},className:E?"ring-1 ring-sky-400 z-10":""},m)})}),s&&U.jsx("div",{className:"text-[11px] font-medium text-slate-200 leading-none",children:s}),l&&U.jsx("div",{className:"text-[10px] text-slate-400 leading-none",children:l})]})},Mw=({featureIds:o,normalizedVector:e,targetEncoding:i,targetBmu:s,topNeurons:l,topRetrieved:u,onSelectSample:h})=>U.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-4",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("div",{children:[U.jsx("h3",{className:"text-xs font-semibold uppercase tracking-wider text-sky-400",children:"Step 3: Context-Based SOMEncoding Pipeline (Paper Fig. 8)"}),U.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Normalized feature vector x̂ → Euclidean distances to all 100 SOM neurons s = [d(x̂, w₁), …, d(x̂, w₁₀₀)] (lighter = closer)."})]}),U.jsxs("div",{className:"flex items-center gap-2 text-[11px] text-slate-300 bg-slate-950/70 px-2.5 py-1 rounded-lg border border-slate-800",children:[U.jsx("span",{className:"text-slate-400",children:"BMU:"}),U.jsxs("span",{className:"font-mono text-sky-300 font-semibold",children:["(",Math.floor(s/10),", ",s%10,")"]}),U.jsx("span",{className:"text-slate-600",children:"|"}),U.jsx("span",{className:"text-slate-400",children:"2nd:"}),U.jsxs("span",{className:"font-mono text-slate-300",children:["(",Math.floor(l[1].neuron/10),", ",l[1].neuron%10,")"]})]})]}),U.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-center",children:[U.jsxs("div",{className:"lg:col-span-5 bg-slate-950/60 rounded-lg p-3 border border-slate-800/80",children:[U.jsxs("div",{className:"text-[11px] font-medium text-slate-300 mb-2 flex justify-between",children:[U.jsxs("span",{children:["Normalized Feature Vector (",o.length,"D)"]}),U.jsx("span",{className:"font-mono text-slate-500",children:"||x̂||₂ = 1.00"})]}),U.jsxs("div",{className:"h-28 relative flex items-center justify-around px-2 border-b border-slate-800",children:[U.jsx("div",{className:"absolute left-0 right-0 top-1/2 border-t border-dashed border-slate-700/70"}),e.map((d,p)=>{const g=Math.max(-1,Math.min(1,d)),m=Math.abs(g)*46,_=g>=0;return U.jsxs("div",{className:"relative h-full flex-1 flex flex-col items-center justify-center group",title:`${o[p]}: ${d.toFixed(3)}`,children:[U.jsx("div",{style:{height:`${m}%`,bottom:_?"50%":void 0,top:_?void 0:"50%"},className:`absolute w-0.5 ${_?"bg-sky-400":"bg-amber-400"}`}),U.jsx("div",{style:{bottom:_?`calc(50% + ${m}% - 3px)`:void 0,top:_?void 0:`calc(50% + ${m}% - 3px)`},className:`absolute w-2 h-2 rounded-full ${_?"bg-sky-300":"bg-amber-300"} shadow`})]},o[p])})]}),U.jsx("div",{className:"flex justify-around px-2 pt-1.5",children:o.map(d=>U.jsx("span",{className:"text-[9px] font-mono text-slate-400 truncate",title:d,children:d},d))})]}),U.jsxs("div",{className:"lg:col-span-7 bg-slate-950/60 rounded-lg p-3 border border-slate-800/80 flex flex-wrap items-center justify-around gap-3",children:[U.jsx("div",{className:"flex flex-col items-center pr-3 border-r border-slate-800",children:U.jsx(Gx,{encoding:i,size:88,highlightBmu:s,label:"Target 100D",sublabel:`BMU #${s}`})}),U.jsx("div",{className:"flex items-center gap-2.5 flex-wrap justify-center",children:u.slice(0,4).map(d=>U.jsx(Gx,{encoding:d.somEncoding,size:72,highlightBmu:d.bmu,label:`#${d.rank} AOI ${d.aoiId}`,sublabel:`d = ${d.distance.toFixed(3)}`,onClick:()=>h(d.sampleIndex)},d.sampleIndex))})]})]})]}),Ew=({locations:o,metrics15d:e,bmus:i,som:s,indicators:l,aoiIds:u,targetSampleIndex:h,retrievedItems:d,onSelectSample:p})=>{const g=ee.useRef(null),[m,_]=ee.useState("som"),[v,M]=ee.useState(1),[E,T]=ee.useState([0,0]),[S,y]=ee.useState(-1),P=ee.useRef({dragging:!1,startX:0,startY:0,pan0:[0,0]}),L=-74.045,C=-73.725,j=40.55,G=40.875,O=Math.cos(40.71*Math.PI/180),B=(R,F,et,nt)=>{const pt=(C-L)*O,J=G-j,V=18,q=Math.min((et-2*V)/pt,(nt-2*V)/J)*v,Y=.5*(L+C),ut=.5*(j+G),dt=et*.5+(R-Y)*O*q+E[0],St=nt*.5-(F-ut)*q+E[1];return[dt,St]};ee.useEffect(()=>{const R=g.current;if(!R)return;const F=R.getBoundingClientRect(),et=F.width||420,nt=F.height||360,pt=Math.min(window.devicePixelRatio||1,2);R.width=et*pt,R.height=nt*pt;const J=R.getContext("2d");if(!J)return;J.save(),J.scale(pt,pt),J.fillStyle="#070b14",J.fillRect(0,0,et,nt);const V=u.length,q=s.rgbColors.map(([St,Lt,Kt])=>`rgba(${Math.round(St*255)},${Math.round(Lt*255)},${Math.round(Kt*255)},0.78)`);let Y=0,ut=1;typeof m=="number"&&(Y=l[m].p05,ut=Math.max(l[m].p95,Y+1e-6));const dt=Math.max(1.25,Math.min(3.4,1.35*Math.sqrt(v)));for(let St=0;St<V;St++){const Lt=o[St*2],Kt=o[St*2+1],[b,H]=B(Lt,Kt,et,nt);if(!(b<-4||b>et+4||H<-4||H>nt+4)){if(m==="som")J.fillStyle=q[i[St]];else{const rt=e[St*15+m],ot=Math.max(0,Math.min(1,(rt-Y)/(ut-Y))),Et=Math.round(35+ot*220),Ot=Math.round(110+(1-Math.abs(ot-.5)*2)*120),At=Math.round(235-ot*195);J.fillStyle=`rgba(${Et},${Ot},${At},0.82)`}J.fillRect(b-dt*.5,H-dt*.5,dt,dt)}}for(let St=d.length-1;St>=0;St--){const Lt=d[St],Kt=Lt.sampleIndex,[b,H]=B(o[Kt*2],o[Kt*2+1],et,nt);J.beginPath(),J.arc(b,H,6.5,0,Math.PI*2),J.fillStyle="#0ea5e9",J.fill(),J.lineWidth=1.8,J.strokeStyle="#ffffff",J.stroke(),J.fillStyle="#ffffff",J.font="bold 9px ui-monospace, monospace",J.textAlign="center",J.textBaseline="middle",J.fillText(String(Lt.rank),b,H+.5)}if(h>=0&&h<V){const[St,Lt]=B(o[h*2],o[h*2+1],et,nt);J.beginPath(),J.arc(St,Lt,12,0,Math.PI*2),J.fillStyle="rgba(244, 63, 94, 0.28)",J.fill(),J.beginPath(),J.arc(St,Lt,6,0,Math.PI*2),J.fillStyle="#f43f5e",J.fill(),J.lineWidth=2,J.strokeStyle="#ffffff",J.stroke()}if(S>=0){const[St,Lt]=B(o[S*2],o[S*2+1],et,nt);J.beginPath(),J.arc(St,Lt,7,0,Math.PI*2),J.strokeStyle="#fde047",J.lineWidth=2,J.stroke()}J.restore()},[o,e,i,s,l,u,m,v,E,h,d,S]);const N=(R,F)=>{const et=g.current;if(!et)return-1;const nt=et.getBoundingClientRect(),pt=R-nt.left,J=F-nt.top,V=nt.width,q=nt.height;let Y=-1,ut=144;const dt=u.length;for(let St=0;St<dt;St++){const[Lt,Kt]=B(o[St*2],o[St*2+1],V,q),b=(Lt-pt)*(Lt-pt)+(Kt-J)*(Kt-J);b<ut&&(ut=b,Y=St)}return Y};return U.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 flex flex-col gap-2.5",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("div",{className:"flex items-center gap-2",children:[U.jsx(H1,{className:"w-4 h-4 text-sky-400"}),U.jsx("h3",{className:"text-xs font-semibold text-white",children:"NYC Spatial Distribution (14,248 Blocks)"})]}),U.jsxs("div",{className:"flex items-center gap-1.5",children:[U.jsxs("select",{value:m,onChange:R=>_(R.target.value==="som"?"som":Number(R.target.value)),className:"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-sky-500",children:[U.jsxs("option",{value:"som",children:["Color: ",s.id," Cluster RGB"]}),l.map(R=>U.jsxs("option",{value:R.index,children:[R.id," — ",R.name]},R.id))]}),U.jsx("button",{onClick:()=>M(R=>Math.min(8,R*1.4)),className:"p-1 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer",title:"Zoom In",children:U.jsx(EE,{className:"w-3.5 h-3.5"})}),U.jsx("button",{onClick:()=>M(R=>Math.max(1,R/1.4)),className:"p-1 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer",title:"Zoom Out",children:U.jsx(TE,{className:"w-3.5 h-3.5"})}),U.jsx("button",{onClick:()=>{M(1),T([0,0])},className:"p-1 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer",title:"Reset Map",children:U.jsx(jx,{className:"w-3.5 h-3.5"})})]})]}),U.jsxs("div",{className:"relative w-full h-[290px] rounded-lg overflow-hidden border border-slate-800 bg-[#070b14]",children:[U.jsx("canvas",{ref:g,onMouseDown:R=>{P.current={dragging:!0,startX:R.clientX,startY:R.clientY,pan0:[...E]}},onMouseMove:R=>{if(P.current.dragging){const F=R.clientX-P.current.startX,et=R.clientY-P.current.startY;T([P.current.pan0[0]+F,P.current.pan0[1]+et])}else y(N(R.clientX,R.clientY))},onMouseUp:R=>{const F=Math.hypot(R.clientX-P.current.startX,R.clientY-P.current.startY)>4;if(P.current.dragging=!1,!F){const et=N(R.clientX,R.clientY);et>=0&&p(et)}},onMouseLeave:()=>{P.current.dragging=!1,y(-1)},onWheel:R=>{R.preventDefault();const F=R.deltaY<0?1.18:1/1.18;M(et=>Math.max(1,Math.min(10,et*F)))},className:"w-full h-full block cursor-crosshair"}),U.jsxs("div",{className:"absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between pointer-events-none text-[10px]",children:[U.jsxs("div",{className:"flex items-center gap-3 bg-slate-900/85 backdrop-blur px-2.5 py-1 rounded border border-slate-800 text-slate-300",children:[U.jsxs("span",{className:"inline-flex items-center gap-1",children:[U.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500 border border-white"}),"Target"]}),U.jsxs("span",{className:"inline-flex items-center gap-1",children:[U.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-sky-500 border border-white"}),"Retrieved Top-K"]})]}),S>=0&&U.jsxs("div",{className:"bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded border border-amber-500/40 text-amber-200 font-mono",children:["AOI #",u[S]," | FAR ",e[S*15+2].toFixed(2)," | MaxH"," ",e[S*15+0].toFixed(0),"m"]})]})]})]})};function bw(o){const e=(o+1)*.5;if(e<.5){const s=e*2;return`rgb(${Math.round(68-s*35)}, ${Math.round(1+s*144)}, ${Math.round(84+s*56)})`}const i=(e-.5)*2;return`rgb(${Math.round(33+i*220)}, ${Math.round(145+i*86)}, ${Math.round(140-i*103)})`}const Tw=({open:o,onClose:e,indicators:i,pcc:s})=>o?U.jsx("div",{className:"fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto",children:U.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-6",children:[U.jsxs("div",{className:"flex items-start justify-between gap-4",children:[U.jsxs("div",{children:[U.jsx("h2",{className:"text-lg font-bold text-white",children:"15 Urban Morphological Indicators (Table 1) & Pearson Correlation Heatmap (Fig. 5)"}),U.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Computed across N = 14,248 3D city blocks in New York City spanning Height, SurfaceRatio, BlockContent, and Block2DShape."})]}),U.jsx("button",{onClick:e,className:"p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer",children:U.jsx(SE,{className:"w-4 h-4"})})]}),U.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",children:[U.jsx("div",{className:"lg:col-span-7 overflow-x-auto",children:U.jsxs("table",{className:"border-collapse text-[10px] font-mono mx-auto",children:[U.jsx("thead",{children:U.jsxs("tr",{children:[U.jsx("th",{className:"p-1"}),i.map(l=>U.jsx("th",{className:"p-1 text-slate-300 font-semibold",children:l.id},l.id))]})}),U.jsx("tbody",{children:i.map((l,u)=>U.jsxs("tr",{children:[U.jsx("td",{className:"pr-2 py-0.5 text-right font-semibold text-slate-300",children:l.id}),s[u].map((h,d)=>U.jsx("td",{title:`${l.id} × ${i[d].id}: PCC = ${h.toFixed(3)}`,style:{backgroundColor:bw(h)},className:`w-8 h-7 text-center font-medium border border-slate-900/40 ${h>.65?"text-slate-950 font-bold":"text-white"}`,children:h.toFixed(2)},d))]},l.id))})]})}),U.jsx("div",{className:"lg:col-span-5 max-h-[430px] overflow-y-auto pr-1 space-y-1.5",children:i.map(l=>U.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-xs",children:[U.jsxs("div",{className:"flex items-center justify-between",children:[U.jsxs("span",{className:"font-semibold text-sky-300",children:[l.id," ",U.jsxs("span",{className:"text-slate-300 font-normal",children:["(",l.name,")"]})]}),U.jsx("span",{className:"px-1.5 py-0.5 text-[10px] rounded bg-slate-800 text-slate-300",children:l.category})]}),U.jsx("p",{className:"text-[11px] text-slate-400 mt-1",children:l.desc}),U.jsxs("div",{className:"text-[10px] font-mono text-slate-500 mt-1",children:["NYC Mean: ",l.mean.toFixed(2)," ",l.unit!=="-"?l.unit:""," | Median:"," ",l.p50.toFixed(2)," | P5–P95: [",l.p05.toFixed(2),", ",l.p95.toFixed(2),"]"]})]},l.id))})]})]})}):null,Aw=()=>{const[o,e]=ee.useState(null),[i,s]=ee.useState("Loading NYC 14,248 3D Blocks & SOM Models..."),[l,u]=ee.useState(null),[h,d]=ee.useState("AllBlockMetric"),[p,g]=ee.useState("block"),[m,_]=ee.useState("somEncoding"),[v,M]=ee.useState(!1),[E,T]=ee.useState(!1),[S,y]=ee.useState(!0),[P,L]=ee.useState(0),[C,j]=ee.useState(12056),[G,O]=ee.useState(12056),[B,N]=ee.useState(new Array(15).fill(0)),[R,F]=ee.useState("");ee.useEffect(()=>{let b=!1;async function H(){var rt;try{const[ot,Et,Ot]=await Promise.all([fetch("./data/app_metadata.json"),fetch("./data/metrics_15d.bin"),fetch("./data/locations.bin"),Ri.loadPreviewBundle("./data/som_previews.bin")]);if(!ot.ok||!Et.ok||!Ot.ok)throw new Error("Failed to load dataset files.");const At=await ot.json(),Rt=await Et.arrayBuffer(),zt=await Ot.arrayBuffer();if(b)return;const ne=new WE(At,new Float32Array(Rt),new Float32Array(zt));e(ne);const k=((rt=At.benchmarkCases[0])==null?void 0:rt.sampleIndex)??12056;j(k),O(k),N(ne.getBlockMetrics(k))}catch(ot){b||u(ot instanceof Error?ot.message:String(ot))}finally{b||s("")}}return H(),()=>{b=!0}},[]),ee.useEffect(()=>{if(!o||!S)return;const b=o.meta.benchmarkCases;if(!b||b.length===0)return;const H=window.setInterval(()=>{L(rt=>{const ot=(rt+1)%b.length,Et=b[ot].sampleIndex;return g("block"),j(Et),O(Et),N(o.getBlockMetrics(Et)),ot})},2200);return()=>window.clearInterval(H)},[o,S]);const et=b=>{if(!o)return;y(!1),g("block"),j(b),O(b),N(o.getBlockMetrics(b));const H=o.meta.benchmarkCases.findIndex(rt=>rt.sampleIndex===b);H>=0&&L(H)},nt=b=>{y(!1),O(b)},pt=()=>{var rt;if(!o)return;const b=o.meta.benchmarkCases;if(!b.length)return;const H=((rt=b[P])==null?void 0:rt.sampleIndex)??b[0].sampleIndex;g("block"),j(H),O(H),N(o.getBlockMetrics(H)),y(!0)},J=ee.useMemo(()=>o?p==="block"?o.retrieveBySample(C,h,m,8):o.retrieveByCustomMetrics(B,h,m,8):null,[o,p,C,B,h,m]),V=ee.useMemo(()=>!o||!v?null:Uv.map(b=>p==="block"?o.retrieveBySample(C,b,m,5):o.retrieveByCustomMetrics(B,b,m,5)),[o,v,p,C,B,m]);if(ee.useEffect(()=>{if(!J)return;const b=[G,...p==="block"?[C]:[],...J.items.map(H=>H.sampleIndex)];if(V)for(const H of V)for(const rt of H.items)b.push(rt.sampleIndex);Ri.ensureBlocks(b).catch(()=>{})},[J,V,G,C,p]),l)return U.jsx("div",{className:"min-h-screen flex items-center justify-center bg-slate-950 text-rose-400 p-6",children:U.jsxs("div",{className:"max-w-md rounded-xl border border-rose-500/40 bg-rose-950/20 p-6 text-center space-y-2",children:[U.jsx("div",{className:"font-bold text-lg",children:"Failed to Initialize Dataset"}),U.jsx("div",{className:"text-sm text-rose-300",children:l})]})});if(!o||!J)return U.jsxs("div",{className:"min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-200 gap-4",children:[U.jsx("div",{className:"w-10 h-10 rounded-full border-2 border-sky-400 border-t-transparent animate-spin"}),U.jsx("div",{className:"text-sm font-medium text-slate-300",children:i})]});const{meta:q}=o,Y=q.somModels[h],ut=new Set(Y.featureIndices),dt=p==="block"?q.benchmarkCases.find(b=>b.sampleIndex===C):void 0,St=b=>{b.preventDefault();const H=parseInt(R.trim(),10);if(Number.isNaN(H))return;const rt=q.aoiIds.indexOf(H);rt>=0?(et(rt),F("")):H>=0&&H<q.numBlocks&&(et(H),F(""))},Lt=o.getBlockMetrics(G),Kt=p==="block"?o.getBlockMetrics(C):B;return U.jsxs("div",{className:"min-h-screen bg-[#060911] text-slate-100 flex flex-col",children:[U.jsx("header",{className:"sticky top-0 z-30 backdrop-blur-md bg-slate-950/85 border-b border-slate-800/90 px-4 lg:px-6 py-3",children:U.jsxs("div",{className:"max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3",children:[U.jsxs("div",{className:"flex items-center gap-3",children:[U.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20",children:U.jsx(z1,{className:"w-5 h-5 text-white"})}),U.jsxs("div",{children:[U.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[U.jsx("h1",{className:"text-sm sm:text-base font-bold tracking-tight text-white",children:"Bi-Directional Mapping of Morphology Metrics & 3D City Blocks"}),U.jsxs("a",{href:"https://doi.org/10.1016/j.scs.2025.106441",target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition",children:[U.jsx(O1,{className:"w-3 h-3"}),U.jsx("span",{children:"SCS 2025 Paper"}),U.jsx(Y1,{className:"w-2.5 h-2.5"})]})]}),U.jsx("p",{className:"text-[11px] text-slate-400",children:"Interactive SOM Topology Clustering, 100D SOMEncoding & Real-Time 3D Case Retrieval across 14,248 NYC City Blocks"})]})]}),U.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[U.jsx("div",{className:"inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800",children:Uv.map(b=>{const H=q.somModels[b],rt=h===b;return U.jsxs("button",{onClick:()=>d(b),className:`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${rt?"bg-sky-500 text-slate-950 font-semibold shadow":"text-slate-300 hover:text-white"}`,children:[b," ",U.jsxs("span",{className:rt?"text-slate-800":"text-slate-500",children:["(",H.featureIndices.length,"D)"]})]},b)})}),U.jsxs("button",{onClick:()=>M(b=>!b),className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${v?"bg-amber-500/20 border-amber-400/50 text-amber-300":"bg-slate-900 border-slate-800 text-slate-300 hover:text-white"}`,children:[U.jsx(I1,{className:"w-3.5 h-3.5"}),U.jsx("span",{children:"Compare 4 Sets (Figs. 10–13)"})]}),U.jsxs("button",{onClick:()=>T(!0),className:"inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition cursor-pointer",children:[U.jsx(_E,{className:"w-3.5 h-3.5 text-sky-400"}),U.jsx("span",{children:"15 UMIs & PCC"})]})]})]})}),U.jsx("div",{className:"bg-slate-900/45 border-b border-slate-800/80 px-4 lg:px-6 py-2.5",children:U.jsxs("div",{className:"max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3",children:[U.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[U.jsxs("div",{className:"inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800 text-xs",children:[U.jsxs("button",{onClick:()=>g("block"),className:`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${p==="block"?"bg-sky-500/20 text-sky-300 border border-sky-500/40":"text-slate-400 hover:text-white"}`,children:[U.jsx(U1,{className:"w-3.5 h-3.5"}),U.jsx("span",{children:"Case Retrieval (3D Block → Form)"})]}),U.jsxs("button",{onClick:()=>{y(!1),p!=="sliders"&&(N(o.getBlockMetrics(C)),g("sliders"))},className:`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${p==="sliders"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"text-slate-400 hover:text-white"}`,children:[U.jsx(dE,{className:"w-3.5 h-3.5"}),U.jsx("span",{children:"Metric-to-Form Synthesis (Sliders → Form)"})]})]}),U.jsxs("div",{className:"flex items-center gap-1 flex-wrap",children:[U.jsx("span",{className:"text-[11px] text-slate-400 ml-1 mr-0.5",children:"Paper Fig. 9 Cases:"}),q.benchmarkCases.map(b=>{const H=p==="block"&&C===b.sampleIndex;return U.jsxs("button",{onClick:()=>et(b.sampleIndex),title:`${b.title}
${b.desc}`,className:`px-2 py-0.5 rounded text-xs font-medium border transition cursor-pointer ${H?S?"bg-sky-500/25 border-sky-400 text-sky-200 font-semibold animate-pulse":"bg-rose-500/25 border-rose-400 text-rose-200 font-semibold":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:["C",b.caseNum]},b.caseNum)}),S?U.jsx("span",{className:"ml-1 px-2 py-0.5 rounded text-[10px] bg-sky-500/15 border border-sky-500/30 text-sky-300",children:"Auto-cycling 1–9 (click any to lock)"}):U.jsxs("button",{onClick:pt,title:"Resume 9-Case Auto Showcase",className:"ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-300 transition cursor-pointer",children:[U.jsx(rE,{className:"w-2.5 h-2.5 fill-current"}),U.jsx("span",{children:"Auto 9 Cases"})]})]})]}),U.jsxs("div",{className:"flex items-center gap-2",children:[U.jsxs("form",{onSubmit:St,className:"relative flex items-center",children:[U.jsx(fE,{className:"w-3.5 h-3.5 text-slate-500 absolute left-2.5"}),U.jsx("input",{type:"text",value:R,onChange:b=>F(b.target.value),placeholder:"Jump AOI # (0–14503)",className:"pl-8 pr-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 w-44 focus:outline-none focus:border-sky-500"})]}),U.jsxs("button",{onClick:()=>et(Math.floor(Math.random()*q.numBlocks)),className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-white transition cursor-pointer",title:"Pick a Random NYC Block",children:[U.jsx(V1,{className:"w-3.5 h-3.5 text-sky-400"}),U.jsx("span",{children:"Random"})]})]})]})}),U.jsxs("main",{className:"max-w-[1600px] w-full mx-auto px-4 lg:px-6 py-5 space-y-5 flex-1",children:[p==="sliders"&&U.jsxs("section",{className:"rounded-xl border border-emerald-500/30 bg-emerald-950/10 p-4 space-y-3",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("div",{children:[U.jsxs("h2",{className:"text-xs font-semibold uppercase tracking-wider text-emerald-300",children:["Interactive Metric-to-Form Target Designer (Active SOM: ",h,")"]}),U.jsx("p",{className:"text-xs text-slate-400",children:"Adjust target morphology metrics below. Highlighted sliders feed into the active SOM model to retrieve matching real-world 3D urban forms in real time."})]}),U.jsxs("button",{onClick:()=>N(o.getBlockMetrics(C)),className:"px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 cursor-pointer",children:["Reset to AOI #",q.aoiIds[C]]})]}),U.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5",children:q.indicators.map(b=>{const H=ut.has(b.index),rt=B[b.index],ot=b.id==="BA"?500:b.id==="NOB"?1:b.p95>20?.5:.01;return U.jsxs("div",{className:`p-2.5 rounded-lg border transition ${H?"bg-slate-900/90 border-emerald-500/45 shadow-sm":"bg-slate-950/50 border-slate-800/60 opacity-55"}`,children:[U.jsxs("div",{className:"flex items-center justify-between text-xs mb-1",children:[U.jsx("span",{className:"font-semibold text-slate-200",title:b.desc,children:b.id}),U.jsxs("span",{className:"font-mono text-emerald-300 font-semibold",children:[b.id==="BA"||b.id==="NOB"?Math.round(rt):rt.toFixed(2),b.unit!=="-"&&b.unit!=="count"?` ${b.unit}`:""]})]}),U.jsx("input",{type:"range",min:b.p01,max:b.p99,step:ot,value:Math.max(b.p01,Math.min(b.p99,rt)),onChange:Et=>{const Ot=[...B];Ot[b.index]=parseFloat(Et.target.value),N(Ot);const At=o.retrieveByCustomMetrics(Ot,h,m,1);At.items[0]&&O(At.items[0].sampleIndex)},className:"w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"})]},b.id)})})]}),U.jsxs("section",{className:"grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch",children:[U.jsxs("div",{className:"xl:col-span-5 flex flex-col gap-3",children:[dt&&U.jsxs("div",{className:"rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 flex items-start justify-between gap-2",children:[U.jsxs("div",{children:[U.jsx("div",{className:"text-xs font-semibold text-rose-200",children:dt.title}),U.jsx("div",{className:"text-[11px] text-slate-300 mt-0.5",children:dt.desc})]}),G!==C&&U.jsx("button",{onClick:()=>nt(C),className:"shrink-0 px-2 py-1 rounded bg-rose-500/25 border border-rose-400/50 text-[11px] text-rose-200 hover:bg-rose-500/40 cursor-pointer",children:"View Target 3D"})]}),U.jsx("div",{className:"flex-1 min-h-[370px]",children:U.jsx(yw,{sampleIndex:G,metrics15d:Lt,titleBadge:S&&dt?`AUTO SHOWCASE · CASE ${dt.caseNum}/9`:p==="block"&&G===C?"TARGET BLOCK":"INSPECTING RETRIEVED"})}),U.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/60 p-3",children:[U.jsxs("div",{className:"flex items-center justify-between mb-2",children:[U.jsxs("span",{className:"text-xs font-semibold text-slate-200",children:["15 Morphology Metrics — AOI #",q.aoiIds[G]]}),U.jsxs("span",{className:"text-[10px] text-sky-400",children:["Highlighted = active in ",h]})]}),U.jsx("div",{className:"grid grid-cols-3 sm:grid-cols-5 gap-1.5",children:q.indicators.map(b=>{const H=Lt[b.index],rt=Kt[b.index],ot=ut.has(b.index),Et=G!==C||p==="sliders";return U.jsxs("div",{title:`${b.name}: ${b.desc}`,className:`px-2 py-1.5 rounded-lg border text-[11px] ${ot?"bg-sky-500/10 border-sky-500/35 text-slate-100":"bg-slate-950/60 border-slate-800/80 text-slate-400"}`,children:[U.jsxs("div",{className:"flex items-center justify-between",children:[U.jsx("span",{className:`font-semibold ${ot?"text-sky-300":"text-slate-400"}`,children:b.id}),U.jsx("span",{className:"text-[9px] text-slate-500",children:b.category.slice(0,5)})]}),U.jsx("div",{className:"font-mono font-semibold text-xs mt-0.5",children:b.id==="BA"||b.id==="NOB"?Math.round(H).toLocaleString():H.toFixed(2)}),Et&&U.jsxs("div",{className:"text-[9px] font-mono text-slate-500",children:["Tgt:"," ",b.id==="BA"||b.id==="NOB"?Math.round(rt).toLocaleString():rt.toFixed(2)]})]},b.id)})})]})]}),U.jsx("div",{className:"xl:col-span-7",children:U.jsx(Sw,{som:Y,indicators:q.indicators,aoiIds:q.aoiIds,activeEncoding:J.somEncoding,activeBmu:J.bmu,topNeurons:J.topNeurons,selectedSampleIndex:C,onSelectSample:et,onUserInteract:()=>y(!1)})})]}),U.jsx(Mw,{featureIds:Y.featureIds,normalizedVector:J.normalizedVector,targetEncoding:J.somEncoding,targetBmu:J.bmu,topNeurons:J.topNeurons,topRetrieved:J.items,onSelectSample:b=>nt(b)}),U.jsxs("section",{className:"grid grid-cols-1 xl:grid-cols-12 gap-5 items-start",children:[U.jsxs("div",{className:"xl:col-span-8 rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-4",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("div",{children:[U.jsx("h2",{className:"text-sm font-semibold text-white",children:v?"Step 4: Comparative 3D Retrieval Across All 4 Morphology Metric Sets (Paper Figs. 10–13)":`Step 4: Top Similar 3D City Blocks Retrieved via ${h}`}),U.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Ranked by Euclidean distance in 100D SOMEncoding space (smaller distance = higher morphological similarity)."})]}),U.jsx("div",{className:"inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800 text-[11px]",children:[["somEncoding","SOMEncoding (Proposed)"],["directFeature","Direct Feature ED"],["bmuOnly","Same-BMU Only"]].map(([b,H])=>U.jsx("button",{onClick:()=>_(b),className:`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${m===b?"bg-sky-500/25 text-sky-300 border border-sky-500/40":"text-slate-400 hover:text-white"}`,children:H},b))})]}),v?U.jsx("div",{className:"space-y-3",children:V==null?void 0:V.map(b=>{const H=q.somModels[b.metricSetId];return U.jsxs("div",{className:"rounded-xl bg-slate-950/75 border border-slate-800 p-3",children:[U.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-2",children:[U.jsxs("div",{className:"flex items-center gap-2",children:[U.jsx("span",{className:"text-xs font-bold text-sky-300",children:H.id}),U.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["[",H.featureIds.join(", "),"]"]})]}),U.jsx("span",{className:"text-[10px] text-slate-500",children:H.paperSource})]}),U.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-6 gap-2 items-center",children:[p==="block"&&U.jsxs("div",{onClick:()=>nt(C),className:"rounded-lg bg-rose-500/10 border border-rose-500/40 p-2 flex flex-col items-center cursor-pointer",children:[U.jsx("span",{className:"text-[10px] font-bold text-rose-300 mb-0.5",children:"TARGET"}),U.jsx(mo,{sampleIndex:C,size:88,colorMode:"studio",darkBg:!0}),U.jsxs("span",{className:"text-[10px] font-mono text-rose-200 mt-1",children:["AOI #",q.aoiIds[C]]})]}),b.items.map(rt=>{const ot=G===rt.sampleIndex;return U.jsxs("div",{onClick:()=>nt(rt.sampleIndex),className:`rounded-lg border p-2 flex flex-col items-center transition cursor-pointer ${ot?"bg-sky-500/15 border-sky-400":"bg-slate-900/70 border-slate-800 hover:border-slate-600"}`,children:[U.jsxs("span",{className:"text-[10px] font-mono text-emerald-300 mb-0.5",children:["d: ",rt.distance.toFixed(3)]}),U.jsx(mo,{sampleIndex:rt.sampleIndex,size:88,colorMode:"studio",darkBg:!0}),U.jsxs("span",{className:"text-[10px] font-mono text-slate-300 mt-1",children:["#",rt.rank," AOI ",rt.aoiId]})]},rt.sampleIndex)})]})]},b.metricSetId)})}):U.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:J.items.map(b=>{const H=o.getBlockMetrics(b.sampleIndex),rt=G===b.sampleIndex;return U.jsxs("div",{onClick:()=>nt(b.sampleIndex),className:`group rounded-xl border p-2.5 flex flex-col items-center transition cursor-pointer ${rt?"bg-sky-500/15 border-sky-400 shadow-lg shadow-sky-500/10":"bg-slate-950/70 border-slate-800 hover:border-slate-600"}`,children:[U.jsxs("div",{className:"w-full flex items-center justify-between text-[10px] mb-1",children:[U.jsxs("span",{className:"px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold font-mono",children:["#",b.rank]}),U.jsxs("span",{className:"font-mono text-emerald-300",children:["d = ",b.distance.toFixed(3)]})]}),U.jsx(mo,{sampleIndex:b.sampleIndex,size:128,colorMode:"height",darkBg:!0}),U.jsxs("div",{className:"w-full mt-2 pt-2 border-t border-slate-800/80 text-[11px]",children:[U.jsxs("div",{className:"flex items-center justify-between font-medium text-slate-200",children:[U.jsxs("span",{children:["AOI #",b.aoiId]}),U.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["BMU (",Math.floor(b.bmu/10),",",b.bmu%10,")"]})]}),U.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-400 font-mono mt-0.5",children:[U.jsxs("span",{children:["FAR ",H[2].toFixed(2)]}),U.jsxs("span",{children:["WAH ",H[6].toFixed(0),"m"]}),U.jsxs("span",{children:[Math.round(H[9]),"b"]})]}),U.jsxs("div",{className:"flex items-center gap-1 mt-2",children:[U.jsxs("button",{onClick:ot=>{ot.stopPropagation(),nt(b.sampleIndex)},className:"flex-1 inline-flex items-center justify-center gap-1 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-200 cursor-pointer",children:[U.jsx(K1,{className:"w-3 h-3"}),U.jsx("span",{children:"3D"})]}),U.jsxs("button",{onClick:ot=>{ot.stopPropagation(),et(b.sampleIndex)},className:"flex-1 inline-flex items-center justify-center gap-1 py-1 rounded bg-slate-800 hover:bg-rose-500/30 text-[10px] text-slate-300 hover:text-rose-200 cursor-pointer",children:[U.jsx(xE,{className:"w-3 h-3"}),U.jsx("span",{children:"Target"})]})]})]})]},b.sampleIndex)})})]}),U.jsx("div",{className:"xl:col-span-4",children:U.jsx(Ew,{locations:o.locations,metrics15d:o.metrics15d,bmus:o.getAllBmus(h),som:Y,indicators:q.indicators,aoiIds:q.aoiIds,targetSampleIndex:p==="block"?C:-1,retrievedItems:J.items,onSelectSample:et})})]})]}),U.jsx("footer",{className:"border-t border-slate-800/80 bg-slate-950/90 px-4 lg:px-6 py-4 text-xs text-slate-400",children:U.jsxs("div",{className:"max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2",children:[U.jsxs("div",{children:[U.jsx("span",{className:"text-slate-300 font-medium",children:"Citation:"})," Cai, C., Li, B., Zhang, Q., Wang, X., Biljecki, F., & Herthogs, P. (2025). Bi-directional mapping of morphology metrics and 3D city blocks for enhanced characterisation and generation of urban form. ",U.jsx("em",{children:"Sustainable Cities and Society"}),", 129, 106441."]}),U.jsx("div",{className:"text-slate-500",children:"Future Cities Lab Global (Singapore-ETH Centre) · Southeast University · ETH Zürich · NUS"})]})}),U.jsx(Tw,{open:E,onClose:()=>T(!1),indicators:q.indicators,pcc:q.pearsonCorrelation})]})};R1.createRoot(document.getElementById("root")).render(U.jsx(x1.StrictMode,{children:U.jsx(Aw,{})}));
