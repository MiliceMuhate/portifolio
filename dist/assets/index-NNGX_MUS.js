const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Login-Rsa7wpct.js","assets/auth-yFr7UTaU.js","assets/AppLayout-BvI5-AM5.js","assets/projects-QDx-HSvq.js","assets/client-pH3msiig.js","assets/books-DJEU1D0t.js","assets/studies-DZsW9fgp.js","assets/todos-C2rs9K0z.js","assets/pageHeader-BZVR31wR.js","assets/quotes-COkAFPoP.js","assets/Dashboard-ARWYJgNN.js","assets/ProgressBar-oFHfozWH.js","assets/Projects-ClNj8wK8.js","assets/StatusBadge-DS4k2kF6.js","assets/ProjectDetail-ByhuffKa.js","assets/Books-Dl8a-udC.js","assets/BookDetail-BgS0lYqI.js","assets/BookDetail-DNMWzGmA.css","assets/Studies-b9mM2Rw_.js","assets/StudyDetail-CfSiCcl2.js","assets/Todos-Dp4nJDQM.js","assets/Frases-CpFiq5g2.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function gi(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const ce={},mn=[],ot=()=>{},Da=()=>!1,Xr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Qr=e=>e.startsWith("onUpdate:"),_e=Object.assign,mi=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},du=Object.prototype.hasOwnProperty,re=(e,t)=>du.call(e,t),B=Array.isArray,_n=e=>ar(e)==="[object Map]",Zr=e=>ar(e)==="[object Set]",Xi=e=>ar(e)==="[object Date]",G=e=>typeof e=="function",he=e=>typeof e=="string",Ve=e=>typeof e=="symbol",se=e=>e!==null&&typeof e=="object",ka=e=>(se(e)||G(e))&&G(e.then)&&G(e.catch),La=Object.prototype.toString,ar=e=>La.call(e),hu=e=>ar(e).slice(8,-1),xa=e=>ar(e)==="[object Object]",es=e=>he(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Fn=gi(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ts=e=>{const t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},pu=/-\w/g,Re=ts(e=>e.replace(pu,t=>t.slice(1).toUpperCase())),gu=/\B([A-Z])/g,jt=ts(e=>e.replace(gu,"-$1").toLowerCase()),ns=ts(e=>e.charAt(0).toUpperCase()+e.slice(1)),bs=ts(e=>e?`on${ns(e)}`:""),it=(e,t)=>!Object.is(e,t),wr=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Ma=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},rs=e=>{const t=parseFloat(e);return isNaN(t)?e:t},mu=e=>{const t=he(e)?Number(e):NaN;return isNaN(t)?e:t};let Qi;const ss=()=>Qi||(Qi=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function _i(e){if(B(e)){const t={};for(let n=0;n<e.length;n++){const r=e[n],s=he(r)?bu(r):_i(r);if(s)for(const i in s)t[i]=s[i]}return t}else if(he(e)||se(e))return e}const _u=/;(?![^(]*\))/g,vu=/:([^]+)/,yu=/\/\*[^]*?\*\//g;function bu(e){const t={};return e.replace(yu,"").split(_u).forEach(n=>{if(n){const r=n.split(vu);r.length>1&&(t[r[0].trim()]=r[1].trim())}}),t}function vi(e){let t="";if(he(e))t=e;else if(B(e))for(let n=0;n<e.length;n++){const r=vi(e[n]);r&&(t+=r+" ")}else if(se(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Eu="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Iu=gi(Eu);function Ua(e){return!!e||e===""}function wu(e,t){if(e.length!==t.length)return!1;let n=!0;for(let r=0;n&&r<e.length;r++)n=cr(e[r],t[r]);return n}function cr(e,t){if(e===t)return!0;let n=Xi(e),r=Xi(t);if(n||r)return n&&r?e.getTime()===t.getTime():!1;if(n=Ve(e),r=Ve(t),n||r)return e===t;if(n=B(e),r=B(t),n||r)return n&&r?wu(e,t):!1;if(n=se(e),r=se(t),n||r){if(!n||!r)return!1;const s=Object.keys(e).length,i=Object.keys(t).length;if(s!==i)return!1;for(const o in e){const a=e.hasOwnProperty(o),c=t.hasOwnProperty(o);if(a&&!c||!a&&c||!cr(e[o],t[o]))return!1}}return String(e)===String(t)}function Su(e,t){return e.findIndex(n=>cr(n,t))}const Fa=e=>!!(e&&e.__v_isRef===!0),Tu=e=>he(e)?e:e==null?"":B(e)||se(e)&&(e.toString===La||!G(e.toString))?Fa(e)?Tu(e.value):JSON.stringify(e,Ba,2):String(e),Ba=(e,t)=>Fa(t)?Ba(e,t.value):_n(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[r,s],i)=>(n[Es(r,i)+" =>"]=s,n),{})}:Zr(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Es(n))}:Ve(t)?Es(t):se(t)&&!B(t)&&!xa(t)?String(t):t,Es=(e,t="")=>{var n;return Ve(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ye;class Va{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=ye,!t&&ye&&(this.index=(ye.scopes||(ye.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){const n=ye;try{return ye=this,t()}finally{ye=n}}}on(){++this._on===1&&(this.prevScope=ye,ye=this)}off(){this._on>0&&--this._on===0&&(ye=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,r=this.scopes.length;n<r;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Ha(e){return new Va(e)}function ja(){return ye}function Au(e,t=!1){ye&&ye.cleanups.push(e)}let ue;const Is=new WeakSet;class $a{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,ye&&ye.active&&ye.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Is.has(this)&&(Is.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ka(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Zi(this),Ga(this);const t=ue,n=We;ue=this,We=!0;try{return this.fn()}finally{za(this),ue=t,We=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Ei(t);this.deps=this.depsTail=void 0,Zi(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Is.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){$s(this)&&this.run()}get dirty(){return $s(this)}}let Wa=0,Bn,Vn;function Ka(e,t=!1){if(e.flags|=8,t){e.next=Vn,Vn=e;return}e.next=Bn,Bn=e}function yi(){Wa++}function bi(){if(--Wa>0)return;if(Vn){let t=Vn;for(Vn=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Bn;){let t=Bn;for(Bn=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(r){e||(e=r)}t=n}}if(e)throw e}function Ga(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function za(e){let t,n=e.depsTail,r=n;for(;r;){const s=r.prevDep;r.version===-1?(r===n&&(n=s),Ei(r),Cu(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=s}e.deps=t,e.depsTail=n}function $s(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(qa(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function qa(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Jn)||(e.globalVersion=Jn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!$s(e))))return;e.flags|=2;const t=e.dep,n=ue,r=We;ue=e,We=!0;try{Ga(e);const s=e.fn(e._value);(t.version===0||it(s,e._value))&&(e.flags|=128,e._value=s,t.version++)}catch(s){throw t.version++,s}finally{ue=n,We=r,za(e),e.flags&=-3}}function Ei(e,t=!1){const{dep:n,prevSub:r,nextSub:s}=e;if(r&&(r.nextSub=s,e.prevSub=void 0),s&&(s.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Ei(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Cu(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let We=!0;const Ja=[];function Et(){Ja.push(We),We=!1}function It(){const e=Ja.pop();We=e===void 0?!0:e}function Zi(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=ue;ue=void 0;try{t()}finally{ue=n}}}let Jn=0;class Ru{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ii{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!ue||!We||ue===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ue)n=this.activeLink=new Ru(ue,this),ue.deps?(n.prevDep=ue.depsTail,ue.depsTail.nextDep=n,ue.depsTail=n):ue.deps=ue.depsTail=n,Ya(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=ue.depsTail,n.nextDep=void 0,ue.depsTail.nextDep=n,ue.depsTail=n,ue.deps===n&&(ue.deps=r)}return n}trigger(t){this.version++,Jn++,this.notify(t)}notify(t){yi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{bi()}}}function Ya(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let r=t.deps;r;r=r.nextDep)Ya(r)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Dr=new WeakMap,sn=Symbol(""),Ws=Symbol(""),Yn=Symbol("");function be(e,t,n){if(We&&ue){let r=Dr.get(e);r||Dr.set(e,r=new Map);let s=r.get(n);s||(r.set(n,s=new Ii),s.map=r,s.key=n),s.track()}}function pt(e,t,n,r,s,i){const o=Dr.get(e);if(!o){Jn++;return}const a=c=>{c&&c.trigger()};if(yi(),t==="clear")o.forEach(a);else{const c=B(e),l=c&&es(n);if(c&&n==="length"){const u=Number(r);o.forEach((f,p)=>{(p==="length"||p===Yn||!Ve(p)&&p>=u)&&a(f)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),l&&a(o.get(Yn)),t){case"add":c?l&&a(o.get("length")):(a(o.get(sn)),_n(e)&&a(o.get(Ws)));break;case"delete":c||(a(o.get(sn)),_n(e)&&a(o.get(Ws)));break;case"set":_n(e)&&a(o.get(sn));break}}bi()}function Pu(e,t){const n=Dr.get(e);return n&&n.get(t)}function dn(e){const t=Q(e);return t===e?t:(be(t,"iterate",Yn),xe(e)?t:t.map(Ge))}function is(e){return be(e=Q(e),"iterate",Yn),e}function nt(e,t){return wt(e)?Sn(yt(e)?Ge(t):t):Ge(t)}const Ou={__proto__:null,[Symbol.iterator](){return ws(this,Symbol.iterator,e=>nt(this,e))},concat(...e){return dn(this).concat(...e.map(t=>B(t)?dn(t):t))},entries(){return ws(this,"entries",e=>(e[1]=nt(this,e[1]),e))},every(e,t){return lt(this,"every",e,t,void 0,arguments)},filter(e,t){return lt(this,"filter",e,t,n=>n.map(r=>nt(this,r)),arguments)},find(e,t){return lt(this,"find",e,t,n=>nt(this,n),arguments)},findIndex(e,t){return lt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return lt(this,"findLast",e,t,n=>nt(this,n),arguments)},findLastIndex(e,t){return lt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return lt(this,"forEach",e,t,void 0,arguments)},includes(...e){return Ss(this,"includes",e)},indexOf(...e){return Ss(this,"indexOf",e)},join(e){return dn(this).join(e)},lastIndexOf(...e){return Ss(this,"lastIndexOf",e)},map(e,t){return lt(this,"map",e,t,void 0,arguments)},pop(){return On(this,"pop")},push(...e){return On(this,"push",e)},reduce(e,...t){return eo(this,"reduce",e,t)},reduceRight(e,...t){return eo(this,"reduceRight",e,t)},shift(){return On(this,"shift")},some(e,t){return lt(this,"some",e,t,void 0,arguments)},splice(...e){return On(this,"splice",e)},toReversed(){return dn(this).toReversed()},toSorted(e){return dn(this).toSorted(e)},toSpliced(...e){return dn(this).toSpliced(...e)},unshift(...e){return On(this,"unshift",e)},values(){return ws(this,"values",e=>nt(this,e))}};function ws(e,t,n){const r=is(e),s=r[t]();return r!==e&&!xe(e)&&(s._next=s.next,s.next=()=>{const i=s._next();return i.done||(i.value=n(i.value)),i}),s}const Nu=Array.prototype;function lt(e,t,n,r,s,i){const o=is(e),a=o!==e&&!xe(e),c=o[t];if(c!==Nu[t]){const f=c.apply(e,i);return a?Ge(f):f}let l=n;o!==e&&(a?l=function(f,p){return n.call(this,nt(e,f),p,e)}:n.length>2&&(l=function(f,p){return n.call(this,f,p,e)}));const u=c.call(o,l,r);return a&&s?s(u):u}function eo(e,t,n,r){const s=is(e),i=s!==e&&!xe(e);let o=n,a=!1;s!==e&&(i?(a=r.length===0,o=function(l,u,f){return a&&(a=!1,l=nt(e,l)),n.call(this,l,nt(e,u),f,e)}):n.length>3&&(o=function(l,u,f){return n.call(this,l,u,f,e)}));const c=s[t](o,...r);return a?nt(e,c):c}function Ss(e,t,n){const r=Q(e);be(r,"iterate",Yn);const s=r[t](...n);return(s===-1||s===!1)&&os(n[0])?(n[0]=Q(n[0]),r[t](...n)):s}function On(e,t,n=[]){Et(),yi();const r=Q(e)[t].apply(e,n);return bi(),It(),r}const Du=gi("__proto__,__v_isRef,__isVue"),Xa=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ve));function ku(e){Ve(e)||(e=String(e));const t=Q(this);return be(t,"has",e),t.hasOwnProperty(e)}class Qa{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,r){if(n==="__v_skip")return t.__v_skip;const s=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return i;if(n==="__v_raw")return r===(s?i?$u:nc:i?tc:ec).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(r)?t:void 0;const o=B(t);if(!s){let c;if(o&&(c=Ou[n]))return c;if(n==="hasOwnProperty")return ku}const a=Reflect.get(t,n,de(t)?t:r);if((Ve(n)?Xa.has(n):Du(n))||(s||be(t,"get",n),i))return a;if(de(a)){const c=o&&es(n)?a:a.value;return s&&se(c)?Gs(c):c}return se(a)?s?Gs(a):lr(a):a}}class Za extends Qa{constructor(t=!1){super(!1,t)}set(t,n,r,s){let i=t[n];const o=B(t)&&es(n);if(!this._isShallow){const l=wt(i);if(!xe(r)&&!wt(r)&&(i=Q(i),r=Q(r)),!o&&de(i)&&!de(r))return l||(i.value=r),!0}const a=o?Number(n)<t.length:re(t,n),c=Reflect.set(t,n,r,de(t)?t:s);return t===Q(s)&&(a?it(r,i)&&pt(t,"set",n,r):pt(t,"add",n,r)),c}deleteProperty(t,n){const r=re(t,n);t[n];const s=Reflect.deleteProperty(t,n);return s&&r&&pt(t,"delete",n,void 0),s}has(t,n){const r=Reflect.has(t,n);return(!Ve(n)||!Xa.has(n))&&be(t,"has",n),r}ownKeys(t){return be(t,"iterate",B(t)?"length":sn),Reflect.ownKeys(t)}}class Lu extends Qa{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const xu=new Za,Mu=new Lu,Uu=new Za(!0);const Ks=e=>e,yr=e=>Reflect.getPrototypeOf(e);function Fu(e,t,n){return function(...r){const s=this.__v_raw,i=Q(s),o=_n(i),a=e==="entries"||e===Symbol.iterator&&o,c=e==="keys"&&o,l=s[e](...r),u=n?Ks:t?Sn:Ge;return!t&&be(i,"iterate",c?Ws:sn),_e(Object.create(l),{next(){const{value:f,done:p}=l.next();return p?{value:f,done:p}:{value:a?[u(f[0]),u(f[1])]:u(f),done:p}}})}}function br(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Bu(e,t){const n={get(s){const i=this.__v_raw,o=Q(i),a=Q(s);e||(it(s,a)&&be(o,"get",s),be(o,"get",a));const{has:c}=yr(o),l=t?Ks:e?Sn:Ge;if(c.call(o,s))return l(i.get(s));if(c.call(o,a))return l(i.get(a));i!==o&&i.get(s)},get size(){const s=this.__v_raw;return!e&&be(Q(s),"iterate",sn),s.size},has(s){const i=this.__v_raw,o=Q(i),a=Q(s);return e||(it(s,a)&&be(o,"has",s),be(o,"has",a)),s===a?i.has(s):i.has(s)||i.has(a)},forEach(s,i){const o=this,a=o.__v_raw,c=Q(a),l=t?Ks:e?Sn:Ge;return!e&&be(c,"iterate",sn),a.forEach((u,f)=>s.call(i,l(u),l(f),o))}};return _e(n,e?{add:br("add"),set:br("set"),delete:br("delete"),clear:br("clear")}:{add(s){const i=Q(this),o=yr(i),a=Q(s),c=!t&&!xe(s)&&!wt(s)?a:s;return o.has.call(i,c)||it(s,c)&&o.has.call(i,s)||it(a,c)&&o.has.call(i,a)||(i.add(c),pt(i,"add",c,c)),this},set(s,i){!t&&!xe(i)&&!wt(i)&&(i=Q(i));const o=Q(this),{has:a,get:c}=yr(o);let l=a.call(o,s);l||(s=Q(s),l=a.call(o,s));const u=c.call(o,s);return o.set(s,i),l?it(i,u)&&pt(o,"set",s,i):pt(o,"add",s,i),this},delete(s){const i=Q(this),{has:o,get:a}=yr(i);let c=o.call(i,s);c||(s=Q(s),c=o.call(i,s)),a&&a.call(i,s);const l=i.delete(s);return c&&pt(i,"delete",s,void 0),l},clear(){const s=Q(this),i=s.size!==0,o=s.clear();return i&&pt(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=Fu(s,e,t)}),n}function wi(e,t){const n=Bu(e,t);return(r,s,i)=>s==="__v_isReactive"?!e:s==="__v_isReadonly"?e:s==="__v_raw"?r:Reflect.get(re(n,s)&&s in r?n:r,s,i)}const Vu={get:wi(!1,!1)},Hu={get:wi(!1,!0)},ju={get:wi(!0,!1)};const ec=new WeakMap,tc=new WeakMap,nc=new WeakMap,$u=new WeakMap;function Wu(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ku(e){return e.__v_skip||!Object.isExtensible(e)?0:Wu(hu(e))}function lr(e){return wt(e)?e:Si(e,!1,xu,Vu,ec)}function rc(e){return Si(e,!1,Uu,Hu,tc)}function Gs(e){return Si(e,!0,Mu,ju,nc)}function Si(e,t,n,r,s){if(!se(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const i=Ku(e);if(i===0)return e;const o=s.get(e);if(o)return o;const a=new Proxy(e,i===2?r:n);return s.set(e,a),a}function yt(e){return wt(e)?yt(e.__v_raw):!!(e&&e.__v_isReactive)}function wt(e){return!!(e&&e.__v_isReadonly)}function xe(e){return!!(e&&e.__v_isShallow)}function os(e){return e?!!e.__v_raw:!1}function Q(e){const t=e&&e.__v_raw;return t?Q(t):e}function Ti(e){return!re(e,"__v_skip")&&Object.isExtensible(e)&&Ma(e,"__v_skip",!0),e}const Ge=e=>se(e)?lr(e):e,Sn=e=>se(e)?Gs(e):e;function de(e){return e?e.__v_isRef===!0:!1}function sc(e){return ic(e,!1)}function Gu(e){return ic(e,!0)}function ic(e,t){return de(e)?e:new zu(e,t)}class zu{constructor(t,n){this.dep=new Ii,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Q(t),this._value=n?t:Ge(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,r=this.__v_isShallow||xe(t)||wt(t);t=r?t:Q(t),it(t,n)&&(this._rawValue=t,this._value=r?t:Ge(t),this.dep.trigger())}}function on(e){return de(e)?e.value:e}const qu={get:(e,t,n)=>t==="__v_raw"?e:on(Reflect.get(e,t,n)),set:(e,t,n,r)=>{const s=e[t];return de(s)&&!de(n)?(s.value=n,!0):Reflect.set(e,t,n,r)}};function oc(e){return yt(e)?e:new Proxy(e,qu)}function Ju(e){const t=B(e)?new Array(e.length):{};for(const n in e)t[n]=Xu(e,n);return t}class Yu{constructor(t,n,r){this._object=t,this._defaultValue=r,this.__v_isRef=!0,this._value=void 0,this._key=Ve(n)?n:String(n),this._raw=Q(t);let s=!0,i=t;if(!B(t)||Ve(this._key)||!es(this._key))do s=!os(i)||xe(i);while(s&&(i=i.__v_raw));this._shallow=s}get value(){let t=this._object[this._key];return this._shallow&&(t=on(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&de(this._raw[this._key])){const n=this._object[this._key];if(de(n)){n.value=t;return}}this._object[this._key]=t}get dep(){return Pu(this._raw,this._key)}}function Xu(e,t,n){return new Yu(e,t,n)}class Qu{constructor(t,n,r){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Ii(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Jn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&ue!==this)return Ka(this,!0),!0}get value(){const t=this.dep.track();return qa(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Zu(e,t,n=!1){let r,s;return G(e)?r=e:(r=e.get,s=e.set),new Qu(r,s,n)}const Er={},kr=new WeakMap;let Qt;function ef(e,t=!1,n=Qt){if(n){let r=kr.get(n);r||kr.set(n,r=[]),r.push(e)}}function tf(e,t,n=ce){const{immediate:r,deep:s,once:i,scheduler:o,augmentJob:a,call:c}=n,l=D=>s?D:xe(D)||s===!1||s===0?gt(D,1):gt(D);let u,f,p,m,I=!1,w=!1;if(de(e)?(f=()=>e.value,I=xe(e)):yt(e)?(f=()=>l(e),I=!0):B(e)?(w=!0,I=e.some(D=>yt(D)||xe(D)),f=()=>e.map(D=>{if(de(D))return D.value;if(yt(D))return l(D);if(G(D))return c?c(D,2):D()})):G(e)?t?f=c?()=>c(e,2):e:f=()=>{if(p){Et();try{p()}finally{It()}}const D=Qt;Qt=u;try{return c?c(e,3,[m]):e(m)}finally{Qt=D}}:f=ot,t&&s){const D=f,H=s===!0?1/0:s;f=()=>gt(D(),H)}const M=ja(),x=()=>{u.stop(),M&&M.active&&mi(M.effects,u)};if(i&&t){const D=t;t=(...H)=>{D(...H),x()}}let A=w?new Array(e.length).fill(Er):Er;const k=D=>{if(!(!(u.flags&1)||!u.dirty&&!D))if(t){const H=u.run();if(s||I||(w?H.some((Z,q)=>it(Z,A[q])):it(H,A))){p&&p();const Z=Qt;Qt=u;try{const q=[H,A===Er?void 0:w&&A[0]===Er?[]:A,m];A=H,c?c(t,3,q):t(...q)}finally{Qt=Z}}}else u.run()};return a&&a(k),u=new $a(f),u.scheduler=o?()=>o(k,!1):k,m=D=>ef(D,!1,u),p=u.onStop=()=>{const D=kr.get(u);if(D){if(c)c(D,4);else for(const H of D)H();kr.delete(u)}},t?r?k(!0):A=u.run():o?o(k.bind(null,!0),!0):u.run(),x.pause=u.pause.bind(u),x.resume=u.resume.bind(u),x.stop=x,x}function gt(e,t=1/0,n){if(t<=0||!se(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,de(e))gt(e.value,t,n);else if(B(e))for(let r=0;r<e.length;r++)gt(e[r],t,n);else if(Zr(e)||_n(e))e.forEach(r=>{gt(r,t,n)});else if(xa(e)){for(const r in e)gt(e[r],t,n);for(const r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&gt(e[r],t,n)}return e}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ur(e,t,n,r){try{return r?e(...r):e()}catch(s){as(s,t,n)}}function ze(e,t,n,r){if(G(e)){const s=ur(e,t,n,r);return s&&ka(s)&&s.catch(i=>{as(i,t,n)}),s}if(B(e)){const s=[];for(let i=0;i<e.length;i++)s.push(ze(e[i],t,n,r));return s}}function as(e,t,n,r=!0){const s=t?t.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||ce;if(t){let a=t.parent;const c=t.proxy,l=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const u=a.ec;if(u){for(let f=0;f<u.length;f++)if(u[f](e,c,l)===!1)return}a=a.parent}if(i){Et(),ur(i,null,10,[e,c,l]),It();return}}nf(e,n,s,r,o)}function nf(e,t,n,r=!0,s=!1){if(s)throw e;console.error(e)}const Te=[];let et=-1;const vn=[];let kt=null,pn=0;const ac=Promise.resolve();let Lr=null;function cs(e){const t=Lr||ac;return e?t.then(this?e.bind(this):e):t}function rf(e){let t=et+1,n=Te.length;for(;t<n;){const r=t+n>>>1,s=Te[r],i=Xn(s);i<e||i===e&&s.flags&2?t=r+1:n=r}return t}function Ai(e){if(!(e.flags&1)){const t=Xn(e),n=Te[Te.length-1];!n||!(e.flags&2)&&t>=Xn(n)?Te.push(e):Te.splice(rf(t),0,e),e.flags|=1,cc()}}function cc(){Lr||(Lr=ac.then(uc))}function sf(e){B(e)?vn.push(...e):kt&&e.id===-1?kt.splice(pn+1,0,e):e.flags&1||(vn.push(e),e.flags|=1),cc()}function to(e,t,n=et+1){for(;n<Te.length;n++){const r=Te[n];if(r&&r.flags&2){if(e&&r.id!==e.uid)continue;Te.splice(n,1),n--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function lc(e){if(vn.length){const t=[...new Set(vn)].sort((n,r)=>Xn(n)-Xn(r));if(vn.length=0,kt){kt.push(...t);return}for(kt=t,pn=0;pn<kt.length;pn++){const n=kt[pn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}kt=null,pn=0}}const Xn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function uc(e){try{for(et=0;et<Te.length;et++){const t=Te[et];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),ur(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;et<Te.length;et++){const t=Te[et];t&&(t.flags&=-2)}et=-1,Te.length=0,lc(),Lr=null,(Te.length||vn.length)&&uc()}}let ke=null,fc=null;function xr(e){const t=ke;return ke=e,fc=e&&e.type.__scopeId||null,t}function of(e,t=ke,n){if(!t||e._n)return e;const r=(...s)=>{r._d&&Fr(-1);const i=xr(t);let o;try{o=e(...s)}finally{xr(i),r._d&&Fr(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function ov(e,t){if(ke===null)return e;const n=hs(ke),r=e.dirs||(e.dirs=[]);for(let s=0;s<t.length;s++){let[i,o,a,c=ce]=t[s];i&&(G(i)&&(i={mounted:i,updated:i}),i.deep&&gt(o),r.push({dir:i,instance:n,value:o,oldValue:void 0,arg:a,modifiers:c}))}return e}function qt(e,t,n,r){const s=e.dirs,i=t&&t.dirs;for(let o=0;o<s.length;o++){const a=s[o];i&&(a.oldValue=i[o].value);let c=a.dir[r];c&&(Et(),ze(c,n,8,[e.el,a,e,t]),It())}}function Sr(e,t){if(Ee){let n=Ee.provides;const r=Ee.parent&&Ee.parent.provides;r===n&&(n=Ee.provides=Object.create(r)),n[e]=t}}function Be(e,t,n=!1){const r=Oi();if(r||an){let s=an?an._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(s&&e in s)return s[e];if(arguments.length>1)return n&&G(t)?t.call(r&&r.proxy):t}}function af(){return!!(Oi()||an)}const cf=Symbol.for("v-scx"),lf=()=>Be(cf);function Hn(e,t,n){return dc(e,t,n)}function dc(e,t,n=ce){const{immediate:r,deep:s,flush:i,once:o}=n,a=_e({},n),c=t&&r||!t&&i!=="post";let l;if(er){if(i==="sync"){const m=lf();l=m.__watcherHandles||(m.__watcherHandles=[])}else if(!c){const m=()=>{};return m.stop=ot,m.resume=ot,m.pause=ot,m}}const u=Ee;a.call=(m,I,w)=>ze(m,u,I,w);let f=!1;i==="post"?a.scheduler=m=>{Ne(m,u&&u.suspense)}:i!=="sync"&&(f=!0,a.scheduler=(m,I)=>{I?m():Ai(m)}),a.augmentJob=m=>{t&&(m.flags|=4),f&&(m.flags|=2,u&&(m.id=u.uid,m.i=u))};const p=tf(e,t,a);return er&&(l?l.push(p):c&&p()),p}function uf(e,t,n){const r=this.proxy,s=he(e)?e.includes(".")?hc(r,e):()=>r[e]:e.bind(r,r);let i;G(t)?i=t:(i=t.handler,n=t);const o=fr(this),a=dc(s,i.bind(r),n);return o(),a}function hc(e,t){const n=t.split(".");return()=>{let r=e;for(let s=0;s<n.length&&r;s++)r=r[n[s]];return r}}const ff=Symbol("_vte"),pc=e=>e.__isTeleport,tt=Symbol("_leaveCb"),Nn=Symbol("_enterCb");function df(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return wc(()=>{e.isMounted=!0}),Sc(()=>{e.isUnmounting=!0}),e}const Ue=[Function,Array],gc={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Ue,onEnter:Ue,onAfterEnter:Ue,onEnterCancelled:Ue,onBeforeLeave:Ue,onLeave:Ue,onAfterLeave:Ue,onLeaveCancelled:Ue,onBeforeAppear:Ue,onAppear:Ue,onAfterAppear:Ue,onAppearCancelled:Ue},mc=e=>{const t=e.subTree;return t.component?mc(t.component):t},hf={name:"BaseTransition",props:gc,setup(e,{slots:t}){const n=Oi(),r=df();return()=>{const s=t.default&&yc(t.default(),!0);if(!s||!s.length)return;const i=_c(s),o=Q(e),{mode:a}=o;if(r.isLeaving)return Ts(i);const c=no(i);if(!c)return Ts(i);let l=zs(c,o,r,n,f=>l=f);c.type!==Ae&&Qn(c,l);let u=n.subTree&&no(n.subTree);if(u&&u.type!==Ae&&!en(u,c)&&mc(n).type!==Ae){let f=zs(u,o,r,n);if(Qn(u,f),a==="out-in"&&c.type!==Ae)return r.isLeaving=!0,f.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete f.afterLeave,u=void 0},Ts(i);a==="in-out"&&c.type!==Ae?f.delayLeave=(p,m,I)=>{const w=vc(r,u);w[String(u.key)]=u,p[tt]=()=>{m(),p[tt]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{I(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return i}}};function _c(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==Ae){t=n;break}}return t}const pf=hf;function vc(e,t){const{leavingVNodes:n}=e;let r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function zs(e,t,n,r,s){const{appear:i,mode:o,persisted:a=!1,onBeforeEnter:c,onEnter:l,onAfterEnter:u,onEnterCancelled:f,onBeforeLeave:p,onLeave:m,onAfterLeave:I,onLeaveCancelled:w,onBeforeAppear:M,onAppear:x,onAfterAppear:A,onAppearCancelled:k}=t,D=String(e.key),H=vc(n,e),Z=(C,$)=>{C&&ze(C,r,9,$)},q=(C,$)=>{const X=$[1];Z(C,$),B(C)?C.every(O=>O.length<=1)&&X():C.length<=1&&X()},K={mode:o,persisted:a,beforeEnter(C){let $=c;if(!n.isMounted)if(i)$=M||c;else return;C[tt]&&C[tt](!0);const X=H[D];X&&en(e,X)&&X.el[tt]&&X.el[tt](),Z($,[C])},enter(C){if(H[D]===e)return;let $=l,X=u,O=f;if(!n.isMounted)if(i)$=x||l,X=A||u,O=k||f;else return;let J=!1;C[Nn]=Ie=>{J||(J=!0,Ie?Z(O,[C]):Z(X,[C]),K.delayedLeave&&K.delayedLeave(),C[Nn]=void 0)};const pe=C[Nn].bind(null,!1);$?q($,[C,pe]):pe()},leave(C,$){const X=String(e.key);if(C[Nn]&&C[Nn](!0),n.isUnmounting)return $();Z(p,[C]);let O=!1;C[tt]=pe=>{O||(O=!0,$(),pe?Z(w,[C]):Z(I,[C]),C[tt]=void 0,H[X]===e&&delete H[X])};const J=C[tt].bind(null,!1);H[X]=e,m?q(m,[C,J]):J()},clone(C){const $=zs(C,t,n,r,s);return s&&s($),$}};return K}function Ts(e){if(ls(e))return e=Ht(e),e.children=null,e}function no(e){if(!ls(e))return pc(e.type)&&e.children?_c(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&G(n.default))return n.default()}}function Qn(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Qn(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function yc(e,t=!1,n){let r=[],s=0;for(let i=0;i<e.length;i++){let o=e[i];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:i);o.type===rt?(o.patchFlag&128&&s++,r=r.concat(yc(o.children,t,a))):(t||o.type!==Ae)&&r.push(a!=null?Ht(o,{key:a}):o)}if(s>1)for(let i=0;i<r.length;i++)r[i].patchFlag=-2;return r}function bc(e,t){return G(e)?_e({name:e.name},t,{setup:e}):e}function Ec(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function ro(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const Mr=new WeakMap;function jn(e,t,n,r,s=!1){if(B(e)){e.forEach((w,M)=>jn(w,t&&(B(t)?t[M]:t),n,r,s));return}if($n(r)&&!s){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&jn(e,t,n,r.component.subTree);return}const i=r.shapeFlag&4?hs(r.component):r.el,o=s?null:i,{i:a,r:c}=e,l=t&&t.r,u=a.refs===ce?a.refs={}:a.refs,f=a.setupState,p=Q(f),m=f===ce?Da:w=>ro(u,w)?!1:re(p,w),I=(w,M)=>!(M&&ro(u,M));if(l!=null&&l!==c){if(so(t),he(l))u[l]=null,m(l)&&(f[l]=null);else if(de(l)){const w=t;I(l,w.k)&&(l.value=null),w.k&&(u[w.k]=null)}}if(G(c))ur(c,a,12,[o,u]);else{const w=he(c),M=de(c);if(w||M){const x=()=>{if(e.f){const A=w?m(c)?f[c]:u[c]:I()||!e.k?c.value:u[e.k];if(s)B(A)&&mi(A,i);else if(B(A))A.includes(i)||A.push(i);else if(w)u[c]=[i],m(c)&&(f[c]=u[c]);else{const k=[i];I(c,e.k)&&(c.value=k),e.k&&(u[e.k]=k)}}else w?(u[c]=o,m(c)&&(f[c]=o)):M&&(I(c,e.k)&&(c.value=o),e.k&&(u[e.k]=o))};if(o){const A=()=>{x(),Mr.delete(e)};A.id=-1,Mr.set(e,A),Ne(A,n)}else so(e),x()}}}function so(e){const t=Mr.get(e);t&&(t.flags|=8,Mr.delete(e))}ss().requestIdleCallback;ss().cancelIdleCallback;const $n=e=>!!e.type.__asyncLoader,ls=e=>e.type.__isKeepAlive;function gf(e,t){Ic(e,"a",t)}function mf(e,t){Ic(e,"da",t)}function Ic(e,t,n=Ee){const r=e.__wdc||(e.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return e()});if(us(t,r,n),n){let s=n.parent;for(;s&&s.parent;)ls(s.parent.vnode)&&_f(r,t,n,s),s=s.parent}}function _f(e,t,n,r){const s=us(t,e,r,!0);Tc(()=>{mi(r[t],s)},n)}function us(e,t,n=Ee,r=!1){if(n){const s=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...o)=>{Et();const a=fr(n),c=ze(t,n,e,o);return a(),It(),c});return r?s.unshift(i):s.push(i),i}}const At=e=>(t,n=Ee)=>{(!er||e==="sp")&&us(e,(...r)=>t(...r),n)},vf=At("bm"),wc=At("m"),yf=At("bu"),bf=At("u"),Sc=At("bum"),Tc=At("um"),Ef=At("sp"),If=At("rtg"),wf=At("rtc");function Sf(e,t=Ee){us("ec",e,t)}const Ac="components";function Tf(e,t){return Rc(Ac,e,!0,t)||e}const Cc=Symbol.for("v-ndc");function av(e){return he(e)?Rc(Ac,e,!1)||e:e||Cc}function Rc(e,t,n=!0,r=!1){const s=ke||Ee;if(s){const i=s.type;{const a=dd(i,!1);if(a&&(a===t||a===Re(t)||a===ns(Re(t))))return i}const o=io(s[e]||i[e],t)||io(s.appContext[e],t);return!o&&r?i:o}}function io(e,t){return e&&(e[t]||e[Re(t)]||e[ns(Re(t))])}function cv(e,t,n,r){let s;const i=n,o=B(e);if(o||he(e)){const a=o&&yt(e);let c=!1,l=!1;a&&(c=!xe(e),l=wt(e),e=is(e)),s=new Array(e.length);for(let u=0,f=e.length;u<f;u++)s[u]=t(c?l?Sn(Ge(e[u])):Ge(e[u]):e[u],u,void 0,i)}else if(typeof e=="number"){s=new Array(e);for(let a=0;a<e;a++)s[a]=t(a+1,a,void 0,i)}else if(se(e))if(e[Symbol.iterator])s=Array.from(e,(a,c)=>t(a,c,void 0,i));else{const a=Object.keys(e);s=new Array(a.length);for(let c=0,l=a.length;c<l;c++){const u=a[c];s[c]=t(e[u],u,c,i)}}else s=[];return s}const qs=e=>e?Yc(e)?hs(e):qs(e.parent):null,Wn=_e(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>qs(e.parent),$root:e=>qs(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Oc(e),$forceUpdate:e=>e.f||(e.f=()=>{Ai(e.update)}),$nextTick:e=>e.n||(e.n=cs.bind(e.proxy)),$watch:e=>uf.bind(e)}),As=(e,t)=>e!==ce&&!e.__isScriptSetup&&re(e,t),Af={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:r,data:s,props:i,accessCache:o,type:a,appContext:c}=e;if(t[0]!=="$"){const p=o[t];if(p!==void 0)switch(p){case 1:return r[t];case 2:return s[t];case 4:return n[t];case 3:return i[t]}else{if(As(r,t))return o[t]=1,r[t];if(s!==ce&&re(s,t))return o[t]=2,s[t];if(re(i,t))return o[t]=3,i[t];if(n!==ce&&re(n,t))return o[t]=4,n[t];Js&&(o[t]=0)}}const l=Wn[t];let u,f;if(l)return t==="$attrs"&&be(e.attrs,"get",""),l(e);if((u=a.__cssModules)&&(u=u[t]))return u;if(n!==ce&&re(n,t))return o[t]=4,n[t];if(f=c.config.globalProperties,re(f,t))return f[t]},set({_:e},t,n){const{data:r,setupState:s,ctx:i}=e;return As(s,t)?(s[t]=n,!0):r!==ce&&re(r,t)?(r[t]=n,!0):re(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:s,props:i,type:o}},a){let c;return!!(n[a]||e!==ce&&a[0]!=="$"&&re(e,a)||As(t,a)||re(i,a)||re(r,a)||re(Wn,a)||re(s.config.globalProperties,a)||(c=o.__cssModules)&&c[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:re(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function oo(e){return B(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Js=!0;function Cf(e){const t=Oc(e),n=e.proxy,r=e.ctx;Js=!1,t.beforeCreate&&ao(t.beforeCreate,e,"bc");const{data:s,computed:i,methods:o,watch:a,provide:c,inject:l,created:u,beforeMount:f,mounted:p,beforeUpdate:m,updated:I,activated:w,deactivated:M,beforeDestroy:x,beforeUnmount:A,destroyed:k,unmounted:D,render:H,renderTracked:Z,renderTriggered:q,errorCaptured:K,serverPrefetch:C,expose:$,inheritAttrs:X,components:O,directives:J,filters:pe}=t;if(l&&Rf(l,r,null),o)for(const z in o){const te=o[z];G(te)&&(r[z]=te.bind(n))}if(s){const z=s.call(n,n);se(z)&&(e.data=lr(z))}if(Js=!0,i)for(const z in i){const te=i[z],ct=G(te)?te.bind(n,n):G(te.get)?te.get.bind(n,n):ot,Rt=!G(te)&&G(te.set)?te.set.bind(n):ot,Je=Fe({get:ct,set:Rt});Object.defineProperty(r,z,{enumerable:!0,configurable:!0,get:()=>Je.value,set:Oe=>Je.value=Oe})}if(a)for(const z in a)Pc(a[z],r,n,z);if(c){const z=G(c)?c.call(n):c;Reflect.ownKeys(z).forEach(te=>{Sr(te,z[te])})}u&&ao(u,e,"c");function ie(z,te){B(te)?te.forEach(ct=>z(ct.bind(n))):te&&z(te.bind(n))}if(ie(vf,f),ie(wc,p),ie(yf,m),ie(bf,I),ie(gf,w),ie(mf,M),ie(Sf,K),ie(wf,Z),ie(If,q),ie(Sc,A),ie(Tc,D),ie(Ef,C),B($))if($.length){const z=e.exposed||(e.exposed={});$.forEach(te=>{Object.defineProperty(z,te,{get:()=>n[te],set:ct=>n[te]=ct,enumerable:!0})})}else e.exposed||(e.exposed={});H&&e.render===ot&&(e.render=H),X!=null&&(e.inheritAttrs=X),O&&(e.components=O),J&&(e.directives=J),C&&Ec(e)}function Rf(e,t,n=ot){B(e)&&(e=Ys(e));for(const r in e){const s=e[r];let i;se(s)?"default"in s?i=Be(s.from||r,s.default,!0):i=Be(s.from||r):i=Be(s),de(i)?Object.defineProperty(t,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):t[r]=i}}function ao(e,t,n){ze(B(e)?e.map(r=>r.bind(t.proxy)):e.bind(t.proxy),t,n)}function Pc(e,t,n,r){let s=r.includes(".")?hc(n,r):()=>n[r];if(he(e)){const i=t[e];G(i)&&Hn(s,i)}else if(G(e))Hn(s,e.bind(n));else if(se(e))if(B(e))e.forEach(i=>Pc(i,t,n,r));else{const i=G(e.handler)?e.handler.bind(n):t[e.handler];G(i)&&Hn(s,i,e)}}function Oc(e){const t=e.type,{mixins:n,extends:r}=t,{mixins:s,optionsCache:i,config:{optionMergeStrategies:o}}=e.appContext,a=i.get(t);let c;return a?c=a:!s.length&&!n&&!r?c=t:(c={},s.length&&s.forEach(l=>Ur(c,l,o,!0)),Ur(c,t,o)),se(t)&&i.set(t,c),c}function Ur(e,t,n,r=!1){const{mixins:s,extends:i}=t;i&&Ur(e,i,n,!0),s&&s.forEach(o=>Ur(e,o,n,!0));for(const o in t)if(!(r&&o==="expose")){const a=Pf[o]||n&&n[o];e[o]=a?a(e[o],t[o]):t[o]}return e}const Pf={data:co,props:lo,emits:lo,methods:xn,computed:xn,beforeCreate:we,created:we,beforeMount:we,mounted:we,beforeUpdate:we,updated:we,beforeDestroy:we,beforeUnmount:we,destroyed:we,unmounted:we,activated:we,deactivated:we,errorCaptured:we,serverPrefetch:we,components:xn,directives:xn,watch:Nf,provide:co,inject:Of};function co(e,t){return t?e?function(){return _e(G(e)?e.call(this,this):e,G(t)?t.call(this,this):t)}:t:e}function Of(e,t){return xn(Ys(e),Ys(t))}function Ys(e){if(B(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function we(e,t){return e?[...new Set([].concat(e,t))]:t}function xn(e,t){return e?_e(Object.create(null),e,t):t}function lo(e,t){return e?B(e)&&B(t)?[...new Set([...e,...t])]:_e(Object.create(null),oo(e),oo(t??{})):t}function Nf(e,t){if(!e)return t;if(!t)return e;const n=_e(Object.create(null),e);for(const r in t)n[r]=we(e[r],t[r]);return n}function Nc(){return{app:null,config:{isNativeTag:Da,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Df=0;function kf(e,t){return function(r,s=null){G(r)||(r=_e({},r)),s!=null&&!se(s)&&(s=null);const i=Nc(),o=new WeakSet,a=[];let c=!1;const l=i.app={_uid:Df++,_component:r,_props:s,_container:null,_context:i,_instance:null,version:pd,get config(){return i.config},set config(u){},use(u,...f){return o.has(u)||(u&&G(u.install)?(o.add(u),u.install(l,...f)):G(u)&&(o.add(u),u(l,...f))),l},mixin(u){return i.mixins.includes(u)||i.mixins.push(u),l},component(u,f){return f?(i.components[u]=f,l):i.components[u]},directive(u,f){return f?(i.directives[u]=f,l):i.directives[u]},mount(u,f,p){if(!c){const m=l._ceVNode||Ce(r,s);return m.appContext=i,p===!0?p="svg":p===!1&&(p=void 0),e(m,u,p),c=!0,l._container=u,u.__vue_app__=l,hs(m.component)}},onUnmount(u){a.push(u)},unmount(){c&&(ze(a,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(u,f){return i.provides[u]=f,l},runWithContext(u){const f=an;an=l;try{return u()}finally{an=f}}};return l}}let an=null;const Lf=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Re(t)}Modifiers`]||e[`${jt(t)}Modifiers`];function xf(e,t,...n){if(e.isUnmounted)return;const r=e.vnode.props||ce;let s=n;const i=t.startsWith("update:"),o=i&&Lf(r,t.slice(7));o&&(o.trim&&(s=n.map(u=>he(u)?u.trim():u)),o.number&&(s=n.map(rs)));let a,c=r[a=bs(t)]||r[a=bs(Re(t))];!c&&i&&(c=r[a=bs(jt(t))]),c&&ze(c,e,6,s);const l=r[a+"Once"];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,ze(l,e,6,s)}}const Mf=new WeakMap;function Dc(e,t,n=!1){const r=n?Mf:t.emitsCache,s=r.get(e);if(s!==void 0)return s;const i=e.emits;let o={},a=!1;if(!G(e)){const c=l=>{const u=Dc(l,t,!0);u&&(a=!0,_e(o,u))};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}return!i&&!a?(se(e)&&r.set(e,null),null):(B(i)?i.forEach(c=>o[c]=null):_e(o,i),se(e)&&r.set(e,o),o)}function fs(e,t){return!e||!Xr(t)?!1:(t=t.slice(2).replace(/Once$/,""),re(e,t[0].toLowerCase()+t.slice(1))||re(e,jt(t))||re(e,t))}function uo(e){const{type:t,vnode:n,proxy:r,withProxy:s,propsOptions:[i],slots:o,attrs:a,emit:c,render:l,renderCache:u,props:f,data:p,setupState:m,ctx:I,inheritAttrs:w}=e,M=xr(e);let x,A;try{if(n.shapeFlag&4){const D=s||r,H=D;x=st(l.call(H,D,u,f,m,p,I)),A=a}else{const D=t;x=st(D.length>1?D(f,{attrs:a,slots:o,emit:c}):D(f,null)),A=t.props?a:Uf(a)}}catch(D){Kn.length=0,as(D,e,1),x=Ce(Ae)}let k=x;if(A&&w!==!1){const D=Object.keys(A),{shapeFlag:H}=k;D.length&&H&7&&(i&&D.some(Qr)&&(A=Ff(A,i)),k=Ht(k,A,!1,!0))}return n.dirs&&(k=Ht(k,null,!1,!0),k.dirs=k.dirs?k.dirs.concat(n.dirs):n.dirs),n.transition&&Qn(k,n.transition),x=k,xr(M),x}const Uf=e=>{let t;for(const n in e)(n==="class"||n==="style"||Xr(n))&&((t||(t={}))[n]=e[n]);return t},Ff=(e,t)=>{const n={};for(const r in e)(!Qr(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function Bf(e,t,n){const{props:r,children:s,component:i}=e,{props:o,children:a,patchFlag:c}=t,l=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?fo(r,o,l):!!o;if(c&8){const u=t.dynamicProps;for(let f=0;f<u.length;f++){const p=u[f];if(kc(o,r,p)&&!fs(l,p))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:r===o?!1:r?o?fo(r,o,l):!0:!!o;return!1}function fo(e,t,n){const r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let s=0;s<r.length;s++){const i=r[s];if(kc(t,e,i)&&!fs(n,i))return!0}return!1}function kc(e,t,n){const r=e[n],s=t[n];return n==="style"&&se(r)&&se(s)?!cr(r,s):r!==s}function Vf({vnode:e,parent:t,suspense:n},r){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===e&&(s.suspense.vnode.el=s.el=r,e=s),s===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}const Lc={},xc=()=>Object.create(Lc),Mc=e=>Object.getPrototypeOf(e)===Lc;function Hf(e,t,n,r=!1){const s={},i=xc();e.propsDefaults=Object.create(null),Uc(e,t,s,i);for(const o in e.propsOptions[0])o in s||(s[o]=void 0);n?e.props=r?s:rc(s):e.type.props?e.props=s:e.props=i,e.attrs=i}function jf(e,t,n,r){const{props:s,attrs:i,vnode:{patchFlag:o}}=e,a=Q(s),[c]=e.propsOptions;let l=!1;if((r||o>0)&&!(o&16)){if(o&8){const u=e.vnode.dynamicProps;for(let f=0;f<u.length;f++){let p=u[f];if(fs(e.emitsOptions,p))continue;const m=t[p];if(c)if(re(i,p))m!==i[p]&&(i[p]=m,l=!0);else{const I=Re(p);s[I]=Xs(c,a,I,m,e,!1)}else m!==i[p]&&(i[p]=m,l=!0)}}}else{Uc(e,t,s,i)&&(l=!0);let u;for(const f in a)(!t||!re(t,f)&&((u=jt(f))===f||!re(t,u)))&&(c?n&&(n[f]!==void 0||n[u]!==void 0)&&(s[f]=Xs(c,a,f,void 0,e,!0)):delete s[f]);if(i!==a)for(const f in i)(!t||!re(t,f))&&(delete i[f],l=!0)}l&&pt(e.attrs,"set","")}function Uc(e,t,n,r){const[s,i]=e.propsOptions;let o=!1,a;if(t)for(let c in t){if(Fn(c))continue;const l=t[c];let u;s&&re(s,u=Re(c))?!i||!i.includes(u)?n[u]=l:(a||(a={}))[u]=l:fs(e.emitsOptions,c)||(!(c in r)||l!==r[c])&&(r[c]=l,o=!0)}if(i){const c=Q(n),l=a||ce;for(let u=0;u<i.length;u++){const f=i[u];n[f]=Xs(s,c,f,l[f],e,!re(l,f))}}return o}function Xs(e,t,n,r,s,i){const o=e[n];if(o!=null){const a=re(o,"default");if(a&&r===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&G(c)){const{propsDefaults:l}=s;if(n in l)r=l[n];else{const u=fr(s);r=l[n]=c.call(null,t),u()}}else r=c;s.ce&&s.ce._setProp(n,r)}o[0]&&(i&&!a?r=!1:o[1]&&(r===""||r===jt(n))&&(r=!0))}return r}const $f=new WeakMap;function Fc(e,t,n=!1){const r=n?$f:t.propsCache,s=r.get(e);if(s)return s;const i=e.props,o={},a=[];let c=!1;if(!G(e)){const u=f=>{c=!0;const[p,m]=Fc(f,t,!0);_e(o,p),m&&a.push(...m)};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!i&&!c)return se(e)&&r.set(e,mn),mn;if(B(i))for(let u=0;u<i.length;u++){const f=Re(i[u]);ho(f)&&(o[f]=ce)}else if(i)for(const u in i){const f=Re(u);if(ho(f)){const p=i[u],m=o[f]=B(p)||G(p)?{type:p}:_e({},p),I=m.type;let w=!1,M=!0;if(B(I))for(let x=0;x<I.length;++x){const A=I[x],k=G(A)&&A.name;if(k==="Boolean"){w=!0;break}else k==="String"&&(M=!1)}else w=G(I)&&I.name==="Boolean";m[0]=w,m[1]=M,(w||re(m,"default"))&&a.push(f)}}const l=[o,a];return se(e)&&r.set(e,l),l}function ho(e){return e[0]!=="$"&&!Fn(e)}const Ci=e=>e==="_"||e==="_ctx"||e==="$stable",Ri=e=>B(e)?e.map(st):[st(e)],Wf=(e,t,n)=>{if(t._n)return t;const r=of((...s)=>Ri(t(...s)),n);return r._c=!1,r},Bc=(e,t,n)=>{const r=e._ctx;for(const s in e){if(Ci(s))continue;const i=e[s];if(G(i))t[s]=Wf(s,i,r);else if(i!=null){const o=Ri(i);t[s]=()=>o}}},Vc=(e,t)=>{const n=Ri(t);e.slots.default=()=>n},Hc=(e,t,n)=>{for(const r in t)(n||!Ci(r))&&(e[r]=t[r])},Kf=(e,t,n)=>{const r=e.slots=xc();if(e.vnode.shapeFlag&32){const s=t._;s?(Hc(r,t,n),n&&Ma(r,"_",s,!0)):Bc(t,r)}else t&&Vc(e,t)},Gf=(e,t,n)=>{const{vnode:r,slots:s}=e;let i=!0,o=ce;if(r.shapeFlag&32){const a=t._;a?n&&a===1?i=!1:Hc(s,t,n):(i=!t.$stable,Bc(t,s)),o=t}else t&&(Vc(e,t),o={default:1});if(i)for(const a in s)!Ci(a)&&o[a]==null&&delete s[a]},Ne=Xf;function zf(e){return qf(e)}function qf(e,t){const n=ss();n.__VUE__=!0;const{insert:r,remove:s,patchProp:i,createElement:o,createText:a,createComment:c,setText:l,setElementText:u,parentNode:f,nextSibling:p,setScopeId:m=ot,insertStaticContent:I}=e,w=(d,h,g,_=null,b=null,v=null,R=void 0,T=null,S=!!h.dynamicChildren)=>{if(d===h)return;d&&!en(d,h)&&(_=y(d),Oe(d,b,v,!0),d=null),h.patchFlag===-2&&(S=!1,h.dynamicChildren=null);const{type:E,ref:V,shapeFlag:N}=h;switch(E){case ds:M(d,h,g,_);break;case Ae:x(d,h,g,_);break;case Tr:d==null&&A(h,g,_,R);break;case rt:O(d,h,g,_,b,v,R,T,S);break;default:N&1?H(d,h,g,_,b,v,R,T,S):N&6?J(d,h,g,_,b,v,R,T,S):(N&64||N&128)&&E.process(d,h,g,_,b,v,R,T,S,U)}V!=null&&b?jn(V,d&&d.ref,v,h||d,!h):V==null&&d&&d.ref!=null&&jn(d.ref,null,v,d,!0)},M=(d,h,g,_)=>{if(d==null)r(h.el=a(h.children),g,_);else{const b=h.el=d.el;h.children!==d.children&&l(b,h.children)}},x=(d,h,g,_)=>{d==null?r(h.el=c(h.children||""),g,_):h.el=d.el},A=(d,h,g,_)=>{[d.el,d.anchor]=I(d.children,h,g,_,d.el,d.anchor)},k=({el:d,anchor:h},g,_)=>{let b;for(;d&&d!==h;)b=p(d),r(d,g,_),d=b;r(h,g,_)},D=({el:d,anchor:h})=>{let g;for(;d&&d!==h;)g=p(d),s(d),d=g;s(h)},H=(d,h,g,_,b,v,R,T,S)=>{if(h.type==="svg"?R="svg":h.type==="math"&&(R="mathml"),d==null)Z(h,g,_,b,v,R,T,S);else{const E=d.el&&d.el._isVueCE?d.el:null;try{E&&E._beginPatch(),C(d,h,b,v,R,T,S)}finally{E&&E._endPatch()}}},Z=(d,h,g,_,b,v,R,T)=>{let S,E;const{props:V,shapeFlag:N,transition:F,dirs:W}=d;if(S=d.el=o(d.type,v,V&&V.is,V),N&8?u(S,d.children):N&16&&K(d.children,S,null,_,b,Cs(d,v),R,T),W&&qt(d,null,_,"created"),q(S,d,d.scopeId,R,_),V){for(const oe in V)oe!=="value"&&!Fn(oe)&&i(S,oe,null,V[oe],v,_);"value"in V&&i(S,"value",null,V.value,v),(E=V.onVnodeBeforeMount)&&Ze(E,_,d)}W&&qt(d,null,_,"beforeMount");const ee=Jf(b,F);ee&&F.beforeEnter(S),r(S,h,g),((E=V&&V.onVnodeMounted)||ee||W)&&Ne(()=>{try{E&&Ze(E,_,d),ee&&F.enter(S),W&&qt(d,null,_,"mounted")}finally{}},b)},q=(d,h,g,_,b)=>{if(g&&m(d,g),_)for(let v=0;v<_.length;v++)m(d,_[v]);if(b){let v=b.subTree;if(h===v||Kc(v.type)&&(v.ssContent===h||v.ssFallback===h)){const R=b.vnode;q(d,R,R.scopeId,R.slotScopeIds,b.parent)}}},K=(d,h,g,_,b,v,R,T,S=0)=>{for(let E=S;E<d.length;E++){const V=d[E]=T?ht(d[E]):st(d[E]);w(null,V,h,g,_,b,v,R,T)}},C=(d,h,g,_,b,v,R)=>{const T=h.el=d.el;let{patchFlag:S,dynamicChildren:E,dirs:V}=h;S|=d.patchFlag&16;const N=d.props||ce,F=h.props||ce;let W;if(g&&Jt(g,!1),(W=F.onVnodeBeforeUpdate)&&Ze(W,g,h,d),V&&qt(h,d,g,"beforeUpdate"),g&&Jt(g,!0),(N.innerHTML&&F.innerHTML==null||N.textContent&&F.textContent==null)&&u(T,""),E?$(d.dynamicChildren,E,T,g,_,Cs(h,b),v):R||te(d,h,T,null,g,_,Cs(h,b),v,!1),S>0){if(S&16)X(T,N,F,g,b);else if(S&2&&N.class!==F.class&&i(T,"class",null,F.class,b),S&4&&i(T,"style",N.style,F.style,b),S&8){const ee=h.dynamicProps;for(let oe=0;oe<ee.length;oe++){const le=ee[oe],ge=N[le],ve=F[le];(ve!==ge||le==="value")&&i(T,le,ge,ve,b,g)}}S&1&&d.children!==h.children&&u(T,h.children)}else!R&&E==null&&X(T,N,F,g,b);((W=F.onVnodeUpdated)||V)&&Ne(()=>{W&&Ze(W,g,h,d),V&&qt(h,d,g,"updated")},_)},$=(d,h,g,_,b,v,R)=>{for(let T=0;T<h.length;T++){const S=d[T],E=h[T],V=S.el&&(S.type===rt||!en(S,E)||S.shapeFlag&198)?f(S.el):g;w(S,E,V,null,_,b,v,R,!0)}},X=(d,h,g,_,b)=>{if(h!==g){if(h!==ce)for(const v in h)!Fn(v)&&!(v in g)&&i(d,v,h[v],null,b,_);for(const v in g){if(Fn(v))continue;const R=g[v],T=h[v];R!==T&&v!=="value"&&i(d,v,T,R,b,_)}"value"in g&&i(d,"value",h.value,g.value,b)}},O=(d,h,g,_,b,v,R,T,S)=>{const E=h.el=d?d.el:a(""),V=h.anchor=d?d.anchor:a("");let{patchFlag:N,dynamicChildren:F,slotScopeIds:W}=h;W&&(T=T?T.concat(W):W),d==null?(r(E,g,_),r(V,g,_),K(h.children||[],g,V,b,v,R,T,S)):N>0&&N&64&&F&&d.dynamicChildren&&d.dynamicChildren.length===F.length?($(d.dynamicChildren,F,g,b,v,R,T),(h.key!=null||b&&h===b.subTree)&&jc(d,h,!0)):te(d,h,g,V,b,v,R,T,S)},J=(d,h,g,_,b,v,R,T,S)=>{h.slotScopeIds=T,d==null?h.shapeFlag&512?b.ctx.activate(h,g,_,R,S):pe(h,g,_,b,v,R,S):Ie(d,h,S)},pe=(d,h,g,_,b,v,R)=>{const T=d.component=ad(d,_,b);if(ls(d)&&(T.ctx.renderer=U),cd(T,!1,R),T.asyncDep){if(b&&b.registerDep(T,ie,R),!d.el){const S=T.subTree=Ce(Ae);x(null,S,h,g),d.placeholder=S.el}}else ie(T,d,h,g,b,v,R)},Ie=(d,h,g)=>{const _=h.component=d.component;if(Bf(d,h,g))if(_.asyncDep&&!_.asyncResolved){z(_,h,g);return}else _.next=h,_.update();else h.el=d.el,_.vnode=h},ie=(d,h,g,_,b,v,R)=>{const T=()=>{if(d.isMounted){let{next:N,bu:F,u:W,parent:ee,vnode:oe}=d;{const Xe=$c(d);if(Xe){N&&(N.el=oe.el,z(d,N,R)),Xe.asyncDep.then(()=>{Ne(()=>{d.isUnmounted||E()},b)});return}}let le=N,ge;Jt(d,!1),N?(N.el=oe.el,z(d,N,R)):N=oe,F&&wr(F),(ge=N.props&&N.props.onVnodeBeforeUpdate)&&Ze(ge,ee,N,oe),Jt(d,!0);const ve=uo(d),Ye=d.subTree;d.subTree=ve,w(Ye,ve,f(Ye.el),y(Ye),d,b,v),N.el=ve.el,le===null&&Vf(d,ve.el),W&&Ne(W,b),(ge=N.props&&N.props.onVnodeUpdated)&&Ne(()=>Ze(ge,ee,N,oe),b)}else{let N;const{el:F,props:W}=h,{bm:ee,m:oe,parent:le,root:ge,type:ve}=d,Ye=$n(h);Jt(d,!1),ee&&wr(ee),!Ye&&(N=W&&W.onVnodeBeforeMount)&&Ze(N,le,h),Jt(d,!0);{ge.ce&&ge.ce._hasShadowRoot()&&ge.ce._injectChildStyle(ve,d.parent?d.parent.type:void 0);const Xe=d.subTree=uo(d);w(null,Xe,g,_,d,b,v),h.el=Xe.el}if(oe&&Ne(oe,b),!Ye&&(N=W&&W.onVnodeMounted)){const Xe=h;Ne(()=>Ze(N,le,Xe),b)}(h.shapeFlag&256||le&&$n(le.vnode)&&le.vnode.shapeFlag&256)&&d.a&&Ne(d.a,b),d.isMounted=!0,h=g=_=null}};d.scope.on();const S=d.effect=new $a(T);d.scope.off();const E=d.update=S.run.bind(S),V=d.job=S.runIfDirty.bind(S);V.i=d,V.id=d.uid,S.scheduler=()=>Ai(V),Jt(d,!0),E()},z=(d,h,g)=>{h.component=d;const _=d.vnode.props;d.vnode=h,d.next=null,jf(d,h.props,_,g),Gf(d,h.children,g),Et(),to(d),It()},te=(d,h,g,_,b,v,R,T,S=!1)=>{const E=d&&d.children,V=d?d.shapeFlag:0,N=h.children,{patchFlag:F,shapeFlag:W}=h;if(F>0){if(F&128){Rt(E,N,g,_,b,v,R,T,S);return}else if(F&256){ct(E,N,g,_,b,v,R,T,S);return}}W&8?(V&16&&Me(E,b,v),N!==E&&u(g,N)):V&16?W&16?Rt(E,N,g,_,b,v,R,T,S):Me(E,b,v,!0):(V&8&&u(g,""),W&16&&K(N,g,_,b,v,R,T,S))},ct=(d,h,g,_,b,v,R,T,S)=>{d=d||mn,h=h||mn;const E=d.length,V=h.length,N=Math.min(E,V);let F;for(F=0;F<N;F++){const W=h[F]=S?ht(h[F]):st(h[F]);w(d[F],W,g,null,b,v,R,T,S)}E>V?Me(d,b,v,!0,!1,N):K(h,g,_,b,v,R,T,S,N)},Rt=(d,h,g,_,b,v,R,T,S)=>{let E=0;const V=h.length;let N=d.length-1,F=V-1;for(;E<=N&&E<=F;){const W=d[E],ee=h[E]=S?ht(h[E]):st(h[E]);if(en(W,ee))w(W,ee,g,null,b,v,R,T,S);else break;E++}for(;E<=N&&E<=F;){const W=d[N],ee=h[F]=S?ht(h[F]):st(h[F]);if(en(W,ee))w(W,ee,g,null,b,v,R,T,S);else break;N--,F--}if(E>N){if(E<=F){const W=F+1,ee=W<V?h[W].el:_;for(;E<=F;)w(null,h[E]=S?ht(h[E]):st(h[E]),g,ee,b,v,R,T,S),E++}}else if(E>F)for(;E<=N;)Oe(d[E],b,v,!0),E++;else{const W=E,ee=E,oe=new Map;for(E=ee;E<=F;E++){const De=h[E]=S?ht(h[E]):st(h[E]);De.key!=null&&oe.set(De.key,E)}let le,ge=0;const ve=F-ee+1;let Ye=!1,Xe=0;const Pn=new Array(ve);for(E=0;E<ve;E++)Pn[E]=0;for(E=W;E<=N;E++){const De=d[E];if(ge>=ve){Oe(De,b,v,!0);continue}let Qe;if(De.key!=null)Qe=oe.get(De.key);else for(le=ee;le<=F;le++)if(Pn[le-ee]===0&&en(De,h[le])){Qe=le;break}Qe===void 0?Oe(De,b,v,!0):(Pn[Qe-ee]=E+1,Qe>=Xe?Xe=Qe:Ye=!0,w(De,h[Qe],g,null,b,v,R,T,S),ge++)}const qi=Ye?Yf(Pn):mn;for(le=qi.length-1,E=ve-1;E>=0;E--){const De=ee+E,Qe=h[De],Ji=h[De+1],Yi=De+1<V?Ji.el||Wc(Ji):_;Pn[E]===0?w(null,Qe,g,Yi,b,v,R,T,S):Ye&&(le<0||E!==qi[le]?Je(Qe,g,Yi,2):le--)}}},Je=(d,h,g,_,b=null)=>{const{el:v,type:R,transition:T,children:S,shapeFlag:E}=d;if(E&6){Je(d.component.subTree,h,g,_);return}if(E&128){d.suspense.move(h,g,_);return}if(E&64){R.move(d,h,g,U);return}if(R===rt){r(v,h,g);for(let N=0;N<S.length;N++)Je(S[N],h,g,_);r(d.anchor,h,g);return}if(R===Tr){k(d,h,g);return}if(_!==2&&E&1&&T)if(_===0)T.beforeEnter(v),r(v,h,g),Ne(()=>T.enter(v),b);else{const{leave:N,delayLeave:F,afterLeave:W}=T,ee=()=>{d.ctx.isUnmounted?s(v):r(v,h,g)},oe=()=>{v._isLeaving&&v[tt](!0),N(v,()=>{ee(),W&&W()})};F?F(v,ee,oe):oe()}else r(v,h,g)},Oe=(d,h,g,_=!1,b=!1)=>{const{type:v,props:R,ref:T,children:S,dynamicChildren:E,shapeFlag:V,patchFlag:N,dirs:F,cacheIndex:W,memo:ee}=d;if(N===-2&&(b=!1),T!=null&&(Et(),jn(T,null,g,d,!0),It()),W!=null&&(h.renderCache[W]=void 0),V&256){h.ctx.deactivate(d);return}const oe=V&1&&F,le=!$n(d);let ge;if(le&&(ge=R&&R.onVnodeBeforeUnmount)&&Ze(ge,h,d),V&6)zt(d.component,g,_);else{if(V&128){d.suspense.unmount(g,_);return}oe&&qt(d,null,h,"beforeUnmount"),V&64?d.type.remove(d,h,g,U,_):E&&!E.hasOnce&&(v!==rt||N>0&&N&64)?Me(E,h,g,!1,!0):(v===rt&&N&384||!b&&V&16)&&Me(S,h,g),_&&un(d)}const ve=ee!=null&&W==null;(le&&(ge=R&&R.onVnodeUnmounted)||oe||ve)&&Ne(()=>{ge&&Ze(ge,h,d),oe&&qt(d,null,h,"unmounted"),ve&&(d.el=null)},g)},un=d=>{const{type:h,el:g,anchor:_,transition:b}=d;if(h===rt){fn(g,_);return}if(h===Tr){D(d);return}const v=()=>{s(g),b&&!b.persisted&&b.afterLeave&&b.afterLeave()};if(d.shapeFlag&1&&b&&!b.persisted){const{leave:R,delayLeave:T}=b,S=()=>R(g,v);T?T(d.el,v,S):S()}else v()},fn=(d,h)=>{let g;for(;d!==h;)g=p(d),s(d),d=g;s(h)},zt=(d,h,g)=>{const{bum:_,scope:b,job:v,subTree:R,um:T,m:S,a:E}=d;po(S),po(E),_&&wr(_),b.stop(),v&&(v.flags|=8,Oe(R,d,h,g)),T&&Ne(T,h),Ne(()=>{d.isUnmounted=!0},h)},Me=(d,h,g,_=!1,b=!1,v=0)=>{for(let R=v;R<d.length;R++)Oe(d[R],h,g,_,b)},y=d=>{if(d.shapeFlag&6)return y(d.component.subTree);if(d.shapeFlag&128)return d.suspense.next();const h=p(d.anchor||d.el),g=h&&h[ff];return g?p(g):h};let L=!1;const P=(d,h,g)=>{let _;d==null?h._vnode&&(Oe(h._vnode,null,null,!0),_=h._vnode.component):w(h._vnode||null,d,h,null,null,null,g),h._vnode=d,L||(L=!0,to(_),lc(),L=!1)},U={p:w,um:Oe,m:Je,r:un,mt:pe,mc:K,pc:te,pbc:$,n:y,o:e};return{render:P,hydrate:void 0,createApp:kf(P)}}function Cs({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Jt({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Jf(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function jc(e,t,n=!1){const r=e.children,s=t.children;if(B(r)&&B(s))for(let i=0;i<r.length;i++){const o=r[i];let a=s[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[i]=ht(s[i]),a.el=o.el),!n&&a.patchFlag!==-2&&jc(o,a)),a.type===ds&&(a.patchFlag===-1&&(a=s[i]=ht(a)),a.el=o.el),a.type===Ae&&!a.el&&(a.el=o.el)}}function Yf(e){const t=e.slice(),n=[0];let r,s,i,o,a;const c=e.length;for(r=0;r<c;r++){const l=e[r];if(l!==0){if(s=n[n.length-1],e[s]<l){t[r]=s,n.push(r);continue}for(i=0,o=n.length-1;i<o;)a=i+o>>1,e[n[a]]<l?i=a+1:o=a;l<e[n[i]]&&(i>0&&(t[r]=n[i-1]),n[i]=r)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=t[o];return n}function $c(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:$c(t)}function po(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Wc(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?Wc(t.subTree):null}const Kc=e=>e.__isSuspense;function Xf(e,t){t&&t.pendingBranch?B(e)?t.effects.push(...e):t.effects.push(e):sf(e)}const rt=Symbol.for("v-fgt"),ds=Symbol.for("v-txt"),Ae=Symbol.for("v-cmt"),Tr=Symbol.for("v-stc"),Kn=[];let Le=null;function Gc(e=!1){Kn.push(Le=e?null:[])}function Qf(){Kn.pop(),Le=Kn[Kn.length-1]||null}let Zn=1;function Fr(e,t=!1){Zn+=e,e<0&&Le&&t&&(Le.hasOnce=!0)}function zc(e){return e.dynamicChildren=Zn>0?Le||mn:null,Qf(),Zn>0&&Le&&Le.push(e),e}function Zf(e,t,n,r,s,i){return zc(Jc(e,t,n,r,s,i,!0))}function ed(e,t,n,r,s){return zc(Ce(e,t,n,r,s,!0))}function Br(e){return e?e.__v_isVNode===!0:!1}function en(e,t){return e.type===t.type&&e.key===t.key}const qc=({key:e})=>e??null,Ar=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?he(e)||de(e)||G(e)?{i:ke,r:e,k:t,f:!!n}:e:null);function Jc(e,t=null,n=null,r=0,s=null,i=e===rt?0:1,o=!1,a=!1){const c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&qc(t),ref:t&&Ar(t),scopeId:fc,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:ke};return a?(Pi(c,n),i&128&&e.normalize(c)):n&&(c.shapeFlag|=he(n)?8:16),Zn>0&&!o&&Le&&(c.patchFlag>0||i&6)&&c.patchFlag!==32&&Le.push(c),c}const Ce=td;function td(e,t=null,n=null,r=0,s=null,i=!1){if((!e||e===Cc)&&(e=Ae),Br(e)){const a=Ht(e,t,!0);return n&&Pi(a,n),Zn>0&&!i&&Le&&(a.shapeFlag&6?Le[Le.indexOf(e)]=a:Le.push(a)),a.patchFlag=-2,a}if(hd(e)&&(e=e.__vccOpts),t){t=nd(t);let{class:a,style:c}=t;a&&!he(a)&&(t.class=vi(a)),se(c)&&(os(c)&&!B(c)&&(c=_e({},c)),t.style=_i(c))}const o=he(e)?1:Kc(e)?128:pc(e)?64:se(e)?4:G(e)?2:0;return Jc(e,t,n,r,s,o,i,!0)}function nd(e){return e?os(e)||Mc(e)?_e({},e):e:null}function Ht(e,t,n=!1,r=!1){const{props:s,ref:i,patchFlag:o,children:a,transition:c}=e,l=t?sd(s||{},t):s,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&qc(l),ref:t&&t.ref?n&&i?B(i)?i.concat(Ar(t)):[i,Ar(t)]:Ar(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==rt?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Ht(e.ssContent),ssFallback:e.ssFallback&&Ht(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&Qn(u,c.clone(u)),u}function rd(e=" ",t=0){return Ce(ds,null,e,t)}function lv(e,t){const n=Ce(Tr,null,e);return n.staticCount=t,n}function uv(e="",t=!1){return t?(Gc(),ed(Ae,null,e)):Ce(Ae,null,e)}function st(e){return e==null||typeof e=="boolean"?Ce(Ae):B(e)?Ce(rt,null,e.slice()):Br(e)?ht(e):Ce(ds,null,String(e))}function ht(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Ht(e)}function Pi(e,t){let n=0;const{shapeFlag:r}=e;if(t==null)t=null;else if(B(t))n=16;else if(typeof t=="object")if(r&65){const s=t.default;s&&(s._c&&(s._d=!1),Pi(e,s()),s._c&&(s._d=!0));return}else{n=32;const s=t._;!s&&!Mc(t)?t._ctx=ke:s===3&&ke&&(ke.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else G(t)?(t={default:t,_ctx:ke},n=32):(t=String(t),r&64?(n=16,t=[rd(t)]):n=8);e.children=t,e.shapeFlag|=n}function sd(...e){const t={};for(let n=0;n<e.length;n++){const r=e[n];for(const s in r)if(s==="class")t.class!==r.class&&(t.class=vi([t.class,r.class]));else if(s==="style")t.style=_i([t.style,r.style]);else if(Xr(s)){const i=t[s],o=r[s];o&&i!==o&&!(B(i)&&i.includes(o))?t[s]=i?[].concat(i,o):o:o==null&&i==null&&!Qr(s)&&(t[s]=o)}else s!==""&&(t[s]=r[s])}return t}function Ze(e,t,n,r=null){ze(e,t,7,[n,r])}const id=Nc();let od=0;function ad(e,t,n){const r=e.type,s=(t?t.appContext:e.appContext)||id,i={uid:od++,vnode:e,type:r,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Va(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Fc(r,s),emitsOptions:Dc(r,s),emit:null,emitted:null,propsDefaults:ce,inheritAttrs:r.inheritAttrs,ctx:ce,data:ce,props:ce,attrs:ce,slots:ce,refs:ce,setupState:ce,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=xf.bind(null,i),e.ce&&e.ce(i),i}let Ee=null;const Oi=()=>Ee||ke;let Vr,Qs;{const e=ss(),t=(n,r)=>{let s;return(s=e[n])||(s=e[n]=[]),s.push(r),i=>{s.length>1?s.forEach(o=>o(i)):s[0](i)}};Vr=t("__VUE_INSTANCE_SETTERS__",n=>Ee=n),Qs=t("__VUE_SSR_SETTERS__",n=>er=n)}const fr=e=>{const t=Ee;return Vr(e),e.scope.on(),()=>{e.scope.off(),Vr(t)}},go=()=>{Ee&&Ee.scope.off(),Vr(null)};function Yc(e){return e.vnode.shapeFlag&4}let er=!1;function cd(e,t=!1,n=!1){t&&Qs(t);const{props:r,children:s}=e.vnode,i=Yc(e);Hf(e,r,i,t),Kf(e,s,n||t);const o=i?ld(e,t):void 0;return t&&Qs(!1),o}function ld(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Af);const{setup:r}=n;if(r){Et();const s=e.setupContext=r.length>1?fd(e):null,i=fr(e),o=ur(r,e,0,[e.props,s]),a=ka(o);if(It(),i(),(a||e.sp)&&!$n(e)&&Ec(e),a){if(o.then(go,go),t)return o.then(c=>{mo(e,c)}).catch(c=>{as(c,e,0)});e.asyncDep=o}else mo(e,o)}else Xc(e)}function mo(e,t,n){G(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:se(t)&&(e.setupState=oc(t)),Xc(e)}function Xc(e,t,n){const r=e.type;e.render||(e.render=r.render||ot);{const s=fr(e);Et();try{Cf(e)}finally{It(),s()}}}const ud={get(e,t){return be(e,"get",""),e[t]}};function fd(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,ud),slots:e.slots,emit:e.emit,expose:t}}function hs(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(oc(Ti(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Wn)return Wn[n](e)},has(t,n){return n in t||n in Wn}})):e.proxy}function dd(e,t=!0){return G(e)?e.displayName||e.name:e.name||t&&e.__name}function hd(e){return G(e)&&"__vccOpts"in e}const Fe=(e,t)=>Zu(e,t,er);function Ni(e,t,n){try{Fr(-1);const r=arguments.length;return r===2?se(t)&&!B(t)?Br(t)?Ce(e,null,[t]):Ce(e,t):Ce(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Br(n)&&(n=[n]),Ce(e,t,n))}finally{Fr(1)}}const pd="3.5.32";/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Zs;const _o=typeof window<"u"&&window.trustedTypes;if(_o)try{Zs=_o.createPolicy("vue",{createHTML:e=>e})}catch{}const Qc=Zs?e=>Zs.createHTML(e):e=>e,gd="http://www.w3.org/2000/svg",md="http://www.w3.org/1998/Math/MathML",dt=typeof document<"u"?document:null,vo=dt&&dt.createElement("template"),_d={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{const s=t==="svg"?dt.createElementNS(gd,e):t==="mathml"?dt.createElementNS(md,e):n?dt.createElement(e,{is:n}):dt.createElement(e);return e==="select"&&r&&r.multiple!=null&&s.setAttribute("multiple",r.multiple),s},createText:e=>dt.createTextNode(e),createComment:e=>dt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>dt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,r,s,i){const o=n?n.previousSibling:t.lastChild;if(s&&(s===i||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),n),!(s===i||!(s=s.nextSibling)););else{vo.innerHTML=Qc(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const a=vo.content;if(r==="svg"||r==="mathml"){const c=a.firstChild;for(;c.firstChild;)a.appendChild(c.firstChild);a.removeChild(c)}t.insertBefore(a,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Pt="transition",Dn="animation",tr=Symbol("_vtc"),Zc={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},vd=_e({},gc,Zc),yd=e=>(e.displayName="Transition",e.props=vd,e),fv=yd((e,{slots:t})=>Ni(pf,bd(e),t)),Yt=(e,t=[])=>{B(e)?e.forEach(n=>n(...t)):e&&e(...t)},yo=e=>e?B(e)?e.some(t=>t.length>1):e.length>1:!1;function bd(e){const t={};for(const O in e)O in Zc||(t[O]=e[O]);if(e.css===!1)return t;const{name:n="v",type:r,duration:s,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:c=i,appearActiveClass:l=o,appearToClass:u=a,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=e,I=Ed(s),w=I&&I[0],M=I&&I[1],{onBeforeEnter:x,onEnter:A,onEnterCancelled:k,onLeave:D,onLeaveCancelled:H,onBeforeAppear:Z=x,onAppear:q=A,onAppearCancelled:K=k}=t,C=(O,J,pe,Ie)=>{O._enterCancelled=Ie,Xt(O,J?u:a),Xt(O,J?l:o),pe&&pe()},$=(O,J)=>{O._isLeaving=!1,Xt(O,f),Xt(O,m),Xt(O,p),J&&J()},X=O=>(J,pe)=>{const Ie=O?q:A,ie=()=>C(J,O,pe);Yt(Ie,[J,ie]),bo(()=>{Xt(J,O?c:i),ut(J,O?u:a),yo(Ie)||Eo(J,r,w,ie)})};return _e(t,{onBeforeEnter(O){Yt(x,[O]),ut(O,i),ut(O,o)},onBeforeAppear(O){Yt(Z,[O]),ut(O,c),ut(O,l)},onEnter:X(!1),onAppear:X(!0),onLeave(O,J){O._isLeaving=!0;const pe=()=>$(O,J);ut(O,f),O._enterCancelled?(ut(O,p),So(O)):(So(O),ut(O,p)),bo(()=>{O._isLeaving&&(Xt(O,f),ut(O,m),yo(D)||Eo(O,r,M,pe))}),Yt(D,[O,pe])},onEnterCancelled(O){C(O,!1,void 0,!0),Yt(k,[O])},onAppearCancelled(O){C(O,!0,void 0,!0),Yt(K,[O])},onLeaveCancelled(O){$(O),Yt(H,[O])}})}function Ed(e){if(e==null)return null;if(se(e))return[Rs(e.enter),Rs(e.leave)];{const t=Rs(e);return[t,t]}}function Rs(e){return mu(e)}function ut(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[tr]||(e[tr]=new Set)).add(t)}function Xt(e,t){t.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const n=e[tr];n&&(n.delete(t),n.size||(e[tr]=void 0))}function bo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Id=0;function Eo(e,t,n,r){const s=e._endId=++Id,i=()=>{s===e._endId&&r()};if(n!=null)return setTimeout(i,n);const{type:o,timeout:a,propCount:c}=wd(e,t);if(!o)return r();const l=o+"end";let u=0;const f=()=>{e.removeEventListener(l,p),i()},p=m=>{m.target===e&&++u>=c&&f()};setTimeout(()=>{u<c&&f()},a+1),e.addEventListener(l,p)}function wd(e,t){const n=window.getComputedStyle(e),r=I=>(n[I]||"").split(", "),s=r(`${Pt}Delay`),i=r(`${Pt}Duration`),o=Io(s,i),a=r(`${Dn}Delay`),c=r(`${Dn}Duration`),l=Io(a,c);let u=null,f=0,p=0;t===Pt?o>0&&(u=Pt,f=o,p=i.length):t===Dn?l>0&&(u=Dn,f=l,p=c.length):(f=Math.max(o,l),u=f>0?o>l?Pt:Dn:null,p=u?u===Pt?i.length:c.length:0);const m=u===Pt&&/\b(?:transform|all)(?:,|$)/.test(r(`${Pt}Property`).toString());return{type:u,timeout:f,propCount:p,hasTransform:m}}function Io(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,r)=>wo(n)+wo(e[r])))}function wo(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function So(e){return(e?e.ownerDocument:document).body.offsetHeight}function Sd(e,t,n){const r=e[tr];r&&(t=(t?[t,...r]:[...r]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Hr=Symbol("_vod"),el=Symbol("_vsh"),dv={name:"show",beforeMount(e,{value:t},{transition:n}){e[Hr]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):kn(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),kn(e,!0),r.enter(e)):r.leave(e,()=>{kn(e,!1)}):kn(e,t))},beforeUnmount(e,{value:t}){kn(e,t)}};function kn(e,t){e.style.display=t?e[Hr]:"none",e[el]=!t}const Td=Symbol(""),Ad=/(?:^|;)\s*display\s*:/;function Cd(e,t,n){const r=e.style,s=he(n);let i=!1;if(n&&!s){if(t)if(he(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&Cr(r,a,"")}else for(const o in t)n[o]==null&&Cr(r,o,"");for(const o in n)o==="display"&&(i=!0),Cr(r,o,n[o])}else if(s){if(t!==n){const o=r[Td];o&&(n+=";"+o),r.cssText=n,i=Ad.test(n)}}else t&&e.removeAttribute("style");Hr in e&&(e[Hr]=i?r.display:"",e[el]&&(r.display="none"))}const To=/\s*!important$/;function Cr(e,t,n){if(B(n))n.forEach(r=>Cr(e,t,r));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const r=Rd(e,t);To.test(n)?e.setProperty(jt(r),n.replace(To,""),"important"):e[r]=n}}const Ao=["Webkit","Moz","ms"],Ps={};function Rd(e,t){const n=Ps[t];if(n)return n;let r=Re(t);if(r!=="filter"&&r in e)return Ps[t]=r;r=ns(r);for(let s=0;s<Ao.length;s++){const i=Ao[s]+r;if(i in e)return Ps[t]=i}return t}const Co="http://www.w3.org/1999/xlink";function Ro(e,t,n,r,s,i=Iu(t)){r&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Co,t.slice(6,t.length)):e.setAttributeNS(Co,t,n):n==null||i&&!Ua(n)?e.removeAttribute(t):e.setAttribute(t,i?"":Ve(n)?String(n):n)}function Po(e,t,n,r,s){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Qc(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const a=i==="OPTION"?e.getAttribute("value")||"":e.value,c=n==null?e.type==="checkbox"?"on":"":String(n);(a!==c||!("_value"in e))&&(e.value=c),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const a=typeof e[t];a==="boolean"?n=Ua(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(s||t)}function tn(e,t,n,r){e.addEventListener(t,n,r)}function Pd(e,t,n,r){e.removeEventListener(t,n,r)}const Oo=Symbol("_vei");function Od(e,t,n,r,s=null){const i=e[Oo]||(e[Oo]={}),o=i[t];if(r&&o)o.value=r;else{const[a,c]=Nd(t);if(r){const l=i[t]=Ld(r,s);tn(e,a,l,c)}else o&&(Pd(e,a,o,c),i[t]=void 0)}}const No=/(?:Once|Passive|Capture)$/;function Nd(e){let t;if(No.test(e)){t={};let r;for(;r=e.match(No);)e=e.slice(0,e.length-r[0].length),t[r[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):jt(e.slice(2)),t]}let Os=0;const Dd=Promise.resolve(),kd=()=>Os||(Dd.then(()=>Os=0),Os=Date.now());function Ld(e,t){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;ze(xd(r,n.value),t,5,[r])};return n.value=e,n.attached=kd(),n}function xd(e,t){if(B(t)){const n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(r=>s=>!s._stopped&&r&&r(s))}else return t}const Do=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Md=(e,t,n,r,s,i)=>{const o=s==="svg";t==="class"?Sd(e,r,o):t==="style"?Cd(e,n,r):Xr(t)?Qr(t)||Od(e,t,n,r,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Ud(e,t,r,o))?(Po(e,t,r),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Ro(e,t,r,o,i,t!=="value")):e._isVueCE&&(Fd(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!he(r)))?Po(e,Re(t),r,i,t):(t==="true-value"?e._trueValue=r:t==="false-value"&&(e._falseValue=r),Ro(e,t,r,o))};function Ud(e,t,n,r){if(r)return!!(t==="innerHTML"||t==="textContent"||t in e&&Do(t)&&G(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=e.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Do(t)&&he(n)?!1:t in e}function Fd(e,t){const n=e._def.props;if(!n)return!1;const r=Re(t);return Array.isArray(n)?n.some(s=>Re(s)===r):Object.keys(n).some(s=>Re(s)===r)}const jr=e=>{const t=e.props["onUpdate:modelValue"]||!1;return B(t)?n=>wr(t,n):t};function Bd(e){e.target.composing=!0}function ko(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const yn=Symbol("_assign");function Lo(e,t,n){return t&&(e=e.trim()),n&&(e=rs(e)),e}const hv={created(e,{modifiers:{lazy:t,trim:n,number:r}},s){e[yn]=jr(s);const i=r||s.props&&s.props.type==="number";tn(e,t?"change":"input",o=>{o.target.composing||e[yn](Lo(e.value,n,i))}),(n||i)&&tn(e,"change",()=>{e.value=Lo(e.value,n,i)}),t||(tn(e,"compositionstart",Bd),tn(e,"compositionend",ko),tn(e,"change",ko))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:s,number:i}},o){if(e[yn]=jr(o),e.composing)return;const a=(i||e.type==="number")&&!/^0\d/.test(e.value)?rs(e.value):e.value,c=t??"";if(a===c)return;const l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!=="range"&&(r&&t===n||s&&e.value.trim()===c)||(e.value=c)}},pv={deep:!0,created(e,{value:t,modifiers:{number:n}},r){const s=Zr(t);tn(e,"change",()=>{const i=Array.prototype.filter.call(e.options,o=>o.selected).map(o=>n?rs($r(o)):$r(o));e[yn](e.multiple?s?new Set(i):i:i[0]),e._assigning=!0,cs(()=>{e._assigning=!1})}),e[yn]=jr(r)},mounted(e,{value:t}){xo(e,t)},beforeUpdate(e,t,n){e[yn]=jr(n)},updated(e,{value:t}){e._assigning||xo(e,t)}};function xo(e,t){const n=e.multiple,r=B(t);if(!(n&&!r&&!Zr(t))){for(let s=0,i=e.options.length;s<i;s++){const o=e.options[s],a=$r(o);if(n)if(r){const c=typeof a;c==="string"||c==="number"?o.selected=t.some(l=>String(l)===String(a)):o.selected=Su(t,a)>-1}else o.selected=t.has(a);else if(cr($r(o),t)){e.selectedIndex!==s&&(e.selectedIndex=s);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function $r(e){return"_value"in e?e._value:e.value}const Vd=["ctrl","shift","alt","meta"],Hd={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Vd.some(n=>e[`${n}Key`]&&!t.includes(n))},gv=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),r=t.join(".");return n[r]||(n[r]=((s,...i)=>{for(let o=0;o<t.length;o++){const a=Hd[t[o]];if(a&&a(s,t))return}return e(s,...i)}))},jd={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},mv=(e,t)=>{const n=e._withKeys||(e._withKeys={}),r=t.join(".");return n[r]||(n[r]=(s=>{if(!("key"in s))return;const i=jt(s.key);if(t.some(o=>o===i||jd[o]===i))return e(s)}))},$d=_e({patchProp:Md},_d);let Mo;function Wd(){return Mo||(Mo=zf($d))}const Kd=((...e)=>{const t=Wd().createApp(...e),{mount:n}=t;return t.mount=r=>{const s=zd(r);if(!s)return;const i=t._component;!G(i)&&!i.render&&!i.template&&(i.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=n(s,!1,Gd(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function Gd(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function zd(e){return he(e)?document.querySelector(e):e}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let tl;const ps=e=>tl=e,nl=Symbol();function ei(e){return e&&typeof e=="object"&&Object.prototype.toString.call(e)==="[object Object]"&&typeof e.toJSON!="function"}var Gn;(function(e){e.direct="direct",e.patchObject="patch object",e.patchFunction="patch function"})(Gn||(Gn={}));function qd(){const e=Ha(!0),t=e.run(()=>sc({}));let n=[],r=[];const s=Ti({install(i){ps(s),s._a=i,i.provide(nl,s),i.config.globalProperties.$pinia=s,r.forEach(o=>n.push(o)),r=[]},use(i){return this._a?n.push(i):r.push(i),this},_p:n,_a:null,_e:e,_s:new Map,state:t});return s}const rl=()=>{};function Uo(e,t,n,r=rl){e.push(t);const s=()=>{const i=e.indexOf(t);i>-1&&(e.splice(i,1),r())};return!n&&ja()&&Au(s),s}function hn(e,...t){e.slice().forEach(n=>{n(...t)})}const Jd=e=>e(),Fo=Symbol(),Ns=Symbol();function ti(e,t){e instanceof Map&&t instanceof Map?t.forEach((n,r)=>e.set(r,n)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e);for(const n in t){if(!t.hasOwnProperty(n))continue;const r=t[n],s=e[n];ei(s)&&ei(r)&&e.hasOwnProperty(n)&&!de(r)&&!yt(r)?e[n]=ti(s,r):e[n]=r}return e}const Yd=Symbol();function Xd(e){return!ei(e)||!e.hasOwnProperty(Yd)}const{assign:Dt}=Object;function Qd(e){return!!(de(e)&&e.effect)}function Zd(e,t,n,r){const{state:s,actions:i,getters:o}=t,a=n.state.value[e];let c;function l(){a||(n.state.value[e]=s?s():{});const u=Ju(n.state.value[e]);return Dt(u,i,Object.keys(o||{}).reduce((f,p)=>(f[p]=Ti(Fe(()=>{ps(n);const m=n._s.get(e);return o[p].call(m,m)})),f),{}))}return c=sl(e,l,t,n,r,!0),c}function sl(e,t,n={},r,s,i){let o;const a=Dt({actions:{}},n),c={deep:!0};let l,u,f=[],p=[],m;const I=r.state.value[e];!i&&!I&&(r.state.value[e]={});let w;function M(K){let C;l=u=!1,typeof K=="function"?(K(r.state.value[e]),C={type:Gn.patchFunction,storeId:e,events:m}):(ti(r.state.value[e],K),C={type:Gn.patchObject,payload:K,storeId:e,events:m});const $=w=Symbol();cs().then(()=>{w===$&&(l=!0)}),u=!0,hn(f,C,r.state.value[e])}const x=i?function(){const{state:C}=n,$=C?C():{};this.$patch(X=>{Dt(X,$)})}:rl;function A(){o.stop(),f=[],p=[],r._s.delete(e)}const k=(K,C="")=>{if(Fo in K)return K[Ns]=C,K;const $=function(){ps(r);const X=Array.from(arguments),O=[],J=[];function pe(z){O.push(z)}function Ie(z){J.push(z)}hn(p,{args:X,name:$[Ns],store:H,after:pe,onError:Ie});let ie;try{ie=K.apply(this&&this.$id===e?this:H,X)}catch(z){throw hn(J,z),z}return ie instanceof Promise?ie.then(z=>(hn(O,z),z)).catch(z=>(hn(J,z),Promise.reject(z))):(hn(O,ie),ie)};return $[Fo]=!0,$[Ns]=C,$},D={_p:r,$id:e,$onAction:Uo.bind(null,p),$patch:M,$reset:x,$subscribe(K,C={}){const $=Uo(f,K,C.detached,()=>X()),X=o.run(()=>Hn(()=>r.state.value[e],O=>{(C.flush==="sync"?u:l)&&K({storeId:e,type:Gn.direct,events:m},O)},Dt({},c,C)));return $},$dispose:A},H=lr(D);r._s.set(e,H);const q=(r._a&&r._a.runWithContext||Jd)(()=>r._e.run(()=>(o=Ha()).run(()=>t({action:k}))));for(const K in q){const C=q[K];if(de(C)&&!Qd(C)||yt(C))i||(I&&Xd(C)&&(de(C)?C.value=I[K]:ti(C,I[K])),r.state.value[e][K]=C);else if(typeof C=="function"){const $=k(C,K);q[K]=$,a.actions[K]=C}}return Dt(H,q),Dt(Q(H),q),Object.defineProperty(H,"$state",{get:()=>r.state.value[e],set:K=>{M(C=>{Dt(C,K)})}}),r._p.forEach(K=>{Dt(H,o.run(()=>K({store:H,app:r._a,pinia:r,options:a})))}),I&&i&&n.hydrate&&n.hydrate(H.$state,I),l=!0,u=!0,H}/*! #__NO_SIDE_EFFECTS__ */function _v(e,t,n){let r,s;const i=typeof t=="function";typeof e=="string"?(r=e,s=i?n:t):(s=e,r=e.id);function o(a,c){const l=af();return a=a||(l?Be(nl,null):null),a&&ps(a),a=tl,a._s.has(r)||(i?sl(r,t,s,a):Zd(r,s,a)),a._s.get(r)}return o.$id=r,o}const eh=(e,t)=>{const n=e.__vccOpts||e;for(const[r,s]of t)n[r]=s;return n},th={},nh={class:"min-h-screen bg-base-0"};function rh(e,t){const n=Tf("router-view");return Gc(),Zf("div",nh,[Ce(n)])}const sh=eh(th,[["render",rh]]),ih="modulepreload",oh=function(e){return"/"+e},Bo={},je=function(t,n,r){let s=Promise.resolve();if(n&&n.length>0){let o=function(l){return Promise.all(l.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=o(n.map(l=>{if(l=oh(l),l in Bo)return;Bo[l]=!0;const u=l.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":ih,u||(p.as="script"),p.crossOrigin="",p.href=l,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((m,I)=>{p.addEventListener("load",m),p.addEventListener("error",()=>I(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return t().catch(i)})};/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const gn=typeof document<"u";function il(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function ah(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&il(e.default)}const ne=Object.assign;function Ds(e,t){const n={};for(const r in t){const s=t[r];n[r]=qe(s)?s.map(e):e(s)}return n}const zn=()=>{},qe=Array.isArray;function Vo(e,t){const n={};for(const r in e)n[r]=r in t?t[r]:e[r];return n}const ol=/#/g,ch=/&/g,lh=/\//g,uh=/=/g,fh=/\?/g,al=/\+/g,dh=/%5B/g,hh=/%5D/g,cl=/%5E/g,ph=/%60/g,ll=/%7B/g,gh=/%7C/g,ul=/%7D/g,mh=/%20/g;function Di(e){return e==null?"":encodeURI(""+e).replace(gh,"|").replace(dh,"[").replace(hh,"]")}function _h(e){return Di(e).replace(ll,"{").replace(ul,"}").replace(cl,"^")}function ni(e){return Di(e).replace(al,"%2B").replace(mh,"+").replace(ol,"%23").replace(ch,"%26").replace(ph,"`").replace(ll,"{").replace(ul,"}").replace(cl,"^")}function vh(e){return ni(e).replace(uh,"%3D")}function yh(e){return Di(e).replace(ol,"%23").replace(fh,"%3F")}function bh(e){return yh(e).replace(lh,"%2F")}function nr(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const Eh=/\/$/,Ih=e=>e.replace(Eh,"");function ks(e,t,n="/"){let r,s={},i="",o="";const a=t.indexOf("#");let c=t.indexOf("?");return c=a>=0&&c>a?-1:c,c>=0&&(r=t.slice(0,c),i=t.slice(c,a>0?a:t.length),s=e(i.slice(1))),a>=0&&(r=r||t.slice(0,a),o=t.slice(a,t.length)),r=Ah(r??t,n),{fullPath:r+i+o,path:r,query:s,hash:nr(o)}}function wh(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function Ho(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function Sh(e,t,n){const r=t.matched.length-1,s=n.matched.length-1;return r>-1&&r===s&&Tn(t.matched[r],n.matched[s])&&fl(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function Tn(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function fl(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!Th(e[n],t[n]))return!1;return!0}function Th(e,t){return qe(e)?jo(e,t):qe(t)?jo(t,e):(e==null?void 0:e.valueOf())===(t==null?void 0:t.valueOf())}function jo(e,t){return qe(t)?e.length===t.length&&e.every((n,r)=>n===t[r]):e.length===1&&e[0]===t}function Ah(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),r=e.split("/"),s=r[r.length-1];(s===".."||s===".")&&r.push("");let i=n.length-1,o,a;for(o=0;o<r.length;o++)if(a=r[o],a!==".")if(a==="..")i>1&&i--;else break;return n.slice(0,i).join("/")+"/"+r.slice(o).join("/")}const Ot={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let ri=(function(e){return e.pop="pop",e.push="push",e})({}),Ls=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function Ch(e){if(!e)if(gn){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),Ih(e)}const Rh=/^[^#]+#/;function Ph(e,t){return e.replace(Rh,"#")+t}function Oh(e,t){const n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}const gs=()=>({left:window.scrollX,top:window.scrollY});function Nh(e){let t;if("el"in e){const n=e.el,r=typeof n=="string"&&n.startsWith("#"),s=typeof n=="string"?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!s)return;t=Oh(s,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function $o(e,t){return(history.state?history.state.position-t:-1)+e}const si=new Map;function Dh(e,t){si.set(e,t)}function kh(e){const t=si.get(e);return si.delete(e),t}function Lh(e){return typeof e=="string"||e&&typeof e=="object"}function dl(e){return typeof e=="string"||typeof e=="symbol"}let fe=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const hl=Symbol("");fe.MATCHER_NOT_FOUND+"",fe.NAVIGATION_GUARD_REDIRECT+"",fe.NAVIGATION_ABORTED+"",fe.NAVIGATION_CANCELLED+"",fe.NAVIGATION_DUPLICATED+"";function An(e,t){return ne(new Error,{type:e,[hl]:!0},t)}function ft(e,t){return e instanceof Error&&hl in e&&(t==null||!!(e.type&t))}const xh=["params","query","hash"];function Mh(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const t={};for(const n of xh)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function Uh(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let r=0;r<n.length;++r){const s=n[r].replace(al," "),i=s.indexOf("="),o=nr(i<0?s:s.slice(0,i)),a=i<0?null:nr(s.slice(i+1));if(o in t){let c=t[o];qe(c)||(c=t[o]=[c]),c.push(a)}else t[o]=a}return t}function Wo(e){let t="";for(let n in e){const r=e[n];if(n=vh(n),r==null){r!==void 0&&(t+=(t.length?"&":"")+n);continue}(qe(r)?r.map(s=>s&&ni(s)):[r&&ni(r)]).forEach(s=>{s!==void 0&&(t+=(t.length?"&":"")+n,s!=null&&(t+="="+s))})}return t}function Fh(e){const t={};for(const n in e){const r=e[n];r!==void 0&&(t[n]=qe(r)?r.map(s=>s==null?null:""+s):r==null?r:""+r)}return t}const Bh=Symbol(""),Ko=Symbol(""),ms=Symbol(""),ki=Symbol(""),ii=Symbol("");function Ln(){let e=[];function t(r){return e.push(r),()=>{const s=e.indexOf(r);s>-1&&e.splice(s,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Lt(e,t,n,r,s,i=o=>o()){const o=r&&(r.enterCallbacks[s]=r.enterCallbacks[s]||[]);return()=>new Promise((a,c)=>{const l=p=>{p===!1?c(An(fe.NAVIGATION_ABORTED,{from:n,to:t})):p instanceof Error?c(p):Lh(p)?c(An(fe.NAVIGATION_GUARD_REDIRECT,{from:t,to:p})):(o&&r.enterCallbacks[s]===o&&typeof p=="function"&&o.push(p),a())},u=i(()=>e.call(r&&r.instances[s],t,n,l));let f=Promise.resolve(u);e.length<3&&(f=f.then(l)),f.catch(p=>c(p))})}function xs(e,t,n,r,s=i=>i()){const i=[];for(const o of e)for(const a in o.components){let c=o.components[a];if(!(t!=="beforeRouteEnter"&&!o.instances[a]))if(il(c)){const l=(c.__vccOpts||c)[t];l&&i.push(Lt(l,n,r,o,a,s))}else{let l=c();i.push(()=>l.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${a}" at "${o.path}"`);const f=ah(u)?u.default:u;o.mods[a]=u,o.components[a]=f;const p=(f.__vccOpts||f)[t];return p&&Lt(p,n,r,o,a,s)()}))}}return i}function Vh(e,t){const n=[],r=[],s=[],i=Math.max(t.matched.length,e.matched.length);for(let o=0;o<i;o++){const a=t.matched[o];a&&(e.matched.find(l=>Tn(l,a))?r.push(a):n.push(a));const c=e.matched[o];c&&(t.matched.find(l=>Tn(l,c))||s.push(c))}return[n,r,s]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Hh=()=>location.protocol+"//"+location.host;function pl(e,t){const{pathname:n,search:r,hash:s}=t,i=e.indexOf("#");if(i>-1){let o=s.includes(e.slice(i))?e.slice(i).length:1,a=s.slice(o);return a[0]!=="/"&&(a="/"+a),Ho(a,"")}return Ho(n,e)+r+s}function jh(e,t,n,r){let s=[],i=[],o=null;const a=({state:p})=>{const m=pl(e,location),I=n.value,w=t.value;let M=0;if(p){if(n.value=m,t.value=p,o&&o===I){o=null;return}M=w?p.position-w.position:0}else r(m);s.forEach(x=>{x(n.value,I,{delta:M,type:ri.pop,direction:M?M>0?Ls.forward:Ls.back:Ls.unknown})})};function c(){o=n.value}function l(p){s.push(p);const m=()=>{const I=s.indexOf(p);I>-1&&s.splice(I,1)};return i.push(m),m}function u(){if(document.visibilityState==="hidden"){const{history:p}=window;if(!p.state)return;p.replaceState(ne({},p.state,{scroll:gs()}),"")}}function f(){for(const p of i)p();i=[],window.removeEventListener("popstate",a),window.removeEventListener("pagehide",u),document.removeEventListener("visibilitychange",u)}return window.addEventListener("popstate",a),window.addEventListener("pagehide",u),document.addEventListener("visibilitychange",u),{pauseListeners:c,listen:l,destroy:f}}function Go(e,t,n,r=!1,s=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:s?gs():null}}function $h(e){const{history:t,location:n}=window,r={value:pl(e,n)},s={value:t.state};s.value||i(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function i(c,l,u){const f=e.indexOf("#"),p=f>-1?(n.host&&document.querySelector("base")?e:e.slice(f))+c:Hh()+e+c;try{t[u?"replaceState":"pushState"](l,"",p),s.value=l}catch(m){console.error(m),n[u?"replace":"assign"](p)}}function o(c,l){i(c,ne({},t.state,Go(s.value.back,c,s.value.forward,!0),l,{position:s.value.position}),!0),r.value=c}function a(c,l){const u=ne({},s.value,t.state,{forward:c,scroll:gs()});i(u.current,u,!0),i(c,ne({},Go(r.value,c,null),{position:u.position+1},l),!1),r.value=c}return{location:r,state:s,push:a,replace:o}}function Wh(e){e=Ch(e);const t=$h(e),n=jh(e,t.state,t.location,t.replace);function r(i,o=!0){o||n.pauseListeners(),history.go(i)}const s=ne({location:"",base:e,go:r,createHref:Ph.bind(null,e)},t,n);return Object.defineProperty(s,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(s,"state",{enumerable:!0,get:()=>t.state.value}),s}let nn=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var me=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(me||{});const Kh={type:nn.Static,value:""},Gh=/[a-zA-Z0-9_]/;function zh(e){if(!e)return[[]];if(e==="/")return[[Kh]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(m){throw new Error(`ERR (${n})/"${l}": ${m}`)}let n=me.Static,r=n;const s=[];let i;function o(){i&&s.push(i),i=[]}let a=0,c,l="",u="";function f(){l&&(n===me.Static?i.push({type:nn.Static,value:l}):n===me.Param||n===me.ParamRegExp||n===me.ParamRegExpEnd?(i.length>1&&(c==="*"||c==="+")&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),i.push({type:nn.Param,value:l,regexp:u,repeatable:c==="*"||c==="+",optional:c==="*"||c==="?"})):t("Invalid state to consume buffer"),l="")}function p(){l+=c}for(;a<e.length;){if(c=e[a++],c==="\\"&&n!==me.ParamRegExp){r=n,n=me.EscapeNext;continue}switch(n){case me.Static:c==="/"?(l&&f(),o()):c===":"?(f(),n=me.Param):p();break;case me.EscapeNext:p(),n=r;break;case me.Param:c==="("?n=me.ParamRegExp:Gh.test(c)?p():(f(),n=me.Static,c!=="*"&&c!=="?"&&c!=="+"&&a--);break;case me.ParamRegExp:c===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+c:n=me.ParamRegExpEnd:u+=c;break;case me.ParamRegExpEnd:f(),n=me.Static,c!=="*"&&c!=="?"&&c!=="+"&&a--,u="";break;default:t("Unknown state");break}}return n===me.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),f(),o(),s}const zo="[^/]+?",qh={sensitive:!1,strict:!1,start:!0,end:!0};var Se=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(Se||{});const Jh=/[.+*?^${}()[\]/\\]/g;function Yh(e,t){const n=ne({},qh,t),r=[];let s=n.start?"^":"";const i=[];for(const l of e){const u=l.length?[]:[Se.Root];n.strict&&!l.length&&(s+="/");for(let f=0;f<l.length;f++){const p=l[f];let m=Se.Segment+(n.sensitive?Se.BonusCaseSensitive:0);if(p.type===nn.Static)f||(s+="/"),s+=p.value.replace(Jh,"\\$&"),m+=Se.Static;else if(p.type===nn.Param){const{value:I,repeatable:w,optional:M,regexp:x}=p;i.push({name:I,repeatable:w,optional:M});const A=x||zo;if(A!==zo){m+=Se.BonusCustomRegExp;try{`${A}`}catch(D){throw new Error(`Invalid custom RegExp for param "${I}" (${A}): `+D.message)}}let k=w?`((?:${A})(?:/(?:${A}))*)`:`(${A})`;f||(k=M&&l.length<2?`(?:/${k})`:"/"+k),M&&(k+="?"),s+=k,m+=Se.Dynamic,M&&(m+=Se.BonusOptional),w&&(m+=Se.BonusRepeatable),A===".*"&&(m+=Se.BonusWildcard)}u.push(m)}r.push(u)}if(n.strict&&n.end){const l=r.length-1;r[l][r[l].length-1]+=Se.BonusStrict}n.strict||(s+="/?"),n.end?s+="$":n.strict&&!s.endsWith("/")&&(s+="(?:/|$)");const o=new RegExp(s,n.sensitive?"":"i");function a(l){const u=l.match(o),f={};if(!u)return null;for(let p=1;p<u.length;p++){const m=u[p]||"",I=i[p-1];f[I.name]=m&&I.repeatable?m.split("/"):m}return f}function c(l){let u="",f=!1;for(const p of e){(!f||!u.endsWith("/"))&&(u+="/"),f=!1;for(const m of p)if(m.type===nn.Static)u+=m.value;else if(m.type===nn.Param){const{value:I,repeatable:w,optional:M}=m,x=I in l?l[I]:"";if(qe(x)&&!w)throw new Error(`Provided param "${I}" is an array but it is not repeatable (* or + modifiers)`);const A=qe(x)?x.join("/"):x;if(!A)if(M)p.length<2&&(u.endsWith("/")?u=u.slice(0,-1):f=!0);else throw new Error(`Missing required param "${I}"`);u+=A}}return u||"/"}return{re:o,score:r,keys:i,parse:a,stringify:c}}function Xh(e,t){let n=0;for(;n<e.length&&n<t.length;){const r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===Se.Static+Se.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===Se.Static+Se.Segment?1:-1:0}function gl(e,t){let n=0;const r=e.score,s=t.score;for(;n<r.length&&n<s.length;){const i=Xh(r[n],s[n]);if(i)return i;n++}if(Math.abs(s.length-r.length)===1){if(qo(r))return 1;if(qo(s))return-1}return s.length-r.length}function qo(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const Qh={strict:!1,end:!0,sensitive:!1};function Zh(e,t,n){const r=Yh(zh(e.path),n),s=ne(r,{record:e,parent:t,children:[],alias:[]});return t&&!s.record.aliasOf==!t.record.aliasOf&&t.children.push(s),s}function ep(e,t){const n=[],r=new Map;t=Vo(Qh,t);function s(f){return r.get(f)}function i(f,p,m){const I=!m,w=Yo(f);w.aliasOf=m&&m.record;const M=Vo(t,f),x=[w];if("alias"in f){const D=typeof f.alias=="string"?[f.alias]:f.alias;for(const H of D)x.push(Yo(ne({},w,{components:m?m.record.components:w.components,path:H,aliasOf:m?m.record:w})))}let A,k;for(const D of x){const{path:H}=D;if(p&&H[0]!=="/"){const Z=p.record.path,q=Z[Z.length-1]==="/"?"":"/";D.path=p.record.path+(H&&q+H)}if(A=Zh(D,p,M),m?m.alias.push(A):(k=k||A,k!==A&&k.alias.push(A),I&&f.name&&!Xo(A)&&o(f.name)),ml(A)&&c(A),w.children){const Z=w.children;for(let q=0;q<Z.length;q++)i(Z[q],A,m&&m.children[q])}m=m||A}return k?()=>{o(k)}:zn}function o(f){if(dl(f)){const p=r.get(f);p&&(r.delete(f),n.splice(n.indexOf(p),1),p.children.forEach(o),p.alias.forEach(o))}else{const p=n.indexOf(f);p>-1&&(n.splice(p,1),f.record.name&&r.delete(f.record.name),f.children.forEach(o),f.alias.forEach(o))}}function a(){return n}function c(f){const p=rp(f,n);n.splice(p,0,f),f.record.name&&!Xo(f)&&r.set(f.record.name,f)}function l(f,p){let m,I={},w,M;if("name"in f&&f.name){if(m=r.get(f.name),!m)throw An(fe.MATCHER_NOT_FOUND,{location:f});M=m.record.name,I=ne(Jo(p.params,m.keys.filter(k=>!k.optional).concat(m.parent?m.parent.keys.filter(k=>k.optional):[]).map(k=>k.name)),f.params&&Jo(f.params,m.keys.map(k=>k.name))),w=m.stringify(I)}else if(f.path!=null)w=f.path,m=n.find(k=>k.re.test(w)),m&&(I=m.parse(w),M=m.record.name);else{if(m=p.name?r.get(p.name):n.find(k=>k.re.test(p.path)),!m)throw An(fe.MATCHER_NOT_FOUND,{location:f,currentLocation:p});M=m.record.name,I=ne({},p.params,f.params),w=m.stringify(I)}const x=[];let A=m;for(;A;)x.unshift(A.record),A=A.parent;return{name:M,path:w,params:I,matched:x,meta:np(x)}}e.forEach(f=>i(f));function u(){n.length=0,r.clear()}return{addRoute:i,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:a,getRecordMatcher:s}}function Jo(e,t){const n={};for(const r of t)r in e&&(n[r]=e[r]);return n}function Yo(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:tp(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function tp(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const r in e.components)t[r]=typeof n=="object"?n[r]:n;return t}function Xo(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function np(e){return e.reduce((t,n)=>ne(t,n.meta),{})}function rp(e,t){let n=0,r=t.length;for(;n!==r;){const i=n+r>>1;gl(e,t[i])<0?r=i:n=i+1}const s=sp(e);return s&&(r=t.lastIndexOf(s,r-1)),r}function sp(e){let t=e;for(;t=t.parent;)if(ml(t)&&gl(e,t)===0)return t}function ml({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Qo(e){const t=Be(ms),n=Be(ki),r=Fe(()=>{const c=on(e.to);return t.resolve(c)}),s=Fe(()=>{const{matched:c}=r.value,{length:l}=c,u=c[l-1],f=n.matched;if(!u||!f.length)return-1;const p=f.findIndex(Tn.bind(null,u));if(p>-1)return p;const m=Zo(c[l-2]);return l>1&&Zo(u)===m&&f[f.length-1].path!==m?f.findIndex(Tn.bind(null,c[l-2])):p}),i=Fe(()=>s.value>-1&&lp(n.params,r.value.params)),o=Fe(()=>s.value>-1&&s.value===n.matched.length-1&&fl(n.params,r.value.params));function a(c={}){if(cp(c)){const l=t[on(e.replace)?"replace":"push"](on(e.to)).catch(zn);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>l),l}return Promise.resolve()}return{route:r,href:Fe(()=>r.value.href),isActive:i,isExactActive:o,navigate:a}}function ip(e){return e.length===1?e[0]:e}const op=bc({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Qo,setup(e,{slots:t}){const n=lr(Qo(e)),{options:r}=Be(ms),s=Fe(()=>({[ea(e.activeClass,r.linkActiveClass,"router-link-active")]:n.isActive,[ea(e.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const i=t.default&&ip(t.default(n));return e.custom?i:Ni("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:s.value},i)}}}),ap=op;function cp(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function lp(e,t){for(const n in t){const r=t[n],s=e[n];if(typeof r=="string"){if(r!==s)return!1}else if(!qe(s)||s.length!==r.length||r.some((i,o)=>i.valueOf()!==s[o].valueOf()))return!1}return!0}function Zo(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const ea=(e,t,n)=>e??t??n,up=bc({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const r=Be(ii),s=Fe(()=>e.route||r.value),i=Be(Ko,0),o=Fe(()=>{let l=on(i);const{matched:u}=s.value;let f;for(;(f=u[l])&&!f.components;)l++;return l}),a=Fe(()=>s.value.matched[o.value]);Sr(Ko,Fe(()=>o.value+1)),Sr(Bh,a),Sr(ii,s);const c=sc();return Hn(()=>[c.value,a.value,e.name],([l,u,f],[p,m,I])=>{u&&(u.instances[f]=l,m&&m!==u&&l&&l===p&&(u.leaveGuards.size||(u.leaveGuards=m.leaveGuards),u.updateGuards.size||(u.updateGuards=m.updateGuards))),l&&u&&(!m||!Tn(u,m)||!p)&&(u.enterCallbacks[f]||[]).forEach(w=>w(l))},{flush:"post"}),()=>{const l=s.value,u=e.name,f=a.value,p=f&&f.components[u];if(!p)return ta(n.default,{Component:p,route:l});const m=f.props[u],I=m?m===!0?l.params:typeof m=="function"?m(l):m:null,M=Ni(p,ne({},I,t,{onVnodeUnmounted:x=>{x.component.isUnmounted&&(f.instances[u]=null)},ref:c}));return ta(n.default,{Component:M,route:l})||M}}});function ta(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const fp=up;function dp(e){const t=ep(e.routes,e),n=e.parseQuery||Uh,r=e.stringifyQuery||Wo,s=e.history,i=Ln(),o=Ln(),a=Ln(),c=Gu(Ot);let l=Ot;gn&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=Ds.bind(null,y=>""+y),f=Ds.bind(null,bh),p=Ds.bind(null,nr);function m(y,L){let P,U;return dl(y)?(P=t.getRecordMatcher(y),U=L):U=y,t.addRoute(U,P)}function I(y){const L=t.getRecordMatcher(y);L&&t.removeRoute(L)}function w(){return t.getRoutes().map(y=>y.record)}function M(y){return!!t.getRecordMatcher(y)}function x(y,L){if(L=ne({},L||c.value),typeof y=="string"){const g=ks(n,y,L.path),_=t.resolve({path:g.path},L),b=s.createHref(g.fullPath);return ne(g,_,{params:p(_.params),hash:nr(g.hash),redirectedFrom:void 0,href:b})}let P;if(y.path!=null)P=ne({},y,{path:ks(n,y.path,L.path).path});else{const g=ne({},y.params);for(const _ in g)g[_]==null&&delete g[_];P=ne({},y,{params:f(g)}),L.params=f(L.params)}const U=t.resolve(P,L),Y=y.hash||"";U.params=u(p(U.params));const d=wh(r,ne({},y,{hash:_h(Y),path:U.path})),h=s.createHref(d);return ne({fullPath:d,hash:Y,query:r===Wo?Fh(y.query):y.query||{}},U,{redirectedFrom:void 0,href:h})}function A(y){return typeof y=="string"?ks(n,y,c.value.path):ne({},y)}function k(y,L){if(l!==y)return An(fe.NAVIGATION_CANCELLED,{from:L,to:y})}function D(y){return q(y)}function H(y){return D(ne(A(y),{replace:!0}))}function Z(y,L){const P=y.matched[y.matched.length-1];if(P&&P.redirect){const{redirect:U}=P;let Y=typeof U=="function"?U(y,L):U;return typeof Y=="string"&&(Y=Y.includes("?")||Y.includes("#")?Y=A(Y):{path:Y},Y.params={}),ne({query:y.query,hash:y.hash,params:Y.path!=null?{}:y.params},Y)}}function q(y,L){const P=l=x(y),U=c.value,Y=y.state,d=y.force,h=y.replace===!0,g=Z(P,U);if(g)return q(ne(A(g),{state:typeof g=="object"?ne({},Y,g.state):Y,force:d,replace:h}),L||P);const _=P;_.redirectedFrom=L;let b;return!d&&Sh(r,U,P)&&(b=An(fe.NAVIGATION_DUPLICATED,{to:_,from:U}),Je(U,U,!0,!1)),(b?Promise.resolve(b):$(_,U)).catch(v=>ft(v)?ft(v,fe.NAVIGATION_GUARD_REDIRECT)?v:Rt(v):te(v,_,U)).then(v=>{if(v){if(ft(v,fe.NAVIGATION_GUARD_REDIRECT))return q(ne({replace:h},A(v.to),{state:typeof v.to=="object"?ne({},Y,v.to.state):Y,force:d}),L||_)}else v=O(_,U,!0,h,Y);return X(_,U,v),v})}function K(y,L){const P=k(y,L);return P?Promise.reject(P):Promise.resolve()}function C(y){const L=fn.values().next().value;return L&&typeof L.runWithContext=="function"?L.runWithContext(y):y()}function $(y,L){let P;const[U,Y,d]=Vh(y,L);P=xs(U.reverse(),"beforeRouteLeave",y,L);for(const g of U)g.leaveGuards.forEach(_=>{P.push(Lt(_,y,L))});const h=K.bind(null,y,L);return P.push(h),Me(P).then(()=>{P=[];for(const g of i.list())P.push(Lt(g,y,L));return P.push(h),Me(P)}).then(()=>{P=xs(Y,"beforeRouteUpdate",y,L);for(const g of Y)g.updateGuards.forEach(_=>{P.push(Lt(_,y,L))});return P.push(h),Me(P)}).then(()=>{P=[];for(const g of d)if(g.beforeEnter)if(qe(g.beforeEnter))for(const _ of g.beforeEnter)P.push(Lt(_,y,L));else P.push(Lt(g.beforeEnter,y,L));return P.push(h),Me(P)}).then(()=>(y.matched.forEach(g=>g.enterCallbacks={}),P=xs(d,"beforeRouteEnter",y,L,C),P.push(h),Me(P))).then(()=>{P=[];for(const g of o.list())P.push(Lt(g,y,L));return P.push(h),Me(P)}).catch(g=>ft(g,fe.NAVIGATION_CANCELLED)?g:Promise.reject(g))}function X(y,L,P){a.list().forEach(U=>C(()=>U(y,L,P)))}function O(y,L,P,U,Y){const d=k(y,L);if(d)return d;const h=L===Ot,g=gn?history.state:{};P&&(U||h?s.replace(y.fullPath,ne({scroll:h&&g&&g.scroll},Y)):s.push(y.fullPath,Y)),c.value=y,Je(y,L,P,h),Rt()}let J;function pe(){J||(J=s.listen((y,L,P)=>{if(!zt.listening)return;const U=x(y),Y=Z(U,zt.currentRoute.value);if(Y){q(ne(Y,{replace:!0,force:!0}),U).catch(zn);return}l=U;const d=c.value;gn&&Dh($o(d.fullPath,P.delta),gs()),$(U,d).catch(h=>ft(h,fe.NAVIGATION_ABORTED|fe.NAVIGATION_CANCELLED)?h:ft(h,fe.NAVIGATION_GUARD_REDIRECT)?(q(ne(A(h.to),{force:!0}),U).then(g=>{ft(g,fe.NAVIGATION_ABORTED|fe.NAVIGATION_DUPLICATED)&&!P.delta&&P.type===ri.pop&&s.go(-1,!1)}).catch(zn),Promise.reject()):(P.delta&&s.go(-P.delta,!1),te(h,U,d))).then(h=>{h=h||O(U,d,!1),h&&(P.delta&&!ft(h,fe.NAVIGATION_CANCELLED)?s.go(-P.delta,!1):P.type===ri.pop&&ft(h,fe.NAVIGATION_ABORTED|fe.NAVIGATION_DUPLICATED)&&s.go(-1,!1)),X(U,d,h)}).catch(zn)}))}let Ie=Ln(),ie=Ln(),z;function te(y,L,P){Rt(y);const U=ie.list();return U.length?U.forEach(Y=>Y(y,L,P)):console.error(y),Promise.reject(y)}function ct(){return z&&c.value!==Ot?Promise.resolve():new Promise((y,L)=>{Ie.add([y,L])})}function Rt(y){return z||(z=!y,pe(),Ie.list().forEach(([L,P])=>y?P(y):L()),Ie.reset()),y}function Je(y,L,P,U){const{scrollBehavior:Y}=e;if(!gn||!Y)return Promise.resolve();const d=!P&&kh($o(y.fullPath,0))||(U||!P)&&history.state&&history.state.scroll||null;return cs().then(()=>Y(y,L,d)).then(h=>h&&Nh(h)).catch(h=>te(h,y,L))}const Oe=y=>s.go(y);let un;const fn=new Set,zt={currentRoute:c,listening:!0,addRoute:m,removeRoute:I,clearRoutes:t.clearRoutes,hasRoute:M,getRoutes:w,resolve:x,options:e,push:D,replace:H,go:Oe,back:()=>Oe(-1),forward:()=>Oe(1),beforeEach:i.add,beforeResolve:o.add,afterEach:a.add,onError:ie.add,isReady:ct,install(y){y.component("RouterLink",ap),y.component("RouterView",fp),y.config.globalProperties.$router=zt,Object.defineProperty(y.config.globalProperties,"$route",{enumerable:!0,get:()=>on(c)}),gn&&!un&&c.value===Ot&&(un=!0,D(s.location).catch(U=>{}));const L={};for(const U in Ot)Object.defineProperty(L,U,{get:()=>c.value[U],enumerable:!0});y.provide(ms,zt),y.provide(ki,rc(L)),y.provide(ii,c);const P=y.unmount;fn.add(y),y.unmount=function(){fn.delete(y),fn.size<1&&(l=Ot,J&&J(),J=null,c.value=Ot,un=!1,z=!1),P()}}};function Me(y){return y.reduce((L,P)=>L.then(()=>C(P)),Promise.resolve())}return zt}function vv(){return Be(ms)}function yv(e){return Be(ki)}var na={};/**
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
 */const _l=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let s=e.charCodeAt(r);s<128?t[n++]=s:s<2048?(t[n++]=s>>6|192,t[n++]=s&63|128):(s&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=s>>18|240,t[n++]=s>>12&63|128,t[n++]=s>>6&63|128,t[n++]=s&63|128):(t[n++]=s>>12|224,t[n++]=s>>6&63|128,t[n++]=s&63|128)}return t},hp=function(e){const t=[];let n=0,r=0;for(;n<e.length;){const s=e[n++];if(s<128)t[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=e[n++];t[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=e[n++],o=e[n++],a=e[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(c&1023))}else{const i=e[n++],o=e[n++];t[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return t.join("")},vl={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<e.length;s+=3){const i=e[s],o=s+1<e.length,a=o?e[s+1]:0,c=s+2<e.length,l=c?e[s+2]:0,u=i>>2,f=(i&3)<<4|a>>4;let p=(a&15)<<2|l>>6,m=l&63;c||(m=64,o||(p=64)),r.push(n[u],n[f],n[p],n[m])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(_l(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):hp(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<e.length;){const i=n[e.charAt(s++)],a=s<e.length?n[e.charAt(s)]:0;++s;const l=s<e.length?n[e.charAt(s)]:64;++s;const f=s<e.length?n[e.charAt(s)]:64;if(++s,i==null||a==null||l==null||f==null)throw new pp;const p=i<<2|a>>4;if(r.push(p),l!==64){const m=a<<4&240|l>>2;if(r.push(m),f!==64){const I=l<<6&192|f;r.push(I)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};class pp extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const gp=function(e){const t=_l(e);return vl.encodeByteArray(t,!0)},yl=function(e){return gp(e).replace(/\./g,"")},bl=function(e){try{return vl.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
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
 */function mp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const _p=()=>mp().__FIREBASE_DEFAULTS__,vp=()=>{if(typeof process>"u"||typeof na>"u")return;const e=na.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},yp=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=e&&bl(e[1]);return t&&JSON.parse(t)},Li=()=>{try{return _p()||vp()||yp()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}},bp=e=>{var t,n;return(n=(t=Li())===null||t===void 0?void 0:t.emulatorHosts)===null||n===void 0?void 0:n[e]},El=()=>{var e;return(e=Li())===null||e===void 0?void 0:e.config},Il=e=>{var t;return(t=Li())===null||t===void 0?void 0:t[`_${e}`]};/**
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
 */class Ep{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}}/**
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
 */function Pe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ip(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Pe())}function wp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Sp(){const e=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof e=="object"&&e.id!==void 0}function Tp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ap(){const e=Pe();return e.indexOf("MSIE ")>=0||e.indexOf("Trident/")>=0}function Cp(){try{return typeof indexedDB=="object"}catch{return!1}}function Rp(){return new Promise((e,t)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;t(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(n){t(n)}})}/**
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
 */const Pp="FirebaseError";class $t extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=Pp,Object.setPrototypeOf(this,$t.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,dr.prototype.create)}}class dr{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){const r=n[0]||{},s=`${this.service}/${t}`,i=this.errors[t],o=i?Op(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new $t(s,a,r)}}function Op(e,t){return e.replace(Np,(n,r)=>{const s=t[r];return s!=null?String(s):`<${r}?>`})}const Np=/\{\$([^}]+)}/g;function Dp(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function Wr(e,t){if(e===t)return!0;const n=Object.keys(e),r=Object.keys(t);for(const s of n){if(!r.includes(s))return!1;const i=e[s],o=t[s];if(ra(i)&&ra(o)){if(!Wr(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function ra(e){return e!==null&&typeof e=="object"}/**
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
 */function hr(e){const t=[];for(const[n,r]of Object.entries(e))Array.isArray(r)?r.forEach(s=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):t.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return t.length?"&"+t.join("&"):""}function Mn(e){const t={};return e.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");t[decodeURIComponent(s)]=decodeURIComponent(i)}}),t}function Un(e){const t=e.indexOf("?");if(!t)return"";const n=e.indexOf("#",t);return e.substring(t,n>0?n:void 0)}function kp(e,t){const n=new Lp(e,t);return n.subscribe.bind(n)}class Lp{constructor(t,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{t(this)}).catch(r=>{this.error(r)})}next(t){this.forEachObserver(n=>{n.next(t)})}error(t){this.forEachObserver(n=>{n.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,n,r){let s;if(t===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");xp(t,["next","error","complete"])?s=t:s={next:t,error:n,complete:r},s.next===void 0&&(s.next=Ms),s.error===void 0&&(s.error=Ms),s.complete===void 0&&(s.complete=Ms);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,t)}sendOne(t,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{n(this.observers[t])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function xp(e,t){if(typeof e!="object"||e===null)return!1;for(const n of t)if(n in e&&typeof e[n]=="function")return!0;return!1}function Ms(){}/**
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
 */function Ct(e){return e&&e._delegate?e._delegate:e}class Cn{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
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
 */const Zt="[DEFAULT]";/**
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
 */class Mp{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const r=new Ep;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){var n;const r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),s=(n=t==null?void 0:t.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(Fp(t))try{this.getOrInitializeService({instanceIdentifier:Zt})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(t=Zt){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=Zt){return this.instances.has(t)}getOptions(t=Zt){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:n={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(t,n){var r;const s=this.normalizeInstanceIdentifier(n),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(t),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&t(o,s),()=>{i.delete(t)}}invokeOnInitCallbacks(t,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Up(t),options:n}),this.instances.set(t,r),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=Zt){return this.component?this.component.multipleInstances?t:Zt:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Up(e){return e===Zt?void 0:e}function Fp(e){return e.instantiationMode==="EAGER"}/**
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
 */class Bp{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const n=new Mp(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var ae;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(ae||(ae={}));const Vp={debug:ae.DEBUG,verbose:ae.VERBOSE,info:ae.INFO,warn:ae.WARN,error:ae.ERROR,silent:ae.SILENT},Hp=ae.INFO,jp={[ae.DEBUG]:"log",[ae.VERBOSE]:"log",[ae.INFO]:"info",[ae.WARN]:"warn",[ae.ERROR]:"error"},$p=(e,t,...n)=>{if(t<e.logLevel)return;const r=new Date().toISOString(),s=jp[t];if(s)console[s](`[${r}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class wl{constructor(t){this.name=t,this._logLevel=Hp,this._logHandler=$p,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in ae))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Vp[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,ae.DEBUG,...t),this._logHandler(this,ae.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,ae.VERBOSE,...t),this._logHandler(this,ae.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,ae.INFO,...t),this._logHandler(this,ae.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,ae.WARN,...t),this._logHandler(this,ae.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,ae.ERROR,...t),this._logHandler(this,ae.ERROR,...t)}}const Wp=(e,t)=>t.some(n=>e instanceof n);let sa,ia;function Kp(){return sa||(sa=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Gp(){return ia||(ia=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Sl=new WeakMap,oi=new WeakMap,Tl=new WeakMap,Us=new WeakMap,xi=new WeakMap;function zp(e){const t=new Promise((n,r)=>{const s=()=>{e.removeEventListener("success",i),e.removeEventListener("error",o)},i=()=>{n(Bt(e.result)),s()},o=()=>{r(e.error),s()};e.addEventListener("success",i),e.addEventListener("error",o)});return t.then(n=>{n instanceof IDBCursor&&Sl.set(n,e)}).catch(()=>{}),xi.set(t,e),t}function qp(e){if(oi.has(e))return;const t=new Promise((n,r)=>{const s=()=>{e.removeEventListener("complete",i),e.removeEventListener("error",o),e.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(e.error||new DOMException("AbortError","AbortError")),s()};e.addEventListener("complete",i),e.addEventListener("error",o),e.addEventListener("abort",o)});oi.set(e,t)}let ai={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return oi.get(e);if(t==="objectStoreNames")return e.objectStoreNames||Tl.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Bt(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Jp(e){ai=e(ai)}function Yp(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const r=e.call(Fs(this),t,...n);return Tl.set(r,t.sort?t.sort():[t]),Bt(r)}:Gp().includes(e)?function(...t){return e.apply(Fs(this),t),Bt(Sl.get(this))}:function(...t){return Bt(e.apply(Fs(this),t))}}function Xp(e){return typeof e=="function"?Yp(e):(e instanceof IDBTransaction&&qp(e),Wp(e,Kp())?new Proxy(e,ai):e)}function Bt(e){if(e instanceof IDBRequest)return zp(e);if(Us.has(e))return Us.get(e);const t=Xp(e);return t!==e&&(Us.set(e,t),xi.set(t,e)),t}const Fs=e=>xi.get(e);function Qp(e,t,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(e,t),a=Bt(o);return r&&o.addEventListener("upgradeneeded",c=>{r(Bt(o.result),c.oldVersion,c.newVersion,Bt(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}const Zp=["get","getKey","getAll","getAllKeys","count"],eg=["put","add","delete","clear"],Bs=new Map;function oa(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(Bs.get(t))return Bs.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,s=eg.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||Zp.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let l=c.store;return r&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),s&&c.done]))[0]};return Bs.set(t,i),i}Jp(e=>({...e,get:(t,n,r)=>oa(t,n)||e.get(t,n,r),has:(t,n)=>!!oa(t,n)||e.has(t,n)}));/**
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
 */class tg{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(ng(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function ng(e){const t=e.getComponent();return(t==null?void 0:t.type)==="VERSION"}const ci="@firebase/app",aa="0.10.13";/**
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
 */const St=new wl("@firebase/app"),rg="@firebase/app-compat",sg="@firebase/analytics-compat",ig="@firebase/analytics",og="@firebase/app-check-compat",ag="@firebase/app-check",cg="@firebase/auth",lg="@firebase/auth-compat",ug="@firebase/database",fg="@firebase/data-connect",dg="@firebase/database-compat",hg="@firebase/functions",pg="@firebase/functions-compat",gg="@firebase/installations",mg="@firebase/installations-compat",_g="@firebase/messaging",vg="@firebase/messaging-compat",yg="@firebase/performance",bg="@firebase/performance-compat",Eg="@firebase/remote-config",Ig="@firebase/remote-config-compat",wg="@firebase/storage",Sg="@firebase/storage-compat",Tg="@firebase/firestore",Ag="@firebase/vertexai-preview",Cg="@firebase/firestore-compat",Rg="firebase",Pg="10.14.1";/**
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
 */const li="[DEFAULT]",Og={[ci]:"fire-core",[rg]:"fire-core-compat",[ig]:"fire-analytics",[sg]:"fire-analytics-compat",[ag]:"fire-app-check",[og]:"fire-app-check-compat",[cg]:"fire-auth",[lg]:"fire-auth-compat",[ug]:"fire-rtdb",[fg]:"fire-data-connect",[dg]:"fire-rtdb-compat",[hg]:"fire-fn",[pg]:"fire-fn-compat",[gg]:"fire-iid",[mg]:"fire-iid-compat",[_g]:"fire-fcm",[vg]:"fire-fcm-compat",[yg]:"fire-perf",[bg]:"fire-perf-compat",[Eg]:"fire-rc",[Ig]:"fire-rc-compat",[wg]:"fire-gcs",[Sg]:"fire-gcs-compat",[Tg]:"fire-fst",[Cg]:"fire-fst-compat",[Ag]:"fire-vertex","fire-js":"fire-js",[Rg]:"fire-js-all"};/**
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
 */const Kr=new Map,Ng=new Map,ui=new Map;function ca(e,t){try{e.container.addComponent(t)}catch(n){St.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function rr(e){const t=e.name;if(ui.has(t))return St.debug(`There were multiple attempts to register component ${t}.`),!1;ui.set(t,e);for(const n of Kr.values())ca(n,e);for(const n of Ng.values())ca(n,e);return!0}function Al(e,t){const n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function $e(e){return e.settings!==void 0}/**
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
 */const Dg={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vt=new dr("app","Firebase",Dg);/**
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
 */class kg{constructor(t,n,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Cn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw Vt.create("app-deleted",{appName:this._name})}}/**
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
 */const pr=Pg;function Cl(e,t={}){let n=e;typeof t!="object"&&(t={name:t});const r=Object.assign({name:li,automaticDataCollectionEnabled:!1},t),s=r.name;if(typeof s!="string"||!s)throw Vt.create("bad-app-name",{appName:String(s)});if(n||(n=El()),!n)throw Vt.create("no-options");const i=Kr.get(s);if(i){if(Wr(n,i.options)&&Wr(r,i.config))return i;throw Vt.create("duplicate-app",{appName:s})}const o=new Bp(s);for(const c of ui.values())o.addComponent(c);const a=new kg(n,r,o);return Kr.set(s,a),a}function Lg(e=li){const t=Kr.get(e);if(!t&&e===li&&El())return Cl();if(!t)throw Vt.create("no-app",{appName:e});return t}function bn(e,t,n){var r;let s=(r=Og[e])!==null&&r!==void 0?r:e;n&&(s+=`-${n}`);const i=s.match(/\s|\//),o=t.match(/\s|\//);if(i||o){const a=[`Unable to register library "${s}" with version "${t}":`];i&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${t}" contains illegal characters (whitespace or "/")`),St.warn(a.join(" "));return}rr(new Cn(`${s}-version`,()=>({library:s,version:t}),"VERSION"))}/**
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
 */const xg="firebase-heartbeat-database",Mg=1,sr="firebase-heartbeat-store";let Vs=null;function Rl(){return Vs||(Vs=Qp(xg,Mg,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(sr)}catch(n){console.warn(n)}}}}).catch(e=>{throw Vt.create("idb-open",{originalErrorMessage:e.message})})),Vs}async function Ug(e){try{const n=(await Rl()).transaction(sr),r=await n.objectStore(sr).get(Pl(e));return await n.done,r}catch(t){if(t instanceof $t)St.warn(t.message);else{const n=Vt.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});St.warn(n.message)}}}async function la(e,t){try{const r=(await Rl()).transaction(sr,"readwrite");await r.objectStore(sr).put(t,Pl(e)),await r.done}catch(n){if(n instanceof $t)St.warn(n.message);else{const r=Vt.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});St.warn(r.message)}}}function Pl(e){return`${e.name}!${e.options.appId}`}/**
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
 */const Fg=1024,Bg=720*60*60*1e3;class Vg{constructor(t){this.container=t,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new jg(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=ua();return((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const a=new Date(o.date).valueOf();return Date.now()-a<=Bg}),this._storage.overwrite(this._heartbeatsCache))}catch(r){St.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=ua(),{heartbeatsToSend:r,unsentEntries:s}=Hg(this._heartbeatsCache.heartbeats),i=yl(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return St.warn(n),""}}}function ua(){return new Date().toISOString().substring(0,10)}function Hg(e,t=Fg){const n=[];let r=e.slice();for(const s of e){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),fa(n)>t){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),fa(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class jg{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Cp()?Rp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Ug(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return la(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return la(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...t.heartbeats]})}else return}}function fa(e){return yl(JSON.stringify({version:2,heartbeats:e})).length}/**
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
 */function $g(e){rr(new Cn("platform-logger",t=>new tg(t),"PRIVATE")),rr(new Cn("heartbeat",t=>new Vg(t),"PRIVATE")),bn(ci,aa,e),bn(ci,aa,"esm2017"),bn("fire-js","")}$g("");var Wg="firebase",Kg="10.14.1";/**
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
 */bn(Wg,Kg,"app");function Mi(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(e);s<r.length;s++)t.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(e,r[s])&&(n[r[s]]=e[r[s]]);return n}function Ol(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Gg=Ol,Nl=new dr("auth","Firebase",Ol());/**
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
 */const Gr=new wl("@firebase/auth");function zg(e,...t){Gr.logLevel<=ae.WARN&&Gr.warn(`Auth (${pr}): ${e}`,...t)}function Rr(e,...t){Gr.logLevel<=ae.ERROR&&Gr.error(`Auth (${pr}): ${e}`,...t)}/**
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
 */function He(e,...t){throw Fi(e,...t)}function Ke(e,...t){return Fi(e,...t)}function Ui(e,t,n){const r=Object.assign(Object.assign({},Gg()),{[t]:n});return new dr("auth","Firebase",r).create(t,{appName:e.name})}function bt(e){return Ui(e,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function qg(e,t,n){const r=n;if(!(t instanceof r))throw r.name!==t.constructor.name&&He(e,"argument-error"),Ui(e,"argument-error",`Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Fi(e,...t){if(typeof e!="string"){const n=t[0],r=[...t.slice(1)];return r[0]&&(r[0].appName=e.name),e._errorFactory.create(n,...r)}return Nl.create(e,...t)}function j(e,t,...n){if(!e)throw Fi(t,...n)}function mt(e){const t="INTERNAL ASSERTION FAILED: "+e;throw Rr(t),new Error(t)}function Tt(e,t){e||mt(t)}/**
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
 */function fi(){var e;return typeof self<"u"&&((e=self.location)===null||e===void 0?void 0:e.href)||""}function Jg(){return da()==="http:"||da()==="https:"}function da(){var e;return typeof self<"u"&&((e=self.location)===null||e===void 0?void 0:e.protocol)||null}/**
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
 */function Yg(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Jg()||Sp()||"connection"in navigator)?navigator.onLine:!0}function Xg(){if(typeof navigator>"u")return null;const e=navigator;return e.languages&&e.languages[0]||e.language||null}/**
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
 */class gr{constructor(t,n){this.shortDelay=t,this.longDelay=n,Tt(n>t,"Short delay should be less than long delay!"),this.isMobile=Ip()||Tp()}get(){return Yg()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Bi(e,t){Tt(e.emulator,"Emulator should always be set here");const{url:n}=e.emulator;return t?`${n}${t.startsWith("/")?t.slice(1):t}`:n}/**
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
 */class Dl{static initialize(t,n,r){this.fetchImpl=t,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;mt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;mt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;mt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Qg={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Zg=new gr(3e4,6e4);function Wt(e,t){return e.tenantId&&!t.tenantId?Object.assign(Object.assign({},t),{tenantId:e.tenantId}):t}async function Kt(e,t,n,r,s={}){return kl(e,s,async()=>{let i={},o={};r&&(t==="GET"?o=r:i={body:JSON.stringify(r)});const a=hr(Object.assign({key:e.config.apiKey},o)).slice(1),c=await e._getAdditionalHeaders();c["Content-Type"]="application/json",e.languageCode&&(c["X-Firebase-Locale"]=e.languageCode);const l=Object.assign({method:t,headers:c},i);return wp()||(l.referrerPolicy="no-referrer"),Dl.fetch()(Ll(e,e.config.apiHost,n,a),l)})}async function kl(e,t,n){e._canInitEmulator=!1;const r=Object.assign(Object.assign({},Qg),t);try{const s=new tm(e),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Ir(e,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ir(e,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Ir(e,"email-already-in-use",o);if(c==="USER_DISABLED")throw Ir(e,"user-disabled",o);const u=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw Ui(e,u,l);He(e,u)}}catch(s){if(s instanceof $t)throw s;He(e,"network-request-failed",{message:String(s)})}}async function mr(e,t,n,r,s={}){const i=await Kt(e,t,n,r,s);return"mfaPendingCredential"in i&&He(e,"multi-factor-auth-required",{_serverResponse:i}),i}function Ll(e,t,n,r){const s=`${t}${n}?${r}`;return e.config.emulator?Bi(e.config,s):`${e.config.apiScheme}://${s}`}function em(e){switch(e){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class tm{constructor(t){this.auth=t,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(Ke(this.auth,"network-request-failed")),Zg.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Ir(e,t,n){const r={appName:e.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=Ke(e,t,r);return s.customData._tokenResponse=n,s}function ha(e){return e!==void 0&&e.enterprise!==void 0}class nm{constructor(t){if(this.siteKey="",this.recaptchaEnforcementState=[],t.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=t.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=t.recaptchaEnforcementState}getProviderEnforcementState(t){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===t)return em(n.enforcementState);return null}isProviderEnabled(t){return this.getProviderEnforcementState(t)==="ENFORCE"||this.getProviderEnforcementState(t)==="AUDIT"}}async function rm(e,t){return Kt(e,"GET","/v2/recaptchaConfig",Wt(e,t))}/**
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
 */async function sm(e,t){return Kt(e,"POST","/v1/accounts:delete",t)}async function xl(e,t){return Kt(e,"POST","/v1/accounts:lookup",t)}/**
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
 */function qn(e){if(e)try{const t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}async function im(e,t=!1){const n=Ct(e),r=await n.getIdToken(t),s=Vi(r);j(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:qn(Hs(s.auth_time)),issuedAtTime:qn(Hs(s.iat)),expirationTime:qn(Hs(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Hs(e){return Number(e)*1e3}function Vi(e){const[t,n,r]=e.split(".");if(t===void 0||n===void 0||r===void 0)return Rr("JWT malformed, contained fewer than 3 sections"),null;try{const s=bl(n);return s?JSON.parse(s):(Rr("Failed to decode base64 JWT payload"),null)}catch(s){return Rr("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function pa(e){const t=Vi(e);return j(t,"internal-error"),j(typeof t.exp<"u","internal-error"),j(typeof t.iat<"u","internal-error"),Number(t.exp)-Number(t.iat)}/**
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
 */async function ir(e,t,n=!1){if(n)return t;try{return await t}catch(r){throw r instanceof $t&&om(r)&&e.auth.currentUser===e&&await e.auth.signOut(),r}}function om({code:e}){return e==="auth/user-disabled"||e==="auth/user-token-expired"}/**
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
 */class am{constructor(t){this.user=t,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(t){var n;if(t){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(t=!1){if(!this.isRunning)return;const n=this.getInterval(t);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(t){(t==null?void 0:t.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class di{constructor(t,n){this.createdAt=t,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=qn(this.lastLoginAt),this.creationTime=qn(this.createdAt)}_copy(t){this.createdAt=t.createdAt,this.lastLoginAt=t.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function zr(e){var t;const n=e.auth,r=await e.getIdToken(),s=await ir(e,xl(n,{idToken:r}));j(s==null?void 0:s.users.length,n,"internal-error");const i=s.users[0];e._notifyReloadListener(i);const o=!((t=i.providerUserInfo)===null||t===void 0)&&t.length?Ml(i.providerUserInfo):[],a=lm(e.providerData,o),c=e.isAnonymous,l=!(e.email&&i.passwordHash)&&!(a!=null&&a.length),u=c?l:!1,f={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new di(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(e,f)}async function cm(e){const t=Ct(e);await zr(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function lm(e,t){return[...e.filter(r=>!t.some(s=>s.providerId===r.providerId)),...t]}function Ml(e){return e.map(t=>{var{providerId:n}=t,r=Mi(t,["providerId"]);return{providerId:n,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function um(e,t){const n=await kl(e,{},async()=>{const r=hr({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:s,apiKey:i}=e.config,o=Ll(e,s,"/v1/token",`key=${i}`),a=await e._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",Dl.fetch()(o,{method:"POST",headers:a,body:r})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function fm(e,t){return Kt(e,"POST","/v2/accounts:revokeToken",Wt(e,t))}/**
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
 */class En{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(t){j(t.idToken,"internal-error"),j(typeof t.idToken<"u","internal-error"),j(typeof t.refreshToken<"u","internal-error");const n="expiresIn"in t&&typeof t.expiresIn<"u"?Number(t.expiresIn):pa(t.idToken);this.updateTokensAndExpiration(t.idToken,t.refreshToken,n)}updateFromIdToken(t){j(t.length!==0,"internal-error");const n=pa(t);this.updateTokensAndExpiration(t,null,n)}async getToken(t,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(j(this.refreshToken,t,"user-token-expired"),this.refreshToken?(await this.refresh(t,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(t,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await um(t,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(t,n,r){this.refreshToken=n||null,this.accessToken=t||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(t,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new En;return r&&(j(typeof r=="string","internal-error",{appName:t}),o.refreshToken=r),s&&(j(typeof s=="string","internal-error",{appName:t}),o.accessToken=s),i&&(j(typeof i=="number","internal-error",{appName:t}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(t){this.accessToken=t.accessToken,this.refreshToken=t.refreshToken,this.expirationTime=t.expirationTime}_clone(){return Object.assign(new En,this.toJSON())}_performRefresh(){return mt("not implemented")}}/**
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
 */function Nt(e,t){j(typeof e=="string"||typeof e>"u","internal-error",{appName:t})}class _t{constructor(t){var{uid:n,auth:r,stsTokenManager:s}=t,i=Mi(t,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new am(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new di(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(t){const n=await ir(this,this.stsTokenManager.getToken(this.auth,t));return j(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(t){return im(this,t)}reload(){return cm(this)}_assign(t){this!==t&&(j(this.uid===t.uid,this.auth,"internal-error"),this.displayName=t.displayName,this.photoURL=t.photoURL,this.email=t.email,this.emailVerified=t.emailVerified,this.phoneNumber=t.phoneNumber,this.isAnonymous=t.isAnonymous,this.tenantId=t.tenantId,this.providerData=t.providerData.map(n=>Object.assign({},n)),this.metadata._copy(t.metadata),this.stsTokenManager._assign(t.stsTokenManager))}_clone(t){const n=new _t(Object.assign(Object.assign({},this),{auth:t,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(t){j(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=t,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(t){this.reloadListener?this.reloadListener(t):this.reloadUserInfo=t}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(t,n=!1){let r=!1;t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),r=!0),n&&await zr(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if($e(this.auth.app))return Promise.reject(bt(this.auth));const t=await this.getIdToken();return await ir(this,sm(this.auth,{idToken:t})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(t=>Object.assign({},t)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(t,n){var r,s,i,o,a,c,l,u;const f=(r=n.displayName)!==null&&r!==void 0?r:void 0,p=(s=n.email)!==null&&s!==void 0?s:void 0,m=(i=n.phoneNumber)!==null&&i!==void 0?i:void 0,I=(o=n.photoURL)!==null&&o!==void 0?o:void 0,w=(a=n.tenantId)!==null&&a!==void 0?a:void 0,M=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,x=(l=n.createdAt)!==null&&l!==void 0?l:void 0,A=(u=n.lastLoginAt)!==null&&u!==void 0?u:void 0,{uid:k,emailVerified:D,isAnonymous:H,providerData:Z,stsTokenManager:q}=n;j(k&&q,t,"internal-error");const K=En.fromJSON(this.name,q);j(typeof k=="string",t,"internal-error"),Nt(f,t.name),Nt(p,t.name),j(typeof D=="boolean",t,"internal-error"),j(typeof H=="boolean",t,"internal-error"),Nt(m,t.name),Nt(I,t.name),Nt(w,t.name),Nt(M,t.name),Nt(x,t.name),Nt(A,t.name);const C=new _t({uid:k,auth:t,email:p,emailVerified:D,displayName:f,isAnonymous:H,photoURL:I,phoneNumber:m,tenantId:w,stsTokenManager:K,createdAt:x,lastLoginAt:A});return Z&&Array.isArray(Z)&&(C.providerData=Z.map($=>Object.assign({},$))),M&&(C._redirectEventId=M),C}static async _fromIdTokenResponse(t,n,r=!1){const s=new En;s.updateFromServerResponse(n);const i=new _t({uid:n.localId,auth:t,stsTokenManager:s,isAnonymous:r});return await zr(i),i}static async _fromGetAccountInfoResponse(t,n,r){const s=n.users[0];j(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Ml(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new En;a.updateFromIdToken(r);const c=new _t({uid:s.localId,auth:t,stsTokenManager:a,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new di(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,l),c}}/**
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
 */const ga=new Map;function vt(e){Tt(e instanceof Function,"Expected a class definition");let t=ga.get(e);return t?(Tt(t instanceof e,"Instance stored in cache mismatched with class"),t):(t=new e,ga.set(e,t),t)}/**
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
 */class Ul{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(t,n){this.storage[t]=n}async _get(t){const n=this.storage[t];return n===void 0?null:n}async _remove(t){delete this.storage[t]}_addListener(t,n){}_removeListener(t,n){}}Ul.type="NONE";const ma=Ul;/**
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
 */function Pr(e,t,n){return`firebase:${e}:${t}:${n}`}class In{constructor(t,n,r){this.persistence=t,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Pr(this.userKey,s.apiKey,i),this.fullPersistenceKey=Pr("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(t){return this.persistence._set(this.fullUserKey,t.toJSON())}async getCurrentUser(){const t=await this.persistence._get(this.fullUserKey);return t?_t._fromJSON(this.auth,t):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(t){if(this.persistence===t)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=t,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(t,n,r="authUser"){if(!n.length)return new In(vt(ma),t,r);const s=(await Promise.all(n.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l);let i=s[0]||vt(ma);const o=Pr(r,t.config.apiKey,t.name);let a=null;for(const l of n)try{const u=await l._get(o);if(u){const f=_t._fromJSON(t,u);l!==i&&(a=f),i=l;break}}catch{}const c=s.filter(l=>l._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new In(i,t,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async l=>{if(l!==i)try{await l._remove(o)}catch{}})),new In(i,t,r))}}/**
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
 */function _a(e){const t=e.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(Hl(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(Fl(t))return"Firefox";if(t.includes("silk/"))return"Silk";if($l(t))return"Blackberry";if(Wl(t))return"Webos";if(Bl(t))return"Safari";if((t.includes("chrome/")||Vl(t))&&!t.includes("edge/"))return"Chrome";if(jl(t))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=e.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Fl(e=Pe()){return/firefox\//i.test(e)}function Bl(e=Pe()){const t=e.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function Vl(e=Pe()){return/crios\//i.test(e)}function Hl(e=Pe()){return/iemobile/i.test(e)}function jl(e=Pe()){return/android/i.test(e)}function $l(e=Pe()){return/blackberry/i.test(e)}function Wl(e=Pe()){return/webos/i.test(e)}function Hi(e=Pe()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function dm(e=Pe()){var t;return Hi(e)&&!!(!((t=window.navigator)===null||t===void 0)&&t.standalone)}function hm(){return Ap()&&document.documentMode===10}function Kl(e=Pe()){return Hi(e)||jl(e)||Wl(e)||$l(e)||/windows phone/i.test(e)||Hl(e)}/**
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
 */function Gl(e,t=[]){let n;switch(e){case"Browser":n=_a(Pe());break;case"Worker":n=`${_a(Pe())}-${e}`;break;default:n=e}const r=t.length?t.join(","):"FirebaseCore-web";return`${n}/JsCore/${pr}/${r}`}/**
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
 */class pm{constructor(t){this.auth=t,this.queue=[]}pushCallback(t,n){const r=i=>new Promise((o,a)=>{try{const c=t(i);o(c)}catch(c){a(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(t){if(this.auth.currentUser===t)return;const n=[];try{for(const r of this.queue)await r(t),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function gm(e,t={}){return Kt(e,"GET","/v2/passwordPolicy",Wt(e,t))}/**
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
 */const mm=6;class _m{constructor(t){var n,r,s,i;const o=t.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:mm,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=t.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=t.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=t.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=t.schemaVersion}validatePassword(t){var n,r,s,i,o,a;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(t,c),this.validatePasswordCharacterOptions(t,c),c.isValid&&(c.isValid=(n=c.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),c.isValid&&(c.isValid=(r=c.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(s=c.containsLowercaseLetter)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(i=c.containsUppercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(o=c.containsNumericCharacter)!==null&&o!==void 0?o:!0),c.isValid&&(c.isValid=(a=c.containsNonAlphanumericCharacter)!==null&&a!==void 0?a:!0),c}validatePasswordLengthOptions(t,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=t.length>=r),s&&(n.meetsMaxPasswordLength=t.length<=s)}validatePasswordCharacterOptions(t,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<t.length;s++)r=t.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(t,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(t.containsLowercaseLetter||(t.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(t.containsUppercaseLetter||(t.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(t.containsNumericCharacter||(t.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(t.containsNonAlphanumericCharacter||(t.containsNonAlphanumericCharacter=i))}}/**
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
 */class vm{constructor(t,n,r,s){this.app=t,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new va(this),this.idTokenSubscription=new va(this),this.beforeStateQueue=new pm(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Nl,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=t.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(t,n){return n&&(this._popupRedirectResolver=vt(n)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await In.create(this,t),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){this._currentUser._assign(t),await this.currentUser.getIdToken();return}await this._updateCurrentUser(t,!0)}}async initializeCurrentUserFromIdToken(t){try{const n=await xl(this,{idToken:t}),r=await _t._fromGetAccountInfoResponse(this,n,t);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(t){var n;if($e(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(t&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=s==null?void 0:s._redirectEventId,c=await this.tryRedirectSignIn(t);(!o||o===a)&&(c!=null&&c.user)&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return j(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(t){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,t,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(t){try{await zr(t)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(t)}useDeviceLanguage(){this.languageCode=Xg()}async _delete(){this._deleted=!0}async updateCurrentUser(t){if($e(this.app))return Promise.reject(bt(this));const n=t?Ct(t):null;return n&&j(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(t,n=!1){if(!this._deleted)return t&&j(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(t),this.queue(async()=>{await this.directlySetCurrentUser(t),this.notifyAuthListeners()})}async signOut(){return $e(this.app)?Promise.reject(bt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(t){return $e(this.app)?Promise.reject(bt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(vt(t))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(t){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(t)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const t=await gm(this),n=new _m(t);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(t){this._errorFactory=new dr("auth","Firebase",t())}onAuthStateChanged(t,n,r){return this.registerStateListener(this.authStateSubscription,t,n,r)}beforeAuthStateChanged(t,n){return this.beforeStateQueue.pushCallback(t,n)}onIdTokenChanged(t,n,r){return this.registerStateListener(this.idTokenSubscription,t,n,r)}authStateReady(){return new Promise((t,n)=>{if(this.currentUser)t();else{const r=this.onAuthStateChanged(()=>{r(),t()},n)}})}async revokeAccessToken(t){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:t,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await fm(this,r)}}toJSON(){var t;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(t=this._currentUser)===null||t===void 0?void 0:t.toJSON()}}async _setRedirectUser(t,n){const r=await this.getOrInitRedirectPersistenceManager(n);return t===null?r.removeCurrentUser():r.setCurrentUser(t)}async getOrInitRedirectPersistenceManager(t){if(!this.redirectPersistenceManager){const n=t&&vt(t)||this._popupRedirectResolver;j(n,this,"argument-error"),this.redirectPersistenceManager=await In.create(this,[vt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(t){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===t?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===t?this.redirectUser:null}async _persistUserIfCurrent(t){if(t===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(t))}_notifyListenersIfCurrent(t){t===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(n=(t=this.currentUser)===null||t===void 0?void 0:t.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(t,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(j(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=t.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=t.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(t){this.currentUser&&this.currentUser!==t&&this._currentUser._stopProactiveRefresh(),t&&this.isProactiveRefreshEnabled&&t._startProactiveRefresh(),this.currentUser=t,t?await this.assertedPersistence.setCurrentUser(t):await this.assertedPersistence.removeCurrentUser()}queue(t){return this.operations=this.operations.then(t,t),this.operations}get assertedPersistence(){return j(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(t){!t||this.frameworks.includes(t)||(this.frameworks.push(t),this.frameworks.sort(),this.clientVersion=Gl(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var t;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const r=await((t=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||t===void 0?void 0:t.getHeartbeatsHeader());r&&(n["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(n["X-Firebase-AppCheck"]=s),n}async _getAppCheckToken(){var t;const n=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||t===void 0?void 0:t.getToken());return n!=null&&n.error&&zg(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Gt(e){return Ct(e)}class va{constructor(t){this.auth=t,this.observer=null,this.addObserver=kp(n=>this.observer=n)}get next(){return j(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let _s={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function ym(e){_s=e}function zl(e){return _s.loadJS(e)}function bm(){return _s.recaptchaEnterpriseScript}function Em(){return _s.gapiScript}function Im(e){return`__${e}${Math.floor(Math.random()*1e6)}`}const wm="recaptcha-enterprise",Sm="NO_RECAPTCHA";class Tm{constructor(t){this.type=wm,this.auth=Gt(t)}async verify(t="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{rm(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const l=new nm(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;ha(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:t}).then(l=>{o(l)}).catch(()=>{o(Sm)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&ha(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=bm();c.length!==0&&(c+=a),zl(c).then(()=>{s(a,i,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}}async function ya(e,t,n,r=!1){const s=new Tm(e);let i;try{i=await s.verify(n)}catch{i=await s.verify(n,!0)}const o=Object.assign({},t);return r?Object.assign(o,{captchaResp:i}):Object.assign(o,{captchaResponse:i}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function hi(e,t,n,r){var s;if(!((s=e._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await ya(e,t,n,n==="getOobCode");return r(e,i)}else return r(e,t).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await ya(e,t,n,n==="getOobCode");return r(e,o)}else return Promise.reject(i)})}/**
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
 */function Am(e,t){const n=Al(e,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(Wr(i,t??{}))return s;He(s,"already-initialized")}return n.initialize({options:t})}function Cm(e,t){const n=(t==null?void 0:t.persistence)||[],r=(Array.isArray(n)?n:[n]).map(vt);t!=null&&t.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(r,t==null?void 0:t.popupRedirectResolver)}function Rm(e,t,n){const r=Gt(e);j(r._canInitEmulator,r,"emulator-config-failed"),j(/^https?:\/\//.test(t),r,"invalid-emulator-scheme");const s=!1,i=ql(t),{host:o,port:a}=Pm(t),c=a===null?"":`:${a}`;r.config.emulator={url:`${i}//${o}${c}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),Om()}function ql(e){const t=e.indexOf(":");return t<0?"":e.substr(0,t+1)}function Pm(e){const t=ql(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:ba(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:ba(o)}}}function ba(e){if(!e)return null;const t=Number(e);return isNaN(t)?null:t}function Om(){function e(){const t=document.createElement("p"),n=t.style;t.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",t.classList.add("firebase-emulator-warning"),document.body.appendChild(t)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",e):e())}/**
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
 */class ji{constructor(t,n){this.providerId=t,this.signInMethod=n}toJSON(){return mt("not implemented")}_getIdTokenResponse(t){return mt("not implemented")}_linkToIdToken(t,n){return mt("not implemented")}_getReauthenticationResolver(t){return mt("not implemented")}}async function Nm(e,t){return Kt(e,"POST","/v1/accounts:signUp",t)}/**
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
 */async function Dm(e,t){return mr(e,"POST","/v1/accounts:signInWithPassword",Wt(e,t))}/**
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
 */async function km(e,t){return mr(e,"POST","/v1/accounts:signInWithEmailLink",Wt(e,t))}async function Lm(e,t){return mr(e,"POST","/v1/accounts:signInWithEmailLink",Wt(e,t))}/**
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
 */class or extends ji{constructor(t,n,r,s=null){super("password",r),this._email=t,this._password=n,this._tenantId=s}static _fromEmailAndPassword(t,n){return new or(t,n,"password")}static _fromEmailAndCode(t,n,r=null){return new or(t,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(t){const n=typeof t=="string"?JSON.parse(t):t;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(t){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return hi(t,n,"signInWithPassword",Dm);case"emailLink":return km(t,{email:this._email,oobCode:this._password});default:He(t,"internal-error")}}async _linkToIdToken(t,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return hi(t,r,"signUpPassword",Nm);case"emailLink":return Lm(t,{idToken:n,email:this._email,oobCode:this._password});default:He(t,"internal-error")}}_getReauthenticationResolver(t){return this._getIdTokenResponse(t)}}/**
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
 */async function wn(e,t){return mr(e,"POST","/v1/accounts:signInWithIdp",Wt(e,t))}/**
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
 */const xm="http://localhost";class cn extends ji{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(t){const n=new cn(t.providerId,t.signInMethod);return t.idToken||t.accessToken?(t.idToken&&(n.idToken=t.idToken),t.accessToken&&(n.accessToken=t.accessToken),t.nonce&&!t.pendingToken&&(n.nonce=t.nonce),t.pendingToken&&(n.pendingToken=t.pendingToken)):t.oauthToken&&t.oauthTokenSecret?(n.accessToken=t.oauthToken,n.secret=t.oauthTokenSecret):He("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(t){const n=typeof t=="string"?JSON.parse(t):t,{providerId:r,signInMethod:s}=n,i=Mi(n,["providerId","signInMethod"]);if(!r||!s)return null;const o=new cn(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(t){const n=this.buildRequest();return wn(t,n)}_linkToIdToken(t,n){const r=this.buildRequest();return r.idToken=n,wn(t,r)}_getReauthenticationResolver(t){const n=this.buildRequest();return n.autoCreate=!1,wn(t,n)}buildRequest(){const t={requestUri:xm,returnSecureToken:!0};if(this.pendingToken)t.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),t.postBody=hr(n)}return t}}/**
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
 */function Mm(e){switch(e){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Um(e){const t=Mn(Un(e)).link,n=t?Mn(Un(t)).deep_link_id:null,r=Mn(Un(e)).deep_link_id;return(r?Mn(Un(r)).link:null)||r||n||t||e}class $i{constructor(t){var n,r,s,i,o,a;const c=Mn(Un(t)),l=(n=c.apiKey)!==null&&n!==void 0?n:null,u=(r=c.oobCode)!==null&&r!==void 0?r:null,f=Mm((s=c.mode)!==null&&s!==void 0?s:null);j(l&&u&&f,"argument-error"),this.apiKey=l,this.operation=f,this.code=u,this.continueUrl=(i=c.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=c.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(a=c.tenantId)!==null&&a!==void 0?a:null}static parseLink(t){const n=Um(t);try{return new $i(n)}catch{return null}}}/**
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
 */class Rn{constructor(){this.providerId=Rn.PROVIDER_ID}static credential(t,n){return or._fromEmailAndPassword(t,n)}static credentialWithLink(t,n){const r=$i.parseLink(n);return j(r,"argument-error"),or._fromEmailAndCode(t,r.code,r.tenantId)}}Rn.PROVIDER_ID="password";Rn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Rn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class Wi{constructor(t){this.providerId=t,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(t){this.defaultLanguageCode=t}setCustomParameters(t){return this.customParameters=t,this}getCustomParameters(){return this.customParameters}}/**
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
 */class _r extends Wi{constructor(){super(...arguments),this.scopes=[]}addScope(t){return this.scopes.includes(t)||this.scopes.push(t),this}getScopes(){return[...this.scopes]}}/**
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
 */class xt extends _r{constructor(){super("facebook.com")}static credential(t){return cn._fromParams({providerId:xt.PROVIDER_ID,signInMethod:xt.FACEBOOK_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return xt.credentialFromTaggedObject(t)}static credentialFromError(t){return xt.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return xt.credential(t.oauthAccessToken)}catch{return null}}}xt.FACEBOOK_SIGN_IN_METHOD="facebook.com";xt.PROVIDER_ID="facebook.com";/**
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
 */class Mt extends _r{constructor(){super("google.com"),this.addScope("profile")}static credential(t,n){return cn._fromParams({providerId:Mt.PROVIDER_ID,signInMethod:Mt.GOOGLE_SIGN_IN_METHOD,idToken:t,accessToken:n})}static credentialFromResult(t){return Mt.credentialFromTaggedObject(t)}static credentialFromError(t){return Mt.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;const{oauthIdToken:n,oauthAccessToken:r}=t;if(!n&&!r)return null;try{return Mt.credential(n,r)}catch{return null}}}Mt.GOOGLE_SIGN_IN_METHOD="google.com";Mt.PROVIDER_ID="google.com";/**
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
 */class Ut extends _r{constructor(){super("github.com")}static credential(t){return cn._fromParams({providerId:Ut.PROVIDER_ID,signInMethod:Ut.GITHUB_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return Ut.credentialFromTaggedObject(t)}static credentialFromError(t){return Ut.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return Ut.credential(t.oauthAccessToken)}catch{return null}}}Ut.GITHUB_SIGN_IN_METHOD="github.com";Ut.PROVIDER_ID="github.com";/**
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
 */class Ft extends _r{constructor(){super("twitter.com")}static credential(t,n){return cn._fromParams({providerId:Ft.PROVIDER_ID,signInMethod:Ft.TWITTER_SIGN_IN_METHOD,oauthToken:t,oauthTokenSecret:n})}static credentialFromResult(t){return Ft.credentialFromTaggedObject(t)}static credentialFromError(t){return Ft.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=t;if(!n||!r)return null;try{return Ft.credential(n,r)}catch{return null}}}Ft.TWITTER_SIGN_IN_METHOD="twitter.com";Ft.PROVIDER_ID="twitter.com";/**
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
 */async function Fm(e,t){return mr(e,"POST","/v1/accounts:signUp",Wt(e,t))}/**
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
 */class ln{constructor(t){this.user=t.user,this.providerId=t.providerId,this._tokenResponse=t._tokenResponse,this.operationType=t.operationType}static async _fromIdTokenResponse(t,n,r,s=!1){const i=await _t._fromIdTokenResponse(t,r,s),o=Ea(r);return new ln({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(t,n,r){await t._updateTokensIfNecessary(r,!0);const s=Ea(r);return new ln({user:t,providerId:s,_tokenResponse:r,operationType:n})}}function Ea(e){return e.providerId?e.providerId:"phoneNumber"in e?"phone":null}/**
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
 */class qr extends $t{constructor(t,n,r,s){var i;super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,qr.prototype),this.customData={appName:t.name,tenantId:(i=t.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(t,n,r,s){return new qr(t,n,r,s)}}function Jl(e,t,n,r){return(t==="reauthenticate"?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?qr._fromErrorAndOperation(e,i,t,r):i})}async function Bm(e,t,n=!1){const r=await ir(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return ln._forOperation(e,"link",r)}/**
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
 */async function Vm(e,t,n=!1){const{auth:r}=e;if($e(r.app))return Promise.reject(bt(r));const s="reauthenticate";try{const i=await ir(e,Jl(r,s,t,e),n);j(i.idToken,r,"internal-error");const o=Vi(i.idToken);j(o,r,"internal-error");const{sub:a}=o;return j(e.uid===a,r,"user-mismatch"),ln._forOperation(e,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&He(r,"user-mismatch"),i}}/**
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
 */async function Yl(e,t,n=!1){if($e(e.app))return Promise.reject(bt(e));const r="signIn",s=await Jl(e,r,t),i=await ln._fromIdTokenResponse(e,r,s);return n||await e._updateCurrentUser(i.user),i}async function Hm(e,t){return Yl(Gt(e),t)}/**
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
 */async function Xl(e){const t=Gt(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function bv(e,t,n){if($e(e.app))return Promise.reject(bt(e));const r=Gt(e),o=await hi(r,{returnSecureToken:!0,email:t,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Fm).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&Xl(e),c}),a=await ln._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function Ev(e,t,n){return $e(e.app)?Promise.reject(bt(e)):Hm(Ct(e),Rn.credential(t,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Xl(e),r})}function jm(e,t,n,r){return Ct(e).onIdTokenChanged(t,n,r)}function $m(e,t,n){return Ct(e).beforeAuthStateChanged(t,n)}function Wm(e,t,n,r){return Ct(e).onAuthStateChanged(t,n,r)}function Iv(e){return Ct(e).signOut()}const Jr="__sak";/**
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
 */class Ql{constructor(t,n){this.storageRetriever=t,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Jr,"1"),this.storage.removeItem(Jr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(t,n){return this.storage.setItem(t,JSON.stringify(n)),Promise.resolve()}_get(t){const n=this.storage.getItem(t);return Promise.resolve(n?JSON.parse(n):null)}_remove(t){return this.storage.removeItem(t),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const Km=1e3,Gm=10;class Zl extends Ql{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(t,n)=>this.onStorageEvent(t,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Kl(),this._shouldAllowMigration=!0}forAllChangedKeys(t){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&t(n,s,r)}}onStorageEvent(t,n=!1){if(!t.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=t.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);hm()&&i!==t.newValue&&t.newValue!==t.oldValue?setTimeout(s,Gm):s()}notifyListeners(t,n){this.localCache[t]=n;const r=this.listeners[t];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((t,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:t,oldValue:n,newValue:r}),!0)})},Km)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(t,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[t]||(this.listeners[t]=new Set,this.localCache[t]=this.storage.getItem(t)),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(t,n){await super._set(t,n),this.localCache[t]=JSON.stringify(n)}async _get(t){const n=await super._get(t);return this.localCache[t]=JSON.stringify(n),n}async _remove(t){await super._remove(t),delete this.localCache[t]}}Zl.type="LOCAL";const zm=Zl;/**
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
 */class eu extends Ql{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(t,n){}_removeListener(t,n){}}eu.type="SESSION";const tu=eu;/**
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
 */function qm(e){return Promise.all(e.map(async t=>{try{return{fulfilled:!0,value:await t}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class vs{constructor(t){this.eventTarget=t,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(t){const n=this.receivers.find(s=>s.isListeningto(t));if(n)return n;const r=new vs(t);return this.receivers.push(r),r}isListeningto(t){return this.eventTarget===t}async handleEvent(t){const n=t,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async l=>l(n.origin,i)),c=await qm(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(t,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[t]||(this.handlersMap[t]=new Set),this.handlersMap[t].add(n)}_unsubscribe(t,n){this.handlersMap[t]&&n&&this.handlersMap[t].delete(n),(!n||this.handlersMap[t].size===0)&&delete this.handlersMap[t],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}vs.receivers=[];/**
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
 */function Ki(e="",t=10){let n="";for(let r=0;r<t;r++)n+=Math.floor(Math.random()*10);return e+n}/**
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
 */class Jm{constructor(t){this.target=t,this.handlers=new Set}removeMessageHandler(t){t.messageChannel&&(t.messageChannel.port1.removeEventListener("message",t.onMessage),t.messageChannel.port1.close()),this.handlers.delete(t)}async _send(t,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const l=Ki("",20);s.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const p=f;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(p.data.response);break;default:clearTimeout(u),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:t,eventId:l,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function at(){return window}function Ym(e){at().location.href=e}/**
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
 */function nu(){return typeof at().WorkerGlobalScope<"u"&&typeof at().importScripts=="function"}async function Xm(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Qm(){var e;return((e=navigator==null?void 0:navigator.serviceWorker)===null||e===void 0?void 0:e.controller)||null}function Zm(){return nu()?self:null}/**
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
 */const ru="firebaseLocalStorageDb",e_=1,Yr="firebaseLocalStorage",su="fbase_key";class vr{constructor(t){this.request=t}toPromise(){return new Promise((t,n)=>{this.request.addEventListener("success",()=>{t(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function ys(e,t){return e.transaction([Yr],t?"readwrite":"readonly").objectStore(Yr)}function t_(){const e=indexedDB.deleteDatabase(ru);return new vr(e).toPromise()}function pi(){const e=indexedDB.open(ru,e_);return new Promise((t,n)=>{e.addEventListener("error",()=>{n(e.error)}),e.addEventListener("upgradeneeded",()=>{const r=e.result;try{r.createObjectStore(Yr,{keyPath:su})}catch(s){n(s)}}),e.addEventListener("success",async()=>{const r=e.result;r.objectStoreNames.contains(Yr)?t(r):(r.close(),await t_(),t(await pi()))})})}async function Ia(e,t,n){const r=ys(e,!0).put({[su]:t,value:n});return new vr(r).toPromise()}async function n_(e,t){const n=ys(e,!1).get(t),r=await new vr(n).toPromise();return r===void 0?null:r.value}function wa(e,t){const n=ys(e,!0).delete(t);return new vr(n).toPromise()}const r_=800,s_=3;class iu{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await pi(),this.db)}async _withRetries(t){let n=0;for(;;)try{const r=await this._openDb();return await t(r)}catch(r){if(n++>s_)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return nu()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=vs._getInstance(Zm()),this.receiver._subscribe("keyChanged",async(t,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(t,n)=>["keyChanged"])}async initializeSender(){var t,n;if(this.activeServiceWorker=await Xm(),!this.activeServiceWorker)return;this.sender=new Jm(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((t=r[0])===null||t===void 0)&&t.fulfilled&&!((n=r[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(t){if(!(!this.sender||!this.activeServiceWorker||Qm()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:t},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const t=await pi();return await Ia(t,Jr,"1"),await wa(t,Jr),!0}catch{}return!1}async _withPendingWrite(t){this.pendingWrites++;try{await t()}finally{this.pendingWrites--}}async _set(t,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Ia(r,t,n)),this.localCache[t]=n,this.notifyServiceWorker(t)))}async _get(t){const n=await this._withRetries(r=>n_(r,t));return this.localCache[t]=n,n}async _remove(t){return this._withPendingWrite(async()=>(await this._withRetries(n=>wa(n,t)),delete this.localCache[t],this.notifyServiceWorker(t)))}async _poll(){const t=await this._withRetries(s=>{const i=ys(s,!1).getAll();return new vr(i).toPromise()});if(!t)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(t.length!==0)for(const{fbase_key:s,value:i}of t)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(t,n){this.localCache[t]=n;const r=this.listeners[t];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),r_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(t,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[t]||(this.listeners[t]=new Set,this._get(t)),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&this.stopPolling()}}iu.type="LOCAL";const i_=iu;new gr(3e4,6e4);/**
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
 */function ou(e,t){return t?vt(t):(j(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}/**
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
 */class Gi extends ji{constructor(t){super("custom","custom"),this.params=t}_getIdTokenResponse(t){return wn(t,this._buildIdpRequest())}_linkToIdToken(t,n){return wn(t,this._buildIdpRequest(n))}_getReauthenticationResolver(t){return wn(t,this._buildIdpRequest())}_buildIdpRequest(t){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return t&&(n.idToken=t),n}}function o_(e){return Yl(e.auth,new Gi(e),e.bypassAuthState)}function a_(e){const{auth:t,user:n}=e;return j(n,t,"internal-error"),Vm(n,new Gi(e),e.bypassAuthState)}async function c_(e){const{auth:t,user:n}=e;return j(n,t,"internal-error"),Bm(n,new Gi(e),e.bypassAuthState)}/**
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
 */class au{constructor(t,n,r,s,i=!1){this.auth=t,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(t,n)=>{this.pendingPromise={resolve:t,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(t){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=t;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(l){this.reject(l)}}onError(t){this.reject(t)}getIdpTask(t){switch(t){case"signInViaPopup":case"signInViaRedirect":return o_;case"linkViaPopup":case"linkViaRedirect":return c_;case"reauthViaPopup":case"reauthViaRedirect":return a_;default:He(this.auth,"internal-error")}}resolve(t){Tt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(t),this.unregisterAndCleanUp()}reject(t){Tt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(t),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const l_=new gr(2e3,1e4);async function wv(e,t,n){if($e(e.app))return Promise.reject(Ke(e,"operation-not-supported-in-this-environment"));const r=Gt(e);qg(e,t,Wi);const s=ou(r,n);return new rn(r,"signInViaPopup",t,s).executeNotNull()}class rn extends au{constructor(t,n,r,s,i){super(t,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,rn.currentPopupAction&&rn.currentPopupAction.cancel(),rn.currentPopupAction=this}async executeNotNull(){const t=await this.execute();return j(t,this.auth,"internal-error"),t}async onExecution(){Tt(this.filter.length===1,"Popup operations only handle one event");const t=Ki();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],t),this.authWindow.associatedEvent=t,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Ke(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var t;return((t=this.authWindow)===null||t===void 0?void 0:t.associatedEvent)||null}cancel(){this.reject(Ke(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,rn.currentPopupAction=null}pollUserCancellation(){const t=()=>{var n,r;if(!((r=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ke(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(t,l_.get())};t()}}rn.currentPopupAction=null;/**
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
 */const u_="pendingRedirect",Or=new Map;class f_ extends au{constructor(t,n,r=!1){super(t,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let t=Or.get(this.auth._key());if(!t){try{const r=await d_(this.resolver,this.auth)?await super.execute():null;t=()=>Promise.resolve(r)}catch(n){t=()=>Promise.reject(n)}Or.set(this.auth._key(),t)}return this.bypassAuthState||Or.set(this.auth._key(),()=>Promise.resolve(null)),t()}async onAuthEvent(t){if(t.type==="signInViaRedirect")return super.onAuthEvent(t);if(t.type==="unknown"){this.resolve(null);return}if(t.eventId){const n=await this.auth._redirectUserForId(t.eventId);if(n)return this.user=n,super.onAuthEvent(t);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function d_(e,t){const n=g_(t),r=p_(e);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function h_(e,t){Or.set(e._key(),t)}function p_(e){return vt(e._redirectPersistence)}function g_(e){return Pr(u_,e.config.apiKey,e.name)}async function m_(e,t,n=!1){if($e(e.app))return Promise.reject(bt(e));const r=Gt(e),s=ou(r,t),o=await new f_(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,t)),o}/**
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
 */const __=600*1e3;class v_{constructor(t){this.auth=t,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(t){this.consumers.add(t),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,t)&&(this.sendToConsumer(this.queuedRedirectEvent,t),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(t){this.consumers.delete(t)}onEvent(t){if(this.hasEventBeenHandled(t))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(t,r)&&(n=!0,this.sendToConsumer(t,r),this.saveEventToCache(t))}),this.hasHandledPotentialRedirect||!y_(t)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=t,n=!0)),n}sendToConsumer(t,n){var r;if(t.error&&!cu(t)){const s=((r=t.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";n.onError(Ke(this.auth,s))}else n.onAuthEvent(t)}isEventForConsumer(t,n){const r=n.eventId===null||!!t.eventId&&t.eventId===n.eventId;return n.filter.includes(t.type)&&r}hasEventBeenHandled(t){return Date.now()-this.lastProcessedEventTime>=__&&this.cachedEventUids.clear(),this.cachedEventUids.has(Sa(t))}saveEventToCache(t){this.cachedEventUids.add(Sa(t)),this.lastProcessedEventTime=Date.now()}}function Sa(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(t=>t).join("-")}function cu({type:e,error:t}){return e==="unknown"&&(t==null?void 0:t.code)==="auth/no-auth-event"}function y_(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return cu(e);default:return!1}}/**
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
 */async function b_(e,t={}){return Kt(e,"GET","/v1/projects",t)}/**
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
 */const E_=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,I_=/^https?/;async function w_(e){if(e.config.emulator)return;const{authorizedDomains:t}=await b_(e);for(const n of t)try{if(S_(n))return}catch{}He(e,"unauthorized-domain")}function S_(e){const t=fi(),{protocol:n,hostname:r}=new URL(t);if(e.startsWith("chrome-extension://")){const o=new URL(e);return o.hostname===""&&r===""?n==="chrome-extension:"&&e.replace("chrome-extension://","")===t.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!I_.test(n))return!1;if(E_.test(e))return r===e;const s=e.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const T_=new gr(3e4,6e4);function Ta(){const e=at().___jsl;if(e!=null&&e.H){for(const t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let n=0;n<e.CP.length;n++)e.CP[n]=null}}function A_(e){return new Promise((t,n)=>{var r,s,i;function o(){Ta(),gapi.load("gapi.iframes",{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{Ta(),n(Ke(e,"network-request-failed"))},timeout:T_.get()})}if(!((s=(r=at().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)t(gapi.iframes.getContext());else if(!((i=at().gapi)===null||i===void 0)&&i.load)o();else{const a=Im("iframefcb");return at()[a]=()=>{gapi.load?o():n(Ke(e,"network-request-failed"))},zl(`${Em()}?onload=${a}`).catch(c=>n(c))}}).catch(t=>{throw Nr=null,t})}let Nr=null;function C_(e){return Nr=Nr||A_(e),Nr}/**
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
 */const R_=new gr(5e3,15e3),P_="__/auth/iframe",O_="emulator/auth/iframe",N_={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},D_=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function k_(e){const t=e.config;j(t.authDomain,e,"auth-domain-config-required");const n=t.emulator?Bi(t,O_):`https://${e.config.authDomain}/${P_}`,r={apiKey:t.apiKey,appName:e.name,v:pr},s=D_.get(e.config.apiHost);s&&(r.eid=s);const i=e._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${hr(r).slice(1)}`}async function L_(e){const t=await C_(e),n=at().gapi;return j(n,e,"internal-error"),t.open({where:document.body,url:k_(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:N_,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=Ke(e,"network-request-failed"),a=at().setTimeout(()=>{i(o)},R_.get());function c(){at().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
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
 */const x_={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},M_=500,U_=600,F_="_blank",B_="http://localhost";class Aa{constructor(t){this.window=t,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function V_(e,t,n,r=M_,s=U_){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c=Object.assign(Object.assign({},x_),{width:r.toString(),height:s.toString(),top:i,left:o}),l=Pe().toLowerCase();n&&(a=Vl(l)?F_:n),Fl(l)&&(t=t||B_,c.scrollbars="yes");const u=Object.entries(c).reduce((p,[m,I])=>`${p}${m}=${I},`,"");if(dm(l)&&a!=="_self")return H_(t||"",a),new Aa(null);const f=window.open(t||"",a,u);j(f,e,"popup-blocked");try{f.focus()}catch{}return new Aa(f)}function H_(e,t){const n=document.createElement("a");n.href=e,n.target=t;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const j_="__/auth/handler",$_="emulator/auth/handler",W_=encodeURIComponent("fac");async function Ca(e,t,n,r,s,i){j(e.config.authDomain,e,"auth-domain-config-required"),j(e.config.apiKey,e,"invalid-api-key");const o={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:r,v:pr,eventId:s};if(t instanceof Wi){t.setDefaultLanguage(e.languageCode),o.providerId=t.providerId||"",Dp(t.getCustomParameters())||(o.customParameters=JSON.stringify(t.getCustomParameters()));for(const[u,f]of Object.entries({}))o[u]=f}if(t instanceof _r){const u=t.getScopes().filter(f=>f!=="");u.length>0&&(o.scopes=u.join(","))}e.tenantId&&(o.tid=e.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const c=await e._getAppCheckToken(),l=c?`#${W_}=${encodeURIComponent(c)}`:"";return`${K_(e)}?${hr(a).slice(1)}${l}`}function K_({config:e}){return e.emulator?Bi(e,$_):`https://${e.authDomain}/${j_}`}/**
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
 */const js="webStorageSupport";class G_{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=tu,this._completeRedirectFn=m_,this._overrideRedirectResult=h_}async _openPopup(t,n,r,s){var i;Tt((i=this.eventManagers[t._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Ca(t,n,r,fi(),s);return V_(t,o,Ki())}async _openRedirect(t,n,r,s){await this._originValidation(t);const i=await Ca(t,n,r,fi(),s);return Ym(i),new Promise(()=>{})}_initialize(t){const n=t._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(Tt(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(t);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(t){const n=await L_(t),r=new v_(t);return n.register("authEvent",s=>(j(s==null?void 0:s.authEvent,t,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[t._key()]={manager:r},this.iframes[t._key()]=n,r}_isIframeWebStorageSupported(t,n){this.iframes[t._key()].send(js,{type:js},s=>{var i;const o=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[js];o!==void 0&&n(!!o),He(t,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(t){const n=t._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=w_(t)),this.originValidationPromises[n]}get _shouldInitProactively(){return Kl()||Bl()||Hi()}}const z_=G_;var Ra="@firebase/auth",Pa="1.7.9";/**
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
 */class q_{constructor(t){this.auth=t,this.internalListeners=new Map}getUid(){var t;return this.assertAuthConfigured(),((t=this.auth.currentUser)===null||t===void 0?void 0:t.uid)||null}async getToken(t){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(t)}:null}addAuthTokenListener(t){if(this.assertAuthConfigured(),this.internalListeners.has(t))return;const n=this.auth.onIdTokenChanged(r=>{t((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(t,n),this.updateProactiveRefresh()}removeAuthTokenListener(t){this.assertAuthConfigured();const n=this.internalListeners.get(t);n&&(this.internalListeners.delete(t),n(),this.updateProactiveRefresh())}assertAuthConfigured(){j(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function J_(e){switch(e){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Y_(e){rr(new Cn("auth",(t,{options:n})=>{const r=t.getProvider("app").getImmediate(),s=t.getProvider("heartbeat"),i=t.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;j(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:e,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Gl(e)},l=new vm(r,s,i,c);return Cm(l,n),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,n,r)=>{t.getProvider("auth-internal").initialize()})),rr(new Cn("auth-internal",t=>{const n=Gt(t.getProvider("auth").getImmediate());return(r=>new q_(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),bn(Ra,Pa,J_(e)),bn(Ra,Pa,"esm2017")}/**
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
 */const X_=300,Q_=Il("authIdTokenMaxAge")||X_;let Oa=null;const Z_=e=>async t=>{const n=t&&await t.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>Q_)return;const s=n==null?void 0:n.token;Oa!==s&&(Oa=s,await fetch(e,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function ev(e=Lg()){const t=Al(e,"auth");if(t.isInitialized())return t.getImmediate();const n=Am(e,{popupRedirectResolver:z_,persistence:[i_,zm,tu]}),r=Il("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=Z_(i.toString());$m(n,o,()=>o(n.currentUser)),jm(n,a=>o(a))}}const s=bp("auth");return s&&Rm(n,`http://${s}`),n}function tv(){var e,t;return(t=(e=document.getElementsByTagName("head"))===null||e===void 0?void 0:e[0])!==null&&t!==void 0?t:document}ym({loadJS(e){return new Promise((t,n)=>{const r=document.createElement("script");r.setAttribute("src",e),r.onload=t,r.onerror=s=>{const i=Ke("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",tv().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Y_("Browser");const nv={apiKey:"AIzaSyCkSPNYf5UtcFklAyXg5McWj33OovskQjI",authDomain:"meu-portifolio-a9e1a.firebaseapp.com",projectId:"meu-portifolio-a9e1a",storageBucket:"meu-portifolio-a9e1a.firebasestorage.app",messagingSenderId:"232433069725",appId:"1:232433069725:web:0f44003873798611e9ae74",measurementId:"G-8SZ9Z8P3NM"},rv=Cl(nv),lu=ev(rv),sv=[{path:"/login",name:"Login",component:()=>je(()=>import("./Login-Rsa7wpct.js"),__vite__mapDeps([0,1])),meta:{public:!0}},{path:"/",component:()=>je(()=>import("./AppLayout-BvI5-AM5.js"),__vite__mapDeps([2,1,3,4,5,6,7,8,9])),meta:{requiresAuth:!0},children:[{path:"",name:"Dashboard",component:()=>je(()=>import("./Dashboard-ARWYJgNN.js"),__vite__mapDeps([10,1,3,4,5,6,7,9,11]))},{path:"projetos",name:"Projects",component:()=>je(()=>import("./Projects-ClNj8wK8.js"),__vite__mapDeps([12,3,4,13,11]))},{path:"projetos/:id",name:"ProjectDetail",component:()=>je(()=>import("./ProjectDetail-ByhuffKa.js"),__vite__mapDeps([14,3,4,7,11]))},{path:"livros",name:"Books",component:()=>je(()=>import("./Books-Dl8a-udC.js"),__vite__mapDeps([15,5,4,13,11]))},{path:"livros/:id",name:"BookDetail",component:()=>je(()=>import("./BookDetail-BgS0lYqI.js"),__vite__mapDeps([16,5,4,8,17]))},{path:"estudos",name:"Studies",component:()=>je(()=>import("./Studies-b9mM2Rw_.js"),__vite__mapDeps([18,6,4,13,11]))},{path:"estudos/:id",name:"StudyDetail",component:()=>je(()=>import("./StudyDetail-CfSiCcl2.js"),__vite__mapDeps([19,6,4,11]))},{path:"todos",name:"Todos",component:()=>je(()=>import("./Todos-Dp4nJDQM.js"),__vite__mapDeps([20,7,4,3]))},{path:"frases",name:"Frases",component:()=>je(()=>import("./Frases-CpFiq5g2.js"),__vite__mapDeps([21,9,4]))}]}],uu=dp({history:Wh(),routes:sv});let Na=!1,fu;const iv=new Promise(e=>{fu=e});Wm(lu,()=>{Na||(Na=!0,fu())});uu.beforeEach(async e=>{await iv;const t=lu.currentUser;if(e.meta.requiresAuth&&!t)return{name:"Login"};if(e.meta.public&&t)return{name:"Dashboard"}});const zi=Kd(sh);zi.use(qd());zi.use(uu);zi.mount("#app");export{_v as A,Wm as B,lu as C,Ev as D,bv as E,rt as F,Mt as G,wv as H,Iv as I,pv as J,mv as K,_i as L,Sc as M,dv as N,Gu as O,fv as T,Jc as a,ov as b,Zf as c,uv as d,rd as e,lr as f,vv as g,yv as h,Tf as i,lv as j,cv as k,ed as l,of as m,av as n,Gc as o,vi as p,Fe as q,sc as r,Hn as s,Tu as t,on as u,hv as v,gv as w,wc as x,Tc as y,Ce as z};
